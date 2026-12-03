import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CoachHeader } from '../components/CoachHeader';
import { CoachFooter } from '../components/CoachFooter';
import { ChaarsetDesktopLogo } from '../components/ChaarsetLogo';
import { fetchCoachDetail } from '../services/api';
import type { CoachDetail } from '../types';

export const CoachDownloadPage: React.FC = () => {
  const { slug = '' } = useParams<{ slug: string }>();
  const [coach, setCoach] = useState<CoachDetail | null>(null);

  useEffect(() => {
    document.title = 'دانلود برنامه';
    fetchCoachDetail(slug).then(setCoach);
  }, [slug]);

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <CoachHeader fullName={coach?.fullName || 'مربی چارسِت'} slug={slug} />

      <main className="flex flex-col bg-white md:gap-28 gap-10 w-screen p-4 lg:p-0 flex-1">
        <section className="section1 flex flex-col justify-center items-center lg:pt-40 pt-20 gap-10">
          <ChaarsetDesktopLogo className="" width={215} height={70} />
          <p className="lg:text-4xl text-2xl text-center font-bold">دستیار بدنسازی ورزشکار و مربی</p>
          <div className="flex md:flex-row flex-col gap-6">
            <a
              href="https://app.chaarset.ir/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-4 rounded-2xl text-center border border-gray-800 bg-neutral-200 flex flex-row gap-1.5"
            >
              دانلود اپلیکیشن (نسخه وب)
            </a>
          </div>
          <div className="pt-10 w-full md:w-1/2 mx-auto">
            <img
              src="https://charsets.storage.c2.liara.space/site-content/chaarset.ir/donwloadimage.webp"
              alt="دانلود اپلیکیشن چارسِت"
            />
          </div>
        </section>

        <CoachFooter
          fullName={coach?.fullName || 'مربی چارسِت'}
          slogan={coach?.slogan || ''}
          slug={slug}
          socialMediaLinks={coach?.socialMediaLinks}
        />
      </main>
    </div>
  );
};
