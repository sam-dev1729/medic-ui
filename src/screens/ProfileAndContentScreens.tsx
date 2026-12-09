import React, { useState } from 'react';
import { BottomNavBar, ContextualHeader, SafeImage } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/assets';
import { formatCurrency, formatNumber } from '../data/i18n';

export const ProfileScreen: React.FC = () => {
  const { navigate, t, lang, profile, updateProfile, walletBalance, setSettingsOpen } = useApp();
  const [healthModalOpen, setHealthModalOpen] = useState(false);

  const fullName = `${profile.firstName} ${profile.lastName}`;
  const initialChar = profile.firstName.trim().charAt(0) || 'ع';

  const toggleCondition = (key: 'asthma' | 'thalassemia' | 'diabetes') => {
    updateProfile({
      conditions: {
        ...profile.conditions,
        [key]: !profile.conditions[key],
      },
    });
  };

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={t.profileHeaderTitle}
        backTo="home"
        rightSlot={
          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            aria-label={t.settingsTitle}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              settings
            </span>
          </button>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        {/* Identity Card */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-12 h-12 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center font-headline text-headline-sm shrink-0">
              {initialChar}
            </div>
            <div className="flex flex-col min-w-0">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface truncate">
                {fullName}
              </h2>
              <span dir="ltr" className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {lang === 'en' ? 'ID: ' : 'کد کاربری: '}
                {profile.userCode}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setHealthModalOpen(true)}
            className="px-3 py-1.5 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant font-label text-label-sm text-light-primary dark:text-dark-primary shrink-0"
          >
            {t.editBtn}
          </button>
        </section>

        {/* Section 1: Personal Info Key-Value Card */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface pb-1">
            {t.secPersonal}
          </h3>
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblName}
            </span>
            <span className="font-label text-label-md">{fullName}</span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblPhone}
            </span>
            <span dir="ltr" className="font-label text-label-md tabular-nums">
              {profile.phone}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblGender}
            </span>
            <span className="font-label text-label-md">
              {profile.gender === 'male' ? t.maleSimple : t.femaleSimple}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblDob}
            </span>
            <span className="font-label text-label-md tabular-nums">
              {profile.dobDay} {profile.dobMonth} {profile.dobYear}
            </span>
          </div>
          <div className="flex items-center justify-between py-2 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblBlood}
            </span>
            <span dir="ltr" className="font-label text-label-md text-light-error dark:text-dark-error">
              {profile.bloodType}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblEmail}
            </span>
            <span dir="ltr" className="font-label text-label-md">
              {profile.email}
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('edit-profile')}
            className="mt-1 py-2.5 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              edit
            </span>
            <span>{t.editProfileFullBtn}</span>
          </button>
        </section>

        {/* Section 2: Active Subscription Plan */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-brand-primary/40 p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              {t.planActive}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-accent text-on-accent font-label text-label-sm">
              {t.planGoldBadge}
            </span>
          </div>
          <h3 className="font-headline text-headline-sm">{t.planTitle}</h3>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {t.planDesc}
          </p>
          <button
            type="button"
            onClick={() => navigate('package-locked')}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-4 py-2.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
          >
            {t.planBtn}
          </button>
        </section>

        {/* Section 3: Account Management List */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-1">
          <h3 className="font-headline text-headline-sm pb-2">{t.secManage}</h3>

          <button
            type="button"
            onClick={() => setHealthModalOpen(true)}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                medical_information
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">{t.mHealth}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mHealthSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('wallet-topup')}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                account_balance_wallet
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md tabular-nums">
                  {t.mWallet} ({formatCurrency(walletBalance, lang)})
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mWalletSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('referral')}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                diversity_3
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">
                  {t.mRefer} ({profile.referralCode})
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {formatNumber(profile.referralCount, lang)} {t.mReferSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('transactions')}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                receipt_long
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">{t.mTx}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mTxSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('package-history')}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                inventory_2
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">{t.mPkgHist}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mPkgHistSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('bank-account')}
            className="w-full py-2.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                credit_card
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">{t.mBank}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mBankSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>

          <button
            type="button"
            onClick={() => setSettingsOpen(true)}
            className="w-full py-2.5 flex items-center justify-between text-start"
          >
            <div className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                tune
              </span>
              <div className="flex flex-col">
                <span className="font-label text-label-md">{t.mSettings}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.mSettingsSub}
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>
        </section>

        {/* Section 4: Contact & Logout */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2">
          <h3 className="font-headline text-headline-sm pb-1">{t.secContact}</h3>
          <div className="flex items-center justify-between py-1.5 text-body-sm font-body">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">{t.cPhone}</span>
            <span dir="ltr" className="tabular-nums font-label">
              ۰۲۱-۱۲۳۴۵۶۷۸
            </span>
          </div>
          <div className="flex items-center justify-between py-1.5 text-body-sm font-body">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">{t.cEmail}</span>
            <span dir="ltr" className="font-label">
              support@medicmetaverse.com
            </span>
          </div>
          <button
            type="button"
            onClick={() => navigate('phone-login')}
            className="mt-1 py-2.5 rounded-lg bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container font-label text-label-md flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              logout
            </span>
            <span>{t.logout}</span>
          </button>
          <p className="text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
            MedicMetaVerse — نسخه ۲.۴.۰
          </p>
        </section>
      </main>

      <BottomNavBar activeTab="profile" />

      {/* Health Info Modal */}
      {healthModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setHealthModalOpen(false)}
        >
          <div
            className="w-full max-w-[360px] rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm">{t.mHealth}</h3>
              <button
                type="button"
                onClick={() => setHealthModalOpen(false)}
                aria-label={t.close}
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant dark:text-dark-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {([
                { key: 'asthma', label: lang === 'en' ? 'Asthma' : 'آسم' },
                { key: 'thalassemia', label: lang === 'en' ? 'Thalassemia Minor' : 'تالاسمی مینور' },
                { key: 'diabetes', label: lang === 'en' ? 'Diabetes' : 'دیابت' },
              ] as const).map((item) => {
                const checked = profile.conditions[item.key];
                return (
                  <label
                    key={item.key}
                    className={`flex items-center justify-between p-2.5 rounded-lg cursor-pointer ${
                      checked
                        ? 'border border-brand-primary bg-light-primary-container/30 dark:bg-dark-primary-container/30'
                        : 'border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    <span className="font-label text-label-md">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleCondition(item.key)}
                      className="rounded text-brand-primary focus:ring-brand-primary"
                    />
                  </label>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setHealthModalOpen(false)}
              className="w-full min-h-[44px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
            >
              {t.saveAndContinue}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const NotificationsScreen: React.FC = () => {
  const { navigate, t, notifications, markAllNotificationsRead } = useApp();
  const [filter, setFilter] = useState<'all' | 'lab' | 'visit' | 'wallet'>('all');

  const filtered = notifications.filter((n) => filter === 'all' || n.category === filter);

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={t.notifHeaderTitle}
        backTo="home"
        rightSlot={
          <button
            type="button"
            onClick={markAllNotificationsRead}
            className="px-2.5 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm shrink-0"
          >
            {t.markAll}
          </button>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {([
            { id: 'all', label: t.notifAll },
            { id: 'lab', label: t.notifLab },
            { id: 'visit', label: t.notifVisit },
            { id: 'wallet', label: t.notifWallet },
          ] as const).map((pill) => {
            const active = filter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setFilter(pill.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-label-md transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        <section className="flex flex-col gap-gutter-sm" aria-label={t.notifHeaderTitle}>
          {filtered.map((n) => {
            const boxStyle =
              n.colorClass === 'primary'
                ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                : n.colorClass === 'secondary'
                  ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                  : 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container';

            return (
              <button
                key={n.id}
                type="button"
                onClick={() => {
                  if (n.clickable) navigate('notification-detail', { notifId: n.id });
                }}
                className="w-full text-start rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex items-start gap-3 hover:border-brand-primary transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg ${boxStyle} flex items-center justify-center shrink-0`}>
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {n.icon}
                  </span>
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                      {t[n.titleKey]}
                    </h2>
                    {n.unread && (
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          n.colorClass === 'secondary' ? 'bg-brand-secondary' : 'bg-brand-primary'
                        }`}
                      />
                    )}
                  </div>
                  <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                    {t[n.bodyKey]}
                  </p>
                  <span
                    className={`font-label text-label-sm tabular-nums ${
                      n.unread
                        ? n.colorClass === 'secondary'
                          ? 'text-light-secondary dark:text-dark-secondary'
                          : 'text-light-primary dark:text-dark-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {t[n.timeKey]}
                  </span>
                </div>
              </button>
            );
          })}
        </section>
      </main>

      <BottomNavBar activeTab="home" />
    </div>
  );
};

export const NotificationDetailScreen: React.FC = () => {
  const { navigate, t, lang } = useApp();

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.n1Title} backTo="notifications" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {t.n1Time}
            </span>
            <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary">
              biotech
            </span>
          </div>
          <h2 className="font-headline text-headline-sm">{t.n1Title}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {t.n1Body}
          </p>
          <button
            type="button"
            onClick={() => navigate('health-report')}
            className="w-full min-h-[44px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
          >
            {lang === 'en' ? 'Open Bio-Twin Report' : 'مشاهده در کارنامه زیستی'}
          </button>
        </section>
      </main>
      <BottomNavBar activeTab="home" />
    </div>
  );
};

