import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';
import { fetchVerifiedCoaches } from '../services/api';
import type { CoachSummary } from '../types';

export const CoachListPage: React.FC = () => {
  const [coaches, setCoaches] = useState<CoachSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.title = 'لیست مربی‌ها - چارسِت';
    fetchVerifiedCoaches()
      .then(setCoaches)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-gray-50">
      <ChaarsetHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full">
        <h2 className="text-2xl font-bold mb-6">لیست مربی‌ها</h2>

        {loading ? (
          <div className="text-center py-12 text-gray-500">در حال بارگذاری مربی‌ها...</div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {coaches.length > 0 ? (
              coaches.map((coach) => (
                <div
                  key={coach.coachSlug}
                  className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden border border-gray-100 flex flex-col"
                >
                  <div className="p-2">
                    <div className="h-72 rounded-xl overflow-hidden bg-gray-200">
                      <img
                        src={coach.imageProfile}
                        alt={`${coach.firstName} ${coach.lastName}`}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col justify-between p-5 text-center flex-grow">
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 mb-2">
                        {coach.firstName} {coach.lastName}
                      </h3>
                    </div>

                    <Link
                      to={`/coach/${coach.coachSlug}/`}
                      className="mt-4 block w-full text-center py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-sm"
                    >
                      مشاهده پروفایل
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="col-span-4 text-center text-gray-500">هیچ مربی‌ای یافت نشد</p>
            )}
          </div>
        )}
      </main>

      <div className="mt-12">
        <ChaarsetFooter />
      </div>
    </div>
  );
};
