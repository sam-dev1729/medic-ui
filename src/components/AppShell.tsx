import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Language, RouteId, ThemeMode } from '../types/app';

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}> = ({ src, alt, className = '', fallbackIcon = 'image' }) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-light-surface-container dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[36px] opacity-60" aria-hidden="true">
          {fallbackIcon}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
    />
  );
};

export const TopAppHeader: React.FC = () => {
  const { t, navigate, unreadCount, setSettingsOpen, setSupportOpen } = useApp();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-gutter-md py-3 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
      <button
        type="button"
        onClick={() => navigate('home')}
        className="flex items-center gap-2 text-start focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-lg"
      >
        <div className="w-9 h-9 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            biotech
          </span>
        </div>
        <div className="flex flex-col">
          <span
            dir="ltr"
            className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface leading-tight text-start"
          >
            Medic<span className="text-light-primary dark:text-dark-primary">Meta</span>
            <span className="text-light-secondary dark:text-dark-secondary">Verse</span>
          </span>
          <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
            {t.brandSub}
          </span>
        </div>
      </button>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => navigate('notifications')}
          aria-label={t.notifHeaderTitle}
          className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            notifications
          </span>
          {unreadCount > 0 && (
            <span className="absolute top-2 end-2 w-2 h-2 rounded-full bg-accent ring-2 ring-light-surface-container-lowest dark:ring-dark-surface-container" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setSettingsOpen(true)}
          aria-label={t.settingsTitle}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            settings
          </span>
        </button>

        <button
          type="button"
          onClick={() => setSupportOpen(true)}
          aria-label={t.cPhone}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:border-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            support_agent
          </span>
        </button>
      </div>
    </header>
  );
};

export const ContextualHeader: React.FC<{
  title: string;
  backTo: RouteId;
  rightSlot?: React.ReactNode;
}> = ({ title, backTo, rightSlot }) => {
  const { goBack, t } = useApp();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-2 px-gutter-md py-3 bg-light-surface/90 dark:bg-dark-surface/90 backdrop-blur-md border-b border-light-outline-variant/60 dark:border-dark-outline-variant/60">
      <div className="flex items-center gap-2 min-w-0">
        <button
          type="button"
          onClick={() => goBack(backTo)}
          aria-label={t.back}
          className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shrink-0 hover:border-brand-primary transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
        >
          <span
            className="material-symbols-outlined text-[20px] rtl:rotate-0 ltr:rotate-180"
            aria-hidden="true"
          >
            arrow_forward
          </span>
        </button>
        <h1 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface truncate">
          {title}
        </h1>
      </div>
      {rightSlot ? rightSlot : <span className="w-10 shrink-0" />}
    </header>
  );
};

