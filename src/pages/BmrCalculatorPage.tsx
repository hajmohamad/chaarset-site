import React, { useEffect, useState } from 'react';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';

interface BmrResult {
  bmr: number;
  tdee: number;
  cutMin: number;
  cutMax: number;
  bulkMin: number;
  bulkMax: number;
}

export const BmrCalculatorPage: React.FC = () => {
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState('1.2');
  const [result, setResult] = useState<BmrResult | null>(null);

  useEffect(() => {
    document.title = 'ماشین حساب BMR - چارسِت';
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ageNum = parseInt(age, 10);
    const weightNum = parseFloat(weight);
    const heightNum = parseFloat(height);
    const activityNum = parseFloat(activity);

    if (!ageNum || !weightNum || !heightNum || ageNum <= 0 || weightNum <= 0 || heightNum <= 0) {
      alert('لطفاً مقادیر معتبر وارد کنید.');
      return;
    }

    const bmr =
      gender === 'male'
        ? 88.362 + 13.397 * weightNum + 4.799 * heightNum - 5.677 * ageNum
        : 447.593 + 9.247 * weightNum + 3.098 * heightNum - 4.33 * ageNum;

    const tdee = bmr * activityNum;

    setResult({
      bmr: Math.round(bmr),
      tdee: Math.round(tdee),
      cutMin: Math.round(tdee * 0.8),
      cutMax: Math.round(tdee * 0.9),
      bulkMin: Math.round(tdee * 1.1),
      bulkMax: Math.round(tdee * 1.2),
    });
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-gray-50">
      <ChaarsetHeader />

      <main className="max-w-6xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full">
        <section className="grid lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl shadow border border-gray-100 p-6 md:p-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">ماشین‌حساب BMR و کالری روزانه</h1>
            <p className="text-gray-600 mb-6">
              نرخ متابولیک پایه (BMR) مقدار کالری‌ای است که بدن شما در حالت استراحت مصرف می‌کند. با وارد کردن
              اطلاعات، BMR و کالری روزانهٔ پیشنهادی (TDEE) و محدوده‌های کاهش/افزایش وزن را نمایش می‌دهیم.
            </p>

            <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">جنسیت</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as 'male' | 'female')}
                  className="w-full border rounded-xl px-3 py-2"
                >
                  <option value="male">مرد</option>
                  <option value="female">زن</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">سن (سال)</label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  min={1}
                  max={120}
                  className="w-full border rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">وزن (کیلوگرم)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  step="0.1"
                  min={1}
                  className="w-full border rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">قد (سانتی‌متر)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  step="0.1"
                  min={30}
                  className="w-full border rounded-xl px-3 py-2"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">میزان فعالیت (PAL)</label>
                <select
                  value={activity}
                  onChange={(e) => setActivity(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2"
                >
                  <option value="1.2">نشسته (کم‌تحرک)</option>
                  <option value="1.375">فعالیت سبک (۱–۳ بار ورزش در هفته)</option>
                  <option value="1.55">فعالیت متوسط (۳–۵ بار ورزش)</option>
                  <option value="1.725">فعالیت زیاد (۶–۷ بار ورزش)</option>
                  <option value="1.9">خیلی فعال (ورزش شدید یا کار فیزیکی)</option>
                </select>
              </div>

              <div className="md:col-span-2 mt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 transition"
                >
                  محاسبه
                </button>
              </div>
            </form>
          </div>

          <aside className="space-y-4 self-start">
            <div className="bg-white rounded-2xl p-6 shadow border border-gray-100 w-full">
              <h3 className="text-lg font-bold mb-4">نتیجه محاسبه</h3>

              <div className="text-gray-700 space-y-3">
                <p className="text-base">
                  BMR شما: {result ? <strong>{result.bmr} کالری</strong> : '—'}
                </p>
                <p className="text-base">
                  کالری روزانه (TDEE): {result ? <strong>{result.tdee} کالری</strong> : '—'}
                </p>

                <hr className="my-2" />

                <div className="mt-3 bg-gray-50 rounded-xl p-4">
                  <p className="font-semibold text-gray-800 mb-2">پیشنهاد عملی</p>
                  {result ? (
                    <div className="text-sm text-gray-700 space-y-1">
                      <p>
                        🔹 <strong>کاهش وزن:</strong> روزانه بین <strong>{result.cutMin}</strong> تا{' '}
                        <strong>{result.cutMax}</strong> کالری مصرف کنید.
                      </p>
                      <p>
                        🔹 <strong>افزایش وزن:</strong> روزانه بین <strong>{result.bulkMin}</strong> تا{' '}
                        <strong>{result.bulkMax}</strong> کالری مصرف کنید.
                      </p>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-700">
                      پس از محاسبه، محدودهٔ کالری مناسب برای کاهش و افزایش وزن به‌صورت واضح نمایش داده می‌شود.
                    </p>
                  )}
                </div>
              </div>
            </div>
          </aside>
        </section>

        <section className="grid lg:grid-cols-3 gap-8 mt-12 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl p-6 shadow border border-gray-100 text-right">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">BMR (نرخ متابولیسم پایه)</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              BMR یعنی مقدار انرژی‌ای که بدن شما در حالت استراحت کامل مصرف می‌کند. حتی اگر کل روز هیچ کاری انجام
              ندهید، بدن برای نفس کشیدن، گردش خون، عملکرد مغز و حفظ دمای بدن به این میزان کالری نیاز دارد.
            </p>

            <h3 className="text-xl font-semibold text-gray-800 mb-3">نیاز روزانه به کالری</h3>
            <p className="text-gray-600 leading-relaxed">
              علاوه بر مصرف پایه (BMR)، بدن شما با توجه به فعالیت‌های روزانه مثل راه رفتن، ورزش کردن یا حتی
              بی‌قراری‌های کوچک، انرژی بیشتری مصرف می‌کند. مجموع این مصرف انرژی در طول روز همان چیزی است که تعیین
              می‌کند برای حفظ وزن فعلی، چه مقدار کالری باید بخورید.
            </p>
          </div>
          <div></div>
        </section>
      </main>

      <div className="p-4">
        <ChaarsetFooter />
      </div>
    </div>
  );
};