export const BlogArticleScreen: React.FC = () => {
  const { navigate, t, savedArticle, toggleSaveArticle } = useApp();

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={t.artHeaderTitle}
        backTo="home"
        rightSlot={
          <button
            type="button"
            onClick={toggleSaveArticle}
            aria-label="Save article"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                savedArticle ? 'material-icon-filled text-light-primary dark:text-dark-primary' : ''
              }`}
              aria-hidden="true"
            >
              bookmark
            </span>
          </button>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <article className="flex flex-col gap-3">
          <SafeImage
            src={ASSETS.BLOG_SLEEP}
            alt="تاثیر ریتم شبانه‌روزی بر بازسازی سلولی"
            className="w-full h-48 object-cover rounded-xl shadow-sm"
            fallbackIcon="article"
          />

          <div className="flex items-center justify-between gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {t.artTag}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {t.artDate}
            </span>
          </div>

          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
            {t.artTitle}
          </h2>

          <div className="flex items-center gap-2.5 py-2 border-y border-light-outline-variant/60 dark:border-dark-outline-variant/60">
            <div className="w-9 h-9 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center font-label text-label-md shrink-0">
              س
            </div>
            <div className="flex flex-col">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {t.authorName}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.authorRole}
              </span>
            </div>
          </div>

          <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface text-pretty">
            {t.artBody1}
          </p>

          <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
            <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {t.takeawaysTitle}
            </h3>
            <div className="flex flex-col gap-2.5">
              <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0 mt-0.5" aria-hidden="true">
                  bedtime
                </span>
                <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface text-pretty">
                  {t.take1}
                </p>
              </div>
              <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-start gap-2">
                <span className="material-symbols-outlined text-[18px] text-light-secondary dark:text-dark-secondary shrink-0 mt-0.5" aria-hidden="true">
                  wb_sunny
                </span>
                <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface text-pretty">
                  {t.take2}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl bg-light-primary-container/60 dark:bg-dark-primary-container/40 border border-brand-primary/30 p-gutter-md flex items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5 min-w-0">
              <span className="font-label text-label-sm text-light-on-primary-container dark:text-dark-on-primary-container">
                {t.relLabel}
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                {t.relTitle}
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('package-detail')}
              className="shrink-0 px-3.5 py-2 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
            >
              {t.relBtn}
            </button>
          </section>
        </article>
      </main>

      <BottomNavBar activeTab="home" />
    </div>
  );
};

export const EditProfileScreen: React.FC = () => {
  const { profile, updateProfile, navigate, lang, t } = useApp();
  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [email, setEmail] = useState(profile.email);
  const [bloodType, setBloodType] = useState(profile.bloodType);
  const [allergies, setAllergies] = useState(profile.allergies);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateProfile({ firstName, lastName, email, bloodType, allergies });
    setSaved(true);
    setTimeout(() => navigate('profile'), 700);
  };

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.editProfileFullBtn} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.fnameLbl}
              </span>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.lnameLbl}
              </span>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
              />
            </label>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblEmail}
            </span>
            <input
              type="email"
              dir="ltr"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.lblBlood}
            </span>
            <select
              dir="ltr"
              value={bloodType}
              onChange={(e) => setBloodType(e.target.value)}
              className="min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
            >
              {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {lang === 'en' ? 'Allergies' : 'آلرژی‌ها و حساسیت‌ها'}
            </span>
            <input
              type="text"
              value={allergies}
              onChange={(e) => setAllergies(e.target.value)}
              className="min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
            />
          </label>
        </section>

        {saved && (
          <div className="p-3 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md">
            {lang === 'en' ? 'Profile updated!' : 'اطلاعات با موفقیت ذخیره شد.'}
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          className="w-full min-h-[48px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
        >
          {t.saveAndContinue}
        </button>
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};

export const WalletTopupScreen: React.FC = () => {
  const { walletBalance, topupWallet, lang, t } = useApp();
  const [amount, setAmount] = useState(500000);
  const [done, setDone] = useState(false);

  const presets = [500000, 1000000, 2000000, 5000000];

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.mWallet} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary p-gutter-lg shadow-sm flex flex-col gap-1">
          <span className="font-label text-label-sm opacity-90">
            {lang === 'en' ? 'Current Wallet Balance' : 'موجودی فعلی کیف پول MEDIC-PAY'}
          </span>
          <span className="font-headline text-headline-lg tabular-nums">
            {formatCurrency(walletBalance, lang)}
          </span>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <h2 className="font-headline text-headline-sm">
            {lang === 'en' ? 'Select Top-up Amount' : 'انتخاب مبلغ شارژ'}
          </h2>
          <div className="grid grid-cols-2 gap-2">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(p)}
                className={`py-2.5 px-3 rounded-lg font-label text-label-md tabular-nums ${
                  amount === p
                    ? 'border-2 border-brand-primary bg-light-primary-container/40 dark:bg-dark-primary-container/40 text-light-primary dark:text-dark-primary'
                    : 'border border-light-outline-variant dark:border-dark-outline-variant'
                }`}
              >
                {formatCurrency(p, lang)}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              topupWallet(amount);
              setDone(true);
              setTimeout(() => setDone(false), 3000);
            }}
            className="w-full min-h-[48px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg"
          >
            {lang === 'en' ? 'Charge Wallet Now' : 'پرداخت و افزایش اعتبار'}
          </button>

          {done && (
            <div className="p-2.5 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {lang === 'en' ? 'Wallet balance credited successfully.' : 'کیف پول شما با موفقیت شارژ شد.'}
            </div>
          )}
        </section>
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};

export const ReferralScreen: React.FC = () => {
  const { profile, lang, t } = useApp();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(profile.referralCode).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.mRefer} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col items-center text-center gap-3">
          <div className="w-14 h-14 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center">
            <span className="material-symbols-outlined text-[28px]">diversity_3</span>
          </div>
          <h2 className="font-headline text-headline-sm">
            {lang === 'en' ? 'Invite Friends & Earn Gold Rewards' : 'دعوت از دوستان و دریافت اعتبار طلایی'}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {formatNumber(profile.referralCount, lang)} {t.mReferSub}
          </p>

          <div className="w-full p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-dashed border-brand-primary flex items-center justify-between">
            <span dir="ltr" className="font-mono text-title-md font-bold text-light-primary dark:text-dark-primary">
              {profile.referralCode}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="px-3 py-1.5 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm"
            >
              {copied ? (lang === 'en' ? 'Copied' : 'کپی شد') : lang === 'en' ? 'Copy' : 'کپی کد'}
            </button>
          </div>
        </section>
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};

export const TransactionsScreen: React.FC = () => {
  const { transactions, lang, t } = useApp();

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.mTx} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-3">
        {transactions.map((tx) => (
          <div
            key={tx.id}
            className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                  tx.type === 'credit'
                    ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                    : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                }`}
              >
                <span className="material-symbols-outlined text-[20px]">
                  {tx.type === 'credit' ? 'south_west' : 'north_east'}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md truncate">
                  {lang === 'en' ? tx.titleEn : lang === 'ar' ? tx.titleAr : tx.title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {tx.date}
                </span>
              </div>
            </div>
            <span
              className={`font-label text-label-md shrink-0 tabular-nums ${
                tx.type === 'credit'
                  ? 'text-light-primary dark:text-dark-primary'
                  : 'text-light-on-surface dark:text-dark-on-surface'
              }`}
            >
              {tx.type === 'credit' ? '+' : '-'} {formatCurrency(tx.amount, lang)}
            </span>
          </div>
        ))}
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};

