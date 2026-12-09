import React, { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/assets';
import { SafeImage } from '../components/AppShell';

export const SplashScreen1: React.FC = () => {
  const { navigate, lang } = useApp();

  return (
    <main className="splash-radial-bg min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-gutter-lg">
      <button
        type="button"
        onClick={() => navigate('splash-2')}
        aria-label={lang === 'en' ? 'Enter Splash Screen 2' : 'ورود به اسپلش دوم'}
        className="logo-reveal flex flex-col items-center gap-3 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl p-4 cursor-pointer group"
      >
        <svg className="w-16 h-16 drop-shadow-sm group-hover:scale-105 transition-transform" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="dnaGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="52%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#F6E05E" />
            </linearGradient>
          </defs>
          <path d="M18 10C18 22 46 26 46 32C46 38 18 42 18 54" stroke="url(#dnaGoldGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M46 10C46 22 18 26 18 32C18 38 46 42 46 54" stroke="url(#dnaGoldGrad)" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="21" y1="16" x2="43" y2="16" stroke="url(#dnaGoldGrad)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="25" y1="24" x2="39" y2="24" stroke="url(#dnaGoldGrad)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="25" y1="40" x2="39" y2="40" stroke="url(#dnaGoldGrad)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="21" y1="48" x2="43" y2="48" stroke="url(#dnaGoldGrad)" strokeWidth="3.5" strokeLinecap="round" />
        </svg>

        <span dir="ltr" className="font-title text-headline-lg tracking-tight logo-gold-text drop-shadow-sm">
          <strong className="font-extrabold">M</strong>
          <span className="font-normal">edic</span>
          <strong className="font-extrabold">M</strong>
          <span className="font-normal">eta</span>
          <strong className="font-extrabold">V</strong>
          <span className="font-normal">erse</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => navigate('splash-2')}
        className="mt-10 px-5 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white font-label text-label-md hover:bg-white/25 transition-colors"
      >
        {lang === 'en' ? 'Continue' : lang === 'ar' ? 'متابعة' : 'ادامه'}
      </button>
    </main>
  );
};

export const SplashScreen2: React.FC = () => {
  const { navigate, lang } = useApp();

  return (
    <main className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-gutter-lg bg-dark-surface text-light-on-primary">
      <SafeImage
        src={ASSETS.SPLASH_DNA_BG}
        alt="پس‌زمینه رشته DNA"
        className="absolute left-0 top-0 w-full h-full object-cover blur-[2px]"
        fallbackIcon="genetics"
      />
      <div className="absolute left-0 top-0 w-full h-full bg-dark-surface/45" aria-hidden="true" />

      <button
        type="button"
        onClick={() => navigate('phone-login')}
        aria-label={lang === 'en' ? 'Continue to Login' : 'ورود به صفحه ثبت‌نام و ورود'}
        className="logo-fade relative z-10 flex flex-col items-center gap-3 text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-white rounded-xl p-4 cursor-pointer group"
      >
        <svg className="w-14 h-14 text-light-on-primary group-hover:scale-105 transition-transform" viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M18 10C18 22 46 26 46 32C46 38 18 42 18 54" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M46 10C46 22 18 26 18 32C18 38 46 42 46 54" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="21" y1="16" x2="43" y2="16" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="25" y1="24" x2="39" y2="24" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="25" y1="40" x2="39" y2="40" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="21" y1="48" x2="43" y2="48" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <span dir="ltr" className="font-title text-headline-lg tracking-tight text-light-on-primary">
          <strong className="font-extrabold">M</strong>
          <span className="font-normal">edic</span>
          <strong className="font-extrabold">M</strong>
          <span className="font-normal">eta</span>
          <strong className="font-extrabold">V</strong>
          <span className="font-normal">erse</span>
        </span>
      </button>

      <button
        type="button"
        onClick={() => navigate('phone-login')}
        className="relative z-10 mt-10 px-6 py-2.5 rounded-full bg-brand-primary text-white font-label text-label-lg shadow-lg hover:opacity-95 transition-opacity"
      >
        {lang === 'en' ? 'Get Started' : lang === 'ar' ? 'ابدأ الآن' : 'شروع و ورود'}
      </button>
    </main>
  );
};

export const PhoneLoginScreen: React.FC = () => {
  const { navigate, theme, setTheme, lang, t, profile, updateProfile } = useApp();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [phone, setPhone] = useState(profile.phone || '09123456789');
  const [dialCode, setDialCode] = useState(profile.dialCode || '+98');
  const [phoneError, setPhoneError] = useState(false);

  const [otp, setOtp] = useState<string[]>(['', '', '', '', '', '']);
  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const [remaining, setRemaining] = useState(108);

  const [firstName, setFirstName] = useState(profile.firstName);
  const [lastName, setLastName] = useState(profile.lastName);
  const [gender, setGender] = useState<'male' | 'female'>(profile.gender);

  useEffect(() => {
    if (step !== 2 || remaining <= 0) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [step, remaining]);

  const mins = String(Math.floor(remaining / 60)).padStart(2, '0');
  const secs = String(remaining % 60).padStart(2, '0');
  const otpComplete = otp.every((d) => d.trim().length === 1);

  const handleSendOtp = () => {
    if (phone.trim().length < 8) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setOtp(['', '', '', '', '', '']);
    setRemaining(108);
    setStep(2);
    setTimeout(() => otpRefs.current[0]?.focus(), 50);
  };

  const handleOtpChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = clean;
    setOtp(next);
    if (clean && idx < 5) {
      otpRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (idx: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) {
      otpRefs.current[idx - 1]?.focus();
    }
  };

  const handleSubmitProfile = () => {
    updateProfile({
      phone: phone.trim(),
      dialCode,
      firstName: firstName.trim() || profile.firstName,
      lastName: lastName.trim() || profile.lastName,
      gender,
    });
    navigate('home');
  };

  return (
    <main className="min-h-screen w-full flex flex-col justify-between p-gutter-md bg-light-surface dark:bg-dark-surface">
      {/* Top Brand Header */}
      <header className="flex items-center justify-between pt-gutter-sm pb-gutter-md">
        <div className="flex flex-col">
          <span dir="ltr" className="font-title text-headline-md text-light-on-surface dark:text-dark-on-surface leading-tight text-start">
            Medic<span className="text-light-primary dark:text-dark-primary">Meta</span>
            <span className="text-light-secondary dark:text-dark-secondary">Verse</span>
          </span>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.loginBrandSub}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => navigate('splash-1')}
            aria-label="Splash"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              auto_awesome
            </span>
          </button>
          <button
            type="button"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label={t.themeLabel}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              {theme === 'dark' ? 'light_mode' : 'dark_mode'}
            </span>
          </button>
        </div>
      </header>

      {/* STEP 1: Phone Entry */}
      {step === 1 && (
        <section className="flex-1 flex flex-col justify-between gap-gutter-md">
          <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-4">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">{t.step1Tag}</span>
              <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {t.step1Title}
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                {t.step1Sub}
              </p>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {t.phoneLabel}
              </span>
              <div className="flex items-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high overflow-hidden focus-within:border-brand-primary focus-within:ring-2 focus-within:ring-brand-primary/30">
                <input
                  type="tel"
                  dir="ltr"
                  inputMode="numeric"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="flex-1 min-w-0 min-h-12 px-3 bg-transparent border-none text-light-on-surface dark:text-dark-on-surface font-title text-body-md tabular-nums focus:ring-0 focus:outline-none"
                />
                <select
                  dir="ltr"
                  aria-label="Country code"
                  value={dialCode}
                  onChange={(e) => setDialCode(e.target.value)}
                  className="px-3 py-2.5 border-s border-light-outline-variant dark:border-dark-outline-variant bg-transparent font-title text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums focus:outline-none"
                >
                  <option value="+98">+98</option>
                  <option value="+971">+971</option>
                  <option value="+1">+1</option>
                </select>
              </div>
            </label>

            {phoneError && (
              <div className="p-2.5 rounded-lg bg-light-error-container dark:bg-dark-error-container text-light-on-error-container dark:text-dark-on-error-container flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px] shrink-0" aria-hidden="true">
                  error
                </span>
                <span className="font-label text-label-md">{t.phoneErr}</span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <span className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60" />
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.orText}
              </span>
              <span className="flex-1 h-px bg-light-outline-variant/60 dark:bg-dark-outline-variant/60" />
            </div>

            <button
              type="button"
              onClick={() => navigate('home')}
              className="min-h-12 px-4 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center gap-2 font-label text-label-md text-light-primary dark:text-dark-primary hover:border-brand-primary transition-colors"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                account_circle
              </span>
              <span>{t.googleBtn}</span>
            </button>

            <p className="text-center font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.termsNote}
            </p>
          </div>

          <div className="pb-gutter-sm">
            <button
              type="button"
              onClick={handleSendOtp}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm hover:opacity-95 active:scale-95 transition-transform"
            >
              <span>{t.sendOtpBtn}</span>
            </button>
          </div>
        </section>
      )}

      {/* STEP 2: OTP Verification */}
      {step === 2 && (
        <section className="flex-1 flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-5 pt-gutter-sm">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">{t.step2Tag}</span>
              <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface tabular-nums">
                {lang === 'en' ? 'Verification code sent to ' : lang === 'ar' ? 'تم إرسال رمز التحقق إلى الرقم ' : 'کد تایید به شماره '}
                <span dir="ltr" className="inline-block font-semibold text-light-primary dark:text-dark-primary">
                  {phone}
                </span>
                {lang === 'fa' ? ' ارسال شد' : ''}
              </p>
            </div>

            <div dir="ltr" className="grid grid-cols-6 gap-2.5">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    otpRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  aria-label={`Digit ${idx + 1}`}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                  className="h-12 text-center rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-title text-headline-sm text-light-on-surface dark:text-dark-on-surface tabular-nums focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                />
              ))}
            </div>

            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-1 py-1 font-label text-label-md text-light-secondary dark:text-dark-secondary hover:opacity-80"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  edit
                </span>
                <span>{t.editPhoneBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => setOtp(['4', '8', '2', '9', '1', '6'])}
                className="font-label text-label-sm text-light-primary dark:text-dark-primary underline"
              >
                {lang === 'en' ? 'Auto-fill demo code' : lang === 'ar' ? 'تعبئة الرمز التجريبي' : 'پرکردن کد نمونه'}
              </button>
            </div>

            <div className="flex items-center justify-between py-2 px-3 rounded-lg bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
              <span dir="ltr" className="font-title text-label-lg tabular-nums text-light-on-surface dark:text-dark-on-surface">
                {mins} : {secs}
              </span>
              <button
                type="button"
                disabled={remaining > 0}
                onClick={() => setRemaining(108)}
                className={`font-label text-label-md ${
                  remaining > 0
                    ? 'text-light-on-surface-variant/60 dark:text-dark-on-surface-variant/60 cursor-not-allowed'
                    : 'text-light-primary dark:text-dark-primary hover:opacity-80'
                }`}
              >
                {t.resendBtn}
              </button>
            </div>
          </div>

          <div className="pb-gutter-sm">
            <button
              type="button"
              disabled={!otpComplete}
              onClick={() => setStep(3)}
              className={`inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-full font-label text-label-lg transition-colors ${
                otpComplete
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                  : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-not-allowed'
              }`}
            >
              <span>{t.verifyBtn}</span>
            </button>
          </div>
        </section>
      )}

      {/* STEP 3: Initial Info */}
      {step === 3 && (
        <section className="flex-1 flex flex-col justify-between gap-gutter-md">
          <div className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3.5">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">{t.step3Tag}</span>
              <h1 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface">
                {t.step3Title}
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.step3Sub}
              </p>
            </div>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {t.fnameLbl}
              </span>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              />
            </label>

            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {t.lnameLbl}
              </span>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md text-light-on-surface dark:text-dark-on-surface focus:border-brand-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                {t.genderLbl}
              </span>
              <div className="flex flex-col gap-2">
                {(['male', 'female'] as const).map((g) => {
                  const active = gender === g;
                  return (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGender(g)}
                      className={`min-h-[44px] px-3.5 rounded-lg flex items-center justify-between transition-colors ${
                        active
                          ? 'border-2 border-brand-primary bg-light-primary-container/40 dark:bg-dark-primary-container/40'
                          : 'border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high'
                      }`}
                    >
                      <span
                        className={`font-label text-label-md ${
                          active ? 'text-light-primary dark:text-dark-primary' : 'text-light-on-surface dark:text-dark-on-surface'
                        }`}
                      >
                        {g === 'male' ? t.maleSimple : t.femaleSimple}
                      </span>
                      <span
                        className={`material-symbols-outlined text-[18px] ${
                          active ? 'text-light-primary dark:text-dark-primary' : 'text-light-outline'
                        }`}
                        aria-hidden="true"
                      >
                        {active ? 'radio_button_checked' : 'radio_button_unchecked'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col gap-2">
              <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface text-center">
                {t.dobTitle}
              </span>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.dobDay}
                  </span>
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                    {profile.dobDay}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.dobMonth}
                  </span>
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary">
                    {profile.dobMonth}
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {t.dobYear}
                  </span>
                  <span className="font-label text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                    {profile.dobYear}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pb-gutter-sm">
            <button
              type="button"
              onClick={handleSubmitProfile}
              className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-md bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm"
            >
              <span>{t.submitInfoBtn}</span>
            </button>
          </div>
        </section>
      )}
    </main>
  );
};
