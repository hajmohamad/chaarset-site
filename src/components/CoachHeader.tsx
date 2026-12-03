import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChaarsetSquareIcon } from './ChaarsetLogo';

interface CoachHeaderProps {
  fullName: string;
  slug: string;
}

export const CoachHeader: React.FC<CoachHeaderProps> = ({ fullName, slug }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white md:bg-opacity-50 md:backdrop-blur-lg shadow-sm flex flex-row justify-between w-full px-4 lg:px-20 py-5 relative md:fixed top-0 left-0 z-50">
      <div className="flex items-center">
        <Link to={`/coach/${slug}/`} className="flex items-center">
          <ChaarsetSquareIcon />
          <span className="text-xl font-bold text-[#4282FF] mr-2 coachName">{fullName}</span>
        </Link>
      </div>

      <div className="hidden md:flex md:flex-row gap-10 text-black items-center justify-center text-base">
        <a href={`/coach/${slug}/#services`} className="hover:text-blue-500">
          برنامه ها
        </a>
        <a href={`/coach/${slug}/#section_chaarset_slider`} className="hover:text-blue-500">
          امکانات
        </a>
        <Link to={`/coach/${slug}/download/`} className="hover:text-blue-500">
          دانلود اپلیکیشن
        </Link>
      </div>

      <div className="content-center hidden md:flex md:flex-row gap-10 text-black items-center justify-center text-base">
        <a href={`/coach/${slug}/#services`}>
          <button className="bg-[#4282FF] text-white px-6 py-3 transition md:block shadow-md rounded-full hover:scale-105">
            مشاهده برنامه‌ها
          </button>
        </a>
      </div>

      {/* Mobile Top Bar */}
      <div className="flex flex-row justify-between items-center w-full md:hidden fixed top-0 left-0 z-50 p-5 bg-white shadow-sm">
        <div className="flex items-center">
          <Link to={`/coach/${slug}/`} className="flex items-center">
            <ChaarsetSquareIcon />
            <span className="text-xl font-bold text-[#4282FF] mr-2 pr-2 coachName">{fullName}</span>
          </Link>
        </div>

        <button
          onClick={() => setMobileMenuOpen(true)}
          className="md:hidden block"
          aria-label="باز کردن منو"
        >
          <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <div className="flex items-center">
                <Link
                  to={`/coach/${slug}/`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center"
                >
                  <ChaarsetSquareIcon />
                  <span className="text-xl font-bold text-[#4282FF] mr-2 pr-2 coachName">{fullName}</span>
                </Link>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="text-xl font-bold"
                aria-label="بستن منو"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
              <a
                href={`/coach/${slug}/#services`}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                برنامه ها
              </a>
              <a
                href={`/coach/${slug}/#section_chaarset_slider`}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                امکانات
              </a>
              <Link
                to={`/coach/${slug}/download/`}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-blue-500"
              >
                دانلود اپلیکیشن
              </Link>
              <div className="content-center w-full">
                <a
                  href={`/coach/${slug}/#services`}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <button className="bg-[#4282FF] text-white px-6 py-3 transition md:block shadow-md rounded-full w-full">
                    مشاهده برنامه‌ها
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
