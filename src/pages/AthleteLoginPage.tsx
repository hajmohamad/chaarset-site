import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChaarsetSquareIcon } from '../components/ChaarsetLogo';
import { sendOtpCode } from '../services/api';
import { setOtpPhone } from '../utils/auth';

export const AthleteLoginPage: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    document.title = 'ورود به چارسِت';
  }, []);

  const isValidPhone = /^09\d{9}$/.test(phone.trim());
  const showFormatError = phone.trim().length > 0 && !isValidPhone;

  const handleSubmit = async () => {
    const trimmed = phone.trim();
    if (!/^09\d{9}$/.test(trimmed)) {
      setErrorMsg('شماره موبایل معتبر نیست.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await sendOtpCode(trimmed);
      setOtpPhone(trimmed);
      const next = searchParams.get('next') || '/';
      navigate(`/login/verify/?next=${encodeURIComponent(next)}`);
    } catch {
      setErrorMsg('ارسال کد با مشکل مواجه شد. لطفاً دوباره تلاش کنید.');
      setSubmitting(false);
    }
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <div className="w-full max-w-md md:max-w-lg lg:max-w-xl px-6 text-center mx-auto pt-[150px]">
        <div className="flex justify-center mb-6">
          <ChaarsetSquareIcon />
        </div>

        <p className="text-sm text-[#333] leading-7 mb-8">
          برای دریافت برنامه تمرینی اختصاصی از مربی مورد نظر،
          <br />
          لطفاً شماره موبایل خود را وارد کنید تا کد ورود برای شما ارسال شود.
        </p>

        <input
          type="tel"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            setErrorMsg('');
          }}
          placeholder="مثال: 09123456789"
          maxLength={11}
          className="w-full border border-gray-300 rounded-xl px-4 py-3 text-center focus:outline-none focus:border-[#4282FF] focus:ring-2 focus:ring-[#4282FF] transition mb-2"
        />

        {(showFormatError || errorMsg) && (
          <p className="text-red-500 text-xs mb-4">
            {errorMsg || 'فرمت شماره موبایل درست نیست. (مثال: 09123456789)'}
          </p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!isValidPhone || submitting}
          className={`w-full h-[55px] rounded-xl text-white text-base font-medium transition disabled:cursor-not-allowed ${
            isValidPhone && !submitting ? 'bg-[#4282FF] hover:bg-[#3366CC]' : 'bg-[#9dbdfd]'
          }`}
        >
          {submitting ? 'در حال ارسال...' : 'دریافت کد تایید'}
        </button>

        <p className="text-xs text-gray-600 leading-6 mt-6">
          با ورود و یا ثبت نام در چارسِت شما{' '}
          <a href="#terms" className="text-[#4282FF] font-semibold">
            شرایط و قوانین
          </a>{' '}
          استفاده از سرویس‌های اپلیکیشن را می‌پذیرید.
        </p>
      </div>
    </div>
  );
};
