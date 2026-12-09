import React, { useRef, useState } from 'react';
import { BottomNavBar, ContextualHeader, SafeImage, TopAppHeader } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/assets';

interface OrganData {
  id: string;
  chipFa: string;
  chipEn: string;
  chipAr: string;
  titleFa: string;
  titleEn: string;
  titleAr: string;
  descFa: string;
  descEn: string;
  descAr: string;
  posClass: string;
  variant: 'primary' | 'secondary';
}

const ORGANS: OrganData[] = [
  {
    id: 'brain',
    chipFa: 'مغز: ۹۹٪',
    chipEn: 'Brain: 99%',
    chipAr: 'الدماغ: ٩٩٪',
    titleFa: 'مغز و اعصاب',
    titleEn: 'Brain & Nervous System',
    titleAr: 'الدماغ والأعصاب',
    descFa: 'عملکرد شناختی عالی، امواج آلفا متوازن ۹۹٪',
    descEn: 'Optimal cognitive rhythm, 99% balanced alpha coherence',
    descAr: 'أداء إدراكي ممتاز وتوازن موجات ألفا بنسبة ٩٩٪',
    posClass: 'top-6 end-4',
    variant: 'primary',
  },
  {
    id: 'lungs',
    chipFa: 'ریه: ۹۹٪',
    chipEn: 'Lungs: 99%',
    chipAr: 'الرئتان: ٩٩٪',
    titleFa: 'ریه‌ها',
    titleEn: 'Respiratory & Lungs',
    titleAr: 'الجهاز التنفسي',
    descFa: 'ظرفیت حجمی ۴.۸ لیتر، اکسیژن خون SpO2 ۹۹٪ نرمال',
    descEn: '4.8L tidal capacity, normal blood oxygen SpO2 99%',
    descAr: 'سعة تنفسية ٤.٨ لتر وتشبع أكسجين طبيعي ٩٩٪',
    posClass: 'top-24 start-3',
    variant: 'primary',
  },
  {
    id: 'heart',
    chipFa: 'قلب: ۹۸٪',
    chipEn: 'Heart: 98%',
    chipAr: 'القلب: ٩٨٪',
    titleFa: 'قلب و عروق',
    titleEn: 'Cardiovascular System',
    titleAr: 'القلب والأوعية الدموية',
    descFa: 'ریتم سینوسی منظم، برون‌ده قلبی بهینه با دقت ۹۸٪',
    descEn: 'Regular sinus rhythm, optimal cardiac output at 98%',
    descAr: 'إيقاع جيبي منتظم وكفاءة قلبية مثالية بنسبة ٩٨٪',
    posClass: 'top-28 end-3',
    variant: 'primary',
  },
  {
    id: 'liver',
    chipFa: 'کبد و کلیه: مطلوب',
    chipEn: 'Liver/Renal: Optimal',
    chipAr: 'الكبد والكلى: مثالي',
    titleFa: 'کبد و کلیه',
    titleEn: 'Hepatic & Renal Health',
    titleAr: 'الكبد والكلى',
    descFa: 'آنزیم‌های کبدی و فیلتراسیون کلیوی در محدوده سالم',
    descEn: 'Hepatic enzymes and glomerular filtration in healthy range',
    descAr: 'إنزيمات الكبد والترشيح الكلوي ضمن النطاق الصحي',
    posClass: 'top-44 start-4',
    variant: 'secondary',
  },
];

