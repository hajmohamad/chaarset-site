import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/css';

import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';
import { TestimonialsSlider } from '../components/TestimonialsSlider';
import { DEFAULT_FAQS, fetchVerifiedCoaches } from '../services/api';
import type { CoachSummary } from '../types';

const PAIN_POINTS = [
  {
    title: 'دشواری پیگیری عملکرد',
    desc: 'نمیدونی دقیقا شاگردت چقدر پیشرفت کرده',
    icon: (
      <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M29.3841 9.23334L22.6228 16C22.3727 16.25 22.0337 16.3904 21.6801 16.3904C21.3266 16.3904 20.9875 16.25 20.7374 16L17.8828 13.14C17.6327 12.89 17.2937 12.7496 16.9401 12.7496C16.5866 12.7496 16.2475 12.89 15.9974 13.14L8.05078 21.0867"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M29.3839 27.8053H3.94922V4.19464"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'وقت گیر بودن طراحی برنامه',
    desc: 'فایل‌های اکسل، کپی‌پیست و طراحی‌های دستی و زمان بر',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M23.5426 9.79065C25.0343 11.2824 26.0501 13.183 26.4617 15.2522C26.8732 17.3213 26.6619 19.466 25.8546 21.415C25.0472 23.3641 23.6801 25.0299 21.9259 26.202C20.1718 27.374 18.1096 27.9996 15.9999 27.9996C13.8903 27.9996 11.828 27.374 10.0739 26.202C8.31979 25.0299 6.95261 23.3641 6.14526 21.415C5.33791 19.466 5.12664 17.3213 5.53817 15.2522C5.9497 13.183 6.96555 11.2824 8.45726 9.79065C9.44776 8.8001 10.6237 8.01435 11.9178 7.47826C13.212 6.94218 14.5991 6.66626 15.9999 6.66626C17.4007 6.66626 18.7878 6.94218 20.082 7.47826C21.3762 8.01435 22.5521 8.8001 23.5426 9.79065"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M16 12V17.3333" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13.3333 2.66669H18.6666" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path
          d="M28.0001 7.99998L25.3334 5.33331L26.6667 6.66665L23.5427 9.79065"
          stroke="white"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'دشواری وفادار سازی مشتریان',
    desc: 'حفظ انگیزه و تعهد شاگردانت سخت شده',
    icon: (
      <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M8.33325 28H5.66659C5.31296 28 4.97382 27.8595 4.72378 27.6095C4.47373 27.3594 4.33325 27.0203 4.33325 26.6666V18.6666C4.33325 18.313 4.47373 17.9739 4.72378 17.7238C4.97382 17.4738 5.31296 17.3333 5.66659 17.3333H8.33325C8.68687 17.3333 9.02601 17.4738 9.27606 17.7238C9.52611 17.9739 9.66659 18.313 9.66659 18.6666V26.6666C9.66659 27.0203 9.52611 27.3594 9.27606 27.6095C9.02601 27.8595 8.68687 28 8.33325 28Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5186 4.69598C26.3854 4.84232 27.161 5.32085 27.6806 6.02992C28.2002 6.73898 28.4228 7.6227 28.3013 8.49332C27.8293 11.7453 21.9986 13.616 21.9013 13.6027C21.8039 13.5893 16.7466 10.136 17.2186 6.88398C17.3499 6.01489 17.8148 5.23123 18.5147 4.69944C19.2145 4.16766 20.0941 3.92966 20.9666 4.03598C21.3956 4.09097 21.808 4.23708 22.1759 4.46451C22.5439 4.69195 22.8589 4.99545 23.0999 5.35465C23.4331 5.0784 23.8216 4.87669 24.2393 4.76307C24.6569 4.64946 25.094 4.62659 25.5213 4.69598H25.5186Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'کمبود مزیت رقابتی',
    desc: 'چطور از بقیه مربیان، یک سر و گردن بالاتر باشی؟',
    icon: (
      <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M16.5051 20.7695L20.5769 22.8776C20.7558 22.9701 20.9575 23.0115 21.1592 22.9972C21.3608 22.9829 21.5544 22.9135 21.7179 22.7967C21.8815 22.68 22.0085 22.5206 22.0846 22.3366C22.1608 22.1526 22.1829 21.9513 22.1487 21.7556L21.3689 17.2894L24.6732 14.1292C24.8185 13.99 24.921 13.8135 24.9691 13.6198C25.0172 13.4261 25.009 13.223 24.9453 13.0337C24.8817 12.8444 24.7651 12.6765 24.609 12.5491C24.4529 12.4217 24.2635 12.3399 24.0624 12.3131L19.5182 11.6611L17.4823 7.59491C17.3931 7.4164 17.2547 7.26605 17.0828 7.16089C16.911 7.05574 16.7126 7 16.5102 7C16.3077 7 16.1093 7.05574 15.9375 7.16089C15.7657 7.26605 15.6273 7.4164 15.538 7.59491L13.5021 11.6611L8.93758 12.3131C8.73648 12.3399 8.54708 12.4217 8.39098 12.5491C8.23487 12.6765 8.11835 12.8444 8.05468 13.0337C7.99101 13.223 7.98276 13.4261 8.03088 13.6198C8.07899 13.8135 8.18153 13.99 8.32681 14.1292L11.6311 17.2894L10.8513 21.7556C10.8171 21.9513 10.8393 22.1526 10.9154 22.3366C10.9915 22.5206 11.1185 22.68 11.2821 22.7967C11.4456 22.9135 11.6392 22.9829 11.8408 22.9972C12.0425 23.0115 12.2442 22.9701 12.4231 22.8776L16.5051 20.7695Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'فرایند پرداخت نامنظم',
    desc: 'مدیریت و جمع‌آوری پرداخت‌ها همیشه دردسره',
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M27.9999 16H23.2253C22.7235 16 22.2422 16.1993 21.8874 16.5542C21.5326 16.909 21.3333 17.3902 21.3333 17.892V19.4413C21.3333 19.9431 21.5326 20.4244 21.8874 20.7792C22.2422 21.134 22.7235 21.3333 23.2253 21.3333H27.9999"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.3333 28H6.66667C5.95942 28 5.28115 27.7191 4.78105 27.219C4.28095 26.7189 4 26.0406 4 25.3334V12C4 11.2928 4.28095 10.6145 4.78105 10.1144C5.28115 9.61433 5.95942 9.33337 6.66667 9.33337H25.3333C26.0406 9.33337 26.7189 9.61433 27.219 10.1144C27.719 10.6145 28 11.2928 28 12V25.3334C28 26.0406 27.719 26.7189 27.219 27.219C26.7189 27.7191 26.0406 28 25.3333 28Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'چالش در ارسال ویدیو و توضیحات',
    desc: 'واتس‌اپ، اینستا، تلگرام... ارسال توضیحات تکراری بار ها و بار ها',
    icon: (
      <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M25.8253 8.00004V24C25.8253 24.7073 25.5444 25.3856 25.0443 25.8857C24.5442 26.3858 23.8659 26.6667 23.1586 26.6667H9.50798C8.80073 26.6667 8.12245 26.3858 7.62236 25.8857C7.12226 25.3856 6.84131 24.7073 6.84131 24V8.00004C6.84131 7.2928 7.12226 6.61452 7.62236 6.11442C8.12245 5.61433 8.80073 5.33337 9.50798 5.33337H23.16C23.867 5.33373 24.5449 5.61483 25.0447 6.11489C25.5445 6.61495 25.8253 7.29303 25.8253 8.00004Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5333 13.1147L19.228 15.3001C19.3496 15.372 19.4504 15.4744 19.5204 15.5971C19.5904 15.7199 19.6272 15.8587 19.6272 16.0001C19.6272 16.1414 19.5904 16.2802 19.5204 16.403C19.4504 16.5257 19.3496 16.6281 19.228 16.7001L15.5333 18.8854C15.4099 18.9587 15.2692 18.998 15.1257 18.9992C14.9822 19.0005 14.8409 18.9636 14.7162 18.8925C14.5915 18.8214 14.4879 18.7184 14.416 18.5942C14.344 18.47 14.3063 18.3289 14.3066 18.1854V13.8147C14.3063 13.6712 14.344 13.5301 14.416 13.4059C14.4879 13.2817 14.5915 13.1788 14.7162 13.1076C14.8409 13.0365 14.9822 12.9996 15.1257 13.0009C15.2692 13.0021 15.4099 13.0414 15.5333 13.1147Z"
          stroke="white"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

const FEATURE_SLIDES = [
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Ffeature1%20%281%29_11zon.webp?versionId=',
    title: 'برنامه‌سازی هوشمند و سریع',
    desc: 'طراحی برنامه در کمتر از 5 دقیقه با بیش از 600 حرکت ورزشی',
  },
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Ffeature4%20%281%29_11zon.webp?versionId=',
    title: 'پیگیری تمرین به‌صورت خودکار',
    desc: 'داشبورد مربی برای بررسی عملکرد هر شاگرد ورزشی',
  },
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Ffeature2%20%281%29_11zon.webp?versionId=',
    title: 'تمرین با ساختار، ویدیو و نظم',
    desc: 'آموزش ویدیویی و متنی تمام حرکات برای شاگردان بیشتر',
  },
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Ffeature3%20%281%29_11zon.webp?versionId=',
    title: 'همه‌چیز یکجا، بدون سردرگمی',
    desc: 'مدیریت یکپارچه شاگردان و برنامه‌ها',
  },
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Ffeature5%20%281%29_11zon.webp?versionId=',
    title: 'مدیریت درآمد و وفادارسازی شاگرد',
    desc: 'وفادارسازی شاگردان و افزایش درآمد پایدار',
  },
  {
    img: 'https://chaarset.s3.ir-thr-at1.arvanstorage.ir/site-content%2Fchaarset.ir%2Ffeature_images%2Flandingcoach%20%281%29_11zon.webp?versionId=',
    title: 'ساخت برند شخصی متمایز',
    desc: 'ارتقا پرسونال برندینگ با وبسایت اختصاصی برای مربی',
  },
];

const WITHOUT_CHAARSET = [
  'نوشتن دستی و وقت‌گیر برنامه ها',
  'درآمد نامنظم، تاخیر در پرداخت، پیگیری های بی‌پاسخ',
  'از دست دادن شاگردان و ریزش مشتری',
  'دشواری و وقت گیر بودن آموزش به شاگرد',
  'نداشتن وبسایت و عقب موندن از رقابت',
  'کلی وقت میزاری و نتیجه دلخواهت و نمیگیری',
];

const WITH_CHAARSET = [
  'ارتقا برند با وبسایت اختصاصی مربی',
  'دریافت خودکار هزینه از شاگرد قبل از طراحی',
  'طراحی راحت با لیست کامل حرکات و جزییات دقیق',
  'ارسال ویدیوها و توضیحات خودکار',
  'ثبت و پیگیری پیشرفت هر شاگرد',
  'زمانت رو آزاد کن و با شاگردای بیشتری کار کن',
];

const SadIcon = () => (
  <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <path
      d="M15.5 2.90625C13.0092 2.90625 10.5743 3.64486 8.50329 5.02868C6.43226 6.4125 4.81809 8.37937 3.8649 10.6806C2.91171 12.9818 2.66231 15.514 3.14824 17.9569C3.63417 20.3999 4.83361 22.6439 6.59488 24.4051C8.35615 26.1664 10.6001 27.3658 13.0431 27.8518C15.486 28.3377 18.0182 28.0883 20.3194 27.1351C22.6206 26.1819 24.5875 24.5677 25.9713 22.4967C27.3551 20.4257 28.0938 17.9908 28.0938 15.5C28.0902 12.161 26.7623 8.95979 24.4012 6.59877C22.0402 4.23775 18.839 2.90978 15.5 2.90625ZM11.1406 11.625C11.428 11.625 11.709 11.7102 11.9479 11.8699C12.1869 12.0296 12.3732 12.2565 12.4831 12.522C12.5931 12.7876 12.6219 13.0797 12.5658 13.3616C12.5098 13.6435 12.3714 13.9024 12.1681 14.1056C11.9649 14.3089 11.706 14.4473 11.4241 14.5033C11.1422 14.5594 10.8501 14.5306 10.5845 14.4206C10.319 14.3107 10.0921 14.1244 9.9324 13.8854C9.77273 13.6465 9.68751 13.3655 9.68751 13.0781C9.68751 12.6927 9.8406 12.3231 10.1131 12.0506C10.3856 11.7781 10.7552 11.625 11.1406 11.625ZM20.8281 22.1505C20.6058 22.2787 20.3417 22.3135 20.0938 22.2472C19.8459 22.1809 19.6344 22.0189 19.5058 21.7969C18.6012 20.2336 17.1796 19.375 15.5 19.375C13.8204 19.375 12.3988 20.2348 11.4942 21.7969C11.4337 21.9126 11.3503 22.015 11.2492 22.0977C11.148 22.1804 11.0312 22.2418 10.9057 22.2782C10.7803 22.3146 10.6487 22.3253 10.519 22.3095C10.3893 22.2938 10.2641 22.2519 10.151 22.1866C10.0379 22.1212 9.93919 22.0336 9.8608 21.929C9.78241 21.8245 9.72598 21.7052 9.6949 21.5783C9.66381 21.4514 9.65872 21.3195 9.67992 21.1906C9.70113 21.0617 9.74819 20.9384 9.81829 20.8281C11.0643 18.6739 13.135 17.4375 15.5 17.4375C17.865 17.4375 19.9357 18.6727 21.1817 20.8281C21.31 21.0504 21.3447 21.3145 21.2785 21.5624C21.2122 21.8104 21.0502 22.0218 20.8281 22.1505ZM19.8594 14.5312C19.572 14.5312 19.291 14.446 19.0521 14.2864C18.8131 14.1267 18.6269 13.8997 18.5169 13.6342C18.4069 13.3687 18.3781 13.0765 18.4342 12.7946C18.4902 12.5128 18.6286 12.2538 18.8319 12.0506C19.0351 11.8474 19.294 11.709 19.5759 11.6529C19.8578 11.5969 20.1499 11.6256 20.4155 11.7356C20.681 11.8456 20.9079 12.0318 21.0676 12.2708C21.2273 12.5098 21.3125 12.7907 21.3125 13.0781C21.3125 13.4635 21.1594 13.8331 20.8869 14.1056C20.6144 14.3782 20.2448 14.5312 19.8594 14.5312Z"
      fill="#FF8A70"
    />
  </svg>
);

const HappyIcon = () => (
  <svg width="31" height="31" viewBox="0 0 31 31" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <path
      d="M15.5 2.90625C13.0092 2.90625 10.5743 3.64486 8.50329 5.02868C6.43226 6.4125 4.81809 8.37937 3.8649 10.6806C2.91171 12.9818 2.66231 15.514 3.14824 17.9569C3.63417 20.3999 4.83361 22.6439 6.59488 24.4051C8.35615 26.1664 10.6001 27.3658 13.0431 27.8518C15.486 28.3377 18.0182 28.0883 20.3194 27.1351C22.6206 26.1819 24.5875 24.5677 25.9713 22.4967C27.3551 20.4257 28.0938 17.9908 28.0938 15.5C28.0902 12.161 26.7623 8.95979 24.4012 6.59877C22.0402 4.23775 18.839 2.90978 15.5 2.90625ZM11.1406 11.625C11.428 11.625 11.709 11.7102 11.9479 11.8699C12.1869 12.0296 12.3732 12.2565 12.4831 12.522C12.5931 12.7876 12.6219 13.0797 12.5658 13.3616C12.5098 13.6435 12.3714 13.9024 12.1681 14.1056C11.9649 14.3089 11.706 14.4473 11.4241 14.5033C11.1422 14.5594 10.8501 14.5306 10.5845 14.4206C10.319 14.3107 10.0921 14.1244 9.9324 13.8854C9.77273 13.6465 9.68751 13.3655 9.68751 13.0781C9.68751 12.6927 9.8406 12.3231 10.1131 12.0506C10.3856 11.7781 10.7552 11.625 11.1406 11.625ZM21.1817 18.8906C19.9357 21.0449 17.865 22.2812 15.5 22.2812C13.135 22.2812 11.0643 21.0461 9.81829 18.8906C9.74819 18.7804 9.70113 18.6571 9.67992 18.5281C9.65872 18.3992 9.66381 18.2673 9.6949 18.1404C9.72598 18.0135 9.78241 17.8942 9.8608 17.7897C9.93919 17.6852 10.0379 17.5976 10.151 17.5322C10.2641 17.4668 10.3893 17.425 10.519 17.4092C10.6487 17.3935 10.7803 17.4041 10.9057 17.4405C11.0312 17.4769 11.148 17.5383 11.2492 17.6211C11.3503 17.7038 11.4337 17.8061 11.4942 17.9219C12.3988 19.4852 13.8204 20.3438 15.5 20.3438C17.1796 20.3438 18.6012 19.484 19.5058 17.9219C19.5663 17.8061 19.6497 17.7038 19.7508 17.6211C19.852 17.5383 19.9688 17.4769 20.0943 17.4405C20.2197 17.4041 20.3513 17.3935 20.481 17.4092C20.6107 17.425 20.7359 17.4668 20.849 17.5322C20.9621 17.5976 21.0608 17.6852 21.1392 17.7897C21.2176 17.8942 21.274 18.0135 21.3051 18.1404C21.3362 18.2673 21.3413 18.3992 21.3201 18.5281C21.2989 18.6571 21.2518 18.7804 21.1817 18.8906ZM19.8594 14.5312C19.572 14.5312 19.291 14.446 19.0521 14.2864C18.8131 14.1267 18.6269 13.8997 18.5169 13.6342C18.4069 13.3687 18.3781 13.0765 18.4342 12.7946C18.4902 12.5128 18.6286 12.2538 18.8319 12.0506C19.0351 11.8474 19.294 11.709 19.5759 11.6529C19.8578 11.5969 20.1499 11.6256 20.4155 11.7356C20.681 11.8456 20.9079 12.0318 21.0676 12.2708C21.2273 12.5098 21.3125 12.7907 21.3125 13.0781C21.3125 13.4635 21.1594 13.8331 20.8869 14.1056C20.6144 14.3782 20.2448 14.5312 19.8594 14.5312Z"
      fill="#9CCC50"
    />
  </svg>
);

export const LandingPage: React.FC = () => {
  const [coaches, setCoaches] = useState<CoachSummary[]>([]);
  const [openFaqOrder, setOpenFaqOrder] = useState<number | null>(null);
  const coachContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.title = 'چارست';
    fetchVerifiedCoaches().then(setCoaches);
  }, []);

  const scrollCoaches = (offset: number) => {
    coachContainerRef.current?.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const toggleFaq = (order: number) => {
    setOpenFaqOrder((prev) => (prev === order ? null : order));
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <ChaarsetHeader showPromoBanner={false} />

      <main id="main" className="flex flex-col bg-white gap-28 w-screen p-4 lg:p-0 mt-32">
        {/* Section 1: Hero */}
        <section className="section1 flex flex-col lg:flex-row lg:p-20 gap-10 items-center w-full">
          <div className="lg:w-1/2 flex flex-col gap-8">
            <h1 className="lg:text-5xl text-4xl font-bold leading-relaxed md:whitespace-pre-line">
              مربی‌گری بدون اتلاف وقت، با درآمد بیشتر
            </h1>
            <p className="text-[#3D3D42] leading-7 whitespace-pre-line md:text-lg text-base">
              از طراحی برنامه تا آموزش و ارتباط با شاگرد، همه‌چیز در یک اپ حرفه‌ای. چارسِت به مربی‌ها کمک می‌کنه با
              ساختار درست، درآمد پایدار بسازن.
            </p>
            <a href="#section8">
              <button className="bg-[#4282FF] text-white px-5 py-3 transition shadow-md rounded-full w-fit">
                دانلود اپلیکیشن
              </button>
            </a>
          </div>

          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <div className="relative w-full max-w-[468px] aspect-[468/538] justify-center">
              <img
                src="/static/img/Content1.png"
                alt="چارسِت"
                className="absolute z-10 left-1/2 top-1/2 object-contain -translate-x-1/2 -translate-y-1/2"
              />
              <img
                src="/static/img/Content.png"
                alt=""
                className="absolute z-20 left-[60%] top-[30%] w-auto"
                data-aos="fade-right"
              />
              <img
                src="/static/img/Card.png"
                alt=""
                className="absolute z-30 right-[60%] bottom-[10%]"
                data-aos="fade-left"
              />
            </div>
          </div>
        </section>

        {/* Section 2: Pain points */}
        <section className="section2 flex flex-col justify-center lg:px-20 gap-10">
          <p className="text-3xl text-black font-bold text-center">حتما اینا رو تجربه کردی...</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-2 justify-center items-center border border-gray-300 p-6 rounded-2xl"
                data-aos="fade-up"
              >
                <div className="p-4 bg-[#E7596C] rounded-xl shadow-2xl shadow-[#E7596C]/50 mb-3">
                  {item.icon}
                </div>
                <p className="text-2xl font-bold text-center">{item.title}</p>
                <p className="text-gray-500 text-center">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 3: How Chaarset solves problems (Slider) */}
        <section
          id="section3"
          className="section3 flex flex-col gap-10 items-center justify-center bg-white px-5 scroll-mt-32 w-[90%]"
        >
          <p className="text-3xl text-black font-bold text-center">چارسِت چطوری دردسرها رو برات حل می‌کنه؟</p>

          <div className="swiper-container mySwiperVertical rounded-2xl shadow-sm p-5 w-full">
            <Swiper
              modules={[Autoplay]}
              loop={true}
              speed={1200}
              autoplay={{ delay: 1000, disableOnInteraction: true }}
              spaceBetween={10}
              slidesPerView={1}
              className="w-full"
            >
              {FEATURE_SLIDES.map((slide, idx) => (
                <SwiperSlide key={idx}>
                  <div className="flex lg:flex-row flex-col items-center justify-between lg:gap-14 gap-5 max-w-[61rem] lg:h-full mx-auto">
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

        {/* Section 4: With vs Without Chaarset */}
        <section id="section4" className="section4 flex flex-col justify-center lg:px-20 gap-10 scroll-mt-32">
          <p className="text-3xl text-black font-bold text-center">چارسِت چطوری دردسرها رو برات حل می‌کنه؟</p>

          <div className="flex lg:flex-row flex-col gap-10 w-full justify-center items-center">
            <div className="bg-[#F2F2F2] text-[#262626] flex flex-col items-center md:min-w-[28rem] rounded-3xl p-5 gap-3">
              <p className="text-2xl text-center text-[#1F1F1F]">بدون چارسِت</p>
              {WITHOUT_CHAARSET.map((text, idx) => (
                <div key={idx} className="flex flex-row gap-3 p-2 px-3 w-full bg-white rounded-full items-center">
                  <SadIcon />
                  <p>{text}</p>
                </div>
              ))}
            </div>

            <div className="bg-[#0A0A0A] text-white flex flex-col items-center md:min-w-[28rem] rounded-3xl p-5 gap-3">
              <p className="text-2xl text-center">با چارسِت</p>
              {WITH_CHAARSET.map((text, idx) => (
                <div
                  key={idx}
                  className="flex flex-row gap-3 p-2 px-3 w-full bg-white bg-opacity-10 rounded-full items-center"
                >
                  <HappyIcon />
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 5: Testimonials */}
        <section className="section5 py-16 bg-white">
          <div className="text-center mb-10" id="section5">
            <h2 className="text-3xl font-bold text-gray-800">چرا مربیان حرفه‌ای چارسِت رو انتخاب کردند؟</h2>
          </div>
          <TestimonialsSlider />
        </section>

        {/* Section 6: Real Stats */}
        <section id="section6" className="section6 flex flex-col gap-10 scroll-mt-32">
          <p className="text-center font-bold text-black text-3xl">آمار واقعی از مربیان چارسِت</p>
          <div className="flex md:flex-row flex-col justify-center items-center gap-5" data-aos="fade-up">
            <div className="flex flex-col justify-between px-10 p-6 bg-[#F8F9FA] rounded-2xl text-center max-w-80 h-40 border-[0.01rem] border-[#EDEFF3]">
              <p className="text-5xl font-bold text-black">۱۰۰٪</p>
              <p className="text-[#353535]">مربیانی که یک بار با چارست کار کردن، مجددا از چارست استفاده کردن</p>
            </div>
            <div className="flex flex-col justify-between px-10 p-6 rounded-2xl text-center w-80 max-w-80 text-white h-40 bg-gradient-to-b to-[#262626] from-[#565656]">
              <p className="text-5xl font-bold">۶۰٪</p>
              <p>مربیان بعد از فروش از طریق وبسایت، شاگرد های جدید جذب کردن</p>
            </div>
            <div className="flex flex-col justify-between px-10 p-6 bg-[#F8F9FA] rounded-2xl text-center max-w-80 h-40 border-[0.01rem] border-[#EDEFF3]">
              <p className="text-5xl font-bold text-black">۹۰٪</p>
              <p className="text-[#353535]">ورزشکاران گفتن بهترین برنامه تمرینیشون رو از طریق سیستم چارسِت گرفتن</p>
            </div>
          </div>
        </section>

        {/* Section Coach Slider */}
        <section id="section-coach-slider" className="section-coach-slider py-16 bg-white md:px-20 px-4">
          <p className="text-center font-bold text-3xl mb-10">مربیانی که به چارسِت اعتماد کردند</p>

          <div className="relative">
            <button
              onClick={() => scrollCoaches(-292)}
              className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow-lg w-10 h-10 rounded-full items-center justify-center z-20"
              aria-label="قبلی"
            >
              ›
            </button>

            <button
              onClick={() => scrollCoaches(292)}
              className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 bg-white border border-gray-200 shadow-lg w-10 h-10 rounded-full items-center justify-center z-20"
              aria-label="بعدی"
            >
              ‹
            </button>

            <div
              ref={coachContainerRef}
              className="flex gap-8 overflow-x-auto no-scrollbar px-2 py-4 scroll-smooth"
            >
              {coaches.map((coach) => (
                <div
                  key={coach.coachSlug}
                  className="min-w-[240px] bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100"
                >
                  <div className="aspect-square w-full overflow-hidden bg-white">
                    <img
                      src={coach.imageProfile}
                      alt={`${coach.firstName} ${coach.lastName}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3">
                    <Link
                      to={`/coach/${coach.coachSlug}/`}
                      className="block w-full text-center py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-sm"
                    >
                      {coach.firstName} {coach.lastName}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 7: Timeline */}
        <section id="section7" className="section7 py-16 bg-white md:px-20 px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl font-bold text-gray-800">
              در کمتر از چند دقیقه می‌تونی درآمد مربی‌گریتو به سطح جدیدی برسونی
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto" data-aos="fade-up">
            <div className="absolute md:left-1/2 left-0 top-0 h-full w-[0.15rem] bg-blue-500 transform -translate-x-1/2"></div>

            <div className="flex flex-col gap-2">
              {/* Step 1 */}
              <div className="relative flex items-center justify-center">
                <div className="absolute md:left-1/2 left-0 top-[100%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-5 h-5 rounded-full bg-blue-500 border-4 border-white"></div>
                </div>
                <div className="w-1/2 hidden md:block"></div>
                <div className="w-full md:w-1/2 px-6">
                  <div className="bg-white shadow-lg rounded-2xl p-10 md:max-w-[300px] text-center flex flex-col justify-center">
                    <div className="flex justify-center mb-9">
                      <div className="border border-gray-200 p-6 rounded-3xl">
                        <div className="w-[106px] h-[106px] rounded-2xl bg-[#4282FF] flex items-center justify-center">
                          <svg width="50" height="50" viewBox="0 0 106 106" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M31.3333 72.4999C31.3331 69.1639 32.2955 65.8988 34.1052 63.0963C35.9148 60.2938 38.4947 58.0731 41.5352 56.7006C44.5758 55.3281 47.9478 54.8622 51.2466 55.3587C54.5454 55.8552 57.6308 57.2932 60.1326 59.4999M68.1666 61.6667V74.6667M74.6666 68.1667H61.6666M59.4999 44.3333C59.4999 50.3164 54.6497 55.1667 48.6666 55.1667C42.6835 55.1667 37.8333 50.3164 37.8333 44.3333C37.8333 38.3502 42.6835 33.5 48.6666 33.5C54.6497 33.5 59.4999 38.3502 59.4999 44.3333Z"
                              stroke="white"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-bold mb-4">‌نصب اپلیکیشن</h3>
                    <p className="text-gray-600 text-sm">
                      از طریق این لینک اپلیکیشن رو نصب کن و بعنوان مربی وارد شو
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative flex items-center" data-aos="fade-up">
                <div className="absolute md:left-1/2 left-0 top-[100%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-5 h-5 rounded-full bg-blue-500 border-4 border-white"></div>
                </div>
                <div className="w-full md:w-1/2 md:pr-6 pl-6">
                  <div className="bg-white shadow-lg rounded-2xl p-10 md:max-w-[300px] text-center flex flex-col justify-center">
                    <div className="flex justify-center mb-9">
                      <div className="border border-gray-200 p-6 rounded-3xl">
                        <div className="w-[106px] h-[106px] rounded-2xl bg-[#4282FF] flex items-center justify-center">
                          <svg width="56" height="56" viewBox="0 0 106 106" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M52.3506 39.9658V42.569M52.3506 65.9972V63.394M58.8191 47.4255C58.7405 46.1112 58.1964 44.878 57.2972 43.9761C56.3979 43.0742 55.2109 42.5711 53.9768 42.5689H50.414C49.2991 42.5668 48.2221 43.0004 47.3862 43.7877C46.5503 44.575 46.0133 45.6616 45.8767 46.8425C45.7401 48.0233 46.0132 49.2166 46.6445 50.1973C47.2758 51.1779 48.2217 51.878 49.3036 52.1655L55.3967 53.7973C56.4786 54.0848 57.4245 54.7849 58.0558 55.7656C58.6871 56.7462 58.9602 57.9396 58.8236 59.1204C58.687 60.3012 58.15 61.3878 57.3141 62.1751C56.4782 62.9624 55.4012 63.396 54.2863 63.394H50.7235C49.4875 63.3916 48.2987 62.887 47.3987 61.9829C46.4988 61.0787 45.9553 59.8428 45.8786 58.5263"
                              stroke="white"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-bold mb-4">تعریف پلن ها و قیمت‌گذاری</h3>
                    <p className="text-gray-600 text-sm">پلن هایی که میفروشی رو در عرض یک دقیقه قیمت‌گذاری کن</p>
                  </div>
                </div>
                <div className="w-1/2 hidden md:block"></div>
              </div>

              {/* Step 3 */}
              <div className="relative flex items-center justify-center" data-aos="fade-up">
                <div className="absolute md:left-1/2 left-0 top-[100%] transform -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="w-5 h-5 rounded-full bg-blue-500 border-4 border-white"></div>
                </div>
                <div className="w-1/2 hidden md:block"></div>
                <div className="w-full md:w-1/2 px-6">
                  <div className="bg-white shadow-lg rounded-2xl p-10 md:max-w-[300px] text-center flex flex-col justify-center">
                    <div className="flex justify-center mb-9">
                      <div className="border border-gray-200 p-6 rounded-3xl">
                        <div className="w-[106px] h-[106px] rounded-2xl bg-[#4282FF] flex items-center justify-center">
                          <svg width="56" height="56" viewBox="0 0 106 106" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M73.5426 48.4434V68.0989C73.5629 69.3451 73.0874 70.5483 72.2207 71.444C71.354 72.3396 70.167 72.8544 68.9208 72.875H35.4143C34.1686 72.8544 32.9819 72.34 32.1153 71.4448C31.2487 70.5497 30.7729 69.347 30.7926 68.1012V39.6488C30.7729 38.403 31.2487 37.2003 32.1153 36.3052C32.9819 35.41 34.1686 34.8956 35.4143 34.875H48.1301M66.5642 31.3243C67.3437 30.5448 68.3999 30.1069 69.4546 30.126C70.5231 30.126 71.5649 30.5567 72.345 31.3243C73.1249 32.1042 73.5433 33.1462 73.5433 34.2147C73.5433 35.2832 73.1249 36.3251 72.345 37.105L58.6317 50.8064C58.1866 51.2504 57.5837 51.4998 56.955 51.4999H52.167V46.7143C52.1671 46.0845 52.4174 45.4805 52.8629 45.0352L66.5642 31.3243Z"
                              stroke="white"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-bold mb-4">طراحی وبسایتت توسط تیم چارسِت</h3>
                    <p className="text-gray-600 text-sm">
                      تیم پشتیبانی چارسِت سایتت رو بصورت رایگان آماده میکنه و هیچ هزینه ای پرداخت نمیکنی
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative flex items-center" data-aos="fade-up">
                <div className="w-full md:w-1/2 px-6">
                  <div className="bg-white shadow-lg rounded-2xl p-10 md:max-w-[300px] text-center flex flex-col justify-center">
                    <div className="flex justify-center mb-9">
                      <div className="border border-gray-200 p-6 rounded-3xl">
                        <div className="w-[106px] h-[106px] rounded-2xl bg-[#4282FF] flex items-center justify-center">
                          <svg width="56" height="56" viewBox="0 0 106 106" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path
                              d="M62.3333 73.9998L60 64.6665M43.6667 73.9998L46.0001 64.6665M69.1583 64.6667H36.8417C34.1646 64.6667 32 62.5021 32 59.825V36.8417C32 34.1646 34.1646 32 36.8417 32H69.156C71.8331 32 74 34.1646 74 36.8417V59.8227C74 62.4998 71.8354 64.6667 69.1583 64.6667ZM42.5 55.3334V48.9634M49.5 55.3335V41.3335M56.5 55.3336V47.5869M63.5 55.3329V42.6162"
                              stroke="white"
                              strokeWidth="5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                    <h3 className="font-bold mb-4">شاهد رشد کسب و کارت باش!</h3>
                    <p className="text-gray-600 text-sm">تبریک میگم! به جمع مربیان چارسِت خوش اومدی</p>
                  </div>
                </div>
                <div className="w-1/2 hidden md:block"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 8: Download */}
        <section id="section8" className="w-full flex flex-col items-center justify-center px-6 py-20 lg:py-28 bg-[#F7F9FC]">
          <div className="max-w-3xl text-center flex flex-col items-center gap-6">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-relaxed">
              چارست همیشه و همه جا همراهته
            </h2>
            <p className="text-[#3D3D42] leading-8 text-base md:text-lg max-w-2xl">
              چه مربی هستی چه ورزشکار، اینجا به هدفت نزدیک میشی!
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-6">
              <a
                href="https://cafebazaar.ir/app/com.chaarset.chaarset"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#4282FF] text-white px-10 py-4 rounded-full shadow-md hover:shadow-lg transition duration-300 w-full sm:w-[220px] text-center text-lg font-semibold"
              >
                دانلود از بازار
              </a>
              <a
                href="https://app.chaarset.ir/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-[#4282FF] border-2 border-[#4282FF] px-10 py-4 rounded-full hover:bg-[#4282FF] hover:text-white transition duration-300 w-full sm:w-[220px] text-center text-lg font-semibold"
              >
                استفاده از نسخه وب
              </a>
            </div>
          </div>
        </section>

        {/* Section 9: FAQs */}
        <section id="section9" className="section9 lg:px-20 flex flex-col gap-10 scroll-mt-32">
          <h2 className="text-3xl font-bold text-center">سوالات متداول</h2>
          <div className="flex flex-col gap-5">
            {DEFAULT_FAQS.map((faq) => {
              const isOpen = openFaqOrder === faq.order;
              return (
                <div
                  key={faq.order}
                  className={`border lg:p-6 p-3 transition-colors duration-300 rounded-3xl ${
                    isOpen ? 'bg-gray-100 text-black' : ''
                  }`}
                >
                  <button
                    className="w-full text-right text-lg md:text-xl font-semibold flex justify-between items-center"
                    onClick={() => toggleFaq(faq.order)}
                  >
                    {faq.question}
                    <span className="transition-transform duration-300">
                      <svg
                        className={`w-6 h-6 transform transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        viewBox="0 0 24 25"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M20.031 10.031L12.531 17.531C12.4614 17.6008 12.3787 17.6561 12.2876 17.6938C12.1966 17.7316 12.099 17.751 12.0004 17.751C11.9019 17.751 11.8043 17.7316 11.7132 17.6938C11.6222 17.6561 11.5394 17.6008 11.4698 17.531L3.96979 10.031C3.82906 9.89031 3.75 9.69944 3.75 9.50042C3.75 9.30139 3.82906 9.11052 3.96979 8.96979C4.11052 8.82906 4.30139 8.75 4.50042 8.75C4.69944 8.75 4.89031 8.82906 5.03104 8.96979L12.0004 15.9401L18.9698 8.96979C19.0395 8.90011 19.1222 8.84483 19.2132 8.80712C19.3043 8.76941 19.4019 8.75 19.5004 8.75C19.599 8.75 19.6965 8.76941 19.7876 8.80712C19.8786 8.84483 19.9614 8.90011 20.031 8.96979C20.1007 9.03947 20.156 9.1222 20.1937 9.21324C20.2314 9.30429 20.2508 9.40187 20.2508 9.50042C20.2508 9.59896 20.2314 9.69654 20.1937 9.78759C20.156 9.87863 20.1007 9.96136 20.031 10.031Z"
                          fill="#0C0C13"
                        />
                      </svg>
                    </span>
                  </button>
                  {isOpen && <div className="text-gray-600 mt-2">{faq.answer}</div>}
                </div>
              );
            })}
          </div>
        </section>
      </main>

      <ChaarsetFooter />
    </div>
  );
};
