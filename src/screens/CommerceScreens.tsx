import React, { useState } from 'react';
import { BottomNavBar, ContextualHeader, SafeImage } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/assets';
import { formatCurrency } from '../data/i18n';
import { PaymentMethod } from '../types/app';

const BASE_PRICE = 1450000;

interface CouponDef {
  code: string;
  type: 'percent' | 'fixed';
  value: number;
  max?: number;
  labelFa: string;
  labelEn: string;
  labelAr: string;
}

const COUPONS: Record<string, CouponDef> = {
  META20: {
    code: 'META20',
    type: 'percent',
    value: 20,
    max: 350000,
    labelFa: 'کد META20 اعمال شد (۲۰٪ تخفیف)',
    labelEn: 'META20 applied (20% off)',
    labelAr: 'تم تطبيق META20 (خصم ٢٠٪)',
  },
  GOLD150: {
    code: 'GOLD150',
    type: 'fixed',
    value: 150000,
    labelFa: 'کد GOLD150 اعمال شد (۱۵۰,۰۰۰ تومان تخفیف)',
    labelEn: 'GOLD150 applied (150,000 Toman off)',
    labelAr: 'تم تطبيق GOLD150 (خصم ١٥٠,٠٠٠ تومان)',
  },
};

export const PackageDetailScreen: React.FC = () => {
  const {
    navigate,
    t,
    lang,
    selectedSampling,
    setSelectedSampling,
    bookmarkedPackageIds,
    toggleBookmarkPackage,
  } = useApp();

  const isBookmarked = bookmarkedPackageIds.includes('pkg-blood-urine');

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={t.pkgHeaderTitle}
        backTo="features"
        rightSlot={
          <button
            type="button"
            onClick={() => toggleBookmarkPackage('pkg-blood-urine')}
            aria-label="Bookmark"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface shrink-0"
          >
            <span
              className={`material-symbols-outlined text-[20px] ${
                isBookmarked ? 'material-icon-filled text-light-primary dark:text-dark-primary' : ''
              }`}
              aria-hidden="true"
            >
              bookmark
            </span>
          </button>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm">
          <div className="relative h-44 w-full">
            <SafeImage
              src={ASSETS.PKG_BLOOD_URINE}
              alt="آزمایش خون و ادرار جامع"
              className="w-full h-full object-cover"
              fallbackIcon="biotech"
            />
          </div>
          <div className="p-gutter-md flex flex-col gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                {t.pkgBadge}
              </span>
              <span className="font-headline text-headline-sm text-light-primary dark:text-dark-primary tabular-nums">
                {formatCurrency(BASE_PRICE, lang)}
              </span>
            </div>
            <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface text-balance">
              {t.pkgTitle}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.pkgDesc}
            </p>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
              <div className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col items-center gap-0.5 text-center">
                <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                  schedule
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {t.attr1Val}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.attr1Lbl}
                </span>
              </div>

              <div className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col items-center gap-0.5 text-center">
                <span className="material-symbols-outlined text-[18px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                  biotech
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                  {t.attr2Val}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.attr2Lbl}
                </span>
              </div>

              <div className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col items-center gap-0.5 text-center">
                <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                  home_health
                </span>
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {t.attr3Val}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.attr3Lbl}
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.includedTitle}
          </h3>
          <ul className="flex flex-col gap-2.5">
            {[t.inc1, t.inc2, t.inc3, t.inc4].map((inc) => (
              <li key={inc} className="flex items-center gap-2.5">
                <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">{inc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.samplingTitle}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {(['home', 'clinic'] as const).map((method) => {
              const active = selectedSampling === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => setSelectedSampling(method)}
                  className={`p-3 rounded-lg flex flex-col items-start gap-1 text-start transition-colors ${
                    active
                      ? 'border-2 border-brand-primary bg-light-primary-container/40 dark:bg-dark-primary-container/40'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high'
                  }`}
                >
                  <span
                    className={`material-symbols-outlined text-[20px] ${
                      method === 'home' ? 'text-light-primary dark:text-dark-primary' : 'text-light-secondary dark:text-dark-secondary'
                    }`}
                    aria-hidden="true"
                  >
                    {method === 'home' ? 'home' : 'local_hospital'}
                  </span>
                  <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                    {method === 'home' ? t.sampleHome : t.sampleClinic}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {method === 'home' ? t.sampleHomeSub : t.sampleClinicSub}
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => navigate('invoice-discount')}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              receipt_long
            </span>
            <span>{t.reserveBtn}</span>
          </button>
        </section>
      </main>

      <BottomNavBar activeTab="features" />
    </div>
  );
};

