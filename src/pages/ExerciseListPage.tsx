import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ChaarsetHeader } from '../components/ChaarsetHeader';
import { ChaarsetFooter } from '../components/ChaarsetFooter';
import { fetchAllExercises } from '../services/api';
import type { ExerciseRaw } from '../types';
import {
  CATEGORY_MAP,
  EQUIPMENT_CODE_MAP,
  LEVEL_CODE_MAP,
  LEVEL_MAP,
  MUSCLE_CODE_MAP,
  TYPE_CODE_MAP,
  getCustomPagination,
  normalizePersianText,
} from '../utils/exerciseLabels';

const PAGE_SIZE = 12;

export const ExerciseListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allExercises, setAllExercises] = useState<ExerciseRaw[]>([]);
  const [loading, setLoading] = useState(true);

  const initialQ = searchParams.get('q') || '';
  const initialMuscle = searchParams.get('muscle') || '';
  const initialLevel = searchParams.get('level') || '';
  const initialType = searchParams.get('type') || '';
  const initialEquipment = searchParams.get('equipment') || '';
  const currentPage = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1);

  const [queryInput, setQueryInput] = useState(initialQ);
  const [muscleFilter, setMuscleFilter] = useState(initialMuscle);
  const [levelFilter, setLevelFilter] = useState(initialLevel);
  const [typeFilter, setTypeFilter] = useState(initialType);
  const [equipmentFilter, setEquipmentFilter] = useState(initialEquipment);

  useEffect(() => {
    document.title = 'لیست حرکات - چارسِت';
    fetchAllExercises()
      .then(setAllExercises)
      .finally(() => setLoading(false));
  }, []);

  const appliedQ = searchParams.get('q') || '';
  const appliedMuscle = searchParams.get('muscle') || '';
  const appliedLevel = searchParams.get('level') || '';
  const appliedType = searchParams.get('type') || '';
  const appliedEquipment = searchParams.get('equipment') || '';

  const filteredExercises = useMemo(() => {
    let list = allExercises;

    if (appliedQ.trim()) {
      const normQ = normalizePersianText(appliedQ);
      list = list.filter((ex) => {
        const normFa = normalizePersianText(ex.PersianName || '');
        const normEn = (ex.EnglishName || '').toLowerCase();
        return normFa.includes(normQ) || normEn.includes(appliedQ.trim().toLowerCase());
      });
    }

    if (appliedMuscle && MUSCLE_CODE_MAP[appliedMuscle]) {
      const codes = MUSCLE_CODE_MAP[appliedMuscle];
      list = list.filter((ex) => codes.includes(ex.BaseMuscle));
    }

    if (appliedLevel && appliedLevel in LEVEL_CODE_MAP) {
      const code = LEVEL_CODE_MAP[appliedLevel];
      list = list.filter((ex) => ex.ExerciseLevel === code);
    }

    if (appliedType && appliedType in TYPE_CODE_MAP) {
      const code = TYPE_CODE_MAP[appliedType];
      list = list.filter((ex) => ex.ExerciseType === code);
    }

    if (appliedEquipment && appliedEquipment in EQUIPMENT_CODE_MAP) {
      const code = EQUIPMENT_CODE_MAP[appliedEquipment];
      list = list.filter((ex) => ex.Equipment === code);
    }

    return list;
  }, [allExercises, appliedQ, appliedMuscle, appliedLevel, appliedType, appliedEquipment]);

  const totalPages = Math.max(1, Math.ceil(filteredExercises.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedExercises = filteredExercises.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const pageRange = getCustomPagination(safePage, totalPages);

  const handleApplyFilters = (e: React.FormEvent) => {
    e.preventDefault();
    const nextParams: Record<string, string> = {};
    if (queryInput.trim()) nextParams.q = queryInput.trim();
    if (muscleFilter) nextParams.muscle = muscleFilter;
    if (levelFilter) nextParams.level = levelFilter;
    if (typeFilter) nextParams.type = typeFilter;
    if (equipmentFilter) nextParams.equipment = equipmentFilter;
    setSearchParams(nextParams);
  };

  const goToPage = (pageNum: number) => {
    const nextParams: Record<string, string> = { page: String(pageNum) };
    if (appliedQ) nextParams.q = appliedQ;
    if (appliedMuscle) nextParams.muscle = appliedMuscle;
    if (appliedLevel) nextParams.level = appliedLevel;
    if (appliedType) nextParams.type = appliedType;
    if (appliedEquipment) nextParams.equipment = appliedEquipment;
    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-screen min-h-screen flex flex-col overflow-x-hidden bg-gray-50">
      <ChaarsetHeader />

      <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 pt-[110px] flex-1 w-full">
        <h2 className="text-2xl font-bold mb-6">لیست حرکات</h2>

        <form onSubmit={handleApplyFilters} className="mb-8 flex flex-wrap gap-2">
          <input
            type="text"
            placeholder="جستجوی حرکت..."
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            className="flex-1 px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={muscleFilter}
            onChange={(e) => setMuscleFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">همه عضلات</option>
            <option value="CHEST">سینه</option>
            <option value="BICEPS">جلو بازو</option>
            <option value="TRICEPS">پشت بازو</option>
            <option value="SHOULDERS">سرشانه</option>
            <option value="ABSLOWERBACK">شکم و فیله</option>
            <option value="ABDDUCTORS">داخل و خارج ران</option>
            <option value="LATSUPPERBACK">زیربغل و پشت</option>
          </select>

          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">همه سطوح</option>
            <option value="BEGINNER">مبتدی</option>
            <option value="INTERMEDIATE">متوسط</option>
            <option value="ADVANCED">پیشرفته</option>
          </select>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">همه نوع تمرین</option>
            <option value="STRENGTH">قدرتی</option>
            <option value="WARMUP">گرم کردن</option>
            <option value="OLYMPIC_WEIGHTLIFTING">وزنه‌برداری المپیکی</option>
            <option value="CONDITIONING">آمادگی جسمانی</option>
            <option value="PLYOMETRICS">پلایومتریک</option>
          </select>

          <select
            value={equipmentFilter}
            onChange={(e) => setEquipmentFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">همه وسایل</option>
            <option value="BARBELL">هالتر</option>
            <option value="DUMBBELL">دمبل</option>
            <option value="EXERCISE_BALL">توپ</option>
            <option value="MACHINE">دستگاه</option>
            <option value="CABLE">سیم‌کش</option>
            <option value="BENCH">نیمکت</option>
            <option value="BANDS">کش</option>
            <option value="BODYWEIGHT">وزن بدن</option>
            <option value="STEP">استپ</option>
            <option value="OTHER">سایر</option>
          </select>

          <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
            اعمال
          </button>
        </form>

        {loading ? (
          <div className="text-center py-12 text-gray-500">در حال بارگذاری حرکات...</div>
        ) : (
          <>
            <div id="exerciseList" className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-8">
              {paginatedExercises.length > 0 ? (
                paginatedExercises.map((exercise) => (
                  <div
                    key={exercise.Id}
                    className="exercise-card bg-white rounded-2xl shadow hover:shadow-md transition overflow-hidden border border-gray-100"
                  >
                    <div className="aspect-video bg-gray-200">
                      <img
                        src={exercise.ImageLink}
                        alt={exercise.PersianName}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-xl mb-2">{exercise.PersianName}</h3>
                      <p className="text-sm text-gray-600 mb-3">
                        عضله هدف: {CATEGORY_MAP[exercise.BaseCategory] ?? ''} • سطح:{' '}
                        {LEVEL_MAP[exercise.ExerciseLevel] ?? ''}
                      </p>
                      <Link
                        to={`/exercises/${encodeURIComponent(exercise.Slug)}/`}
                        className="block w-full text-center px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
                      >
                        مشاهده حرکت
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <p className="col-span-2 text-center text-gray-500">هیچ حرکتی پیدا نشد</p>
              )}
            </div>

            {totalPages > 1 && (
              <div className="flex justify-center mt-8 gap-2 flex-wrap">
                {pageRange.map((p, idx) =>
                  p === '...' ? (
                    <span key={`ellipsis-${idx}`} className="px-3 py-2">
                      ...
                    </span>
                  ) : p === safePage ? (
                    <span key={p} className="px-3 py-2 bg-blue-600 text-white rounded">
                      {p}
                    </span>
                  ) : (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      className="px-3 py-2 border rounded hover:bg-gray-100 bg-white"
                    >
                      {p}
                    </button>
                  )
                )}
              </div>
            )}
          </>
        )}
      </main>

      <div className="mt-12">
        <ChaarsetFooter />
      </div>
    </div>
  );
};
