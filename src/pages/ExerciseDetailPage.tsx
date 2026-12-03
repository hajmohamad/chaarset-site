import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';
import { fetchAllExercises } from '../services/api';
import type { ExerciseRaw } from '../types';
import { CATEGORY_MAP, EQUIPMENT_MAP, LEVEL_MAP, TYPE_MAP } from '../utils/exerciseLabels';

export const ExerciseDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [exercise, setExercise] = useState<ExerciseRaw | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    fetchAllExercises()
      .then((list) => {
        const decodedSlug = decodeURIComponent(slug || '');
        const found = list.find((ex) => ex.Slug === decodedSlug || ex.Slug === slug) || null;
        setExercise(found);
        if (found) {
          document.title = `حرکت: ${found.PersianName} - چارسِت`;
        } else {
          document.title = 'حرکت یافت نشد - چارسِت';
        }
      })
      .finally(() => setLoading(false));
  }, [slug]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (loading) {
    return (
      <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
        <ChaarsetHeader />
        <main className="max-w-6xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full text-center text-gray-500">
          در حال بارگذاری...
        </main>
        <ChaarsetFooter />
      </div>
    );
  }

  if (!exercise) {
    return (
      <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
        <ChaarsetHeader />
        <main className="max-w-6xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full text-center text-gray-600">
          <h1 className="text-2xl font-bold mb-2">تمرین مورد نظر یافت نشد.</h1>
        </main>
        <ChaarsetFooter />
      </div>
    );
  }

  const category = CATEGORY_MAP[exercise.BaseCategory] ?? '';
  const equipment = EQUIPMENT_MAP[exercise.Equipment] ?? '';
  const level = LEVEL_MAP[exercise.ExerciseLevel] ?? '';
  const type = TYPE_MAP[exercise.ExerciseType] ?? '';
  const met = Number(exercise.Met || 0);
  const metWidth = Math.min(100, Math.max(0, Math.round(met) * 10));
  const descriptionLines = (exercise.Description || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-white">
      <ChaarsetHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full">
        <section className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-gray-50 rounded-2xl overflow-hidden shadow-sm">
            <div className="relative pb-[56.25%]">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="absolute inset-0 w-full h-full object-cover bg-black"
                poster={exercise.ImageLink}
                onContextMenu={(e) => e.preventDefault()}
              >
                <source src={exercise.VideoLink} type="video/mp4" />
                مرورگر شما از ویدیو پشتیبانی نمی‌کند.
              </video>
            </div>

            <div className="p-6 md:p-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">{exercise.PersianName}</h1>
              <p className="text-sm text-gray-600">
                عضله هدف: {category} • تجهیزات: {equipment} • سطح: {level} • نوع تمرین: {type}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  onClick={handleCopyLink}
                  className={`px-4 py-2 text-white rounded-2xl shadow transition ${
                    copied ? 'bg-green-600' : 'bg-blue-600 hover:bg-blue-700'
                  }`}
                >
                  {copied ? 'کپی شد' : 'کپی لینک'}
                </button>
              </div>
            </div>
          </div>

          <aside className="space-y-4 self-start">
            <div
              className="relative overflow-hidden rounded-2xl p-6 text-sm shadow-lg border"
              style={{
                background: 'linear-gradient(135deg, #EEF6FF 0%, #FFFFFF 55%, #EEF2FF 100%)',
                borderColor: '#D8E7FF',
              }}
            >
              <div
                className="absolute -top-8 -left-8 w-28 h-28 rounded-full"
                style={{ background: 'rgba(59,130,246,.18)', filter: 'blur(40px)' }}
              ></div>
              <div
                className="absolute -bottom-8 -right-8 w-32 h-32 rounded-full"
                style={{ background: 'rgba(99,102,241,.18)', filter: 'blur(40px)' }}
              ></div>

              <div className="relative z-10">
                <p className="font-bold text-base mb-1 text-[#111827]">دریافت اپلیکیشن چارسِت</p>
                <p className="mb-4 text-[#6B7280]">تجربه کامل‌تر تمرین‌ها را در اپلیکیشن داشته باشید.</p>

                <div className="flex gap-3">
                  <a
                    href="https://cafebazaar.ir/app/com.chaarset.chaarset"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 rounded-xl text-center font-semibold text-white transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background: 'linear-gradient(135deg,#10B981,#059669)',
                      boxShadow: '0 8px 20px rgba(5,150,105,.25)',
                    }}
                  >
                    دانلود از بازار
                  </a>

                  <a
                    href="https://app.chaarset.ir/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-3 rounded-xl text-center font-semibold text-white transition-transform duration-200 hover:scale-[1.02]"
                    style={{
                      background: 'linear-gradient(135deg,#374151,#111827)',
                      boxShadow: '0 8px 20px rgba(17,24,39,.25)',
                    }}
                  >
                    نسخه وب (iOS)
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 shadow border border-gray-100">
              <h3 className="text-lg font-bold mb-4">اطلاعات حرکت</h3>
              <table className="w-full text-sm text-gray-700">
                <tbody>
                  <tr className="border-b">
                    <td className="py-2 text-gray-500">عضلهٔ هدف</td>
                    <td className="py-2 font-semibold text-right">{category}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 text-gray-500">تجهیزات</td>
                    <td className="py-2 font-semibold text-right">{equipment}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 text-gray-500">سطح</td>
                    <td className="py-2 font-semibold text-right">{level}</td>
                  </tr>
                  <tr>
                    <td className="py-2 text-gray-500">نوع تمرین</td>
                    <td className="py-2 font-semibold text-right">{type}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="bg-[#F8F9FA] rounded-2xl p-4 border border-[#EDEFF3] text-sm">
              <p className="font-semibold mb-2">مصرف انرژی (MET)</p>
              <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-2">
                <div
                  className="h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-600"
                  style={{ width: `${metWidth}%` }}
                ></div>
              </div>
              <p className="text-gray-600 text-sm">
                بر اساس مقایسه با بیش از 500 حرکت رایج بدنسازی توسط هوش مصنوعی
              </p>
            </div>
          </aside>
        </section>

        <section className="mt-12 grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow border border-gray-100">
            <h2 className="text-2xl font-bold mb-4">نحوه اجرا (گام به گام)</h2>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 leading-relaxed">
              {descriptionLines.map((line, i) => (
                <li key={i}>{line}</li>
              ))}
            </ol>
          </div>
        </section>
      </main>

      <div className="p-4">
        <ChaarsetFooter />
      </div>
    </div>
  );
};
