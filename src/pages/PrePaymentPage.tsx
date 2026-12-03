import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CoachHeader } from '../components/CoachHeader';
import {
  fetchCheckoutPreview,
  refreshSiteAccessToken,
  startServicePurchase,
} from '../services/api';
import { getAuthTokens, setAccessToken } from '../utils/auth';

function formatPrice(num: number): string {
  return `${Number(num).toLocaleString('fa-IR')} تومان`;
}

export const PrePaymentPage: React.FC = () => {
  const { slug = '', serviceId = '' } = useParams<{ slug: string; serviceId: string }>();
  const navigate = useNavigate();

  const [coachName, setCoachName] = useState('');
  const [serviceName, setServiceName] = useState('در حال بارگذاری...');
  const [originalPrice, setOriginalPrice] = useState(0);
  const [finalPrice, setFinalPrice] = useState(0);
  const [discountAmount, setDiscountAmount] = useState(0);

  const [showDiscountBox, setShowDiscountBox] = useState(false);
  const [discountCode, setDiscountCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [discountError, setDiscountError] = useState('');
  const [loadingDiscount, setLoadingDiscount] = useState(false);
  const [paying, setPaying] = useState(false);

  const loadPreview = useCallback(
    async (code?: string) => {
      const { accessToken, refreshToken } = getAuthTokens();
      if (!accessToken) {
        navigate(`/login/?next=${encodeURIComponent(`/checkout/${slug}/${serviceId}/`)}`);
        return;
      }

      setDiscountError('');
      setLoadingDiscount(true);

      try {
        let token = accessToken;
        let res = await fetchCheckoutPreview(serviceId, token, code);

        if (res.status === 401 && refreshToken) {
          const newToken = await refreshSiteAccessToken(refreshToken);
          if (!newToken) {
            navigate(`/login/?next=${encodeURIComponent(`/checkout/${slug}/${serviceId}/`)}`);
            return;
          }
          setAccessToken(newToken);
          token = newToken;
          res = await fetchCheckoutPreview(serviceId, token, code);
        }

        if (!res.action || !res.result) {
          setDiscountApplied(false);
          setDiscountError(res.message || 'کد تخفیف نامعتبر است');
          return;
        }

        const pricing = res.result.PricingResult;
        setCoachName(res.result.coachName || '');
        setServiceName(res.result.coachServiceName || 'برنامه تمرینی');
        setOriginalPrice(pricing.originalPrice);
        setFinalPrice(pricing.finalPrice);

        if (pricing.codeDiscountAmount > 0) {
          setDiscountAmount(pricing.codeDiscountAmount);
          setDiscountApplied(true);
        } else {
          setDiscountAmount(0);
          setDiscountApplied(false);
        }
      } catch {
        alert('خطا در دریافت اطلاعات پرداخت. لطفا دوباره تلاش کنید.');
      } finally {
        setLoadingDiscount(false);
      }
    },
    [navigate, serviceId, slug]
  );

  useEffect(() => {
    document.title = 'پرداخت هزینه';
    loadPreview();
  }, [loadPreview]);

  const handleApplyOrRemoveDiscount = () => {
    if (!discountApplied) {
      const trimmed = discountCode.trim();
      if (!trimmed) {
        setDiscountError('کد تخفیف را وارد کنید');
        return;
      }
      loadPreview(trimmed);
    } else {
      setDiscountCode('');
      loadPreview();
    }
  };

  const handleStartPayment = async () => {
    const { accessToken, refreshToken } = getAuthTokens();
    if (!accessToken) {
      navigate(`/login/?next=${encodeURIComponent(`/checkout/${slug}/${serviceId}/`)}`);
      return;
    }

    setPaying(true);
    try {
      let token = accessToken;
      const codeToSend = discountApplied ? discountCode.trim() : undefined;
      let res = await startServicePurchase(serviceId, token, codeToSend);

      if (res.status === 401 && refreshToken) {
        const newToken = await refreshSiteAccessToken(refreshToken);
        if (!newToken) {
          navigate(`/login/?next=${encodeURIComponent(`/checkout/${slug}/${serviceId}/`)}`);
          return;
        }
        setAccessToken(newToken);
        token = newToken;
        res = await startServicePurchase(serviceId, token, codeToSend);
      }

      if (!res.action || !res.paymentUrl) {
        alert(res.message || 'خطا در شروع پرداخت');
        setPaying(false);
        return;
      }

      window.location.href = res.paymentUrl;
    } catch {
      alert('خطا در دریافت اطلاعات');
      setPaying(false);
    }
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-[#f9fafb]">
      <CoachHeader fullName={coachName || 'مربی چارسِت'} slug={slug} />

      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl px-6 text-center mx-auto pt-28 pb-10">
        <div className="bg-white rounded-2xl shadow-md p-6">
          <h1 className="text-center text-2xl font-bold text-[#4282FF] mb-4">{serviceName}</h1>

          <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-4 text-right">
            <p className="text-gray-700 text-sm">✅ تیم مربی و اپلیکیشن چارسِت آماده پاسخگویی به تمام سوالات شما هستند.</p>
            <p className="text-gray-700 text-sm">
              ✅ برنامه تمرین و رژیم غذایی شما متناسب با شرایط بدنی و اهداف‌تان طراحی می‌شود.
            </p>
            <p className="text-gray-700 text-sm">✅ آموزش تصویری تمام حرکات در اپلیکیشن برای شما قابل مشاهده است.</p>
          </div>

          <div className="mt-4 text-right">
            <button
              onClick={() => setShowDiscountBox((prev) => !prev)}
              className="text-sm text-[#4282FF] font-medium hover:underline"
            >
              افزودن کد تخفیف
            </button>
          </div>

          {showDiscountBox && (
            <div className="border border-gray-200 rounded-xl p-5 space-y-4 mt-2">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  disabled={discountApplied}
                  placeholder="کد تخفیف"
                  className="w-40 h-12 px-4 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#4282FF]"
                />
                <button
                  onClick={handleApplyOrRemoveDiscount}
                  disabled={loadingDiscount}
                  className="flex-1 h-12 bg-gray-100 text-gray-700 text-base rounded-xl hover:bg-gray-200 transition disabled:opacity-60"
                >
                  {loadingDiscount ? 'بررسی کد...' : discountApplied ? 'حذف' : 'اعمال'}
                </button>
              </div>
              {discountError && <p className="text-red-500 text-sm mt-2">{discountError}</p>}
            </div>
          )}

          <div className="border border-gray-200 rounded-xl p-5 space-y-4 mt-2">
            <div className="flex justify-between items-center text-gray-600 text-sm">
              <span>مبلغ سرویس</span>
              <span>{formatPrice(originalPrice)}</span>
            </div>

            {discountAmount > 0 && (
              <div className="flex justify-between items-center text-green-600 text-sm">
                <span>کد تخفیف</span>
                <span>{formatPrice(discountAmount)}</span>
              </div>
            )}

            <div className="border-t pt-3 flex justify-between items-center text-gray-800 font-semibold text-base">
              <span>مبلغ قابل پرداخت</span>
              <span>{formatPrice(finalPrice)}</span>
            </div>
          </div>

          <button
            onClick={handleStartPayment}
            disabled={paying}
            className="mt-6 w-full h-12 flex items-center justify-center bg-[#4282FF] text-white font-medium text-base rounded-xl hover:bg-[#3565d6] transition disabled:opacity-60"
          >
            {paying ? 'در حال انتقال به پرداخت...' : 'پرداخت'}
          </button>
        </div>
      </div>
    </div>
  );
};
