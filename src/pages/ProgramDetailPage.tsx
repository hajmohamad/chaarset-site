import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { CoachHeader } from '../components/CoachHeader';
import { fetchProgramDetail } from '../services/api';
import type { ProgramDetailInfo } from '../types';

export const ProgramDetailPage: React.FC = () => {
  const { wpkey = '' } = useParams<{ wpkey: string }>();
  const navigate = useNavigate();

  const [program, setProgram] = useState<ProgramDetailInfo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [detailsOpen, setDetailsOpen] = useState(true);
  const [socialOpen, setSocialOpen] = useState(false);

  useEffect(() => {
    document.title = 'جزئیات برنامه - چارسِت';
    fetchProgramDetail(wpkey)
      .then((info) => {
        if (info.status === 'pending_questions' && info.authority) {
          navigate(`/verify-payment/?Authority=${encodeURIComponent(info.authority)}&Status=OK`, {
            replace: true,
          });
          return;
        }
        setProgram(info);
        if (info.title) {
          document.title = info.title;
        }
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'خطا در دریافت برنامه');
      })
      .finally(() => setLoading(false));
  }, [wpkey, navigate]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f9fafb]">
        <p className="text-gray-500">در حال بارگذاری اطلاعات برنامه...</p>
      </div>
    );
  }

  if (error || !program) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#f9fafb] px-4 text-center">
        <p className="text-red-500">{error || 'برنامه یافت نشد.'}</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col overflow-x-hidden items-center justify-center min-h-screen bg-[#f9fafb]">
      <CoachHeader fullName={program.fullName || 'مربی چارسِت'} slug={program.slug || ''} />

      {program.status === 'ready' ? (
        <div className="w-full md:max-w-md px-6 text-center flex flex-col items-center mx-auto mt-4 md:mt-40 pb-10">
          <div className="flex justify-center mt-2 mb-4">
            <svg width="132" height="132" viewBox="0 0 132 132" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="132" height="132" rx="66" fill="white" />
              <rect x="23" y="23" width="86" height="86" rx="43" fill="#0ED178" />
              <path
                d="M60.7258 79.4192C59.8592 79.4192 59.0358 79.0725 58.4292 78.4658L47.9425 67.9792C46.6858 66.7225 46.6858 64.6425 47.9425 63.3858C49.1992 62.1292 51.2792 62.1292 52.5358 63.3858L60.7258 71.5758L79.3592 52.9425C80.6158 51.6858 82.6958 51.6858 83.9525 52.9425C85.2092 54.1992 85.2092 56.2792 83.9525 57.5358L63.0225 78.4658C62.4158 79.0725 61.5925 79.4192 60.7258 79.4192Z"
                fill="white"
              />
            </svg>
          </div>

          <h2 className="text-green-600 font-bold text-[22px] mb-3">برنامه شما آماده دانلود است!</h2>

          <p className="text-gray-600 text-[16px] mb-8">
            {program.title} <br />
            مربی: {program.fullName}
          </p>

          <div className="bg-white rounded-2xl p-5 border border-[#E9E9E9] mb-6 text-center w-full">
            <p className="text-gray-700 text-sm leading-6 mb-4">
              استفاده برنامه در اپ چارسِت همراه با ویدیو های حرکات، ارتباط با مربی و گزارش گیری مستمر و کد تخفیف <br />
              <span className="font-semibold">به صورت کاملا رایگان</span>
            </p>

            <a
              href="https://cafebazaar.ir/app/com.chaarset.chaarset"
              className="block w-full mb-3 py-3 rounded-xl text-white font-medium text-base bg-[#4282FF] hover:bg-[#3366CC] transition"
            >
              دانلود از بازار
            </a>
            <a
              href="https://app.chaarset.ir"
              className="block w-full py-3 rounded-xl text-white font-medium text-base bg-[#4282FF] hover:bg-[#3366CC] transition"
            >
              نسخه وب (IOS)
            </a>
          </div>

          <div className="flex items-center justify-center mb-4">
            <span className="text-gray-400 text-sm">یا</span>
          </div>

          <Link
            to={`/programpdf/${wpkey}/`}
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-[#4282FF] text-[#4282FF] font-medium text-base hover:bg-[#F0F5FF] transition"
          >
            دانلود PDF برنامه
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
            </svg>
          </Link>
        </div>
      ) : (
        <div className="w-full max-w-md p-6 md:mt-20">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 flex items-center justify-center rounded-full bg-[#E6EEFF]">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M9 12H15M9 16H15M17 21H7C5.89543 21 5 20.1046 5 19V5C5 3.89543 5.89543 3 7 3H12.5858C12.851 3 13.1054 3.10536 13.2929 3.29289L18.7071 8.70711C18.8946 8.89464 19 9.149 19 9.41421V19C19 20.1046 18.1046 21 17 21Z"
                  stroke="#4282FF"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          <h1 className="text-xl font-bold text-center">{program.title}</h1>
          <p className="text-sm text-gray-700 text-center mb-6">مربی: {program.fullName}</p>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-4 text-center text-sm text-blue-700">
            پرسش‌نامه شما ثبت شده و مربی در حال طراحی برنامه اختصاصی شماست.
          </div>

          <div className="bg-white border border-gray-200 rounded-xl mb-4">
            <button
              className="w-full flex items-center justify-between p-4 focus:outline-none"
              onClick={() => setDetailsOpen((prev) => !prev)}
            >
              <h2 className="font-semibold text-gray-900">جزئیات برنامه</h2>
              <span className="text-gray-500">{detailsOpen ? '▲' : '▼'}</span>
            </button>

            <div className="border-t border-gray-200"></div>

            {detailsOpen && (
              <div className="p-4">
                <ul className="text-sm text-gray-700 space-y-2 leading-7">
                  <li className="flex justify-between">
                    <span className="text-gray-900 font-medium">نام ورزشکار:</span>
                    <span className="text-[#828791]">{program.athleteName}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-900 font-medium">مربی:</span>
                    <span className="text-[#828791]">{program.fullName}</span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-900 font-medium">مبلغ پرداختی:</span>
                    <span className="text-[#828791]">
                      {program.price ? `${Number(program.price).toLocaleString('fa-IR')} تومان` : '—'}
                    </span>
                  </li>
                  <li className="flex justify-between">
                    <span className="text-gray-900 font-medium">تاریخ خرید:</span>
                    <span className="text-[#828791]">{program.paymentDate}</span>
                  </li>
                </ul>
              </div>
            )}
          </div>

          {program.social && (
            <div className="bg-white border border-gray-200 rounded-xl mb-4">
              <button
                className="w-full flex items-center justify-between p-4 focus:outline-none"
                onClick={() => setSocialOpen((prev) => !prev)}
              >
                <h2 className="font-semibold text-gray-900">ارتباط با مربی</h2>
                <span className="text-gray-500">{socialOpen ? '▲' : '▼'}</span>
              </button>

              {socialOpen && (
                <div className="p-4 border-t border-gray-200 flex flex-col items-center space-y-3">
                  {program.social.instagramLink && (
                    <a
                      href={`https://instagram.com/${program.social.instagramLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 text-center rounded-lg border border-pink-200 text-pink-600 hover:bg-pink-50"
                    >
                      اینستاگرام
                    </a>
                  )}
                  {program.social.telegramLink && (
                    <a
                      href={`https://t.me/${program.social.telegramLink}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 text-center rounded-lg border border-blue-200 text-blue-600 hover:bg-blue-50"
                    >
                      تلگرام
                    </a>
                  )}
                  {program.social.whatsAppLink && (
                    <a
                      href={`https://wa.me/98${program.social.whatsAppLink.slice(1)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 text-center rounded-lg border border-green-200 text-green-600 hover:bg-green-50"
                    >
                      واتساپ
                    </a>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