export const PackageHistoryScreen: React.FC = () => {
  const { purchasedPackages, lang, t } = useApp();

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.mPkgHist} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-3">
        {purchasedPackages.map((pkg) => (
          <div
            key={pkg.id}
            className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                {pkg.badge}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {pkg.date}
              </span>
            </div>
            <h2 className="font-headline text-title-md">
              {lang === 'en' ? pkg.titleEn : lang === 'ar' ? pkg.titleAr : pkg.title}
            </h2>
            <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
              {formatCurrency(pkg.amount, lang)}
            </span>
          </div>
        ))}
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};

export const BankAccountScreen: React.FC = () => {
  const { profile, updateProfile, lang, t } = useApp();
  const [card, setCard] = useState(profile.bankCard);
  const [iban, setIban] = useState(profile.iban);
  const [saved, setSaved] = useState(false);

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader title={t.mBank} backTo="profile" />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {lang === 'en' ? 'Card Number' : 'شماره کارت بانکی'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={card}
              onChange={(e) => setCard(e.target.value)}
              className="min-h-11 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-mono text-body-md tabular-nums"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {lang === 'en' ? 'IBAN (Sheba)' : 'شماره شبا (IR)'}
            </span>
            <input
              type="text"
              dir="ltr"
              value={iban}
              onChange={(e) => setIban(e.target.value)}
              className="min-h-11 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-mono text-body-sm tabular-nums"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              updateProfile({ bankCard: card, iban });
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            className="w-full min-h-[44px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-md"
          >
            {t.saveAndContinue}
          </button>
          {saved && (
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              {lang === 'en' ? 'Bank account updated.' : 'اطلاعات بانکی با موفقیت ثبت شد.'}
            </span>
          )}
        </section>
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};
