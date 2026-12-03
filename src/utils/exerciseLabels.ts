export const MUSCLE_CODE_MAP: Record<string, number[]> = {
  ABSLOWERBACK: [10, 11],
  ABDDUCTORS: [12, 13],
  LATSUPPERBACK: [14, 15],
  BICEPS: [0],
  TRICEPS: [1],
  FOREARM: [2],
  CALVES: [3],
  CHEST: [4],
  TRAPS: [5],
  QUADRICEPS: [6],
  HAMSTRINGS: [7],
  SHOULDERS: [8],
  GLUTES: [9],
  ABS: [10],
  LOWER_BACK: [11],
  ADDUCTORS: [12],
  ABDUCTORS: [13],
  LATS: [14],
  UPPER_BACK: [15],
};

export const LEVEL_CODE_MAP: Record<string, number> = {
  BEGINNER: 0,
  INTERMEDIATE: 1,
  ADVANCED: 2,
};

export const EQUIPMENT_CODE_MAP: Record<string, number> = {
  BARBELL: 0,
  DUMBBELL: 1,
  EXERCISE_BALL: 2,
  MACHINE: 3,
  CABLE: 4,
  BENCH: 5,
  BANDS: 6,
  BODYWEIGHT: 7,
  OTHER: 8,
  STEP: 9,
};

export const TYPE_CODE_MAP: Record<string, number> = {
  STRENGTH: 0,
  WARMUP: 1,
  STRETCHING: 1,
  PLYOMETRICS: 2,
  CONDITIONING: 3,
  CARDIO: 3,
  OLYMPIC_WEIGHTLIFTING: 4,
};

export const CATEGORY_MAP: Record<number, string> = {
  0: 'جلو بازو',
  1: 'پشت بازو',
  2: 'ساعد',
  3: 'ساق پا',
  4: 'سینه',
  5: 'کول',
  6: 'چهار سر ران',
  7: 'همسترینگ',
  8: 'سرشانه',
  9: 'باسن',
  10: 'شکم و پهلو',
  11: 'ران',
  12: 'زیربغل و پشت',
  13: 'فیله کمر',
  14: 'عمومی / هوازی',
};

export const EQUIPMENT_MAP: Record<number, string> = {
  0: 'هالتر',
  1: 'دمبل',
  2: 'توپ ورزشی / مدیسن‌بال',
  3: 'دستگاه',
  4: 'سیم‌کش',
  5: 'نیمکت',
  6: 'کش تمرینی',
  7: 'وزن بدن',
  8: 'سایر تجهیزات',
  9: 'کش پاوربند',
};

export const LEVEL_MAP: Record<number, string> = {
  0: 'مبتدی',
  1: 'متوسط',
  2: 'پیشرفته',
};

export const TYPE_MAP: Record<number, string> = {
  0: 'قدرتی',
  1: 'کششی',
  2: 'پلیومتریک',
  3: 'هوازی',
  4: 'تعادلی',
};

export const MUSCLE_MAP: Record<number, string> = {
  0: 'جلو بازو',
  1: 'پشت بازو',
  2: 'ساعد',
  3: 'ساق پا',
  4: 'سینه',
  5: 'کول',
  6: 'چهار سر ران',
  7: 'همسترینگ',
  8: 'سرشانه',
  9: 'باسن',
  10: 'شکم',
  11: 'فیله کمر',
  12: 'داخل ران',
  13: 'خارج ران',
  14: 'زیربغل',
  15: 'بخش بالایی پشت',
};

export function normalizePersianText(text: string): string {
  return text
    .replace(/\s+/g, '')
    .replace(/ي/g, 'ی')
    .replace(/ك/g, 'ک')
    .trim();
}

export function getCustomPagination(
  current: number,
  totalPages: number,
  delta = 2
): (number | '...')[] {
  const left = current - delta;
  const right = current + delta;
  const range: (number | '...')[] = [];

  if (left > 2) {
    range.push(1, '...');
  }

  for (let i = Math.max(left, 1); i <= Math.min(right, totalPages); i++) {
    range.push(i);
  }

  if (right < totalPages - 1) {
    range.push('...', totalPages);
  }

  return range;
}
