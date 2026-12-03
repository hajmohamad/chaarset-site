import React, { useEffect } from 'react';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';
import { ChaarsetDesktopLogo } from '../components/ChaarsetLogo';
import { TestimonialsSlider } from '../components/TestimonialsSlider';

export const DownloadCoachPage: React.FC = () => {
  useEffect(() => {
    document.title = 'دانلود اپلیکیشن مربیان - چارسِت';
  }, []);

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <ChaarsetHeader />

      <main className="flex flex-col bg-white w-screen p-4 lg:p-0">
        <section className="section1 flex flex-col justify-center items-center lg:pt-40 pt-20 gap-10">
          <ChaarsetDesktopLogo className="" width={215} height={70} />
          <p className="lg:text-4xl text-2xl text-center font-bold">
            مربی‌گری بدون اتلاف وقت، با درآمد بیشتر
          </p>

          <div className="flex md:flex-row flex-col gap-6">
            <a
              href="https://cafebazaar.ir/app/com.chaarset.chaarset"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl text-center border border-gray-800 bg-neutral-200 flex flex-row gap-1.5 items-center justify-center"
            >
              دانلود نسخه اندروید
            </a>
            <button
              disabled
              className="relative p-4 rounded-2xl text-center border border-gray-400 bg-gray-100 text-gray-400 flex flex-row gap-1.5"
            >
              دانلود نسخه تحت وب(ios)
              <div className="text-center absolute -top-2 left-3 text-white text-xs bg-[#FF0000] py-0.5 px-2 rounded-3xl border border-[#FF8888]">
                <p className="text-center">به زودی...</p>
              </div>
            </button>
          </div>

          <div className="pt-10">
            <img src="/static/img/Group 49.png" alt="اپلیکیشن چارسِت" />
          </div>
        </section>

        <section className="section5 py-16 bg-white">
          <div className="text-center mb-10" id="section5">
            <h2 className="text-3xl font-bold text-gray-800">چرا مربیان حرفه‌ای چارسِت رو انتخاب کردند؟</h2>
          </div>
          <TestimonialsSlider />
        </section>
      </main>

      <ChaarsetFooter />
    </div>
  );
};
