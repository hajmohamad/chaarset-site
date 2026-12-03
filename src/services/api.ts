import type {
  CoachDetail,
  CoachSummary,
  ExerciseRaw,
  FAQItem,
  PreviewCheckoutResponse,
  ProgramDetailInfo,
  WorkoutProgramPdfData,
} from '../types';

export const API_BASE_URL = 'https://server.chaarset.ir/api';

export const DEFAULT_FAQS: FAQItem[] = [
  {
    order: 1,
    question: 'چگونه اپلیکیشن چارسِت رو نصب کنم؟',
    answer:
      'از طریق قسمت "دانلود اپلیکیشن" در بالا یا پایین همین صفحه می‌توانید نسخه اندروید چارسِت را از کافه‌بازار دانلود کنید یا از نسخه وب استفاده نمایید.',
  },
  {
    order: 2,
    question: 'آیا استفاده از چارسِت رایگان است؟',
    answer:
      'چارسِت به ازای هر برنامه‌ای که از طریق اپلیکیشن طراحی و فروخته شود، ۱۰ درصد مبلغ را به عنوان کارمزد خدمات اپلیکیشن دریافت می‌کند.',
  },
  {
    order: 3,
    question: 'اگر مشکلی در استفاده از اپلیکیشن داشته باشم، پشتیبانی دارم؟',
    answer:
      'هر مربی به طور مستقیم با یکی از اعضای تیم پشتیبانی ارتباط مستقیم دارد و مربی‌ها می‌توانند هر زمان که با مشکل مواجه شدند از کمک پشتیبان خود استفاده کنند.',
  },
  {
    order: 4,
    question: 'پول شاگردها چطور به من می‌رسه؟ مستقیم یا از طریق اپ؟',
    answer:
      'پس از پرداخت هزینه‌ها توسط ورزشکاران، مبلغ بلافاصله به کیف پول حساب کاربری شما اضافه می‌شود. شما می‌توانید در هر لحظه تسویه را انجام دهید و مبلغ به حساب بانکی شما انتقال می‌یابد.',
  },
  {
    order: 5,
    question: 'برنامه‌ها به نام مربی طراحی می‌شوند یا به نام چارسِت؟',
    answer:
      'چارسِت یک اپلیکیشن دستیار بدنسازی برای مربیان و ورزشکاران است. هدف چارسِت کمک به مربیان است و به همین دلیل تمام برنامه‌ها با برند شخصی مربی ارائه می‌شود.',
  },
];

export const FALLBACK_COACHES: CoachSummary[] = [
  {
    firstName: 'آبتین',
    lastName: 'دادخواه',
    coachSlug: 'abtin-dadkhah',
    imageProfile: '/static/img/Content1.png',
  },
  {
    firstName: 'محمدرضا',
    lastName: 'طاهری',
    coachSlug: 'mohammadreza-taheri',
    imageProfile: '/static/img/Content1.png',
  },
  {
    firstName: 'علی',
    lastName: 'باقرنیا',
    coachSlug: 'ali-baghernia',
    imageProfile: '/static/img/Content1.png',
  },
];

export async function fetchVerifiedCoaches(): Promise<CoachSummary[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/Admin/GetVerifiedCoaches`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.action && Array.isArray(data.result)) {
      return data.result;
    }
    return FALLBACK_COACHES;
  } catch {
    return FALLBACK_COACHES;
  }
}

export async function fetchCoachDetail(slug: string): Promise<CoachDetail> {
  try {
    const res = await fetch(`${API_BASE_URL}/Admin/GetCoachService/${encodeURIComponent(slug)}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (data?.action && data.result) {
      const result = data.result;
      const coachingServices = Array.isArray(result.coachingServiceDto)
        ? result.coachingServiceDto
        : [];
      const workoutFeedbacks = Array.isArray(result.workoutProgramFeedBack)
        ? result.workoutProgramFeedBack
        : [];
      const athleteChangesData = Array.isArray(result.athleteChange)
        ? result.athleteChange
        : [];

      return {
        fullName: `${result.firstName ?? ''} ${result.lastName ?? ''}`.trim(),
        slogan: result.slogan ?? '',
        description: result.siteDescription ?? '',
        imageUrl: result.imageProfile ?? '/static/img/Content1.png',
        slug,
        socialMediaLinks: result.socialMediaLink ?? {},
        services: coachingServices
          .filter((s: { isActive?: boolean }) => s.isActive)
          .map((s: { id: number; title: string; description: string; price: number; isActive: boolean; numberOfSell?: number }) => ({
            id: s.id,
            title: s.title,
            description: s.description,
            price: s.price,
            isActive: Boolean(s.isActive),
            numberOfSell: s.numberOfSell,
          })),
        feedbacks: workoutFeedbacks.map((f: { id: number; workoutProgramName: string; feedBack: string; score: number; athleteName: string; date?: string; isChosen?: boolean }) => ({
          id: f.id,
          workoutProgramName: f.workoutProgramName,
          feedBack: f.feedBack,
          score: f.score,
          athleteName: f.athleteName,
          date: f.date,
          isChosen: f.isChosen,
        })),
        athleteChanges: athleteChangesData.map((c: { title: string; description: string; photoUrl: string }) => ({
          title: c.title,
          description: c.description,
          photoUrl: c.photoUrl,
        })),
      };
    }
  } catch {
    // Fallback to mock coach profile if API is unreachable
  }

  return {
    fullName: 'مربی چارسِت',
    slogan: 'با برنامه علمی و اصولی به اندام ایده‌آلت برس',
    description: 'طراحی برنامه تمرینی و تغذیه اختصاصی متناسب با هدف و شرایط بدنی شما',
    imageUrl: '/static/img/Content1.png',
    slug,
    socialMediaLinks: {
      instagramLink: 'chaarset.ir',
    },
    services: [
      {
        id: 1,
        title: 'برنامه تمرینی اختصاصی یک ماهه',
        description: 'طراحی شده متناسب با سطح، تجهیزات و هدف شما همراه با ویدیوهای آموزشی در اپلیکیشن',
        price: 450000,
        isActive: true,
      },
      {
        id: 2,
        title: 'برنامه تمرینی + رژیم غذایی',
        description: 'پکیج کامل تمرین و تغذیه همراه با پشتیبانی و پیگیری هفتگی',
        price: 750000,
        isActive: true,
      },
    ],
    feedbacks: [],
    athleteChanges: [],
  };
}

