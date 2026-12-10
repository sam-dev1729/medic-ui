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

export const AppShellLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { route } = useApp();
  const isFullScreenSplash = route === 'splash-1' || route === 'splash-2';

  return (
    <div className="min-h-screen w-full bg-light-surface-container-low dark:bg-dark-surface-container-lowest sm:bg-gradient-to-br sm:from-light-surface-container-low sm:via-light-surface sm:to-light-surface-container dark:sm:from-dark-surface-container-lowest dark:sm:via-dark-surface dark:sm:to-dark-surface-container sm:flex sm:items-start sm:justify-center sm:py-4 sm:px-4 transition-colors">
      {/* Real Mobile-First WebApp Viewport */}
      <div
        className={`w-full max-w-[420px] mx-auto min-h-screen sm:min-h-[calc(100vh-2rem)] relative overflow-x-clip flex flex-col sm:rounded-2xl sm:border sm:border-light-outline-variant/70 sm:dark:border-dark-outline-variant/80 sm:shadow-2xl ${
          isFullScreenSplash ? 'bg-dark-surface' : 'bg-light-surface dark:bg-dark-surface'
        }`}
      >
        {children}
      </div>

      <SettingsModal />
      <SupportModal />
    </div>
  );
};
