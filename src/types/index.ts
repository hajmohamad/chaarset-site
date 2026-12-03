export interface CoachSummary {
  firstName: string;
  lastName: string;
  coachSlug: string;
  imageProfile: string;
}

export interface CoachingService {
  id: number;
  title: string;
  description: string;
  price: number;
  isActive: boolean;
  numberOfSell?: number;
}

export interface WorkoutFeedback {
  id: number;
  workoutProgramName: string;
  feedBack: string;
  score: number;
  athleteName: string;
  date?: string;
  isChosen?: boolean;
}

export interface AthleteChange {
  title: string;
  description: string;
  photoUrl: string;
}

export interface SocialMediaLinks {
  instagramLink?: string;
  telegramLink?: string;
  whatsApp?: string;
  whatsAppLink?: string;
  baleUserName?: string;
  eitaaUserName?: string;
}

export interface CoachDetail {
  fullName: string;
  slogan: string;
  description: string;
  imageUrl: string;
  slug: string;
  services: CoachingService[];
  feedbacks: WorkoutFeedback[];
  athleteChanges: AthleteChange[];
  socialMediaLinks: SocialMediaLinks;
}

export interface FAQItem {
  order: number;
  question: string;
  answer: string;
}

export interface ExerciseRaw {
  Id: number;
  EnglishName: string | null;
  PersianName: string;
  ImageLink: string;
  VideoLink: string;
  Description: string;
  Met: number | null;
  ExerciseLevel: number;
  TargetMuscles: string | number[];
  BaseMuscle: number;
  BaseCategory: number;
  Mechanics: number;
  ForceType: number;
  Views: number;
  ExerciseType: number;
  Equipment: number;
  Slug: string;
}

export interface PricingResult {
  originalPrice: number;
  finalPrice: number;
  codeDiscountAmount: number;
}

export interface PreviewCheckoutResponse {
  PricingResult: PricingResult;
  coachName: string;
  coachServiceName: string;
}

export interface ProgramExercise {
  name: string;
  reps: number[] | number | string;
  description?: string;
  repType?: 'Count' | 'Time' | 'Weight' | string;
  slug: string;
}

export interface WorkoutDay {
  dayNumber: number;
  exercises: ProgramExercise[];
}

export interface WorkoutProgramPdfData {
  programTitle: string;
  startDate: string;
  coachName: string;
  programLevel: string;
  programDuration: number | string;
  programPriorities: string;
  athleteBmi: string | number;
  athleteWeight: string | number;
  athleteFatPercentage?: string | number;
  athleteFatPercent?: string | number;
  athleteHeight: string | number;
  athleteName?: string;
  coachSlug: string;
  workoutDays: WorkoutDay[];
}

export interface ProgramDetailInfo {
  status: 'ready' | 'submitted' | 'pending_questions';
  authority?: string;
  athleteName?: string;
  price?: number;
  paymentDate?: string;
  duration?: number | string;
  programLevel?: string;
  priorities?: string;
  title?: string;
  fullName?: string;
  social?: SocialMediaLinks;
  slug?: string;
  wpkey: string;
}