export const HealthReportScreen: React.FC = () => {
  const { navigate, t, lang, profile, updateProfile } = useApp();
  const [selectedOrganId, setSelectedOrganId] = useState<string>('heart');
  const gender = profile.gender;
  const activeOrgan = ORGANS.find((o) => o.id === selectedOrganId) || ORGANS[2];

  const getOrganText = (o: OrganData) => ({
    chip: lang === 'en' ? o.chipEn : lang === 'ar' ? o.chipAr : o.chipFa,
    title: lang === 'en' ? o.titleEn : lang === 'ar' ? o.titleAr : o.titleFa,
    desc: lang === 'en' ? o.descEn : lang === 'ar' ? o.descAr : o.descFa,
  });

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <TopAppHeader />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        {/* Page Heading & Gender Toggle */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col">
            <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
              {t.pageTitle}
            </h1>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.pageSub}
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Gender"
            className="grid grid-cols-2 p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={gender === 'male'}
              onClick={() => updateProfile({ gender: 'male' })}
              className={`px-3 py-1 rounded-full font-label text-label-md transition-colors ${
                gender === 'male'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {t.male}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={gender === 'female'}
              onClick={() => updateProfile({ gender: 'female' })}
              className={`px-3 py-1 rounded-full font-label text-label-md transition-colors ${
                gender === 'female'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-sm'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              {t.female}
            </button>
          </div>
        </div>

        {/* 1. Interactive Bio-Twin Anatomy Visualizer */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5 shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                view_in_ar
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.bioTwinTitle}
              </h2>
            </div>
          </div>

          <div className="relative rounded-xl overflow-hidden bg-dark-surface border border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <SafeImage
              src={gender === 'male' ? ASSETS.ANATOMY_MALE : ASSETS.ANATOMY_FEMALE}
              alt="اطلس آناتومی بدن انسان و اندام‌های داخلی"
              className="w-full h-80 object-cover object-top"
              fallbackIcon="accessibility_new"
            />

            {ORGANS.map((o) => {
              const txt = getOrganText(o);
              const isSelected = o.id === selectedOrganId;
              return (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => setSelectedOrganId(o.id)}
                  className={`absolute ${o.posClass} px-2.5 py-1 rounded-md backdrop-blur-md font-label text-label-sm shadow-sm transition-all ${
                    isSelected
                      ? 'bg-brand-primary text-white ring-2 ring-white/70 scale-105'
                      : o.variant === 'primary'
                        ? 'bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 border border-brand-primary/40 text-light-on-surface dark:text-dark-on-surface'
                        : 'bg-light-surface-container-lowest/90 dark:bg-dark-surface-container/90 border border-brand-secondary/40 text-light-on-surface dark:text-dark-on-surface'
                  }`}
                >
                  {txt.chip}
                </button>
              );
            })}

            <div className="absolute bottom-2.5 inset-x-2.5 p-2.5 rounded-lg bg-light-surface-container-lowest/95 dark:bg-dark-surface-container/95 border border-light-outline-variant dark:border-dark-outline-variant backdrop-blur-md flex items-center gap-2 shadow-md">
              <span className="material-symbols-outlined text-[18px] text-light-primary dark:text-dark-primary shrink-0" aria-hidden="true">
                ecg_heart
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface">
                  {getOrganText(activeOrgan).title}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                  {getOrganText(activeOrgan).desc}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Overall Health Speedometer Gauge + 4-Tile Vitals Grid */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col items-center gap-3">
          <div className="w-full flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                speed
              </span>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.gaugeTitle}
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {t.statusOptimal}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <div className="relative w-60 h-32 flex flex-col items-center justify-end">
              <svg viewBox="0 0 220 125" className="w-full h-full" aria-label="Health stability gauge">
                <defs>
                  <linearGradient id="healthSpectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#BA1A1A" />
                    <stop offset="40%" stopColor="#F6E05E" />
                    <stop offset="100%" stopColor="#38A169" />
                  </linearGradient>
                </defs>
                <path d="M 25 110 A 85 85 0 0 1 195 110" fill="none" stroke="url(#healthSpectrum)" strokeWidth="14" strokeLinecap="round" />
                <g transform="rotate(48.4 110 110)">
                  <line x1="110" y1="110" x2="110" y2="34" className="stroke-light-on-surface dark:stroke-dark-on-surface" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="110" cy="110" r="8" fill="#805AD5" />
                  <circle cx="110" cy="110" r="3.5" fill="#F0FDF4" />
                </g>
              </svg>
            </div>
            <div className="flex flex-col items-center">
              <span dir="ltr" className="font-title text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                88<span className="text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">/100</span>
              </span>
            </div>
          </div>

          <div className="w-full flex items-center justify-between text-label-sm font-label px-2">
            <span className="text-light-error dark:text-dark-error">{t.spectrumRisk}</span>
            <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant">{t.spectrumModerate}</span>
            <span className="text-light-primary dark:text-dark-primary">{t.spectrumHealthy}</span>
          </div>

          <div className="w-full grid grid-cols-2 gap-2 pt-2 border-t border-light-outline-variant/50 dark:border-dark-outline-variant/50">
            <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-error dark:text-dark-error" aria-hidden="true">
                favorite
              </span>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.vHr}
                </span>
                <span dir="ltr" className="font-label text-label-md tabular-nums">
                  72 BPM
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                blood_pressure
              </span>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.vBp}
                </span>
                <span dir="ltr" className="font-label text-label-md tabular-nums">
                  120/80
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                water_drop
              </span>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.vSugar}
                </span>
                <span dir="ltr" className="font-label text-label-md tabular-nums">
                  92 mg/dL
                </span>
              </div>
            </div>

            <div className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-2">
              <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                accessibility_new
              </span>
              <div className="flex flex-col">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.vBmi}
                </span>
                <span dir="ltr" className="font-label text-label-md tabular-nums">
                  22.4
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Quick Links to Detailed Reports */}
        <section className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => navigate('total-report')}
            className="p-3 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-1.5 text-center shadow-sm hover:border-brand-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              assignment
            </span>
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              {t.totalReportBtn}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('disease-risks')}
            className="p-3 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-1.5 text-center shadow-sm hover:border-brand-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px] text-light-error dark:text-dark-error" aria-hidden="true">
              health_and_safety
            </span>
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              {t.diseaseRisksBtn}
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('ancestry-report')}
            className="p-3 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col items-center justify-center gap-1.5 text-center shadow-sm hover:border-brand-primary transition-colors"
          >
            <span className="material-symbols-outlined text-[22px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
              public
            </span>
            <span className="font-label text-label-sm text-light-on-surface dark:text-dark-on-surface">
              {t.ancestryBtn}
            </span>
          </button>
        </section>
      </main>

      <BottomNavBar activeTab="health-report" />
    </div>
  );
};

