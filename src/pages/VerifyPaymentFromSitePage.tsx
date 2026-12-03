import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CoachHeader } from '../components/CoachHeader';
import { API_BASE_URL } from '../services/api';

interface VerifyState {
  loading: boolean;
  success: boolean;
  wpKey?: string;
  slug?: string;
  fullName?: string;
  statusCode?: number;
  errorMessage?: string;
}

export const VerifyPaymentFromSitePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [state, setState] = useState<VerifyState>({ loading: true, success: false });

  useEffect(() => {
    const authority = searchParams.get('Authority') || '';
    const status = searchParams.get('Status') || '';

    fetch(
      `${API_BASE_URL}/BuyFromSite/VerifyPayment?Authority=${encodeURIComponent(
        authority
      )}&Status=${encodeURIComponent(status)}`
    )
      .then(async (res) => {
        const data = await res.json();
        if (res.status === 200 && data?.result) {
          document.title = 'پرداخت موفق';
          setState({
            loading: false,
            success: true,
            wpKey: data.result.wpKey,
            slug: data.result.coachSlug,
            fullName: data.result.coachName,
          });
        } else {
          document.title = 'پرداخت ناموفق';
          setState({
            loading: false,
            success: false,
            statusCode: res.status,
            errorMessage: data?.message || 'تراکنش لغو شد یا ناموفق بود.',
            slug: data?.result?.coachSlug,
            fullName: data?.result?.coachName || data?.result?.CoachName,
          });
        }
      })
      .catch(() => {
        document.title = 'پرداخت ناموفق';
        setState({
          loading: false,
          success: false,
          statusCode: 500,
          errorMessage: 'خطا در اتصال به سرور',
        });
      });
  }, [searchParams]);

  if (state.loading) {
    return (
      <div className="w-screen min-h-screen flex items-center justify-center bg-white">
        <p className="text-gray-500">در حال بررسی وضعیت پرداخت...</p>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden items-center bg-white">
      {state.slug && <CoachHeader fullName={state.fullName || 'مربی چارسِت'} slug={state.slug} />}

      {state.success ? (
        <>
          <div className="flex justify-center mb-6 pt-[150px]">
            <div className="text-green-500 md:h-[11.25rem] md:w-[11.25rem] h-[7.5rem] w-[7.5rem]">
              <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="180" height="180" rx="90" fill="#F1FAF8" />
                <path
                  d="M83.2291 38.2708C86.9666 35.075 93.0874 35.075 96.8791 38.2708L105.437 45.6375C107.062 47.0458 110.096 48.1833 112.262 48.1833H121.471C127.212 48.1833 131.925 52.8958 131.925 58.6375V67.8458C131.925 69.9583 133.062 73.0458 134.471 74.6708L141.837 83.2292C145.033 86.9667 145.033 93.0875 141.837 96.8792L134.471 105.438C133.062 107.063 131.925 110.096 131.925 112.263V121.471C131.925 127.213 127.212 131.925 121.471 131.925H112.262C110.15 131.925 107.062 133.063 105.437 134.471L96.8791 141.838C93.1416 145.033 87.0208 145.033 83.2291 141.838L74.6708 134.471C73.0458 133.063 70.0124 131.925 67.8458 131.925H58.4749C52.7333 131.925 48.0208 127.213 48.0208 121.471V112.208C48.0208 110.096 46.8833 107.063 45.5291 105.438L38.2166 96.825C35.0749 93.0875 35.0749 87.0208 38.2166 83.2833L45.5291 74.6708C46.8833 73.0458 48.0208 70.0125 48.0208 67.9V58.5833C48.0208 52.8417 52.7333 48.1292 58.4749 48.1292H67.8458C69.9583 48.1292 73.0458 46.9917 74.6708 45.5833L83.2291 38.2708Z"
                  fill="#0ED178"
                />
                <path
                  d="M83.4454 107.171C82.362 107.171 81.3329 106.738 80.5745 105.979L67.4662 92.8708C65.8954 91.3 65.8954 88.7 67.4662 87.1292C69.037 85.5583 71.637 85.5583 73.2079 87.1292L83.4454 97.3667L106.737 74.075C108.308 72.5042 110.908 72.5042 112.479 74.075C114.05 75.6458 114.05 78.2458 112.479 79.8167L86.3162 105.979C85.5579 106.738 84.5287 107.171 83.4454 107.171Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl md:text-3xl font-bold p-2">پرداخت شما با موفقیت انجام شد!</p>
            <p className="text-gray-500 text-sm md:text-base p-2">
              لطفاً برای طراحی اختصاصی برنامه، پرسش‌نامه را تکمیل کنید.
            </p>
          </div>

          <a
            href={`https://app.chaarset.ir/athlete-questions/${state.wpKey || ''}`}
            className="mt-8 w-full max-w-sm h-12 flex items-center justify-center bg-[#4282FF] text-white font-medium text-base rounded-xl hover:bg-[#3565d6] transition"
          >
            شروع پرسش‌نامه
          </a>
        </>
      ) : (
        <>
          <div className="flex justify-center mb-6 pt-[150px]">
            <div className="text-red-500 md:h-[11.25rem] md:w-[11.25rem] h-[7.5rem] w-[7.5rem]">
              <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="180" height="180" rx="90" fill="#FAF1F1" />
                <path
                  d="M89.9997 144.167C119.915 144.167 144.166 119.915 144.166 90C144.166 60.0846 119.915 35.8333 89.9997 35.8333C60.0843 35.8333 35.833 60.0846 35.833 90C35.833 119.915 60.0843 144.167 89.9997 144.167Z"
                  fill="#D10E0E"
                />
                <path
                  d="M95.7419 90L108.2 77.5417C109.771 75.9708 109.771 73.3708 108.2 71.8C106.629 70.2292 104.029 70.2292 102.459 71.8L90.0002 84.2583L77.5419 71.8C75.971 70.2292 73.371 70.2292 71.8002 71.8C70.2294 73.3708 70.2294 75.9708 71.8002 77.5417L84.2585 90L71.8002 102.458C70.2294 104.029 70.2294 106.629 71.8002 108.2C72.6127 109.013 73.6419 109.392 74.671 109.392C75.7002 109.392 76.7294 109.013 77.5419 108.2L90.0002 95.7417L102.459 108.2C103.271 109.013 104.3 109.392 105.329 109.392C106.359 109.392 107.388 109.013 108.2 108.2C109.771 106.629 109.771 104.029 108.2 102.458L95.7419 90Z"
                  fill="white"
                />
              </svg>
            </div>
          </div>

          <div className="text-center">
            <p className="text-xl md:text-3xl font-bold p-2">خطایی در پرداخت رخ داده است!</p>
            {state.statusCode && (
              <p className="text-gray-500 text-sm md:text-base p-2">کد وضعیت: {state.statusCode}</p>
            )}
            <p className="text-gray-500 text-sm md:text-base p-2">
              خطا در تأیید پرداخت: {state.errorMessage}
            </p>
          </div>

          <Link
            to={state.slug ? `/coach/${state.slug}/` : '/'}
            className="mt-8 flex items-center justify-center gap-2 bg-[#1E1E1E] text-white px-6 py-3 rounded-full transition shadow-lg"
          >
            <span className="font-semibold">
              {state.slug ? 'بازگشت به وبسایت مربی' : 'بازگشت به صفحه اصلی'}
            </span>
          </Link>

          <p className="text-center text-gray-500 text-sm mt-6 px-4">
            درصورتی که در پرداخت به مشکل خوردید می‌توانید با پشتیبانی تیم چارسِت با شماره{' '}
            <a href="tel:09960389274" className="text-blue-600 font-semibold">
              09960389274
            </a>{' '}
            تماس بگیرید.
          </p>
        </>
      )}
    </div>
  );
};
