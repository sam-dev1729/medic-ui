import React, { createContext, useContext, useEffect, useState } from 'react';
import { I18N, LocaleDictionary } from '../data/i18n';
import {
  LabParameter,
  LabTestRecord,
  Language,
  NotificationItem,
  PurchasedPackageRecord,
  RouteId,
  RouteParams,
  SamplingMethod,
  ThemeMode,
  TransactionRecord,
  UserProfile,
} from '../types/app';

const INITIAL_LAB_TESTS: LabTestRecord[] = [
  {
    id: 'lab-1',
    title: 'آزمایش خون کامل (CBC + چربی)',
    labName: 'آزمایشگاه مسعود',
    doctorName: 'دکتر مریم کریمی',
    date: '1403/08/14',
    category: 'blood',
    parameters: [
      { id: 'p-1', name: 'قند خون ناشتا (FBS)', value: '92', unit: 'mg/dL' },
      { id: 'p-2', name: 'ویتامین D3', value: '28', unit: 'ng/mL' },
      { id: 'p-3', name: 'هموگلوبین (Hb)', value: '14.2', unit: 'g/dL' },
      { id: 'p-4', name: 'کلسترول تام', value: '178', unit: 'mg/dL' },
    ],
  },
  {
    id: 'lab-2',
    title: 'پانل هورمونی و تیروئید',
    labName: 'آزمایشگاه نیلو',
    doctorName: 'دکتر رضا صالحی',
    date: '1403/05/02',
    category: 'hormone',
    parameters: [
      { id: 'p-5', name: 'TSH تیروئید', value: '2.1', unit: 'mIU/L' },
      { id: 'p-6', name: 'کورتیزول صبحگاهی', value: '14.8', unit: 'µg/dL' },
      { id: 'p-7', name: 'فریتین سرم', value: '86', unit: 'ng/mL' },
    ],
  },
];

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    category: 'lab',
    icon: 'biotech',
    colorClass: 'primary',
    unread: true,
    titleKey: 'n1Title',
    bodyKey: 'n1Body',
    timeKey: 'n1Time',
    clickable: true,
  },
  {
    id: 'n2',
    category: 'visit',
    icon: 'calendar_clock',
    colorClass: 'secondary',
    unread: true,
    titleKey: 'n2Title',
    bodyKey: 'n2Body',
    timeKey: 'n2Time',
  },
  {
    id: 'n3',
    category: 'lab',
    icon: 'monitoring',
    colorClass: 'primary',
    unread: false,
    titleKey: 'n3Title',
    bodyKey: 'n3Body',
    timeKey: 'n3Time',
  },
  {
    id: 'n4',
    category: 'wallet',
    icon: 'account_balance_wallet',
    colorClass: 'tertiary',
    unread: false,
    titleKey: 'n4Title',
    bodyKey: 'n4Body',
    timeKey: 'n4Time',
  },
];

const INITIAL_PROFILE: UserProfile = {
  firstName: 'علی',
  lastName: 'احمدی',
  phone: '09123456789',
  dialCode: '+98',
  gender: 'male',
  dobDay: '15',
  dobMonth: 'فروردین',
  dobYear: '1375',
  bloodType: 'A+',
  email: 'ali.ahmadi@email.com',
  allergies: 'حساسیت فصلی خفیف',
  conditions: {
    asthma: true,
    thalassemia: false,
    diabetes: false,
  },
  userCode: 'MMV-2024-0891',
  referralCode: 'META7792',
  referralCount: 3,
  bankCard: '6037-9974-8120-4451',
  iban: 'IR820170000000109283746501',
};

