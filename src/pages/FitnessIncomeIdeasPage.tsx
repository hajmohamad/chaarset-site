import React, { useEffect, useState } from 'react';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';

export const FitnessIncomeIdeasPage: React.FC = () => {
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    document.title = 'بیش از ۳۰۰ ایده کسب درآمد از بدنسازی - چارسِت';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = 'https://charsets.storage.c2.liara.space/300_merged.pdf';
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <ChaarsetHeader />

      <main className="flex flex-col bg-white gap-28 w-screen p-4 lg:p-0 flex-1">
        <section id="section8-2" className="section8-2 lg:px-20 px-5 scroll-mt-40 mt-40 mb-20">
          <div className="flex lg:flex-row flex-col lg:relative bg-gray-100 rounded-3xl p-10 items-center gap-10 justify-end border border-gray-200">
            <div className="lg:basis-7/12">
              <h2 className="text-3xl font-bold mb-2">
                بیش از <span className="text-blue-600">۳۰۰ ایده</span> برای کسب درآمد از بدنسازی
              </h2>
              <p className="text-black leading-relaxed text-lg whitespace-pre-line">
                راهنمای <span className="text-blue-600">رایگان</span> برای افزایش درآمد از طریق بدنسازی، چه به‌صورت
                آنلاین و چه حضوری{'\n'}
                ■ بیش از ۴۸ مدل کسب‌وکار آنلاین در حوزه بدنسازی{'\n'}
                ■ بیش از ۷۶ ایده برای برگزاری رویدادهای ورزشی{'\n'}
                ■ بیش از ۱۶۰ ایده خلاقانه برای چالش‌های بدنسازی{'\n'}
                ■ ۲۳ روش مختلف برای درآمدزایی از اپلیکیشن‌های بدنسازی{'\n'}
                ■ جدیدترین و مؤثرترین راهکارهای کسب درآمد از بدنسازی در سال ۲۰۲۴{'\n\n'}
                با این راهنما یاد می‌گیری چطور از مهارت‌هات در بدنسازی، درآمد واقعی بسازی.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              data-aos="fade-up"
              className="lg:absolute lg:right-20 lg:top-14 z-40 bg-white shadow-xl rounded-2xl p-9 flex w-full max-w-[25rem] flex-col gap-4 lg:basis-2/12"
            >
              <h3 className="text-xl text-[#323232]">اطلاعات تماس خود را وارد کنید:</h3>

              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="نام و نام خانوادگی"
                className="w-full rounded-full border bg-gray-100 border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="text"
                required
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="شماره تماس"
                className="w-full rounded-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="آدرس ایمیل"
                className="w-full rounded-full bg-gray-100 border border-gray-300 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                type="submit"
                className="bg-[#4282FF] text-white px-6 py-3 transition shadow-md rounded-full mb-6 hover:bg-[#3366CC]"
              >
                دریافت فایل راهنما
              </button>
            </form>
          </div>
        </section>
      </main>

      <ChaarsetFooter />
    </div>
  );
};