export const InvoiceDiscountScreen: React.FC = () => {
  const { navigate, t, lang, selectedSampling, walletBalance, completeCheckout } = useApp();
  const [couponInput, setCouponInput] = useState('META20');
  const [activeCode, setActiveCode] = useState<string | null>('META20');
  const [errorBanner, setErrorBanner] = useState<string | null>(null);
  const [payMethod, setPayMethod] = useState<PaymentMethod>('wallet');

  const activeCoupon = activeCode ? COUPONS[activeCode] : null;
  const discount = activeCoupon
    ? activeCoupon.type === 'percent'
      ? Math.min(Math.round((BASE_PRICE * activeCoupon.value) / 100), activeCoupon.max || Infinity)
      : activeCoupon.value
    : 0;
  const totalPayable = Math.max(0, BASE_PRICE - discount);

  const getCouponLabel = (c: CouponDef) => (lang === 'en' ? c.labelEn : lang === 'ar' ? c.labelAr : c.labelFa);

  const applyCode = (raw: string) => {
    const code = raw.trim().toUpperCase();
    if (!code || !COUPONS[code]) {
      setErrorBanner(t.invalidCode);
      return;
    }
    setErrorBanner(null);
    setActiveCode(code);
    setCouponInput(code);
  };

  const handleCheckout = () => {
    completeCheckout(totalPayable, payMethod, activeCode);
    navigate('payment-success');
  };

  const checkoutBtnText =
    lang === 'en'
      ? `Confirm & Pay (${formatCurrency(totalPayable, lang)})`
      : lang === 'ar'
        ? `تأكيد والدفع (${formatCurrency(totalPayable, lang)})`
        : `تایید و پرداخت (${formatCurrency(totalPayable, lang)})`;

  return (
    <div className="min-h-screen flex flex-col pb-10">
      <ContextualHeader
        title={t.invHeaderTitle}
        backTo="package-detail"
        rightSlot={
          <span
            dir="ltr"
            className="px-2.5 py-1 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[11px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0"
          >
            #INV-892
          </span>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5 shadow-sm flex items-center gap-3">
          <SafeImage
            src={ASSETS.PKG_BLOOD_URINE}
            alt={t.pkgTitle}
            className="w-16 h-16 rounded-lg object-cover shrink-0 border border-light-outline-variant/50 dark:border-dark-outline-variant/50"
            fallbackIcon="biotech"
          />
          <div className="flex-1 min-w-0 flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="px-2 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                {t.pkgBadge}
              </span>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {selectedSampling === 'home' ? t.pkgSamplingHome : t.pkgSamplingClinic}
              </span>
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface truncate">
              {t.pkgTitle}
            </h2>
            <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">
              {formatCurrency(BASE_PRICE, lang)}
            </span>
          </div>
        </section>

        {/* Discount Code Input & Active Coupons */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                confirmation_number
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.discountTitle}
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded-full bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container font-label text-label-sm">
              {t.couponsCount}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span
                className="material-symbols-outlined text-[18px] text-light-outline dark:text-dark-on-surface-variant absolute top-1/2 -translate-y-1/2 start-3 pointer-events-none"
                aria-hidden="true"
              >
                local_offer
              </span>
              <input
                type="text"
                dir="ltr"
                value={couponInput}
                onChange={(e) => setCouponInput(e.target.value)}
                aria-label={t.discountTitle}
                placeholder="META20"
                className="w-full min-h-[44px] ps-9 pe-3 py-2 rounded-md bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[13px] font-semibold uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface placeholder:text-light-outline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary focus:border-brand-primary"
              />
            </div>
            <button
              type="button"
              onClick={() => applyCode(couponInput)}
              className="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-md bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-md shrink-0 hover:opacity-95 active:scale-95 transition-transform"
            >
              {t.applyBtn}
            </button>
          </div>

          {(errorBanner || activeCoupon) && (
            <div
              className={`flex items-center justify-between gap-2 p-2.5 rounded-lg border ${
                errorBanner
                  ? 'bg-light-error-container dark:bg-dark-error-container border-light-error/30 dark:border-dark-error/30'
                  : 'bg-light-primary-container/60 dark:bg-dark-primary-container/50 border-light-primary/30 dark:border-dark-primary/30'
              }`}
            >
              <div className="flex items-center gap-2 min-w-0">
                <span
                  className={`material-symbols-outlined text-[18px] shrink-0 ${
                    errorBanner ? 'text-light-error dark:text-dark-error' : 'text-light-primary dark:text-dark-primary'
                  }`}
                  aria-hidden="true"
                >
                  {errorBanner ? 'error' : 'check_circle'}
                </span>
                <p
                  className={`font-body text-body-sm truncate ${
                    errorBanner
                      ? 'text-light-on-error-container dark:text-dark-on-error-container'
                      : 'text-light-on-primary-container dark:text-dark-on-primary-container'
                  }`}
                >
                  {errorBanner || (activeCoupon ? getCouponLabel(activeCoupon) : '')}
                </p>
              </div>
              {!errorBanner && activeCoupon && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveCode(null);
                    setCouponInput('');
                  }}
                  className="min-h-8 px-2 py-1 rounded text-light-error dark:text-dark-error font-label text-label-sm shrink-0 hover:underline"
                >
                  {t.removeBtn}
                </button>
              )}
            </div>
          )}

          <div className="flex flex-col gap-2 pt-1">
            <span className="font-label text-label-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.availableCouponsTitle}
            </span>

            {[
              { code: 'META20', badge: t.coupon1Badge, desc: t.coupon1Desc, exp: t.coupon1Exp, accent: 'primary' },
              { code: 'GOLD150', badge: t.coupon2Badge, desc: t.coupon2Desc, exp: t.coupon2Exp, accent: 'secondary' },
            ].map((c) => {
              const selected = activeCode === c.code;
              return (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => applyCode(c.code)}
                  className={`w-full p-3 rounded-lg flex items-start justify-between gap-2 text-start transition-colors ${
                    selected
                      ? 'border-2 border-brand-primary bg-light-primary-container/25 dark:bg-dark-primary-container/25'
                      : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high'
                  }`}
                >
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        dir="ltr"
                        className={`font-mono text-[12px] font-semibold ${
                          c.accent === 'primary' ? 'text-light-primary dark:text-dark-primary' : 'text-light-secondary dark:text-dark-secondary'
                        }`}
                      >
                        {c.code}
                      </span>
                      <span
                        className={`px-1.5 py-0.5 rounded font-label text-[10px] font-semibold ${
                          c.accent === 'primary'
                            ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                            : 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                        }`}
                      >
                        {c.badge}
                      </span>
                    </div>
                    <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">{c.desc}</span>
                    <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {c.exp}
                    </span>
                  </div>
                  <span
                    className={`material-symbols-outlined text-[20px] shrink-0 ${
                      selected
                        ? 'material-icon-filled text-light-primary dark:text-dark-primary'
                        : 'text-light-outline dark:text-dark-outline'
                    }`}
                    aria-hidden="true"
                  >
                    {selected ? 'check_circle' : 'radio_button_unchecked'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Itemized Purchase Invoice */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                receipt_long
              </span>
              <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.invoiceTitle}
              </h3>
            </div>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {t.invoiceDate}
            </span>
          </div>

          <div className="flex flex-col gap-2.5 pt-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.invPkgPriceLbl}
              </span>
              <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {formatCurrency(BASE_PRICE, lang)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.invSamplingLbl}
              </span>
              <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                {t.invSamplingVal}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.invDiscountLbl}
              </span>
              <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">
                {discount > 0 ? `- ${formatCurrency(discount, lang)}` : formatCurrency(0, lang)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-2">
              <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.invTaxLbl}
              </span>
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {t.invTaxVal}
              </span>
            </div>
          </div>

          <div className="border-t border-dashed border-light-outline-variant dark:border-dark-outline-variant pt-3 flex items-center justify-between gap-2">
            <span className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
              {t.invTotalLbl}
            </span>
            <span className="font-headline text-headline-md text-light-primary dark:text-dark-primary tabular-nums">
              {formatCurrency(totalPayable, lang)}
            </span>
          </div>
        </section>

        {/* Payment Method Selector */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <h3 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.paymentTitle}
          </h3>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setPayMethod('wallet')}
              className={`w-full p-3 rounded-lg flex items-center justify-between gap-3 text-start transition-colors ${
                payMethod === 'wallet'
                  ? 'border-2 border-brand-primary bg-light-primary-container/25 dark:bg-dark-primary-container/25'
                  : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                  account_balance_wallet
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {t.payWallet}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {lang === 'en' ? 'Balance: ' : lang === 'ar' ? 'الرصيد: ' : 'موجودی: '}
                    {formatCurrency(walletBalance, lang)}
                  </span>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 ${
                  payMethod === 'wallet'
                    ? 'material-icon-filled text-light-primary dark:text-dark-primary'
                    : 'text-light-outline dark:text-dark-outline'
                }`}
                aria-hidden="true"
              >
                {payMethod === 'wallet' ? 'radio_button_checked' : 'radio_button_unchecked'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setPayMethod('gateway')}
              className={`w-full p-3 rounded-lg flex items-center justify-between gap-3 text-start transition-colors ${
                payMethod === 'gateway'
                  ? 'border-2 border-brand-primary bg-light-primary-container/25 dark:bg-dark-primary-container/25'
                  : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="material-symbols-outlined text-[22px] text-light-secondary dark:text-dark-secondary shrink-0" aria-hidden="true">
                  credit_card
                </span>
                <div className="flex flex-col min-w-0">
                  <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                    {t.payGateway}
                  </span>
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.payGatewaySub}
                  </span>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-[20px] shrink-0 ${
                  payMethod === 'gateway'
                    ? 'material-icon-filled text-light-primary dark:text-dark-primary'
                    : 'text-light-outline dark:text-dark-outline'
                }`}
                aria-hidden="true"
              >
                {payMethod === 'gateway' ? 'radio_button_checked' : 'radio_button_unchecked'}
              </span>
            </button>
          </div>
        </section>

        <div className="pt-1">
          <button
            type="button"
            onClick={handleCheckout}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              verified
            </span>
            <span className="tabular-nums">{checkoutBtnText}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export const PaymentSuccessScreen: React.FC = () => {
  const { navigate, lang, lastOrderRef, lastOrderAmount } = useApp();

  return (
    <main className="min-h-screen flex flex-col justify-between p-gutter-md bg-light-surface dark:bg-dark-surface">
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-4">
        <div className="w-20 h-20 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-primary dark:text-dark-primary flex items-center justify-center shadow-sm">
          <span className="material-symbols-outlined text-[42px] material-icon-filled" aria-hidden="true">
            check_circle
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
            {lang === 'en' ? 'Payment Successful!' : lang === 'ar' ? 'تم الدفع بنجاح!' : 'پرداخت با موفقیت انجام شد!'}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty max-w-xs">
            {lang === 'en'
              ? 'Your diagnostic panel order is active. Our dispatch team will coordinate sampling shortly.'
              : 'سفارش بسته آزمایش شما ثبت شد. هماهنگی اعزام نمونه‌گیر یا پذیرش کلینیک از طریق پیامک ارسال می‌شود.'}
          </p>
        </div>

        <div className="w-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-2.5 shadow-sm">
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {lang === 'en' ? 'Reference Code' : 'کد رهگیری سفارش'}
            </span>
            <span dir="ltr" className="font-mono font-semibold text-light-primary dark:text-dark-primary">
              {lastOrderRef}
            </span>
          </div>
          <div className="flex items-center justify-between text-body-sm">
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {lang === 'en' ? 'Amount Paid' : 'مبلغ پرداخت‌شده'}
            </span>
            <span className="font-label text-label-md tabular-nums">
              {formatCurrency(lastOrderAmount, lang)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5 pb-gutter-sm">
        <button
          type="button"
          onClick={() => navigate('package-history')}
          className="w-full min-h-[48px] rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm"
        >
          {lang === 'en' ? 'View Package History' : 'مشاهده تاریخچه بسته‌ها'}
        </button>
        <button
          type="button"
          onClick={() => navigate('home')}
          className="w-full min-h-[44px] rounded-md border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md"
        >
          {lang === 'en' ? 'Return Home' : 'بازگشت به صفحه اصلی'}
        </button>
      </div>
    </main>
  );
};

export const PackageLockedScreen: React.FC = () => {
  const { navigate, lang } = useApp();

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={lang === 'en' ? 'Enterprise Plan Upgrade' : lang === 'ar' ? 'ترقية خطة المؤسسات' : 'ارتقاء به پلن Enterprise'}
        backTo="profile"
      />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-secondary-container/60 dark:bg-dark-secondary-container/40 border border-brand-secondary/30 p-gutter-lg flex flex-col items-center text-center gap-3">
          <div className="w-16 h-16 rounded-full bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
              workspace_premium
            </span>
          </div>
          <h2 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {lang === 'en' ? 'MedicMetaVerse Enterprise' : 'اشتراک ویژه Enterprise متاورس'}
          </h2>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            {lang === 'en'
              ? 'Unlock whole-genome sequencing (30x WGS), quarterly longevity panels, and dedicated family physician support.'
              : 'دسترسی کامل به توالی‌یابی ژنوم کامل (WGS 30x)، چکاپ فصلی طول عمر و مشاوره اختصاصی پزشک خانواده.'}
          </p>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2.5">
          {[
            lang === 'en' ? 'Whole Genome Sequencing & 120+ Genetic Risk Scores' : 'توالی‌یابی کامل ژنوم و تحلیل ۱۲۰ شاخص ریسک بیماری',
            lang === 'en' ? 'Unlimited Lab Extraction & Home Nurse Dispatch' : 'استخراج نامحدود آزمایش‌ها و اعزام رایگان پرستار در منزل',
            lang === 'en' ? 'Priority 3D Bio-Twin Specialist Consultations' : 'ویزیت فوری متخصصین بر روی همزاد دیجیتال ۳ بعدی',
          ].map((feat) => (
            <div key={feat} className="flex items-center gap-2.5">
              <span className="material-symbols-outlined text-[18px] text-light-secondary dark:text-dark-secondary">
                verified
              </span>
              <span className="font-body text-body-md">{feat}</span>
            </div>
          ))}
        </section>

        <button
          type="button"
          onClick={() => navigate('package-detail')}
          className="w-full min-h-[48px] rounded-md bg-light-secondary dark:bg-dark-secondary text-light-on-secondary dark:text-dark-on-secondary font-label text-label-lg shadow-sm"
        >
          {lang === 'en' ? 'Explore Active Packages' : 'مشاهده بسته‌های فعال قابل خرید'}
        </button>
      </main>
      <BottomNavBar activeTab="profile" />
    </div>
  );
};