const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-101',
    title: 'پاداش عضویت طلایی MEDIC-PAY',
    titleEn: 'Gold Tier MEDIC-PAY Bonus',
    titleAr: 'مكافأة العضوية الذهبية MEDIC-PAY',
    date: '۱۴۰۳/۰۹/۱۲',
    amount: 250000,
    type: 'credit',
    status: 'success',
  },
  {
    id: 'tx-102',
    title: 'تمدید اشتراک پلن پیشرفته (سالانه)',
    titleEn: 'Advanced Plan Annual Renewal',
    titleAr: 'تجديد الخطة المتقدمة السنوية',
    date: '۱۴۰۳/۰۷/۱۲',
    amount: 2900000,
    type: 'debit',
    status: 'success',
  },
  {
    id: 'tx-103',
    title: 'شارژ کیف پول از درگاه شتاب',
    titleEn: 'Online Gateway Wallet Top-up',
    titleAr: 'شحن المحفظة عبر البوابة',
    date: '۱۴۰۳/۰۶/۲۸',
    amount: 3200000,
    type: 'credit',
    status: 'success',
  },
];

const INITIAL_PACKAGES: PurchasedPackageRecord[] = [
  {
    id: 'pkg-hist-1',
    title: 'پانل تباریابی ژنتیک کامل (Whole Genome)',
    titleEn: 'Full Genetic Ancestry Panel',
    titleAr: 'تحليل النسب الجيني الشامل',
    date: '۱۴۰۳/۱۲/۱۰',
    sampling: 'home',
    amount: 3800000,
    status: 'completed',
    badge: 'گزارش آماده',
  },
  {
    id: 'pkg-hist-2',
    title: 'آزمایش خون کامل و متابولیک پایه',
    titleEn: 'Core Blood & Metabolic Panel',
    titleAr: 'تحليل الدم والأيض الأساسي',
    date: '۱۴۰۳/۰۸/۱۴',
    sampling: 'clinic',
    amount: 1120000,
    status: 'completed',
    badge: 'ثبت‌شده',
  },
];

function safeGet<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeGetStr(key: string, fallback: string): string {
  try {
    return localStorage.getItem(key) || fallback;
  } catch {
    return fallback;
  }
}

function safeSet(key: string, val: unknown): void {
  try {
    localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val));
  } catch {
    // ignore storage quota errors
  }
}

interface AppContextValue {
  route: RouteId;
  routeParams: RouteParams;
  navigate: (to: RouteId, params?: RouteParams) => void;
  replaceRoute: (to: RouteId, params?: RouteParams) => void;
  goBack: (fallback: RouteId) => void;
  isAuthenticated: boolean;
  loginSuccess: () => void;
  logout: () => void;
  enterAppFromSplash: () => void;
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  lang: Language;
  setLang: (lang: Language) => void;
  t: LocaleDictionary;
  settingsOpen: boolean;
  setSettingsOpen: (open: boolean) => void;
  supportOpen: boolean;
  setSupportOpen: (open: boolean) => void;

  // User & health state
  profile: UserProfile;
  updateProfile: (patch: Partial<UserProfile>) => void;
  walletBalance: number;
  topupWallet: (amount: number) => void;
  transactions: TransactionRecord[];
  purchasedPackages: PurchasedPackageRecord[];

  // Notifications
  notifications: NotificationItem[];
  unreadCount: number;
  markAllNotificationsRead: () => void;

  // Lab Tests
  labTests: LabTestRecord[];
  selectedLabId: string;
  setSelectedLabId: (id: string) => void;
  saveLabTest: (test: Omit<LabTestRecord, 'id'> & { id?: string }) => void;