let cachedExercises: ExerciseRaw[] | null = null;

export async function fetchAllExercises(): Promise<ExerciseRaw[]> {
  if (cachedExercises) return cachedExercises;
  const res = await fetch('/data/Exercises.json');
  if (!res.ok) throw new Error('خطا در بارگذاری لیست حرکات');
  const data: ExerciseRaw[] = await res.json();
  cachedExercises = data.sort((a, b) => (a.Id ?? 0) - (b.Id ?? 0));
  return cachedExercises;
}

export async function sendOtpCode(phoneNumber: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/BuyFromSite/SendCode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(phoneNumber),
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
}

export async function verifyOtpCode(
  phoneNumber: string,
  code: string
): Promise<{ action: boolean; message: string; accessToken?: string; refreshToken?: string }> {
  const res = await fetch(`${API_BASE_URL}/BuyFromSite/CheckCode`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ phoneNumber, code }),
  });
  const data = await res.json();
  if (data?.action && data?.result) {
    return {
      action: true,
      message: 'LoginSuccess',
      accessToken: data.result.accessToken,
      refreshToken: data.result.refreshToken,
    };
  }
  return {
    action: false,
    message: data?.message || 'کد وارد شده صحیح نیست یا منقضی شده است',
  };
}

export async function refreshSiteAccessToken(refreshToken: string): Promise<string | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/BuyFromSite/AccessToken`, {
      method: 'POST',
      headers: {
        'Refresh-Token': refreshToken,
        'Content-Type': 'application/json',
      },
    });
    if (res.status !== 200) return null;
    const data = await res.json();
    if (data?.action && data?.result?.accessToken) {
      return data.result.accessToken;
    }
    return null;
  } catch {
    return null;
  }
}

export async function fetchCheckoutPreview(
  serviceId: string,
  accessToken: string,
  discountCode?: string
): Promise<{ status: number; action: boolean; message?: string; result?: PreviewCheckoutResponse }> {
  const url = `${API_BASE_URL}/BuyFromSite/preview-checkout/${serviceId}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: discountCode ? JSON.stringify({ discountCode }) : undefined,
  });
  if (res.status === 401) {
    return { status: 401, action: false };
  }
  const data = await res.json();
  return {
    status: res.status,
    action: Boolean(data?.action),
    message: data?.message,
    result: data?.result,
  };
}

export async function startServicePurchase(
  serviceId: string,
  accessToken: string,
  discountCode?: string
): Promise<{ status: number; action: boolean; message?: string; paymentUrl?: string }> {
  const url = `${API_BASE_URL}/BuyFromSite/buy_Service/${serviceId}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${accessToken}`,
    },
    body: discountCode ? JSON.stringify({ discountCode }) : undefined,
  });
  if (res.status === 401) {
    return { status: 401, action: false };
  }
  const data = await res.json();
  return {
    status: res.status,
    action: Boolean(data?.action),
    message: data?.message,
    paymentUrl: data?.result?.paymentUrl,
  };
}

export async function fetchProgramDetail(wpkey: string): Promise<ProgramDetailInfo> {
  const res = await fetch(`${API_BASE_URL}/BuyFromSite/GetWorkoutProgram?wPkey=${encodeURIComponent(wpkey)}`);
  if (!res.ok) {
    throw new Error('خطا در دریافت اطلاعات برنامه');
  }
  const data = await res.json();
  const message = data?.message;
  const result = data?.result ?? {};
  const info = result?.workoutProgramInfo ?? {};

  if (message === 'no athlete Question submitted') {
    return {
      status: 'pending_questions',
      authority: result.athority,
      wpkey,
    };
  }

  return {
    status: message === 'your program submitted' ? 'submitted' : 'ready',
    wpkey,
    athleteName: info.athleteName,
    price: info.workoutProgramPrice,
    paymentDate: info.paymentDate,
    duration: info.programDuration,
    programLevel: info.programLevel,
    priorities: info.programPriorities,
    title: info.title,
    fullName: info.coachName,
    social: info.coachSocialMedia ?? {},
    slug: result.coachSlug,
  };
}

export async function fetchWorkoutProgramPdfData(wpkey: string): Promise<WorkoutProgramPdfData> {
  const res = await fetch(`${API_BASE_URL}/BuyFromSite/workout-plan/${encodeURIComponent(wpkey)}`);
  if (!res.ok) {
    throw new Error(`سرور با خطا پاسخ داد: ${res.status}`);
  }
  const data = await res.json();
  if (data && Array.isArray(data.workoutDays)) {
    return data;
  }
  if (data?.action && data?.result) {
    return data.result;
  }
  throw new Error(data?.message || 'برنامه یافت نشد');
}
