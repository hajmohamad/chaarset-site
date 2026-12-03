import React, { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { sendOtpCode, verifyOtpCode } from '../services/api';
import { getOtpPhone, setAuthTokens } from '../utils/auth';

export const AthleteOtpPage: React.FC = () => {
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(120);
  const [message, setMessage] = useState<{ text: string; type: 'info' | 'error' | 'success' } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const phone = getOtpPhone();

  useEffect(() => {
    document.title = 'تایید کد چارسِت';
  }, []);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  const isComplete = digits.every((d) => d.length === 1);

  const handleDigitChange = (idx: number, val: string) => {
    const clean = val.slice(0, 1);
    const next = [...digits];
    next[idx] = clean;
    setDigits(next);
    if (clean && idx < digits.length - 1) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleResend = async () => {
    if (!phone) return;
    try {
      await sendOtpCode(phone);
      setTimeLeft(120);
      setMessage({ text: 'کد تایید مجدداً ارسال شد.', type: 'info' });
    } catch {
      setMessage({ text: 'خطا در ارسال مجدد کد.', type: 'error' });
    }
  };

  const handleVerify = async () => {
    if (!phone || !isComplete) return;
    setSubmitting(true);
    setMessage(null);
    const code = digits.join('');

    try {
      const result = await verifyOtpCode(phone, code);
      if (result.action && result.accessToken && result.refreshToken) {
        setAuthTokens(result.accessToken, result.refreshToken);
        setMessage({ text: 'ورود با موفقیت انجام شد. در حال انتقال...', type: 'success' });
        const nextUrl = searchParams.get('next') || '/';
        setTimeout(() => navigate(nextUrl), 500);
      } else {
        setMessage({ text: result.message, type: 'error' });
        setSubmitting(false);
      }
    } catch {
      setMessage({ text: 'خطا در ارتباط با سرور', type: 'error' });
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white flex items-center justify-center min-h-screen text-[#1f1f1f] relative w-screen">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
        aria-label="بازگشت"
      >
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="20" cy="20" r="20" fill="white" />
          <path
            d="M15.4626 12.4385C15.316 12.5766 15.1996 12.7406 15.1202 12.9212C15.0409 13.1017 15 13.2953 15 13.4908C15 13.6863 15.0409 13.8799 15.1202 14.0604C15.1996 14.241 15.316 14.405 15.4626 14.5431L21.6004 20.3346L15.4626 26.1261C15.1668 26.4052 15.0007 26.7838 15.0007 27.1785C15.0007 27.5732 15.1668 27.9517 15.4626 28.2308C15.7584 28.5099 16.1596 28.6667 16.5779 28.6667C16.9962 28.6667 17.3973 28.5099 17.6931 28.2308L24.9541 21.3795C25.1007 21.2414 25.217 21.0774 25.2964 20.8968C25.3758 20.7162 25.4167 20.5227 25.4167 20.3272C25.4167 20.1317 25.3758 19.9381 25.2964 19.7575C25.217 19.577 25.1007 19.4129 24.9541 19.2748L17.6931 12.4236C17.092 11.8563 16.0796 11.8564 15.4626 12.4385Z"
            fill="#4282FF"
          />
        </svg>
      </button>

      <div className="max-w-sm w-full px-6 text-center">
        <p className="text-sm text-[#333] leading-7 mb-4">
          {phone ? (
            <>
              کد تایید به شماره <strong>{phone}</strong> ارسال شده است.
            </>
          ) : (
            'شماره پیدا نشد. لطفاً دوباره وارد شوید.'
          )}
        </p>

        {message && (
          <div
            className={`mb-6 text-sm font-medium px-4 py-3 rounded-lg border text-center ${
              message.type === 'error'
                ? 'border-red-300 bg-red-50 text-red-700'
                : message.type === 'success'
                ? 'border-green-300 bg-green-50 text-green-700'
                : 'border-blue-300 bg-blue-50 text-blue-700'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex flex-row-reverse justify-between mb-6">
          {digits.map((digit, idx) => (
            <input
              key={idx}
              ref={(el) => {
                inputRefs.current[idx] = el;
              }}
              type="number"
              maxLength={1}
              value={digit}
              onChange={(e) => handleDigitChange(idx, e.target.value)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className="otp-input w-12 h-12 border rounded-lg text-center text-lg"
            />
          ))}
        </div>

        <p className="text-sm text-gray-400 mb-4">
          {minutes}:{seconds}
        </p>

        <button
          onClick={handleResend}
          disabled={timeLeft > 0}
          className="text-sm font-semibold mb-6 disabled:text-gray-400 disabled:cursor-not-allowed text-[#4282FF] hover:underline"
        >
          ارسال مجدد کد تایید
        </button>

        <button
          onClick={handleVerify}
          disabled={!isComplete || submitting}
          className={`w-full h-12 rounded-xl text-white text-base font-medium transition disabled:cursor-not-allowed ${
            isComplete && !submitting ? 'bg-[#4282FF] hover:bg-[#3366CC]' : 'bg-[#9dbdfd]'
          }`}
        >
          {submitting ? 'در حال بررسی...' : 'تایید'}
        </button>
      </div>
    </div>
  );
};