  // Package & Checkout Flow
  selectedSampling: SamplingMethod;
  setSelectedSampling: (m: SamplingMethod) => void;
  bookmarkedPackageIds: string[];
  toggleBookmarkPackage: (id: string) => void;
  savedArticle: boolean;
  toggleSaveArticle: () => void;
  completeCheckout: (amount: number, method: 'wallet' | 'gateway', couponCode: string | null) => string;
  lastOrderRef: string;
  lastOrderAmount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<RouteId>('splash-1');
  const [history, setHistory] = useState<RouteId[]>(['splash-1']);
  const [routeParams, setRouteParams] = useState<RouteParams>({});
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => safeGet('mmv_authenticated', false));

  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const stored = safeGetStr('mmv_theme', 'light');
    return stored === 'dark' || stored === 'auto' ? stored : 'light';
  });
  const [lang, setLangState] = useState<Language>(() => {
    const stored = safeGetStr('mmv_lang', 'fa');
    return stored === 'en' || stored === 'ar' ? stored : 'fa';
  });
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);

  const [profile, setProfile] = useState<UserProfile>(() => safeGet('mmv_profile', INITIAL_PROFILE));
  const [walletBalance, setWalletBalance] = useState<number>(() => safeGet('mmv_wallet', 3450000));
  const [transactions, setTransactions] = useState<TransactionRecord[]>(() =>
    safeGet('mmv_transactions', INITIAL_TRANSACTIONS),
  );
  const [purchasedPackages, setPurchasedPackages] = useState<PurchasedPackageRecord[]>(() =>
    safeGet('mmv_packages', INITIAL_PACKAGES),
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(() =>
    safeGet('mmv_notifications', INITIAL_NOTIFICATIONS),
  );
  const [labTests, setLabTests] = useState<LabTestRecord[]>(() => safeGet('mmv_lab_tests', INITIAL_LAB_TESTS));
  const [selectedLabId, setSelectedLabId] = useState<string>('lab-1');

  const [selectedSampling, setSelectedSampling] = useState<SamplingMethod>('home');
  const [bookmarkedPackageIds, setBookmarkedPackageIds] = useState<string[]>(() =>
    safeGet('mmv_bookmarks', []),
  );
  const [savedArticle, setSavedArticle] = useState<boolean>(() => safeGet('mmv_saved_article', false));
  const [lastOrderRef, setLastOrderRef] = useState<string>('MMV-INV-89241');
  const [lastOrderAmount, setLastOrderAmount] = useState<number>(1160000);

  const t = I18N[lang];

  // Apply theme
  useEffect(() => {
    const apply = () => {
      const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isDark = theme === 'dark' || (theme === 'auto' && prefersDark);
      document.documentElement.classList.toggle('dark', isDark);
    };
    apply();
    safeSet('mmv_theme', theme);
    if (theme === 'auto' && window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      mq.addEventListener('change', apply);
      return () => mq.removeEventListener('change', apply);
    }
  }, [theme]);

  // Apply lang & dir
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    safeSet('mmv_lang', lang);
  }, [lang, t.dir]);

  const navigate = (to: RouteId, params: RouteParams = {}) => {
    setRoute(to);
    setRouteParams(params);
    setHistory((prev) => [...prev.slice(-15), to]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const replaceRoute = (to: RouteId, params: RouteParams = {}) => {
    setRoute(to);
    setRouteParams(params);
    setHistory([to]);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const loginSuccess = () => {
    setIsAuthenticated(true);
    safeSet('mmv_authenticated', true);
    replaceRoute('home');
  };

  const logout = () => {
    setIsAuthenticated(false);
    safeSet('mmv_authenticated', false);
    replaceRoute('phone-login');
  };

  const enterAppFromSplash = () => {
    replaceRoute(isAuthenticated ? 'home' : 'phone-login');
  };

  const goBack = (fallback: RouteId) => {
    if (history.length > 1) {
      const nextHist = history.slice(0, -1);
      const prevRoute = nextHist[nextHist.length - 1];
      setHistory(nextHist);
      setRoute(prevRoute);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(fallback);
    }
  };

  const setTheme = (mode: ThemeMode) => setThemeState(mode);
  const setLang = (nextLang: Language) => setLangState(nextLang);

  const updateProfile = (patch: Partial<UserProfile>) => {
    setProfile((prev) => {
      const next = { ...prev, ...patch };
      safeSet('mmv_profile', next);
      return next;
    });
  };

  const topupWallet = (amount: number) => {
    setWalletBalance((prev) => {
      const next = prev + amount;
      safeSet('mmv_wallet', next);
      return next;
    });
    const newTx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      title: 'شارژ آنلاین کیف پول MEDIC-PAY',
      titleEn: 'Online MEDIC-PAY Wallet Top-up',
      titleAr: 'شحن محفظة MEDIC-PAY عبر الإنترنت',
      date: 'امروز',
      amount,
      type: 'credit',
      status: 'success',
    };
    setTransactions((prev) => {
      const next = [newTx, ...prev];
      safeSet('mmv_transactions', next);
      return next;
    });
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => {
      const next = prev.map((n) => ({ ...n, unread: false }));
      safeSet('mmv_notifications', next);
      return next;
    });
  };

  const saveLabTest = (test: Omit<LabTestRecord, 'id'> & { id?: string }) => {
    setLabTests((prev) => {
      const existingIdx = test.id ? prev.findIndex((item) => item.id === test.id) : -1;
      let next: LabTestRecord[];
      if (existingIdx >= 0) {
        next = prev.map((item, idx) => (idx === existingIdx ? { ...item, ...test, id: item.id } : item));
      } else {
        const created: LabTestRecord = {
          ...test,
          id: `lab-${Date.now()}`,
        };
        next = [created, ...prev];
        setSelectedLabId(created.id);
      }
      safeSet('mmv_lab_tests', next);
      return next;
    });
  };

  const toggleBookmarkPackage = (id: string) => {
    setBookmarkedPackageIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      safeSet('mmv_bookmarks', next);
      return next;
    });
  };

  const toggleSaveArticle = () => {
    setSavedArticle((prev) => {
      const next = !prev;
      safeSet('mmv_saved_article', next);
      return next;
    });
  };

  const completeCheckout = (amount: number, method: 'wallet' | 'gateway', couponCode: string | null) => {
    const orderRef = `MMV-INV-${Math.floor(10000 + Math.random() * 89999)}`;
    setLastOrderRef(orderRef);
    setLastOrderAmount(amount);

    if (method === 'wallet') {
      setWalletBalance((prev) => {
        const next = Math.max(0, prev - amount);
        safeSet('mmv_wallet', next);
        return next;
      });
    }

    const tx: TransactionRecord = {
      id: `tx-${Date.now()}`,
      title: `خرید بسته آزمایش خون و ادرار جامع${couponCode ? ` (${couponCode})` : ''}`,
      titleEn: `Comprehensive Blood & Urine Panel${couponCode ? ` (${couponCode})` : ''}`,
      titleAr: `تحليل الدم والبول الشامل${couponCode ? ` (${couponCode})` : ''}`,
      date: 'امروز',
      amount,
      type: 'debit',
      status: 'success',
    };
    setTransactions((prev) => {
      const next = [tx, ...prev];
      safeSet('mmv_transactions', next);
      return next;
    });

    const pkgRec: PurchasedPackageRecord = {
      id: `pkg-${Date.now()}`,
      title: 'آزمایش خون و ادرار جامع',
      titleEn: 'Comprehensive Blood & Urine Panel',
      titleAr: 'تحليل الدم والبول الشامل',
      date: 'امروز',
      sampling: selectedSampling,
      amount,
      status: 'active',
      badge: selectedSampling === 'home' ? 'اعزام به منزل' : 'مراجعه به کلینیک',
    };
    setPurchasedPackages((prev) => {
      const next = [pkgRec, ...prev];
      safeSet('mmv_packages', next);
      return next;
    });

    return orderRef;
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <AppContext.Provider
      value={{
        route,
        routeParams,
        navigate,
        replaceRoute,
        goBack,
        isAuthenticated,
        loginSuccess,
        logout,
        enterAppFromSplash,
        theme,
        setTheme,
        lang,
        setLang,
        t,
        settingsOpen,
        setSettingsOpen,
        supportOpen,
        setSupportOpen,
        profile,
        updateProfile,
        walletBalance,
        topupWallet,
        transactions,
        purchasedPackages,
        notifications,
        unreadCount,
        markAllNotificationsRead,
        labTests,
        selectedLabId,
        setSelectedLabId,
        saveLabTest,
        selectedSampling,
        setSelectedSampling,
        bookmarkedPackageIds,
        toggleBookmarkPackage,
        savedArticle,
        toggleSaveArticle,
        completeCheckout,
        lastOrderRef,
        lastOrderAmount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
