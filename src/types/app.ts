export type RouteId =
  | 'splash-1'
  | 'splash-2'
  | 'phone-login'
  | 'home'
  | 'features'
  | 'health-report'
  | 'ancestry-report'
  | 'total-report'
  | 'disease-risks'
  | 'profile'
  | 'notifications'
  | 'notification-detail'
  | 'package-detail'
  | 'invoice-discount'
  | 'payment-success'
  | 'package-locked'
  | 'blog-article'
  | 'lab-tests'
  | 'lab-upload-confirm'
  | 'lab-extracted'
  | 'edit-profile'
  | 'wallet-topup'
  | 'referral'
  | 'transactions'
  | 'package-history'
  | 'bank-account';

export type ThemeMode = 'auto' | 'light' | 'dark';
export type Language = 'fa' | 'en' | 'ar';
export type Gender = 'male' | 'female';
export type SamplingMethod = 'home' | 'clinic';
export type PaymentMethod = 'wallet' | 'gateway';

export interface RouteParams {
  uploadType?: 'image' | 'pdf';
  testId?: string;
  pkgId?: string;
  notifId?: string;
  labLabel?: string;
}

export interface LabParameter {
  id: string;
  name: string;
  value: string;
  unit: string;
}

export interface LabTestRecord {
  id: string;
  title: string;
  labName: string;
  doctorName: string;
  date: string;
  category: 'blood' | 'hormone' | 'dna';
  parameters: LabParameter[];
}

export interface NotificationItem {
  id: string;
  category: 'lab' | 'visit' | 'wallet';
  icon: string;
  colorClass: 'primary' | 'secondary' | 'tertiary';
  unread: boolean;
  titleKey: 'n1Title' | 'n2Title' | 'n3Title' | 'n4Title';
  bodyKey: 'n1Body' | 'n2Body' | 'n3Body' | 'n4Body';
  timeKey: 'n1Time' | 'n2Time' | 'n3Time' | 'n4Time';
  clickable?: boolean;
}

export interface UserProfile {
  firstName: string;
  lastName: string;
  phone: string;
  dialCode: string;
  gender: Gender;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  bloodType: string;
  email: string;
  allergies: string;
  conditions: {
    asthma: boolean;
    thalassemia: boolean;
    diabetes: boolean;
  };
  userCode: string;
  referralCode: string;
  referralCount: number;
  bankCard: string;
  iban: string;
}

export interface TransactionRecord {
  id: string;
  title: string;
  titleEn: string;
  titleAr: string;
  date: string;
  amount: number;
  type: 'credit' | 'debit';
  status: 'success' | 'pending';
}

export interface PurchasedPackageRecord {
  id: string;
  title: string;
  titleEn: string;
  titleAr: string;
  date: string;
  sampling: SamplingMethod;
  amount: number;
  status: 'active' | 'completed';
  badge: string;
}