export const AncestryReportScreen: React.FC = () => {
  const { t, lang } = useApp();
  const [tab, setTab] = useState<'report' | 'details' | 'upload'>('report');
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setUploadedFileName(f.name);
    }
  };

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={t.ancestryHeaderTitle}
        backTo="health-report"
        rightSlot={
          <button
            type="button"
            onClick={() => setTab('upload')}
            className="px-3 py-1.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm shrink-0"
          >
            {t.uploadNewBtn}
          </button>
        }
      />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
          {([
            { id: 'report', label: t.ancTabReport },
            { id: 'details', label: t.ancTabDetails },
            { id: 'upload', label: t.ancTabUpload },
          ] as const).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`py-2 rounded-lg font-label text-label-md transition-colors ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: Overview */}
        {tab === 'report' && (
          <div className="flex flex-col gap-gutter-md">
            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  {t.sampleBadge}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                  {t.sampleDate}
                </span>
              </div>
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.mapTitle}
              </h2>
              <div className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/60 p-3 flex flex-col items-center gap-2">
                <SafeImage
                  src={ASSETS.PKG_GENETICS}
                  alt="نقشه پراکندگی ژنتیکی"
                  className="w-full h-32 object-cover rounded-md"
                  fallbackIcon="public"
                />
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-center tabular-nums">
                  {t.mapLegend}
                </p>
              </div>
            </section>

            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-4">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {t.compTitle}
              </h2>

              <div className="flex items-center justify-center">
                <div className="relative w-36 h-36 flex items-center justify-center">
                  <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90" aria-label="Ancestry donut chart">
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#38A169" strokeWidth="4.5" strokeDasharray="45 100" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#805AD5" strokeWidth="4.5" strokeDasharray="20 100" strokeDashoffset="-45" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#F6E05E" strokeWidth="4.5" strokeDasharray="15 100" strokeDashoffset="-65" />
                    <circle cx="18" cy="18" r="14" fill="none" stroke="#006A3E" strokeWidth="4.5" strokeDasharray="20 100" strokeDashoffset="-80" />
                  </svg>
                  <span className="absolute font-label text-label-md text-light-on-surface dark:text-dark-on-surface text-center px-3">
                    {t.donutCenter}
                  </span>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {[
                  { label: t.eth1, pct: '45%', bar: 'bg-brand-primary w-[45%]', txt: 'text-light-primary dark:text-dark-primary' },
                  { label: t.eth2, pct: '20%', bar: 'bg-brand-secondary w-[20%]', txt: 'text-light-secondary dark:text-dark-secondary' },
                  { label: t.eth3, pct: '15%', bar: 'bg-light-primary dark:bg-dark-primary w-[15%]', txt: 'text-light-primary dark:text-dark-primary' },
                  { label: t.eth4, pct: '12%', bar: 'bg-accent w-[12%]', txt: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
                  { label: t.eth5, pct: '8%', bar: 'bg-light-outline w-[8%]', txt: 'text-light-on-surface-variant dark:text-dark-on-surface-variant' },
                ].map((row) => (
                  <div key={row.label} className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-label-md">{row.label}</span>
                      <span className={`font-label text-label-md tabular-nums ${row.txt}`}>{row.pct}</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-light-surface-container dark:bg-dark-surface-container-high overflow-hidden">
                      <div className={`h-full rounded-full ${row.bar}`} />
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface">
                  {t.summaryTitle}
                </span>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
                  {t.summaryBody}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: Continental Details */}
        {tab === 'details' && (
          <div className="flex flex-col gap-gutter-md">
            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2.5">
              <div className="flex items-center justify-between py-1.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metaType}
                </span>
                <span dir="ltr" className="font-label text-label-md">
                  Whole Genome
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metaDate}
                </span>
                <span className="font-label text-label-md tabular-nums">۲۳ آذر ۱۴۰۳</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-light-outline-variant/50 dark:border-dark-outline-variant/50">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metaLab}
                </span>
                <span className="font-label text-label-md">سلامت فردا</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.metaId}
                </span>
                <span dir="ltr" className="font-label text-label-md tabular-nums">
                  ۱۲۸۰۱۰۳
                </span>
              </div>
            </section>

            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-headline-sm">{t.asiaTitle}</h3>
                <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">45%</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-body-sm font-body">
                {[
                  { name: lang === 'en' ? 'Caucasian' : 'قفقازی', v: '12%' },
                  { name: lang === 'en' ? 'Iranian' : 'ایرانی', v: '11%' },
                  { name: lang === 'en' ? 'Anatolian' : 'ترکیه‌ای', v: '<1%' },
                  { name: lang === 'en' ? 'Central Asian' : 'افغان', v: '<1%' },
                ].map((c) => (
                  <div key={c.name} className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex justify-between">
                    <span>{c.name}</span>
                    <span className="tabular-nums font-label">{c.v}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <h3 className="font-headline text-headline-sm">{t.euTitle}</h3>
                <span className="font-label text-label-lg text-light-secondary dark:text-dark-secondary tabular-nums">35%</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-body-sm font-body">
                {[
                  { name: lang === 'en' ? 'Italian' : 'ایتالیایی', v: '25%' },
                  { name: lang === 'en' ? 'Spanish' : 'اسپانیایی', v: '7%' },
                  { name: lang === 'en' ? 'French' : 'فرانسوی', v: '3%' },
                ].map((c) => (
                  <div key={c.name} className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex justify-between">
                    <span>{c.name}</span>
                    <span className="tabular-nums font-label">{c.v}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <h3 className="font-headline text-headline-sm">{t.afTitle}</h3>
                <span className="font-label text-label-lg text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">20%</span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-body-sm font-body">
                {[
                  { name: lang === 'en' ? 'Egyptian' : 'مصری', v: '18%' },
                  { name: lang === 'en' ? 'Algerian' : 'الجزایری', v: '2%' },
                ].map((c) => (
                  <div key={c.name} className="p-2 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex justify-between">
                    <span>{c.name}</span>
                    <span className="tabular-nums font-label">{c.v}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 3: Upload & History */}
        {tab === 'upload' && (
          <div className="flex flex-col gap-gutter-md">
            <input ref={fileRef} type="file" accept=".pdf,.jpg,.jpeg,.png,.vcf" className="hidden" onChange={handleFileChange} />
            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-md text-light-primary dark:text-dark-primary">{t.upStep}</span>
                <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  PDF / JPG / VCF
                </span>
              </div>

              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className="p-6 rounded-xl border-2 border-dashed border-brand-primary/50 bg-light-surface-container-low dark:bg-dark-surface-container-high flex flex-col items-center gap-2 text-center hover:border-brand-primary transition-colors"
              >
                <span className="material-symbols-outlined text-[32px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                  cloud_upload
                </span>
                <span className="font-label text-label-lg text-light-primary dark:text-dark-primary">
                  {uploadedFileName || t.dropTitle}
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.dropSub}
                </span>
              </button>

              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between hover:border-brand-primary transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[20px] text-light-primary dark:text-dark-primary" aria-hidden="true">
                      folder
                    </span>
                    <span className="font-label text-label-md">{t.srcDevice}</span>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
                    chevron_left
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="p-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between hover:border-brand-primary transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="material-symbols-outlined text-[20px] text-light-secondary dark:text-dark-secondary" aria-hidden="true">
                      photo_library
                    </span>
                    <span className="font-label text-label-md">{t.srcGallery}</span>
                  </div>
                  <span className="material-symbols-outlined text-[18px] text-light-outline rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
                    chevron_left
                  </span>
                </button>
              </div>
            </section>

            <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-lg">{t.histTitle}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.histMeta}
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                {t.reportReady}
              </span>
            </section>
          </div>
        )}
      </main>

      <BottomNavBar activeTab="health-report" />
    </div>
  );
};

export const TotalReportScreen: React.FC = () => {
  const { labTests, lang, navigate } = useApp();
  const latest = labTests[0];

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={lang === 'en' ? 'Comprehensive Clinical Report' : lang === 'ar' ? 'التقرير السريري الشامل' : 'گزارش جامع بالینی'}
        backTo="health-report"
      />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-primary-container/50 dark:bg-dark-primary-container/30 border border-brand-primary/30 p-gutter-md flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
              {lang === 'en' ? 'Bio-Stability Score' : 'امتیاز پایداری زیستی'}
            </span>
            <span dir="ltr" className="font-title text-headline-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
              88 / 100
            </span>
          </div>
          <span className="px-3 py-1 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-sm">
            {lang === 'en' ? 'Synced' : 'همگام‌سازی‌شده'}
          </span>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm">{latest.title}</h2>
            <button
              type="button"
              onClick={() => navigate('lab-extracted', { testId: latest.id })}
              className="font-label text-label-sm text-light-primary dark:text-dark-primary"
            >
              {lang === 'en' ? 'Edit Values' : 'ویرایش مقادیر'}
            </button>
          </div>
          <div className="flex flex-col gap-2">
            {latest.parameters.map((p) => (
              <div
                key={p.id}
                className="p-2.5 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center justify-between"
              >
                <span className="font-label text-label-md">{p.name}</span>
                <span dir="ltr" className="font-title text-label-md text-light-primary dark:text-dark-primary tabular-nums">
                  {p.value} {p.unit}
                </span>
              </div>
            ))}
          </div>
        </section>
      </main>
      <BottomNavBar activeTab="health-report" />
    </div>
  );
};

export const DiseaseRisksScreen: React.FC = () => {
  const { lang } = useApp();
  const risks = [
    {
      title: lang === 'en' ? 'Cardiometabolic Risk' : 'ریسک قلبی و متابولیک',
      level: lang === 'en' ? 'Low (12%)' : 'پایین (۱۲٪)',
      tone: 'primary',
      desc: lang === 'en' ? 'Lipid panel and resting ECG markers remain in optimal threshold.' : 'پروفایل چربی و نوار قلب در محدوده ایده‌آل است.',
    },
    {
      title: lang === 'en' ? 'Vitamin D3 Deficiency' : 'کمبود ویتامین D3',
      level: lang === 'en' ? 'Moderate (38%)' : 'متوسط (۳۸٪)',
      tone: 'warning',
      desc: lang === 'en' ? 'Serum 25(OH)D at 28 ng/mL; mild supplementation advised.' : 'سطح سرمی ۲۸ ng/mL؛ مصرف مکمل هفتگی پیشنهاد می‌شود.',
    },
    {
      title: lang === 'en' ? 'Type 2 Diabetes Predisposition' : 'استعداد دیابت نوع ۲',
      level: lang === 'en' ? 'Low (9%)' : 'پایین (۹٪)',
      tone: 'primary',
      desc: lang === 'en' ? 'Fasting blood glucose (92 mg/dL) shows stable insulin sensitivity.' : 'قند ناشتای ۹۲ mg/dL نشان‌دهنده حساسیت انسولینی مطلوب است.',
    },
  ];

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <ContextualHeader
        title={lang === 'en' ? 'Disease Risk Stratification' : lang === 'ar' ? 'تقييم مخاطر الأمراض' : 'تحلیل ریسک بیماری‌ها'}
        backTo="health-report"
      />
      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-3">
        {risks.map((r) => (
          <article
            key={r.title}
            className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
                {r.title}
              </h2>
              <span
                className={`px-2.5 py-0.5 rounded-full font-label text-label-sm ${
                  r.tone === 'warning'
                    ? 'bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container'
                    : 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                }`}
              >
                {r.level}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {r.desc}
            </p>
          </article>
        ))}
      </main>
      <BottomNavBar activeTab="health-report" />
    </div>
  );
};
