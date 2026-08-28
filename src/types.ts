export type Language = 'en' | 'ta';

export interface YogaClass {
  id: string;
  title: string;
  tamilTitle: string;
  category: 'hatha' | 'vinyasa' | 'therapeutic' | 'pranayama' | 'women' | 'kids';
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  tamilLevel: string;
  duration: string;
  timeSlot: string;
  days: string[];
  instructorName: string;
  instructorRole: string;
  pricePerMonth: number;
  dropInPrice: number;
  image: string;
  description: string;
  tamilDescription: string;
  benefits: string[];
  tamilBenefits: string[];
  maxBatchSize: number;
  currentEnrolled: number;
  zoomLive: boolean;
  recordingAvailable: boolean;
  featured?: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  tamilName: string;
  tagline: string;
  tamilTagline: string;
  price: number;
  originalPrice: number;
  period: 'month' | 'quarter' | 'single' | 'annual';
  badge?: string;
  features: string[];
  tamilFeatures: string[];
  popular?: boolean;
  type: 'group' | 'personal' | 'dropin';
}

export interface ScheduleSlot {
  id: string;
  time: string;
  period: 'morning' | 'evening';
  classId: string;
  className: string;
  tamilClassName: string;
  instructor: string;
  level: string;
  days: ('Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun')[];
  intensity: 'Gentle' | 'Moderate' | 'High';
}

export interface Instructor {
  id: string;
  name: string;
  tamilName: string;
  role: string;
  experience: string;
  certification: string;
  bio: string;
  tamilBio: string;
  image: string;
  specialties: string[];
  rating: number;
  studentsTaught: number;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  program: string;
  rating: number;
  review: string;
  tamilReview: string;
  outcome: string;
  avatar: string;
  verifiedStudent: boolean;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  selectedClassId: string;
  selectedPlanId: string;
  preferredBatchTime: string;
  healthConcerns: string;
  experienceLevel: string;
}

export interface PaymentTransaction {
  transactionId: string;
  bookingId: string;
  studentName: string;
  studentPhone: string;
  studentEmail: string;
  className: string;
  planName: string;
  amount: number;
  paymentMethod: 'upi' | 'card' | 'netbanking';
  paymentStatus: 'SUCCESS' | 'PENDING' | 'FAILED';
  paidAt: string;
  batchTiming: string;
  zoomLink: string;
  meetingId: string;
  passcode: string;
}

export interface QuickEnquiry {
  name: string;
  phone: string;
  subject: string;
  batchPreference: string;
  message: string;
}
