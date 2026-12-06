import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

import { CoachHeader } from '../components/CoachHeader';
import { CoachFooter } from '../components/CoachFooter';
import { SadIcon, HappyIcon } from '../components/StatusIcons';
import { fetchCoachDetail } from '../services/api';
import type { CoachDetail } from '../types';

const CHAARSET_APP_SLIDES = [
  {
    img: '/static/img/chaarset_slider_section/1.png',
    title: 'پیگیری پیشرفت و تغییرات',
    desc: 'مشاهده روند تغییرات بدن و عملکرد ورزشی در طول زمان',
  },
  {
    img: '/static/img/chaarset_slider_section/2.png',
    title: 'آموزش کامل برنامه',
    desc: 'آموزش ویدیویی گام به گام حرکات به صورت ویدیویی و متنی',
  },
  {
    img: '/static/img/chaarset_slider_section/3.png',
    title: 'نظارت توسط مربی',
    desc: 'بررسی عملکرد و تغییرات ورزشکار توسط مربی',
  },
  {
    img: '/static/img/chaarset_slider_section/4.png',
    title: 'تخمین کالری با هوش مصنوعی',
    desc: 'هوش مصنوعی اپلیکیشن چارسِت با توجه به برنامه و مشخصات فردیت کالری مصرفی تمرینت رو تخمین میزنه',
  },
];

const ALONE_ITEMS = [
  'به شرایط خاص بدنیت توجه نمیشه',
  'احتمال آسیب‌دیدگی بالا به‌خاطر اجرای اشتباه بالاست',
  'مسیر درست برای هدفت رو نمیدونی',
  'ابزار حرفه ای برای آموزش نداری',
  'اصولی و علمی تمرین نمیکنی',
  'کسی پیشرفتت رو بررسی و ارزیابی نمیکنه',
];

const TOGETHER_ITEMS = [
  'برنامه تمرینی مخصوص خودت طراحی میشه',
  'آموزش ویدیویی برنامت داخل اپلیکیشن',
  'مربی نقشه راه پیشرفتت رو مشخص میکنه',
  'یه اپلیکیشن حرفه ای برای تمرین داری',
  'مربی گزارشات عملکردت رو مشاهده میکنه',
];

