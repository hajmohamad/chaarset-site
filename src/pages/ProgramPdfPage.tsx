import React, {useCallback, useEffect, useRef, useState} from 'react';
import {Link, useParams} from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import {fetchWorkoutProgramPdfData} from '../services/api';
import type {WorkoutProgramPdfData} from '../types';

export const ProgramPdfPage: React.FC = () => {
  const {wpkey = ''} = useParams<{ wpkey: string }>();
  const [data, setData] = useState<WorkoutProgramPdfData | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const pdfRef = useRef<HTMLDivElement>(null);
  const autoDownloadedRef = useRef(false);

  const generatePdf = useCallback(async (programTitle: string) => {
    const element = pdfRef.current;
    if (!element) return;

    setDownloading(true);
    const captureWidth = 740;
    const previousWidth = element.style.width;
    const previousMaxWidth = element.style.maxWidth;

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const options = {
        margin: [8, 6, 10, 6] as [number, number, number, number],
        filename: `${(programTitle || 'workout-plan').trim()}.pdf`,
        image: {type: 'jpeg' as const, quality: 0.98},
        html2canvas: {
          scale: 2,
          useCORS: true,
          scrollX: 0,
          scrollY: 0,
          windowWidth: captureWidth,
          width: captureWidth,
          backgroundColor: '#ffffff',
        },
        jsPDF: {unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const},
        pagebreak: {mode: ['css', 'legacy'], avoid: ['tr', 'thead']},
      };

      // موقتاً عرض عنصر را برای رندر دقیق PDF ثایت می‌کنیم
      element.style.width = `${captureWidth}px`;
      element.style.maxWidth = 'none';

      await html2pdf().set(options).from(element).save();
    } finally {
      element.style.width = previousWidth;
      element.style.maxWidth = previousMaxWidth;
      setDownloading(false);
    }
  }, []);

  useEffect(() => {
    document.title = 'chaarset || چارسِت';
    autoDownloadedRef.current = false;

    fetchWorkoutProgramPdfData(wpkey)
        .then((res) => {
          setData(res);
          if (res.programTitle) {
            document.title = `${res.programTitle} || چارسِت`;
          }
        })
        .catch((err) => {
          setError(err instanceof Error ? err.message : 'خطا در بارگذاری برنامه');
        })
        .finally(() => setLoading(false));
  }, [wpkey]);

  useEffect(() => {
    if (data && !autoDownloadedRef.current) {
      autoDownloadedRef.current = true;
      const timer = setTimeout(() => {
        generatePdf(data.programTitle);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [data, generatePdf]);

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa]">
          <p className="font-bold text-blue-600">در حال دریافت اطلاعات برنامه با شناسه {wpkey}...</p>
        </div>
    );
  }

  if (error || !data) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f8f9fa] px-4">
          <p className="font-bold text-red-600">خطا: {error || 'برنامه یافت نشد'}</p>
        </div>
    );
  }

  const formatReps = (reps: number[] | number | string, repType?: string) => {
    if (Array.isArray(reps)) {
      if (repType === 'Time') {
        return reps
            .map((r) => {
              const minutes = Math.floor(r / 60);
              const seconds = r % 60;
              return `${minutes}':${seconds.toString().padStart(2, '0')}"`;
            })
            .join(' ، ');
      }
      return reps.join(' ، ');
    }
    if (typeof reps === 'number' && repType === 'Time') {
      const minutes = Math.floor(reps / 60);
      const seconds = reps % 60;
      return `${minutes}':${seconds.toString().padStart(2, '0')}"`;
    }
    return reps || '-';
  };

  const fatValue = data.athleteFatPercent ?? data.athleteFatPercentage ?? '—';

  return (
      <div
          className="min-h-screen bg-[#f8f9fa] text-[#333] py-6 sm:py-8 px-2 sm:px-4 flex flex-col items-center"
          style={{fontFamily: "'Vazirmatn', sans-serif"}}
      >
        {/* Top action bar */}
        <div className="w-full max-w-[800px] flex flex-wrap justify-between items-center mb-4 gap-3 print:hidden">
          <button
              onClick={() => generatePdf(data.programTitle)}
              disabled={downloading}
              className="px-5 py-2.5 bg-[#4282FF] text-white rounded-xl hover:bg-[#3366CC] transition text-sm font-semibold disabled:opacity-60"
          >
            {downloading ? 'در حال ساخت PDF...' : 'دانلود PDF برنامه'}
          </button>

          <div className="flex gap-2">
            <button
                onClick={() => window.print()}
                className="px-4 py-2.5 border border-gray-300 bg-white text-gray-700 rounded-xl hover:bg-gray-100 transition text-sm font-medium"
            >
              چاپ
            </button>
            {data.coachSlug && (
                <Link
                    to={`/coach/${data.coachSlug}/`}
                    className="px-4 py-2.5 border border-[#4282FF] text-[#4282FF] bg-white rounded-xl hover:bg-blue-50 transition text-sm font-medium"
                >
                  صفحه مربی
                </Link>
            )}
          </div>
        </div>

        {/* Printable / PDF Container */}
        <div className="w-full flex justify-center pb-4">
          <div
              ref={pdfRef}
              id="pdf-content"
              dir="rtl"
              className="w-full max-w-[740px] bg-white rounded-[12px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-4 sm:p-6 relative box-border"
              style={{
                fontFamily: "'Vazirmatn', sans-serif",
                letterSpacing: '0px',
                wordSpacing: 'normal',
              }}
          >
            <header className="text-center text-[#2c3e50] text-2xl sm:text-4xl font-extrabold mb-5 sm:mb-6 break-words">
              {data.programTitle}
            </header>

            <div className="flex flex-col sm:flex-row items-stretch gap-3 mb-5">
              <div className="w-full sm:w-[68%] flex flex-col justify-between">
                <div
                    className="border border-[#284f9b] rounded-[8px] px-3 sm:px-4 py-4 sm:py-5 grid grid-cols-1 sm:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-4 text-[13px] sm:text-[14px] text-[#555]">
                  <div className="flex items-center justify-start gap-2">
                    <span className="font-medium text-black">نام مربی:</span>
                    <span className="font-semibold text-black">{data.coachName}</span>
                  </div>
                  <div className="flex items-center justify-start gap-2">
                    <span className="font-medium text-black">سطح برنامه:</span>
                    <span className="font-semibold text-black">{data.programLevel}</span>
                  </div>
                  <div className="flex items-center justify-start gap-2">
                    <span className="font-medium text-black">مدت زمان:</span>
                    <span className="font-semibold text-black" dir="ltr">
                      <span dir="ltr">هفته</span>{" "}<span dir="rtl">{data.programDuration}</span>
                    </span>
                  </div>
                  <div className="flex items-center justify-start gap-2">
                    <span className="font-medium text-black">اولویت برنامه:</span>
                    <span className="font-semibold text-black">{data.programPriorities}</span>
                  </div>
                  {data.athleteName && (
                      <div className="flex items-center justify-start gap-2 col-span-1 sm:col-span-2">
                        <span className="font-medium text-black">ورزشکار:</span>
                        <span className="font-semibold text-black">{data.athleteName}</span>
                      </div>
                  )}
                </div>

                <div className="text-[12px] sm:text-[12.5px] text-black text-right mt-3 font-medium leading-relaxed">
                  <p>
                    نکته: برای مشاهده آموزش ویدیویی حرکات و ثبت پیشرفت، می‌تونی از اپلیکیشن چارسِت استفاده
                    کنی.
                    {data.coachSlug && (
                        <>
                          {' '}
                          همچنین برای دریافت برنامه جدیدت می‌تونی به{' '}
                          <Link
                              to={`/coach/${data.coachSlug}/`}
                              className="text-[#3b82f6] font-bold hover:underline"
                          >
                            وبسایت مربی
                          </Link>{' '}
                          سر بزنی.
                        </>
                    )}
                  </p>
                </div>
              </div>

              <div className="w-full sm:w-[32%] flex flex-col gap-2 mt-2 sm:mt-0">
                <div
                    className="bg-[#3870dc] text-white px-4 h-9 rounded-[10px] text-xs font-semibold flex items-center justify-center leading-none">
                  دریافت برنامه: {data.startDate}
                </div>
                <div
                    className="bg-[#284f9b] text-white px-4 py-3.5 rounded-[10px] text-[13px] space-y-2 flex-1 flex flex-col justify-center">
                  <p className="flex justify-between">
                    <span>BMI:</span>
                    <span className="font-semibold">{data.athleteBmi}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>وزن:</span>
                    <span className="font-semibold">{data.athleteWeight}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>درصد چربی:</span>
                    <span className="font-semibold">{fatValue}</span>
                  </p>
                  <p className="flex justify-between">
                    <span>قد:</span>
                    <span className="font-semibold">{data.athleteHeight}</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Workout Days */}
            <div className="space-y-6 mt-5">
              {(data.workoutDays || []).map((day) => (
                  <section
                      key={day.dayNumber}
                      className="workout-section block w-full"
                  >
                    <div
                        className="px-4 sm:px-5 py-2.5 text-white rounded-t-[8px] text-[15px] sm:text-[16px] font-bold text-right"
                        style={{backgroundImage: 'linear-gradient(to right, #4282ff, #284e99)'}}
                    >
                      برنامه روز {day.dayNumber}
                    </div>
                    <div
                        className="border border-[#e0e0e0] border-t-0 rounded-b-[8px] overflow-hidden bg-white w-full">
                      <table className="w-full table-fixed border-collapse" dir="rtl">
                        <colgroup>
                          <col style={{width: '32%'}}/>
                          <col style={{width: '28%'}}/>
                          <col style={{width: '40%'}}/>
                        </colgroup>
                        <thead>
                        <tr className="bg-[#e9f1ff] text-[#555] font-bold text-[12px] sm:text-[13px]">
                          <th className="py-2.5 px-2 sm:px-3.5 text-right">تمرین</th>
                          <th className="py-2.5 px-2 sm:px-3.5 text-center">تکرار</th>
                          <th className="py-2.5 px-2 sm:px-3.5 text-center">توضیحات</th>
                        </tr>
                        </thead>
                        <tbody>
                        {day.exercises.map((ex, idx) => (
                            <tr
                                key={idx}
                                className={idx < day.exercises.length - 1 ? 'border-b border-[#e0e0e0]' : ''}
                            >
                              <td className="py-2.5 px-2 sm:px-3.5 text-right font-medium text-[#333] text-[12px] sm:text-[13px] align-middle break-words">
                                <span>{ex.name}{"  "}</span>
                                {ex.slug && (
                                    <Link
                                        to={`/exercises/${encodeURIComponent(ex.slug)}/`}
                                        className="text-[#4282ff] underline ml-1 sm:ml-2 text-[10px] sm:text-[11px] inline-block"
                                    >
                                      ویدیو
                                    </Link>
                                )}
                              </td>
                              <td className="py-2.5 px-2 sm:px-3.5 text-center text-[#333] text-[12px] sm:text-[13px] align-middle break-words"
                                  dir="ltr">
                                {formatReps(ex.reps, ex.repType)}
                              </td>
                              <td className="py-2.5 px-2 sm:px-3.5 text-center text-[#333] text-[12px] sm:text-[13px] align-middle break-words">
                                {ex.description || ''}
                              </td>
                            </tr>
                        ))}
                        </tbody>
                      </table>
                    </div>
                  </section>
              ))}
            </div>

            <footer className="mt-8 pt-4 border-t border-gray-100 text-center text-xs text-gray-400">
              قدرت گرفته از دستیار بدنسازی چارسِت (chaarset.ir)
            </footer>
          </div>
        </div>
      </div>
  );
};
