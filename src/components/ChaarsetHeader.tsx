import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChaarsetDesktopLogo, ChaarsetMobileLogo } from './ChaarsetLogo';

interface ChaarsetHeaderProps {
  showPromoBanner?: boolean;
}

export const ChaarsetHeader: React.FC<ChaarsetHeaderProps> = ({
  showPromoBanner = false,
}) => {
  const [bannerVisible, setBannerVisible] = useState(showPromoBanner);
  const [bannerFading, setBannerFading] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCloseBanner = () => {
    setBannerFading(true);
    setTimeout(() => {
      setBannerVisible(false);
    }, 400);
  };

  return (
    <header className="flex flex-col fixed w-full z-50 top-0 left-0">
      {bannerVisible && (
        <div
          className={`w-full bg-gray-300 h-16 flex flex-row items-center justify-center relative transition-opacity duration-400 ${
            bannerFading ? 'opacity-0' : 'opacity-100'
          }`}
        >
          <div className="text-center flex flex-row md:text-base text-xs">
            <Link to="/fitness-income-ideas" className="font-bold flex flex-row gap-2">
              <svg
                width="19"
                height="19"
                viewBox="0 0 19 19"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M11.4 17.1L10.07 15.77L15.39 10.45H0V8.55H15.39L10.07 3.23L11.4 1.9L19 9.5L11.4 17.1Z"
                  fill="black"
                />
              </svg>
              دانلود رایگان
            </Link>
            : +300 ایده کسب درآمد از طریق تناسب اندام
          </div>
          <img
            src="https://charsets.storage.c2.liara.space/freepik_27890218%201.png"
            alt=""
            className="h-12 object-contain"
          />
          <button
            onClick={handleCloseBanner}
            aria-label="بستن بنر"
            className="absolute right-4 text-gray-700 hover:text-red-500 text-2xl leading-none"
          >
            &times;
          </button>
        </div>
      )}

      <div
        className={`bg-white md:bg-opacity-50 md:backdrop-blur-lg shadow-sm flex flex-col w-full px-4 lg:px-20 py-5 z-50 ${
          bannerVisible ? 'top-16' : 'top-0'
        }`}
      >
        <div className="flex flex-row justify-between w-full">
          <div className="flex items-center">
            <Link to="/" aria-label="صفحه اصلی چارست">
              <ChaarsetDesktopLogo />
            </Link>
          </div>
          <div className="hidden md:flex md:flex-row gap-10 text-black items-center justify-center text-base">
            <Link to="/" className="hover:text-blue-500">
              صفحه اصلی
            </Link>
            <Link to="/coaches" className="hover:text-blue-500">
              مشتریان ما
            </Link>
            <a href="/#section8" className="hover:text-blue-500">
              دانلود اپلیکیشن
            </a>
            <Link to="/exercises" className="hover:text-blue-500">
              بانک حرکات بدنسازی
            </Link>
          </div>
          <div className="content-center hidden md:flex md:flex-row gap-10 text-black items-center justify-center text-base">
            <a href="/#section8">
              <button className="bg-[#4282FF] text-white px-6 py-3 transition md:block shadow-md rounded-full hover:scale-105">
                دانلود اپلیکیشن
              </button>
            </a>
          </div>
        </div>
      </div>

      {/* Mobile top bar */}
      <div
        className="flex flex-row justify-between w-full md:hidden fixed left-0 z-50 p-5 bg-white shadow-sm"
        style={{ top: bannerVisible ? '4rem' : '0' }}
      >
        <Link to="/" aria-label="صفحه اصلی چارست">
          <ChaarsetMobileLogo />
        </Link>
        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden block"
          aria-label="باز کردن منو"
        >
          <svg
            width="24"
            height="25"
            viewBox="0 0 24 25"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 6.68H21M3 12.68H21M3 18.68H21"
              stroke="black"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 w-full justify-center items-center z-50 md:hidden">
          <div className="bg-white rounded-lg w-full px-4 py-5 shadow-lg">
            <div className="flex justify-between items-center mb-4">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <ChaarsetMobileLogo />
              </Link>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-bold"
                aria-label="بستن منو"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M18 6L6 18M6 6L18 18"
                    stroke="black"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
            <div className="flex flex-col items-center gap-5 text-base text-black">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                صفحه اصلی
              </Link>
              <Link
                to="/coaches"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                مشتریان ما
              </Link>
              <a
                href="/#section8"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                دانلود اپلیکیشن
              </a>
              <Link
                to="/exercises"
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                بانک حرکات بدنسازی
              </Link>
              <div className="content-center w-full">
                <a href="/#section8" onClick={() => setMobileMenuOpen(false)}>
                  <button className="bg-[#4282FF] text-white px-6 py-3 transition md:block shadow-md rounded-full w-full">
                    دانلود اپلیکیشن
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