export const CoachLandingPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [coach, setCoach] = useState<CoachDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchCoachDetail(slug)
      .then((data) => {
        setCoach(data);
        document.title = data.fullName || 'پروفایل مربی - چارسِت';
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading || !coach) {
    return (
      <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white items-center justify-center">
        <p className="text-gray-500">در حال بارگذاری...</p>
      </div>
    );
  }

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <CoachHeader fullName={coach.fullName} slug={slug} />

      <main className="flex flex-col bg-white md:gap-28 gap-10 w-screen p-4 lg:p-0 md:mt-20">
        {/* Hero */}
        <section className="section1 flex flex-col lg:flex-row lg:p-20 gap-2 md:gap-10 items-center w-full md:pt-10">
          <div className="md:w-1/2 w-full flex items-center justify-center">
            <div className="w-full max-w-[468px] aspect-square overflow-hidden rounded-2xl">
              <img src={coach.imageUrl} alt={coach.fullName} className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="lg:w-1/2 flex flex-col gap-4">
            <h1 className="lg:text-5xl text-4xl font-bold leading-relaxed md:whitespace-pre-line">
              {coach.slogan}
            </h1>
            <p className="text-[#3D3D42] leading-7 whitespace-pre-line md:text-lg text-base">
              {coach.description}
            </p>
            <a href="#services">
              <button className="bg-[#4282FF] text-white px-5 py-3 transition shadow-md rounded-full w-fit">
                همین الان شروع کن
              </button>
            </a>
          </div>
        </section>

        {/* Athlete Changes */}
        {coach.athleteChanges.length > 0 && (
          <section
            id="section3"
            className="section3 flex flex-col gap-10 items-center justify-center bg-white scroll-mt-32 w-[90%]"
          >
            <p className="text-3xl text-black font-bold text-center">تغییرات شاگردان</p>
            <div className="swiper-container mySwiperVertical rounded-2xl shadow-sm p-5 w-full">
              <Swiper
                modules={[Autoplay]}
                loop={coach.athleteChanges.length > 1}
                speed={1200}
                autoplay={{ delay: 2000, disableOnInteraction: true }}
                slidesPerView={1}
                spaceBetween={10}
              >
                {coach.athleteChanges.map((change, idx) => (
                  <SwiperSlide key={idx} className="min-h-72">
                    <div className="flex lg:flex-row flex-col items-center justify-center lg:gap-14 max-w-[61rem] w-full h-full gap-5 mx-auto">
                      <div className="w-full max-w-[280px] sm:max-w-[320px] aspect-square overflow-hidden rounded-2xl flex-shrink-0 bg-gray-100">
                        <img
                          src={change.photoUrl}
                          alt={change.title}
                          className="w-full h-full object-cover object-center block"
                        />
                      </div>
                      <div className="flex-1 flex flex-col text-center lg:text-start gap-4 w-full">
                        <p className="text-2xl sm:text-3xl font-bold">{change.title}</p>
                        <p className="text-base sm:text-lg text-[#3D3D42] leading-relaxed">{change.description}</p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </section>
        )}

        {/* Chaarset Assistant Slider */}
        <section
          id="section_chaarset_slider"
          className="section3 flex flex-col gap-10 items-center justify-center bg-white scroll-mt-32 w-[90%]"
        >
          <p className="text-3xl text-black font-bold text-center">یک اپلیکیشن دستیار بدنسازی هم داری</p>
          <div className="swiper-container mySwiperVertical rounded-2xl shadow-sm p-5 w-full">
            <Swiper
              modules={[Autoplay]}
              loop={true}
              speed={1200}
              autoplay={{ delay: 1500, disableOnInteraction: true }}
              slidesPerView={1}
              spaceBetween={10}
            >
              {CHAARSET_APP_SLIDES.map((slide, idx) => (
                <SwiperSlide key={idx} className="min-h-86">
                  <div className="flex lg:flex-row flex-col items-center justify-start lg:gap-14 max-w-[61rem] h-full gap-3 mx-auto">
                    <img src={slide.img} alt={slide.title} />
                    <div className="flex flex-col text-center lg:text-start gap-5">
                      <p className="text-3xl font-bold">{slide.title}</p>
                      <p className="text-lg text-[#3D3D42]">{slide.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* How We Help You */}
        <section id="section4" className="section4 flex flex-col justify-center lg:px-20 gap-10 scroll-mt-32">
          <p className="text-3xl text-black font-bold text-center">ما چطوری کمکت میکنیم؟</p>

          <div className="flex lg:flex-row flex-col gap-10 w-full justify-center items-stretch lg:items-center">
            <div className="bg-[#F2F2F2] text-[#262626] flex flex-col items-center w-full max-w-[28rem] md:min-w-[28rem] mx-auto lg:mx-0 rounded-3xl p-5 gap-3">
              <p className="text-2xl text-center text-[#1F1F1F]">وقتی تنهایی</p>
              {ALONE_ITEMS.map((text, idx) => (
                <div key={idx} className="flex flex-row gap-3 p-2 px-3 w-full bg-white rounded-full items-center">
                  <SadIcon />
                  <p>{text}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#0A0A0A] text-white flex flex-col items-center w-full max-w-[28rem] md:min-w-[28rem] mx-auto lg:mx-0 rounded-3xl p-5 gap-3">
              <p className="text-2xl text-center">وقتی ما کنارتیم</p>
              {TOGETHER_ITEMS.map((text, idx) => (
                <div
                  key={idx}
                  className="flex flex-row gap-3 p-2 px-3 w-full bg-white bg-opacity-10 rounded-full items-center"
                >
                  <HappyIcon />
                  <p>{text}</p>
                </div>
              ))}
              <a
                href="#services"
                className="bg-[#4282FF] text-white py-3 transition shadow-md rounded-full w-full mt-5 text-center"
              >
                مشاهده برنامه ها
              </a>
            </div>
          </div>
        </section>

        {/* Athlete Feedbacks */}
        {coach.feedbacks.length > 0 && (
          <section className="section5 py-16 bg-white">
            <div className="text-center mb-10" id="section5">
              <h2 className="text-3xl font-bold text-gray-800">نظرات ورزشکاران</h2>
            </div>

            <Swiper
              modules={[Autoplay]}
              loop={coach.feedbacks.length > 2}
              speed={1200}
              autoplay={{ delay: 2000, disableOnInteraction: false }}
              spaceBetween={16}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="w-full"
            >
              {coach.feedbacks.map((fb) => (
                <SwiperSlide key={fb.id}>
                  <div className="flex flex-col bg-white border rounded-xl shadow-md p-6 gap-5 text-start w-full">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-blue-50 shrink-0">
                        <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M24.2899 32.4039C30.5649 28.3739 34.0499 23.6829 34.7489 18.3299C35.8339 9.99992 28.3839 5.92193 24.6089 9.58593C20.8339 13.2489 23.0969 17.8999 25.8299 19.1709C28.5639 20.4419 30.2349 19.9989 29.9439 21.6979C29.6519 23.3969 25.7639 28.1069 22.3469 30.2999C22.2258 30.4029 22.1485 30.5481 22.1309 30.7061C22.1132 30.864 22.1565 31.0228 22.2519 31.1499L23.0969 32.2489C23.4639 32.7249 23.8149 32.7089 24.2899 32.4039ZM7.76589 32.4039C14.0419 28.3739 17.5279 23.6829 18.2259 18.3309C19.3099 10.0009 11.8599 5.92293 8.0859 9.58693C4.30989 13.2499 6.5729 17.9009 9.30589 19.1719C12.0399 20.4429 13.7119 19.9999 13.4199 21.6989C13.1279 23.3979 9.2399 28.1079 5.8229 30.3009C5.70194 30.404 5.62486 30.5493 5.60739 30.7073C5.58992 30.8652 5.63338 31.0239 5.7289 31.1509L6.5729 32.2499C6.9399 32.7259 7.29189 32.7089 7.76589 32.4039Z"
                            fill="#3979F6"
                          />
                        </svg>
                      </div>
                      <h3 className="text-[#262626] font-bold text-xl">{fb.athleteName}</h3>
                    </div>

                    <p className="text-[#4A4A4A] text-lg leading-relaxed">{fb.feedBack}</p>
                    <p className="text-[#262626] text-lg font-semibold">{fb.workoutProgramName}</p>

                    <div className="flex gap-1 mt-2 text-yellow-400">
                      {Array.from({ length: Math.min(5, Math.max(0, fb.score || 0)) }).map((_, i) => (
                        <svg key={i} className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" style={{ color: '#F5C542' }}>
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </section>
        )}

        {/* Services */}
        <section id="services" className="section_services py-16 bg-white mt-10">
          <div className="text-center mb-10" id="section_services">
            <h2 className="text-3xl font-bold text-gray-800">برنامه های مربی</h2>
          </div>

          <div className="services-swiper-wrapper w-full lg:px-20">
            <Swiper
              modules={[Pagination]}
              pagination={{ clickable: true }}
              centerInsufficientSlides={true}
              spaceBetween={20}
              slidesPerView={1}
              breakpoints={{
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
              className="services-swiper pb-12"
            >
              {coach.services.map((service) => (
                <SwiperSlide key={service.id}>
                  <div className="flex flex-col justify-between rounded-3xl shadow-md bg-[#F9FAFB] border border-[#E5E7EB] w-full min-h-[300px] p-6 text-center gap-6">
                    <div className="flex flex-col gap-3">
                      <p className="font-bold text-xl text-[#1F1F1F]">{service.title}</p>
                      <p className="text-sm text-[#464749] leading-relaxed">{service.description}</p>
                    </div>

                    <div className="flex flex-col gap-3">
                      <div className="flex flex-row gap-1 text-center items-center justify-center bg-white rounded-full py-2 px-4 shadow-sm mx-auto">
                        <p className="font-bold text-lg">
                          {Math.round(service.price / 1000).toLocaleString('fa-IR')}
                        </p>
                        <span className="text-[#3C6AC5]">هزار تومان</span>
                      </div>

                      <button
                        onClick={() => navigate(`/checkout/${slug}/${service.id}/`)}
                        className="bg-[#4282FF] hover:bg-[#3366CC] text-white py-3 w-full transition shadow-md rounded-full"
                      >
                        دریافت برنامه
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </section>

        {/* Contact Social Links */}
        <section id="contact" className="flex flex-col items-center justify-center">
          <div className="bg-[#F0F0F0] md:w-[60%] p-6 md:px-12 w-full py-10 rounded-3xl flex flex-col items-center justify-center gap-5">
            <p className="pb-6 font-bold text-center md:text-3xl text-2xl">ارتباط سریع و آسان با مربی</p>

            {coach.socialMediaLinks.whatsApp && (
              <a
                href={`https://wa.me/98${coach.socialMediaLinks.whatsApp.slice(1)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row justify-between items-center border border-[#39AE41] bg-[#39AE41] bg-opacity-10 px-5 py-2.5 sm:w-96 w-full rounded-xl hover:bg-opacity-20 transition"
              >
                <div className="flex items-center gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12.002 2C6.48 2 2.002 6.478 2.002 12C2.002 13.764 2.463 15.485 3.337 17.001L2 22L7.121 20.659C8.596 21.464 10.276 21.999 12.002 22C17.523 22 22.002 17.522 22.002 12C22.002 6.478 17.523 2 12.002 2ZM17.752 16.091C17.508 16.779 16.326 17.402 15.774 17.484C15.27 17.559 14.632 17.59 13.93 17.367C13.504 17.232 12.956 17.052 12.254 16.749C9.307 15.477 7.382 12.507 7.235 12.311C7.088 12.115 6.038 10.719 6.038 9.274C6.038 7.829 6.797 7.119 7.067 6.824C7.337 6.529 7.656 6.456 7.852 6.456C8.048 6.456 8.245 6.458 8.417 6.466C8.598 6.475 8.841 6.397 9.08 6.973C9.325 7.563 9.914 9.01 9.988 9.158C10.062 9.305 10.111 9.477 10.013 9.673C9.915 9.87 9.866 9.992 9.719 10.164C9.572 10.336 9.409 10.548 9.277 10.679C9.13 10.826 8.977 10.985 9.148 11.279C9.32 11.573 9.912 12.54 10.788 13.322C11.914 14.326 12.863 14.637 13.157 14.784C13.452 14.931 13.623 14.907 13.795 14.71C13.967 14.514 14.531 13.851 14.727 13.556C14.923 13.262 15.12 13.311 15.39 13.409C15.66 13.507 17.107 14.219 17.402 14.366C17.697 14.513 17.893 14.587 17.967 14.71C18.041 14.832 18.041 15.402 17.752 16.091Z"
                      fill="#39AE41"
                    />
                  </svg>
                  <span className="text-lg text-[#39AE41] font-semibold">واتساپ</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#39AE41" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}

            {coach.socialMediaLinks.instagramLink && (
              <a
                href={`https://instagram.com/${coach.socialMediaLinks.instagramLink}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row justify-between items-center border border-[#E20939] bg-opacity-10 bg-gradient-to-l from-[#E20939]/10 to-[#FCC123]/10 px-5 py-2.5 sm:w-96 w-full rounded-xl hover:from-[#E20939]/20 hover:to-[#FCC123]/20 transition"
              >
                <div className="flex items-center gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="2" width="20" height="20" rx="5" stroke="#E20939" strokeWidth="2" />
                    <circle cx="12" cy="12" r="4" stroke="#E20939" strokeWidth="2" />
                    <circle cx="17.5" cy="6.5" r="1.5" fill="#E20939" />
                  </svg>
                  <span className="text-lg text-[#E20939] font-semibold">اینستاگرام</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#E20939" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}

            {coach.socialMediaLinks.telegramLink && (
              <a
                href={`https://t.me/${coach.socialMediaLinks.telegramLink}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-row justify-between items-center border border-[#4282FF] bg-[#4282FF] bg-opacity-10 px-5 py-2.5 sm:w-96 w-full rounded-xl hover:bg-opacity-20 transition"
              >
                <div className="flex items-center gap-3">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM16.64 8.8C16.49 10.38 15.84 14.22 15.51 15.99C15.37 16.74 15.09 16.99 14.83 17.02C14.25 17.07 13.81 16.64 13.25 16.27C12.37 15.69 11.87 15.33 11.02 14.77C10.03 14.12 10.67 13.76 11.24 13.18C11.39 13.03 13.95 10.7 14 10.49C14.0069 10.4582 14.006 10.4252 13.9973 10.3938C13.9886 10.3624 13.9724 10.3337 13.95 10.31C13.89 10.26 13.81 10.28 13.74 10.29C13.65 10.31 12.25 11.24 9.52 13.08C9.12 13.35 8.76 13.49 8.44 13.48C8.08 13.47 7.4 13.28 6.89 13.11C6.26 12.91 5.77 12.8 5.81 12.45C5.83 12.27 6.08 12.09 6.55 11.9C9.47 10.63 11.41 9.79 12.38 9.39C15.16 8.23 15.73 8.03 16.11 8.03C16.19 8.03 16.38 8.05 16.5 8.15C16.6 8.23 16.63 8.34 16.64 8.42C16.63 8.48 16.65 8.66 16.64 8.8Z"
                      fill="#4282FF"
                    />
                  </svg>
                  <span className="text-lg text-[#4282FF] font-semibold">تلگرام</span>
                </div>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="#4282FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            )}
          </div>
        </section>
      </main>

      <CoachFooter
        fullName={coach.fullName}
        slogan={coach.slogan}
        slug={slug}
        socialMediaLinks={coach.socialMediaLinks}
      />
    </div>
  );
};