export const BottomNavBar: React.FC<{
  activeTab: 'home' | 'features' | 'health-report' | 'profile';
}> = ({ activeTab }) => {
  const { navigate, t } = useApp();

  const items: Array<{ id: 'home' | 'features' | 'health-report' | 'profile'; icon: string; label: string }> = [
    { id: 'home', icon: 'home', label: t.navHome },
    { id: 'features', icon: 'medical_services', label: t.navFeatures },
    { id: 'health-report', icon: 'monitoring', label: t.navReport },
    { id: 'profile', icon: 'person', label: t.navProfile },
  ];

  return (
    <nav
      aria-label="ناوبری اصلی"
      className="sticky bottom-3 z-30 w-full px-gutter-md mt-auto pt-4 pointer-events-none"
    >
      <div className="pointer-events-auto grid grid-cols-4 gap-1 p-2 rounded-xl bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 border border-light-outline-variant dark:border-dark-outline-variant backdrop-blur-lg shadow-lg">
        {items.map((item) => {
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => navigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={`flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg font-label text-label-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                active
                  ? 'text-light-primary dark:text-dark-primary'
                  : 'text-light-outline dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[22px] ${active ? 'material-icon-filled' : ''}`}
                aria-hidden="true"
              >
                {item.icon}
              </span>
              <span className="font-label text-label-sm truncate max-w-full">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export const SettingsModal: React.FC = () => {
  const { settingsOpen, setSettingsOpen, theme, setTheme, lang, setLang, t } = useApp();

  if (!settingsOpen) return null;

  const themes: Array<{ id: ThemeMode; label: string }> = [
    { id: 'auto', label: t.themeAuto },
    { id: 'light', label: t.themeLight },
    { id: 'dark', label: t.themeDark },
  ];

  const langs: Array<{ id: Language; label: string }> = [
    { id: 'fa', label: 'فارسی' },
    { id: 'en', label: 'English' },
    { id: 'ar', label: 'العربية' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-gutter-md"
      onClick={() => setSettingsOpen(false)}
    >
      <div
        className="w-full max-w-[360px] rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-md shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.settingsTitle}
          </h3>
          <button
            type="button"
            onClick={() => setSettingsOpen(false)}
            aria-label={t.close}
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.themeLabel}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {themes.map((m) => {
              const active = theme === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setTheme(m.id)}
                  className={`py-2 px-2 rounded-md font-label text-label-md transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.langLabel}
          </span>
          <div className="grid grid-cols-3 gap-2">
            {langs.map((l) => {
              const active = lang === l.id;
              return (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLang(l.id)}
                  className={`py-2 px-2 rounded-md font-label text-label-md transition-colors ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export const SupportModal: React.FC = () => {
  const { supportOpen, setSupportOpen, t, lang } = useApp();

  if (!supportOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-gutter-md"
      onClick={() => setSupportOpen(false)}
    >
      <div
        className="w-full max-w-[360px] rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-3 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary">
              support_agent
            </span>
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {lang === 'en' ? 'Clinical Support' : lang === 'ar' ? 'الدعم السريري' : 'پشتیبانی بالینی ۲۴ ساعته'}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setSupportOpen(false)}
            aria-label={t.close}
            className="w-9 h-9 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {lang === 'en'
            ? 'Our clinical specialists and genetics counselors are available daily from 8:00 AM to 10:00 PM.'
            : lang === 'ar'
              ? 'فريقنا السريري ومستشارو الجينوم متاحون يومياً للإجابة عن استفساراتكم.'
              : 'تیم پزشکان و کارشناسان آزمایشگاه متاورس همه‌روزه پاسخگوی سوالات بالینی و نتایج آزمایش‌های شما هستند.'}
        </p>

        <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high p-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">{t.cPhone}</span>
            <span dir="ltr" className="font-label tabular-nums text-light-primary dark:text-dark-primary">
              021-12345678
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">{t.cEmail}</span>
            <span dir="ltr" className="font-label text-light-secondary dark:text-dark-secondary">
              support@medicmetaverse.com
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setSupportOpen(false)}
          className="w-full min-h-[44px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
        >
          {t.close}
        </button>
      </div>
    </div>
  );
};

const DESKTOP_SCREENS: Array<{
  groupFa: string;
  groupEn: string;
  groupAr: string;
  items: Array<{ id: RouteId; icon: string; fa: string; en: string; ar: string }>;
}> = [
  {
    groupFa: 'جریان اصلی',
    groupEn: 'Core Navigation',
    groupAr: 'التنقل الأساسي',
    items: [
      { id: 'home', icon: 'home', fa: 'صفحه اصلی', en: 'Home', ar: 'الرئيسية' },
      { id: 'features', icon: 'medical_services', fa: 'امکانات و بسته‌ها', en: 'Features & Packages', ar: 'المزايا والباقات' },
      { id: 'health-report', icon: 'monitoring', fa: 'کارنامه جامع زیستی', en: 'Bio-Health Report', ar: 'التقرير الحيوي' },
      { id: 'profile', icon: 'person', fa: 'پروفایل و حساب', en: 'Profile & Account', ar: 'الملف الشخصي' },
    ],
  },
  {
    groupFa: 'آزمایشگاه و ژنتیک',
    groupEn: 'Lab & Genomics',
    groupAr: 'المختبر والجينوم',
    items: [
      { id: 'lab-tests', icon: 'biotech', fa: 'آزمایش‌های من و آپلود', en: 'My Lab Tests', ar: 'تحاليلي الطبية' },
      { id: 'lab-upload-confirm', icon: 'cloud_upload', fa: 'تایید و آپلود فایل', en: 'Upload Confirm', ar: 'تأكيد الرفع' },
      { id: 'lab-extracted', icon: 'fact_check', fa: 'پارامترهای استخراج‌شده', en: 'Extracted Params', ar: 'القيم المستخرجة' },
      { id: 'ancestry-report', icon: 'public', fa: 'تباریابی ژنتیکی', en: 'Genetic Ancestry', ar: 'النسب الجيني' },
    ],
  },
  {
    groupFa: 'خرید، محتوا و ورود',
    groupEn: 'Commerce & Auth',
    groupAr: 'الباقات والدخول',
    items: [
      { id: 'package-detail', icon: 'science', fa: 'جزئیات بسته سلامت', en: 'Package Detail', ar: 'تفاصيل الباقة' },
      { id: 'invoice-discount', icon: 'receipt_long', fa: 'کد تخفیف و فاکتور', en: 'Discount & Invoice', ar: 'الخصم والفاتورة' },
      { id: 'notifications', icon: 'notifications', fa: 'اعلانات بالینی', en: 'Notifications', ar: 'الإشعارات' },
      { id: 'blog-article', icon: 'article', fa: 'مقاله وبلاگ پزشکی', en: 'Medical Article', ar: 'المقال الطبي' },
      { id: 'splash-1', icon: 'auto_awesome', fa: 'اسپلش اول', en: 'Splash 1', ar: 'شاشة البداية ١' },
      { id: 'splash-2', icon: 'genetics', fa: 'اسپلش دوم', en: 'Splash 2', ar: 'شاشة البداية ٢' },
      { id: 'phone-login', icon: 'login', fa: 'ورود و ثبت‌نام', en: 'Phone Auth (3-Step)', ar: 'تسجيل الدخول' },
    ],
  },
];

export const AppShellLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route, navigate, lang, theme, setTheme, setLang, t } = useApp();
  const isFullScreenSplash = route === 'splash-1' || route === 'splash-2';

  const getLabel = (item: { fa: string; en: string; ar: string }) =>
    lang === 'en' ? item.en : lang === 'ar' ? item.ar : item.fa;

  return (
    <div className="min-h-screen w-full bg-light-surface-container-low dark:bg-dark-surface-container-lowest lg:flex lg:justify-center lg:gap-6 lg:py-4 lg:px-6 transition-colors">
      {/* Subtle Desktop Companion Navigation Rail (hidden on mobile/tablet) */}
      <aside className="hidden lg:flex lg:w-64 xl:w-72 shrink-0 flex-col gap-3 sticky top-4 self-start max-h-[calc(100vh-2rem)] overflow-y-auto rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant/80 dark:border-dark-outline-variant p-4 shadow-sm">
        <div className="flex items-center justify-between pb-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[18px]">biotech</span>
            </div>
            <div className="flex flex-col">
              <span dir="ltr" className="font-title text-label-lg text-light-on-surface dark:text-dark-on-surface">
                Medic<span className="text-light-primary dark:text-dark-primary">Meta</span>
                <span className="text-light-secondary dark:text-dark-secondary">Verse</span>
              </span>
              <span className="font-label text-[10px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.brandSub}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label={t.themeLabel}
              className="w-8 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:border-brand-primary"
            >
              <span className="material-symbols-outlined text-[16px]">
                {theme === 'dark' ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setLang(lang === 'fa' ? 'en' : lang === 'en' ? 'ar' : 'fa')}
              aria-label={t.langLabel}
              className="px-2 h-8 rounded-full border border-light-outline-variant dark:border-dark-outline-variant font-label text-[11px] uppercase text-light-on-surface dark:text-dark-on-surface hover:border-brand-primary"
            >
              {lang}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {DESKTOP_SCREENS.map((group) => (
            <div key={group.groupEn} className="flex flex-col gap-1">
              <span className="font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant px-2">
                {lang === 'en' ? group.groupEn : lang === 'ar' ? group.groupAr : group.groupFa}
              </span>
              {group.items.map((item) => {
                const active = route === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.id)}
                    className={`flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-start font-label text-label-md transition-colors ${
                      active
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <span className={`material-symbols-outlined text-[18px] ${active ? 'material-icon-filled' : ''}`}>
                      {item.icon}
                    </span>
                    <span className="truncate">{getLabel(item)}</span>
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      {/* Main Mobile-First Stitch App Canvas */}
      <div
        className={`w-full max-w-[390px] mx-auto lg:mx-0 min-h-screen lg:min-h-[calc(100vh-2rem)] relative overflow-x-clip flex flex-col lg:rounded-xl lg:border lg:border-light-outline-variant/80 lg:dark:border-dark-outline-variant lg:shadow-xl ${
          isFullScreenSplash ? '' : 'bg-light-surface dark:bg-dark-surface'
        }`}
      >
        {children}
      </div>

      <SettingsModal />
      <SupportModal />
    </div>
  );
};
