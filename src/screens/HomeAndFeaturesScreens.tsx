import React, { useState } from 'react';
import { BottomNavBar, SafeImage, TopAppHeader } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { ASSETS } from '../data/assets';
import { formatCurrency } from '../data/i18n';

export const HomeScreen: React.FC = () => {
  const { navigate, t, lang, profile, unreadCount, labTests } = useApp();

  const greetingName = `${profile.firstName}`;
  const welcomeTitle =
    lang === 'en'
      ? `Hello, ${greetingName}`
      : lang === 'ar'
        ? `مرحباً، ${greetingName}`
        : `سلام، ${greetingName} عزیز`;

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <TopAppHeader />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        {/* Bio-Twin Quick Hero Card */}
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex flex-col">
              <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                {welcomeTitle}
              </h1>
              <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.homeBioScoreTitle}
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {t.statusOptimal}
            </span>
          </div>

          <button
            type="button"
            onClick={() => navigate('health-report')}
            className="w-full p-3 rounded-xl bg-dark-surface text-white flex items-center justify-between gap-3 group hover:opacity-95 transition-opacity text-start"
          >
            <div className="flex items-center gap-3 min-w-0">
              <SafeImage
                src={profile.gender === 'male' ? ASSETS.ANATOMY_MALE : ASSETS.ANATOMY_FEMALE}
                alt={t.bioTwinTitle}
                className="w-16 h-20 rounded-lg object-cover object-top shrink-0 border border-white/15"
                fallbackIcon="accessibility_new"
              />
              <div className="flex flex-col gap-1 min-w-0">
                <span className="font-label text-label-sm text-dark-primary">{t.bioTwinTitle}</span>
                <span dir="ltr" className="font-title text-headline-md tabular-nums text-start">
                  88 <span className="text-body-sm text-dark-on-surface-variant">/ 100</span>
                </span>
                <span className="font-body text-body-sm text-dark-on-surface-variant truncate">
                  72 BPM • 120/80 • SpO2 99%
                </span>
              </div>
            </div>
            <span className="material-symbols-outlined text-[22px] text-dark-primary shrink-0 rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
              chevron_left
            </span>
          </button>
        </section>

        {/* Quick Clinical Actions Grid */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.homeQuickActions}
          </h2>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('lab-tests')}
              className="p-3.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col items-start gap-2 text-start hover:border-brand-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">biotech</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.homeLabCard}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.homeLabSub} ({labTests.length})
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('ancestry-report')}
              className="p-3.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col items-start gap-2 text-start hover:border-brand-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">public</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.homeAncestryCard}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.homeAncestrySub}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('features')}
              className="p-3.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col items-start gap-2 text-start hover:border-brand-primary transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">medical_services</span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.homePkgCard}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.homePkgSub}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => navigate('notifications')}
              className="p-3.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col items-start gap-2 text-start hover:border-brand-primary transition-colors relative"
            >
              <div className="w-10 h-10 rounded-lg bg-light-tertiary-container dark:bg-dark-tertiary-container text-light-on-tertiary-container dark:text-dark-on-tertiary-container flex items-center justify-center">
                <span className="material-symbols-outlined text-[20px]">notifications</span>
              </div>
              {unreadCount > 0 && (
                <span className="absolute top-3 end-3 px-1.5 py-0.5 rounded-full bg-brand-primary text-white font-label text-[10px] tabular-nums">
                  {unreadCount}
                </span>
              )}
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.homeNotifCard}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.homeNotifSub}
                </span>
              </div>
            </button>
          </div>
        </section>

        {/* Featured Health Package */}
        <section className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {t.homeFeaturedPkg}
            </h2>
            <button
              type="button"
              onClick={() => navigate('features')}
              className="font-label text-label-sm text-light-primary dark:text-dark-primary"
            >
              {t.catAll}
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigate('package-detail')}
            className="w-full text-start rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm hover:border-brand-primary transition-colors"
          >
            <SafeImage
              src={ASSETS.PKG_BLOOD_URINE}
              alt={t.pkgTitle}
              className="w-full h-36 object-cover"
              fallbackIcon="biotech"
            />
            <div className="p-3.5 flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                  {t.pkgBadge}
                </span>
                <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">
                  {formatCurrency(1450000, lang)}
                </span>
              </div>
              <h3 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                {t.pkgTitle}
              </h3>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                {t.pkgDesc}
              </p>
            </div>
          </button>
        </section>

        {/* Medical Blog Spotlight */}
        <section className="flex flex-col gap-2.5">
          <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
            {t.homeBlogSection}
          </h2>
          <button
            type="button"
            onClick={() => navigate('blog-article')}
            className="w-full text-start rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3 shadow-sm flex items-center gap-3 hover:border-brand-primary transition-colors"
          >
            <SafeImage
              src={ASSETS.BLOG_SLEEP}
              alt={t.artTitle}
              className="w-20 h-20 rounded-lg object-cover shrink-0"
              fallbackIcon="article"
            />
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-secondary dark:text-dark-secondary">
                {t.artTag}
              </span>
              <h3 className="font-headline text-label-lg text-light-on-surface dark:text-dark-on-surface line-clamp-2">
                {t.artTitle}
              </h3>
              <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                {t.homeReadArticle}
              </span>
            </div>
          </button>
        </section>
      </main>

      <BottomNavBar activeTab="home" />
    </div>
  );
};

export const FeaturesPackagesScreen: React.FC = () => {
  const { navigate, t, lang } = useApp();
  const [cat, setCat] = useState<'all' | 'lab' | 'genetic' | 'enterprise'>('all');

  const cards = [
    {
      id: 'blood-urine',
      category: 'lab' as const,
      title: t.pkgTitle,
      desc: t.pkgDesc,
      price: formatCurrency(1450000, lang),
      badge: t.pkgBadge,
      img: ASSETS.PKG_BLOOD_URINE,
      action: () => navigate('package-detail'),
    },
    {
      id: 'ancestry-dna',
      category: 'genetic' as const,
      title: t.ancestryHeaderTitle,
      desc: t.summaryBody,
      price: formatCurrency(3800000, lang),
      badge: 'Whole Genome',
      img: ASSETS.PKG_GENETICS,
      action: () => navigate('ancestry-report'),
    },
    {
      id: 'smart-lab-upload',
      category: 'lab' as const,
      title: t.homeLabCard,
      desc: t.labEmptyBody,
      price: lang === 'en' ? 'Free (Gold)' : 'رایگان (طلایی)',
      badge: 'AI OCR',
      icon: 'biotech',
      action: () => navigate('lab-tests'),
    },
    {
      id: 'enterprise-tier',
      category: 'enterprise' as const,
      title: lang === 'en' ? 'Enterprise Longevity Plan' : 'پلن سازمانی و طول عمر (Enterprise)',
      desc: lang === 'en'
        ? 'Whole genome sequencing (30x WGS) and dedicated physician review.'
        : 'توالی‌یابی کامل ژنوم (WGS 30x) و ویزیت اختصاصی متخصصین متاورس.',
      price: formatCurrency(12500000, lang),
      badge: 'Enterprise',
      icon: 'workspace_premium',
      action: () => navigate('package-locked'),
    },
  ];

  const filtered = cards.filter((c) => cat === 'all' || c.category === cat);

  return (
    <div className="min-h-screen lg:min-h-[calc(100vh-2rem)] flex flex-col pb-3">
      <TopAppHeader />

      <main className="flex-1 px-gutter-md pt-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
            {t.featuresTitle}
          </h1>
          <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            {t.featuresSub}
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {([
            { id: 'all', label: t.catAll },
            { id: 'lab', label: t.catLab },
            { id: 'genetic', label: t.catGenetic },
            { id: 'enterprise', label: t.catEnterprise },
          ] as const).map((pill) => {
            const active = cat === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => setCat(pill.id)}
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

        <div className="flex flex-col gap-3">
          {filtered.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={card.action}
              className="w-full text-start rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden shadow-sm hover:border-brand-primary transition-colors"
            >
              {card.img ? (
                <SafeImage src={card.img} alt={card.title} className="w-full h-36 object-cover" />
              ) : (
                <div className="w-full h-24 bg-light-surface-container dark:bg-dark-surface-container-high flex items-center justify-center text-light-primary dark:text-dark-primary">
                  <span className="material-symbols-outlined text-[40px]">{card.icon}</span>
                </div>
              )}
              <div className="p-gutter-md flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
                    {card.badge}
                  </span>
                  <span className="font-label text-label-lg text-light-primary dark:text-dark-primary tabular-nums">
                    {card.price}
                  </span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {card.title}
                </h2>
                <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant line-clamp-2">
                  {card.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </main>

      <BottomNavBar activeTab="features" />
    </div>
  );
};
