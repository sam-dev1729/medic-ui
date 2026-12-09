import { Language } from '../types/app';

export interface LocaleDictionary {
  dir: 'rtl' | 'ltr';
  brandSub: string;
  navHome: string;
  navFeatures: string;
  navReport: string;
  navProfile: string;
  settingsTitle: string;
  themeLabel: string;
  themeAuto: string;
  themeLight: string;
  themeDark: string;
  langLabel: string;
  back: string;
  close: string;

  // Health Report
  pageTitle: string;
  pageSub: string;
  male: string;
  female: string;
  bioTwinTitle: string;
  gaugeTitle: string;
  statusOptimal: string;
  spectrumRisk: string;
  spectrumModerate: string;
  spectrumHealthy: string;
  vHr: string;
  vBp: string;
  vSugar: string;
  vBmi: string;
  totalReportBtn: string;
  diseaseRisksBtn: string;
  ancestryBtn: string;

  // Ancestry
  ancestryHeaderTitle: string;
  uploadNewBtn: string;
  ancTabReport: string;
  ancTabDetails: string;
  ancTabUpload: string;
  sampleBadge: string;
  sampleDate: string;
  mapTitle: string;
  mapLegend: string;
  compTitle: string;
  donutCenter: string;
  eth1: string;
  eth2: string;
  eth3: string;
  eth4: string;
  eth5: string;
  summaryTitle: string;
  summaryBody: string;
  metaType: string;
  metaDate: string;
  metaLab: string;
  metaId: string;
  asiaTitle: string;
  euTitle: string;
  afTitle: string;
  upStep: string;
  dropTitle: string;
  dropSub: string;
  srcDevice: string;
  srcGallery: string;
  histTitle: string;
  histMeta: string;
  reportReady: string;

  // Profile
  profileHeaderTitle: string;
  editBtn: string;
  secPersonal: string;
  lblName: string;
  lblPhone: string;
  lblGender: string;
  lblDob: string;
  lblBlood: string;
  lblEmail: string;
  editProfileFullBtn: string;
  planActive: string;
  planGoldBadge: string;
  planTitle: string;
  planDesc: string;
  planBtn: string;
  secManage: string;
  mHealth: string;
  mHealthSub: string;
  mWallet: string;
  mWalletSub: string;
  mRefer: string;
  mReferSub: string;
  mTx: string;
  mTxSub: string;
  mPkgHist: string;
  mPkgHistSub: string;
  mBank: string;
  mBankSub: string;
  mSettings: string;
  mSettingsSub: string;
  secContact: string;
  cPhone: string;
  cEmail: string;
  logout: string;
  saveAndContinue: string;

  // Notifications
  notifHeaderTitle: string;
  markAll: string;
  notifAll: string;
  notifLab: string;
  notifVisit: string;
  notifWallet: string;
  n1Title: string;
  n1Body: string;
  n1Time: string;
  n2Title: string;
  n2Body: string;
  n2Time: string;
  n3Title: string;
  n3Body: string;
  n3Time: string;
  n4Title: string;
  n4Body: string;
  n4Time: string;

  // Package Detail
  pkgHeaderTitle: string;
  pkgBadge: string;
  pkgTitle: string;
  pkgDesc: string;
  attr1Val: string;
  attr1Lbl: string;
  attr2Val: string;
  attr2Lbl: string;
  attr3Val: string;
  attr3Lbl: string;
  includedTitle: string;
  inc1: string;
  inc2: string;
  inc3: string;
  inc4: string;
  samplingTitle: string;
  sampleHome: string;
  sampleHomeSub: string;
  sampleClinic: string;
  sampleClinicSub: string;
  reserveBtn: string;

  // Blog Article
  artHeaderTitle: string;
  artTag: string;
  artDate: string;
  artTitle: string;
  authorName: string;
  authorRole: string;
  artBody1: string;
  takeawaysTitle: string;
  take1: string;
  take2: string;
  relLabel: string;
  relTitle: string;
  relBtn: string;

  // Invoice & Discount
  invHeaderTitle: string;
  pkgSamplingHome: string;
  pkgSamplingClinic: string;
  discountTitle: string;
  couponsCount: string;
  applyBtn: string;
  removeBtn: string;
  availableCouponsTitle: string;
  coupon1Badge: string;
  coupon1Desc: string;
  coupon1Exp: string;
  coupon2Badge: string;
  coupon2Desc: string;
  coupon2Exp: string;
  invoiceTitle: string;
  invoiceDate: string;
  invPkgPriceLbl: string;
  invSamplingLbl: string;
  invSamplingVal: string;
  invDiscountLbl: string;
  invTaxLbl: string;
  invTaxVal: string;
  invTotalLbl: string;
  paymentTitle: string;
  payWallet: string;
  payGateway: string;
  payGatewaySub: string;
  invalidCode: string;

  // Phone Login
  loginBrandSub: string;
  step1Tag: string;
  step1Title: string;
  step1Sub: string;
  phoneLabel: string;
  phoneErr: string;
  orText: string;
  googleBtn: string;
  termsNote: string;
  sendOtpBtn: string;
  step2Tag: string;
  editPhoneBtn: string;
  resendBtn: string;
  verifyBtn: string;
  step3Tag: string;
  step3Title: string;
  step3Sub: string;
  fnameLbl: string;
  lnameLbl: string;
  genderLbl: string;
  maleSimple: string;
  femaleSimple: string;
  dobTitle: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
  submitInfoBtn: string;

  // Lab Tests
  labHeaderTitle: string;
  labExistingTab: string;
  labEmptyTab: string;
  labEmptyTitle: string;
  labEmptyBody: string;
  labUploadBtn: string;
  labPickerTitle: string;
  labPhotoTitle: string;
  labPhotoSub: string;
  labPdfTitle: string;
  labPdfSub: string;
  labConfirmHeader: string;
  labConfirmTitle: string;
  labConfirmBody: string;
  labConfirmBtn: string;
  labChooseOtherBtn: string;
  labUploadingLbl: string;
  labUploadedDoneLbl: string;
  labExtractedHeader: string;
  labMetaCardTitle: string;
  labEditableBadge: string;
  labDoctorLbl: string;
  labNameLbl: string;
  labDateLbl: string;
  labValuesTitle: string;
  labAddRowBtn: string;
  labSaveBtn: string;
  labSaveToast: string;

  // Home & Features
  homeWelcome: string;
  homeBioScoreTitle: string;
  homeQuickActions: string;
  homeLabCard: string;
  homeLabSub: string;
  homePkgCard: string;
  homePkgSub: string;
  homeAncestryCard: string;
  homeAncestrySub: string;
  homeNotifCard: string;
  homeNotifSub: string;
  homeFeaturedPkg: string;
  homeBlogSection: string;
  homeReadArticle: string;
  featuresTitle: string;
  featuresSub: string;
  catAll: string;
  catLab: string;
  catGenetic: string;
  catEnterprise: string;
}

export const I18N: Record<Language, LocaleDictionary> = {
  fa: {
    dir: 'rtl',
    brandSub: 'سامانه سلامت متاورس',
    navHome: 'صفحه اصلی',
    navFeatures: 'امکانات',
    navReport: 'کارنامه سلامت',
    navProfile: 'پروفایل',
    settingsTitle: 'تنظیمات',
    themeLabel: 'حالت نمایش (تم)',
    themeAuto: 'خودکار',
    themeLight: 'روشن',
    themeDark: 'تیره',
    langLabel: 'زبان برنامه',
    back: 'بازگشت',
    close: 'بستن',

    pageTitle: 'کارنامه جامع زیستی',
    pageSub: 'همگام‌سازی بیومتریک ۳ بعدی متاورس',
    male: 'آقا',
    female: 'خانم',
    bioTwinTitle: 'دوقلوی تشریحی زیستی (Bio-Twin)',
    gaugeTitle: 'شاخص پایداری زیستی',
    statusOptimal: 'عالی و پایدار',
    spectrumRisk: 'ریسک بالا',
    spectrumModerate: 'احتیاط',
    spectrumHealthy: 'عالی',
    vHr: 'ضربان قلب',
    vBp: 'فشار خون',
    vSugar: 'قند ناشتا',
    vBmi: 'شاخص BMI',
    totalReportBtn: 'گزارش کلی',
    diseaseRisksBtn: 'ریسک بیماری',
    ancestryBtn: 'تباریابی',

    ancestryHeaderTitle: 'گزارش تباریابی ژنتیکی',
    uploadNewBtn: 'آپلود آزمایش جدید',
    ancTabReport: 'گزارش کلی',
    ancTabDetails: 'جزئیات قاره‌ای',
    ancTabUpload: 'آپلود و سوابق',
    sampleBadge: 'تباریابی • نمونه جدید',
    sampleDate: '۱۰ اسفند ۱۴۰۳',
    mapTitle: 'نقشه پراکندگی اجداد ژنتیکی',
    mapLegend: 'ایران ۴۵٪ • عربستان ۲۰٪ • ترکیه و آذربایجان ۱۵٪ • اروپا ۱۲٪',
    compTitle: 'ترکیب نیاکان ژنتیکی',
    donutCenter: 'ترکیب نیاکان',
    eth1: 'ایرانی (آریایی باستان)',
    eth2: 'عربی',
    eth3: 'ترک و آذری',
    eth4: 'اروپایی (جنوب‌شرقی)',
    eth5: 'کرد و سایر',
    summaryTitle: 'خلاصه تباریابی',
    summaryBody:
      'آنالیز ژنتیکی شما نشان می‌دهد که بیشترین خویشاوندی ژنتیکی با ایرانیان باستان دارید. حضور ژن‌های عربی و ترک‌تبار نیز نشانه مهاجرت‌های تاریخی در منطقه خاورمیانه است.',
    metaType: 'نوع فایل',
    metaDate: 'تاریخ انجام آزمایش',
    metaLab: 'آزمایشگاه',
    metaId: 'شماره آزمایش',
    asiaTitle: 'آسیایی',
    euTitle: 'اروپایی',
    afTitle: 'آفریقایی',
    upStep: 'انتخاب فایل • مرحله ۱ از ۴',
    dropTitle: 'فایل را اینجا رها کنید',
    dropSub: 'یا از منابع زیر انتخاب کنید',
    srcDevice: 'حافظه دستگاه',
    srcGallery: 'گالری تصاویر',
    histTitle: 'تباریابی ژنتیکی',
    histMeta: 'مرکز تباریابی پارسه • ۱۰ اسفند ۱۴۰۳',
    reportReady: 'گزارش آماده',

    profileHeaderTitle: 'پروفایل و مدیریت حساب',
    editBtn: 'ویرایش',
    secPersonal: 'اطلاعات شخصی',
    lblName: 'نام کامل',
    lblPhone: 'شماره موبایل',
    lblGender: 'جنسیت',
    lblDob: 'تاریخ تولد',
    lblBlood: 'گروه خونی',
    lblEmail: 'ایمیل',
    editProfileFullBtn: 'ویرایش پروفایل، آلرژی‌ها و ایمیل‌ها',
    planActive: 'اشتراک فعال • تا ۱۲ مهر ۱۴۰۴',
    planGoldBadge: 'طلایی',
    planTitle: 'پلن پیشرفته',
    planDesc: 'تحلیل نامحدود آزمایش • گزارش ژنتیک کامل • تباریابی ژنتیک • دسترسی به متخصصین',
    planBtn: 'ارتقاء به پلن Enterprise',
    secManage: 'مدیریت حساب',
    mHealth: 'اطلاعات سلامت و سابقه بیماری‌ها',
    mHealthSub: 'تکمیل اطلاعات شخصی و آلرژی‌ها',
    mWallet: 'شارژ کیف پول',
    mWalletSub: 'افزایش اعتبار و مدیریت پرداخت‌ها',
    mRefer: 'دعوت دوستان',
    mReferSub: 'نفر از ۱۰ نفر تا هدیه طلایی',
    mTx: 'تاریخچه تراکنش‌ها',
    mTxSub: 'مشاهده پرداخت‌ها و شارژ کیف پول',
    mPkgHist: 'تاریخچه خرید بسته',
    mPkgHistSub: 'بسته‌های خریداری‌شده و هدیه‌ها',
    mBank: 'اطلاعات کارت و حساب بانکی',
    mBankSub: 'ثبت شماره شبا و کارت برای تسویه',
    mSettings: 'تنظیمات',
    mSettingsSub: 'زبان و حالت رنگی',
    secContact: 'ارتباط با ما',
    cPhone: 'پشتیبانی',
    cEmail: 'ایمیل',
    logout: 'خروج از حساب',
    saveAndContinue: 'ذخیره و ادامه',

    notifHeaderTitle: 'اعلانات بالینی',
    markAll: 'خواندن همه',
    notifAll: 'همه',
    notifLab: 'نتایج آزمایش',
    notifVisit: 'نوبت‌ها',
    notifWallet: 'کیف پول',
    n1Title: 'همگام‌سازی آزمایش خون',
    n1Body: 'پایش مولکولی خون و شاخص ویتامین D با همزاد دیجیتال متاورس همگام‌سازی شد.',
    n1Time: '۱۰ دقیقه پیش',
    n2Title: 'یادآوری ویزیت کلینیک مجازی',
    n2Body: 'نوبت بررسی قلب و متابولیسم شما تا ۳ روز دیگر در کلینیک مجازی فعال می‌شود.',
    n2Time: '۲ ساعت پیش',
    n3Title: 'بهبود ۴٪ شاخص پایداری زیستی',
    n3Body: 'امتیاز کارنامه سلامت شما بر اساس داده‌های ضربان قلب استراحت به ۸۸ از ۱۰۰ رسید.',
    n3Time: 'دیروز',
    n4Title: 'پاداش کیف پول عضویت طلایی',
    n4Body: 'مبلغ ۲۵۰,۰۰۰ تومان اعتبار تشویقی به کیف پول MEDIC-PAY شما اضافه شد.',
    n4Time: '۳ روز پیش',

    pkgHeaderTitle: 'جزئیات بسته سلامت',
    pkgBadge: 'DNA هوشمند',
    pkgTitle: 'آزمایش خون و ادرار جامع',
    pkgDesc:
      'تحلیل دقیق ۶۸ نشانگر بیوشیمیایی، هماتولوژی و متابولیک با همگام‌سازی خودکار نتایج در کارنامه دوقلوی دیجیتال شما.',
    attr1Val: '۲۴ ساعت',
    attr1Lbl: 'جواب‌دهی',
    attr2Val: '۶۸ شاخص',
    attr2Lbl: 'بیومارکر',
    attr3Val: 'منزل / کلینیک',
    attr3Lbl: 'نمونه‌گیری',
    includedTitle: 'آزمایش‌های شامل این بسته',
    inc1: 'شمارش کامل سلول‌های خون (CBC) و شاخص التهاب',
    inc2: 'پروفایل چربی، کلسترول (LDL/HDL) و تری‌گلیسیرید',
    inc3: 'آنزیم‌های کبدی (ALT/AST) و عملکرد کلیوی و ادرار',
    inc4: 'سطح ویتامین D3، فریتین، آهن و قند خون ناشتا',
    samplingTitle: 'نحوه نمونه‌گیری',
    sampleHome: 'اعزام به منزل',
    sampleHomeSub: 'رایگان برای عضویت طلایی',
    sampleClinic: 'مراجعه به کلینیک',
    sampleClinicSub: 'نزدیک‌ترین مرکز همکار',
    reserveBtn: 'مشاهده فاکتور و پرداخت',

    artHeaderTitle: 'مقاله وبلاگ پزشکی',
    artTag: 'بهداشت خواب • ۵ دقیقه مطالعه',
    artDate: '۱۴ آذر ۱۴۰۴',
    artTitle: 'تاثیر ریتم شبانه‌روزی بر بازسازی سلولی و تعادل هورمونی',
    authorName: 'دکتر سارا احمدی',
    authorRole: 'متخصص طب پیشگیری و سلامت متابولیک',
    artBody1:
      'ریتم شبانه‌روزی بدن (Circadian Rhythm) همانند یک ساعت بیولوژیک مرکزی عمل می‌کند که زمان ترشح ملاتونین، کورتیزول و فرآیندهای ترمیم DNA در خواب عمیق را تنظیم می‌نماید.',
    takeawaysTitle: 'نکات کلیدی بالینی',
    take1: 'خواب عمیق بین ساعات ۲۳ تا ۳ بامداد بیشترین نرخ بازسازی سلولی و کاهش التهاب سیستمیک را ایجاد می‌کند.',
    take2: 'دریافت ۱۰ دقیقه نور طبیعی در ابتدای صبح، منحنی کورتیزول و کیفیت خواب شبانه را تنظیم می‌کند.',
    relLabel: 'بسته پیشنهادی مرتبط',
    relTitle: 'آزمایش خون و هورمون‌های خواب',
    relBtn: 'مشاهده بسته',

    invHeaderTitle: 'کد تخفیف و فاکتور خرید',
    pkgSamplingHome: 'اعزام به منزل',
    pkgSamplingClinic: 'مراجعه به کلینیک',
    discountTitle: 'کد تخفیف',
    couponsCount: '۲ کد فعال',
    applyBtn: 'اعمال کد',
    removeBtn: 'حذف',
    availableCouponsTitle: 'کدهای تخفیف قابل استفاده',
    coupon1Badge: '۲۰٪ تخفیف',
    coupon1Desc: 'تخفیف ویژه بسته‌های آزمایشگاهی تا سقف ۳۵۰,۰۰۰ تومان',
    coupon1Exp: 'اعتبار تا ۳۰ اسفند ۱۴۰۳',
    coupon2Badge: '۱۵۰ هزار تومان',
    coupon2Desc: 'هدیه وفاداری اعضای طلایی برای خرید اول',
    coupon2Exp: 'اعتبار تا ۱۵ فروردین ۱۴۰۴',
    invoiceTitle: 'جزئیات فاکتور خرید',
    invoiceDate: '۱۴ آذر ۱۴۰۳',
    invPkgPriceLbl: 'مبلغ بسته آزمایش',
    invSamplingLbl: 'هزینه اعزام و نمونه‌گیری',
    invSamplingVal: 'رایگان (طلایی)',
    invDiscountLbl: 'تخفیف اعمال‌شده',
    invTaxLbl: 'مالیات و کارمزد خدمات',
    invTaxVal: '۰ تومان',
    invTotalLbl: 'مبلغ قابل پرداخت',
    paymentTitle: 'روش پرداخت',
    payWallet: 'پرداخت از کیف پول',
    payGateway: 'درگاه پرداخت اینترنتی',
    payGatewaySub: 'پرداخت آنلاین با کلیه کارت‌های شتاب',
    invalidCode: 'کد تخفیف وارد شده معتبر نیست.',

    loginBrandSub: 'پلتفرم تحلیل سلامت و ژنتیک',
    step1Tag: 'ورود و هویت / 01',
    step1Title: 'ورود به حساب',
    step1Sub: 'شماره موبایل خود را وارد کنید. کد تأیید ارسال خواهد شد.',
    phoneLabel: 'شماره موبایل',
    phoneErr: 'شماره موبایل معتبر نیست',
    orText: 'یا',
    googleBtn: 'ورود با گوگل',
    termsNote: 'با ورود به سیستم، قوانین و مقررات را می‌پذیرید.',
    sendOtpBtn: 'دریافت کد تأیید',
    step2Tag: 'ورود و هویت / 02',
    editPhoneBtn: 'ویرایش شماره موبایل',
    resendBtn: 'ارسال مجدد کد',
    verifyBtn: 'تایید',
    step3Tag: 'ورود و هویت / 03',
    step3Title: 'تکمیل اطلاعات اولیه',
    step3Sub: 'برای اولین ورود اطلاعات شخصی خود را وارد کنید.',
    fnameLbl: 'نام',
    lnameLbl: 'نام خانوادگی',
    genderLbl: 'جنسیت',
    maleSimple: 'مرد',
    femaleSimple: 'زن',
    dobTitle: 'تاریخ تولد / تاریخ انتخاب‌شده (شمسی)',
    dobDay: 'روز',
    dobMonth: 'ماه',
    dobYear: 'سال',
    submitInfoBtn: 'ثبت اطلاعات و ورود',

    labHeaderTitle: 'آزمایش خون',
    labExistingTab: 'آزمایش‌های ثبت‌شده',
    labEmptyTab: 'حالت بدون آزمایش',
    labEmptyTitle: 'هنوز آزمایشی ثبت نشده است',
    labEmptyBody: 'برگه آزمایش خود را به‌صورت عکس یا PDF آپلود کنید تا پارامترها به‌صورت خودکار استخراج شوند.',
    labUploadBtn: 'آپلود آزمایش جدید',
    labPickerTitle: 'انتخاب نوع فایل آزمایش',
    labPhotoTitle: 'انتخاب عکس از گالری یا دوربین',
    labPhotoSub: 'فرمت‌های JPG و PNG',
    labPdfTitle: 'انتخاب فایل PDF آزمایش',
    labPdfSub: 'فایل مستقیم آزمایشگاه',
    labConfirmHeader: 'بررسی و آپلود فایل',
    labConfirmTitle: 'آیا این فایل یا عکس درست است؟',
    labConfirmBody: 'پس از تایید، فایل آپلود شده و پارامترهای آزمایش به‌صورت خودکار استخراج می‌شوند.',
    labConfirmBtn: 'تایید و آپلود آزمایش',
    labChooseOtherBtn: 'انتخاب فایل دیگر',
    labUploadingLbl: 'در حال آپلود و استخراج پارامترها...',
    labUploadedDoneLbl: 'آپلود موفق! در حال انتقال به نتایج...',
    labExtractedHeader: 'پارامترهای استخراج‌شده',
    labMetaCardTitle: 'مشخصات آزمایش',
    labEditableBadge: 'قابل ویرایش',
    labDoctorLbl: 'نام پزشک',
    labNameLbl: 'نام آزمایشگاه',
    labDateLbl: 'تاریخ آزمایش',
    labValuesTitle: 'مقادیر استخراج‌شده',
    labAddRowBtn: 'افزودن ردیف',
    labSaveBtn: 'ذخیره آزمایش',
    labSaveToast: 'آزمایش با موفقیت در پرونده سلامت ذخیره شد.',

    homeWelcome: 'سلام، علی عزیز',
    homeBioScoreTitle: 'وضعیت امروز همزاد زیستی',
    homeQuickActions: 'دسترسی سریع بالینی',
    homeLabCard: 'آزمایش‌های من',
    homeLabSub: 'آپلود و استخراج هوشمند',
    homePkgCard: 'بسته‌های سلامت',
    homePkgSub: 'چکاپ و ژنتیک متاورس',
    homeAncestryCard: 'تباریابی ژنتیک',
    homeAncestrySub: 'نقشه نیاکان و DNA',
    homeNotifCard: 'اعلانات بالینی',
    homeNotifSub: 'پیام‌ها و یادآورها',
    homeFeaturedPkg: 'بسته پیشنهادی سلامت',
    homeBlogSection: 'دانشنامه پزشکی متاورس',
    homeReadArticle: 'مطالعه مقاله',
    featuresTitle: 'امکانات و بسته‌های سلامت',
    featuresSub: 'خدمات هوشمند ژنتیک، آزمایشگاه و همزاد دیجیتال',
    catAll: 'همه خدمات',
    catLab: 'آزمایشگاهی',
    catGenetic: 'ژنتیک و تبار',
    catEnterprise: 'سازمانی',
  },
  en: {
    dir: 'ltr',
    brandSub: 'Metaverse Health System',
    navHome: 'Home',
    navFeatures: 'Features',
    navReport: 'Health Report',
    navProfile: 'Profile',
    settingsTitle: 'Settings',
    themeLabel: 'Appearance (Theme)',
    themeAuto: 'Auto',
    themeLight: 'Light',
    themeDark: 'Dark',
    langLabel: 'App Language',
    back: 'Back',
    close: 'Close',

    pageTitle: 'Bio-Health Report',
    pageSub: '3D Metaverse Biometric Sync',
    male: 'Male',
    female: 'Female',
    bioTwinTitle: 'Anatomical Bio-Twin',
    gaugeTitle: 'Overall Health Index',
    statusOptimal: 'Optimal & Stable',
    spectrumRisk: 'High Risk',
    spectrumModerate: 'Caution',
    spectrumHealthy: 'Optimal',
    vHr: 'Heart Rate',
    vBp: 'Blood Pressure',
    vSugar: 'Fasting Glucose',
    vBmi: 'BMI Index',
    totalReportBtn: 'Full Report',
    diseaseRisksBtn: 'Disease Risk',
    ancestryBtn: 'Ancestry',

    ancestryHeaderTitle: 'Genetic Ancestry Report',
    uploadNewBtn: 'Upload New Test',
    ancTabReport: 'Overview',
    ancTabDetails: 'Continental',
    ancTabUpload: 'Upload & History',
    sampleBadge: 'Ancestry • Latest Sample',
    sampleDate: 'Feb 28, 2025',
    mapTitle: 'Ancestral Distribution Map',
    mapLegend: 'Iran 45% • Arabia 20% • Turkey & Azerbaijan 15% • Europe 12%',
    compTitle: 'Genetic Ancestry Composition',
    donutCenter: 'Ancestry Mix',
    eth1: 'Iranian (Ancient)',
    eth2: 'Arabian',
    eth3: 'Turkic & Azeri',
    eth4: 'Southeastern European',
    eth5: 'Kurdish & Other',
    summaryTitle: 'Ancestry Summary',
    summaryBody:
      'Your genomic profile shows strongest genetic affinity with ancient Iranian populations alongside historical Middle Eastern gene flow.',
    metaType: 'File Type',
    metaDate: 'Test Date',
    metaLab: 'Laboratory',
    metaId: 'Sample ID',
    asiaTitle: 'Asian',
    euTitle: 'European',
    afTitle: 'African',
    upStep: 'Select File • Step 1 of 4',
    dropTitle: 'Drop your file here',
    dropSub: 'or choose from sources below',
    srcDevice: 'Device Storage',
    srcGallery: 'Photo Gallery',
    histTitle: 'Genetic Ancestry',
    histMeta: 'Parseh Genomics Center • Feb 28, 2025',
    reportReady: 'Report Ready',

    profileHeaderTitle: 'Profile & Account',
    editBtn: 'Edit',
    secPersonal: 'Personal Information',
    lblName: 'Full Name',
    lblPhone: 'Mobile',
    lblGender: 'Gender',
    lblDob: 'Birth Date',
    lblBlood: 'Blood Type',
    lblEmail: 'Email',
    editProfileFullBtn: 'Edit Profile, Allergies & Email',
    planActive: 'Active Plan • Until Oct 04, 2025',
    planGoldBadge: 'Gold',
    planTitle: 'Advanced Plan',
    planDesc: 'Unlimited lab analysis • Full genetics • Ancestry report • Specialist access',
    planBtn: 'Upgrade to Enterprise',
    secManage: 'Account Management',
    mHealth: 'Health Info & Medical History',
    mHealthSub: 'Complete personal & allergy details',
    mWallet: 'Wallet Top-up',
    mWalletSub: 'Manage credits and purchases',
    mRefer: 'Invite Friends',
    mReferSub: 'of 10 referrals to Gold reward',
    mTx: 'Transaction History',
    mTxSub: 'View payments & wallet top-ups',
    mPkgHist: 'Package History',
    mPkgHistSub: 'Purchased panels & rewards',
    mBank: 'Bank Card & IBAN',
    mBankSub: 'Manage payout card & Sheba',
    mSettings: 'Settings',
    mSettingsSub: 'Language & Appearance',
    secContact: 'Contact Us',
    cPhone: 'Support',
    cEmail: 'Email',
    logout: 'Sign Out',
    saveAndContinue: 'Save & Continue',

    notifHeaderTitle: 'Clinical Notifications',
    markAll: 'Mark all read',
    notifAll: 'All',
    notifLab: 'Lab Results',
    notifVisit: 'Appointments',
    notifWallet: 'Wallet',
    n1Title: 'Blood Panel Synced',
    n1Body: 'Molecular blood panel and Vitamin D markers synced with your Metaverse Digital Twin.',
    n1Time: '10 min ago',
    n2Title: 'Virtual Clinic Reminder',
    n2Body: 'Your Heart & Metabolism checkup opens in the virtual clinic in 3 days.',
    n2Time: '2 hours ago',
    n3Title: '+4% Bio-Stability Score',
    n3Body: 'Your Health Report index reached 88/100 based on resting heart rate telemetry.',
    n3Time: 'Yesterday',
    n4Title: 'Gold Tier Wallet Bonus',
    n4Body: '250,000 Toman loyalty credit was added to your MEDIC-PAY wallet.',
    n4Time: '3 days ago',

    pkgHeaderTitle: 'Health Package Detail',
    pkgBadge: 'Smart DNA',
    pkgTitle: 'Comprehensive Blood & Urine Panel',
    pkgDesc:
      'High-precision analysis of 68 biochemical, hematology, and metabolic biomarkers synced directly into your Digital Bio-Twin.',
    attr1Val: '24 Hours',
    attr1Lbl: 'Turnaround',
    attr2Val: '68 Markers',
    attr2Lbl: 'Biomarkers',
    attr3Val: 'Home / Clinic',
    attr3Lbl: 'Sampling',
    includedTitle: 'Included Tests',
    inc1: 'Complete Blood Count (CBC) & inflammation index',
    inc2: 'Lipid profile, LDL/HDL cholesterol & triglycerides',
    inc3: 'Liver enzymes (ALT/AST), renal function & urinalysis',
    inc4: 'Vitamin D3, ferritin, serum iron & fasting glucose',
    samplingTitle: 'Sampling Method',
    sampleHome: 'Home Dispatch',
    sampleHomeSub: 'Free for Gold Members',
    sampleClinic: 'Visit Clinic',
    sampleClinicSub: 'Nearest Partner Lab',
    reserveBtn: 'View Invoice & Pay',

    artHeaderTitle: 'Medical Article',
    artTag: 'Sleep Health • 5 min read',
    artDate: 'Dec 05, 2026',
    artTitle: 'Circadian Rhythm Effects on Cellular Regeneration & Hormones',
    authorName: 'Dr. Sara Ahmadi',
    authorRole: 'Preventive & Metabolic Medicine Specialist',
    artBody1:
      'Your circadian rhythm acts as a central biological clock regulating melatonin release, cortisol curves, and DNA repair pathways during deep sleep.',
    takeawaysTitle: 'Clinical Takeaways',
    take1: 'Deep sleep between 11 PM and 3 AM drives peak cellular repair and lowers systemic inflammation.',
    take2: 'Getting 10 minutes of morning sunlight anchors your cortisol rhythm and improves sleep architecture.',
    relLabel: 'Related Health Package',
    relTitle: 'Comprehensive Blood & Sleep Hormones',
    relBtn: 'View Package',

    invHeaderTitle: 'Discount & Invoice',
    pkgSamplingHome: 'Home Visit',
    pkgSamplingClinic: 'Clinic Visit',
    discountTitle: 'Discount Code',
    couponsCount: '2 Active',
    applyBtn: 'Apply',
    removeBtn: 'Remove',
    availableCouponsTitle: 'Available Coupons',
    coupon1Badge: '20% OFF',
    coupon1Desc: 'Lab package discount up to 350,000 Toman',
    coupon1Exp: 'Valid until Mar 20, 2025',
    coupon2Badge: '150K OFF',
    coupon2Desc: 'Gold member loyalty gift on first order',
    coupon2Exp: 'Valid until Apr 4, 2025',
    invoiceTitle: 'Purchase Invoice',
    invoiceDate: 'Dec 4, 2024',
    invPkgPriceLbl: 'Package Price',
    invSamplingLbl: 'Home Sampling Fee',
    invSamplingVal: 'Free (Gold)',
    invDiscountLbl: 'Applied Discount',
    invTaxLbl: 'Tax & Service Fee',
    invTaxVal: '0 Toman',
    invTotalLbl: 'Total Payable',
    paymentTitle: 'Payment Method',
    payWallet: 'Pay with Wallet',
    payGateway: 'Online Payment Gateway',
    payGatewaySub: 'Pay online with any bank card',
    invalidCode: 'The entered discount code is invalid.',

    loginBrandSub: 'Health & Genetics Analytics Platform',
    step1Tag: 'Auth & Identity / 01',
    step1Title: 'Sign In',
    step1Sub: 'Enter your mobile number. A verification code will be sent.',
    phoneLabel: 'Mobile Number',
    phoneErr: 'Invalid mobile number',
    orText: 'or',
    googleBtn: 'Continue with Google',
    termsNote: 'By signing in, you agree to the terms and conditions.',
    sendOtpBtn: 'Send Verification Code',
    step2Tag: 'Auth & Identity / 02',
    editPhoneBtn: 'Edit mobile number',
    resendBtn: 'Resend code',
    verifyBtn: 'Confirm',
    step3Tag: 'Auth & Identity / 03',
    step3Title: 'Initial Profile Setup',
    step3Sub: 'Enter your personal details for first-time sign in.',
    fnameLbl: 'First Name',
    lnameLbl: 'Last Name',
    genderLbl: 'Gender',
    maleSimple: 'Male',
    femaleSimple: 'Female',
    dobTitle: 'Date of Birth',
    dobDay: 'Day',
    dobMonth: 'Month',
    dobYear: 'Year',
    submitInfoBtn: 'Save & Enter',

    labHeaderTitle: 'Blood Lab Tests',
    labExistingTab: 'Recorded Tests',
    labEmptyTab: 'Empty State',
    labEmptyTitle: 'No Lab Tests Yet',
    labEmptyBody: 'Upload your lab sheet as a photo or PDF to extract all clinical biomarkers automatically.',
    labUploadBtn: 'Upload New Test',
    labPickerTitle: 'Choose File Format',
    labPhotoTitle: 'Photo from Gallery or Camera',
    labPhotoSub: 'JPG and PNG formats',
    labPdfTitle: 'Select Lab PDF Report',
    labPdfSub: 'Direct digital lab document',
    labConfirmHeader: 'Review & Upload File',
    labConfirmTitle: 'Is this file or photo correct?',
    labConfirmBody: 'Once confirmed, the file is uploaded and clinical biomarkers are extracted automatically.',
    labConfirmBtn: 'Confirm & Upload Test',
    labChooseOtherBtn: 'Choose Another File',
    labUploadingLbl: 'Uploading and extracting parameters...',
    labUploadedDoneLbl: 'Upload complete! Redirecting to results...',
    labExtractedHeader: 'Extracted Parameters',
    labMetaCardTitle: 'Test Details',
    labEditableBadge: 'Editable',
    labDoctorLbl: 'Physician Name',
    labNameLbl: 'Laboratory Name',
    labDateLbl: 'Test Date',
    labValuesTitle: 'Extracted Biomarkers',
    labAddRowBtn: 'Add Row',
    labSaveBtn: 'Save Lab Test',
    labSaveToast: 'Lab test saved to your health record.',

    homeWelcome: 'Welcome back, Ali',
    homeBioScoreTitle: "Today's Bio-Twin Status",
    homeQuickActions: 'Quick Clinical Access',
    homeLabCard: 'My Lab Tests',
    homeLabSub: 'Upload & Smart Extraction',
    homePkgCard: 'Health Packages',
    homePkgSub: 'Metaverse Checkups & DNA',
    homeAncestryCard: 'Genetic Ancestry',
    homeAncestrySub: 'Origins & Lineage Map',
    homeNotifCard: 'Clinical Alerts',
    homeNotifSub: 'Syncs & Appointments',
    homeFeaturedPkg: 'Recommended Package',
    homeBlogSection: 'Metaverse Medical Journal',
    homeReadArticle: 'Read Article',
    featuresTitle: 'Features & Health Packages',
    featuresSub: 'Smart genomics, diagnostics & Digital Bio-Twin tools',
    catAll: 'All Services',
    catLab: 'Lab Panels',
    catGenetic: 'Genetics & Ancestry',
    catEnterprise: 'Enterprise',
  },
  ar: {
    dir: 'rtl',
    brandSub: 'منظومة الصحة الميتافيرس',
    navHome: 'الرئيسية',
    navFeatures: 'المزايا',
    navReport: 'التقرير الصحي',
    navProfile: 'الملف الشخصي',
    settingsTitle: 'الإعدادات',
    themeLabel: 'المظهر (السمة)',
    themeAuto: 'تلقائي',
    themeLight: 'فاتح',
    themeDark: 'داكن',
    langLabel: 'لغة التطبيق',
    back: 'رجوع',
    close: 'إغلاق',

    pageTitle: 'التقرير الحيوي الشامل',
    pageSub: 'مزامنة حيوية ثلاثية الأبعاد',
    male: 'ذكر',
    female: 'أنثى',
    bioTwinTitle: 'التوأم التشريحي الحيوي',
    gaugeTitle: 'مؤشر الاستقرار الحيوي',
    statusOptimal: 'ممتاز ومستقر',
    spectrumRisk: 'خطر مرتفع',
    spectrumModerate: 'حذر',
    spectrumHealthy: 'ممتاز',
    vHr: 'نبض القلب',
    vBp: 'ضغط الدم',
    vSugar: 'سكر الصيام',
    vBmi: 'مؤشر الكتلة',
    totalReportBtn: 'التقرير الشامل',
    diseaseRisksBtn: 'مخاطر الأمراض',
    ancestryBtn: 'النسب الجيني',

    ancestryHeaderTitle: 'تقرير النسب الجيني',
    uploadNewBtn: 'رفع فحص جديد',
    ancTabReport: 'التقرير العام',
    ancTabDetails: 'تفاصيل القارات',
    ancTabUpload: 'الرفع والسجل',
    sampleBadge: 'النسب • عينة جديدة',
    sampleDate: '٢٨ فبراير ٢٠٢٥',
    mapTitle: 'خريطة توزيع الأصول الجينية',
    mapLegend: 'إيران ٤٥٪ • الجزيرة العربية ٢٠٪ • تركيا وأذربيجان ١٥٪ • أوروبا ١٢٪',
    compTitle: 'تركيب الأصول الجينية',
    donutCenter: 'تركيب النسب',
    eth1: 'إيراني قديم',
    eth2: 'عربي',
    eth3: 'تركي وأذري',
    eth4: 'أوروبي (جنوب شرق)',
    eth5: 'كردي وأخرى',
    summaryTitle: 'ملخص النسب الجيني',
    summaryBody:
      'يُظهر التحليل الجيني أعلى قرابة مع السكان الإيرانيين القدماء مع امتزاج تاريخي في الشرق الأوسط.',
    metaType: 'نوع الملف',
    metaDate: 'تاريخ الفحص',
    metaLab: 'المختبر',
    metaId: 'رقم العينة',
    asiaTitle: 'آسيوي',
    euTitle: 'أوروبي',
    afTitle: 'أفريقي',
    upStep: 'اختر الملف • خطوة ١ من ٤',
    dropTitle: 'أسقط الملف هنا',
    dropSub: 'أو اختر من المصادر أدناه',
    srcDevice: 'ذاكرة الجهاز',
    srcGallery: 'معرض الصور',
    histTitle: 'النسب الجيني',
    histMeta: 'مركز بارسة للجينوم • ٢٨ فبراير ٢٠٢٥',
    reportReady: 'التقرير جاهز',

    profileHeaderTitle: 'الملف الشخصي وإدارة الحساب',
    editBtn: 'تعديل',
    secPersonal: 'المعلومات الشخصية',
    lblName: 'الاسم الكامل',
    lblPhone: 'رقم الجوال',
    lblGender: 'الجنس',
    lblDob: 'تاريخ الميلاد',
    lblBlood: 'فصيلة الدم',
    lblEmail: 'البريد',
    editProfileFullBtn: 'تعديل الملف والحساسية والبريد',
    planActive: 'اشتراك نشط • حتى ٤ أكتوبر ٢٠٢٥',
    planGoldBadge: 'ذهبي',
    planTitle: 'الخطة المتقدمة',
    planDesc: 'تحليل غير محدود • تقرير جيني كامل • نسب جيني • استشارات مختصين',
    planBtn: 'الترقية إلى Enterprise',
    secManage: 'إدارة الحساب',
    mHealth: 'المعلومات الصحية والتاريخ المرضي',
    mHealthSub: 'إكمال البيانات والحساسية',
    mWallet: 'شحن المحفظة',
    mWalletSub: 'إدارة الرصيد والمشتريات',
    mRefer: 'دعوة الأصدقاء',
    mReferSub: 'من ١٠ للحصول على مكافأة ذهبية',
    mTx: 'سجل المعاملات',
    mTxSub: 'عرض المدفوعات وشحن المحفظة',
    mPkgHist: 'سجل شراء الباقات',
    mPkgHistSub: 'الباقات المشتراة والمكافآت',
    mBank: 'بيانات البطاقة والحساب البنكي',
    mBankSub: 'إضافة الآيبان والبطاقة للتسوية',
    mSettings: 'الإعدادات',
    mSettingsSub: 'اللغة والمظهر',
    secContact: 'تواصل معنا',
    cPhone: 'الدعم',
    cEmail: 'البريد',
    logout: 'تسجيل الخروج',
    saveAndContinue: 'حفظ ومتابعة',

    notifHeaderTitle: 'الإشعارات السريرية',
    markAll: 'قراءة الكل',
    notifAll: 'الكل',
    notifLab: 'نتائج الفحوصات',
    notifVisit: 'المواعيد',
    notifWallet: 'المحفظة',
    n1Title: 'مزامنة تحليل الدم',
    n1Body: 'تمت مزامنة الفحص الجزيئي للدم وفيتامين D مع التوأم الرقمي.',
    n1Time: 'منذ ١٠ دقائق',
    n2Title: 'تذكير موعد العيادة الافتراضية',
    n2Body: 'موعد فحص القلب والأيض سيكون متاحاً بعد ٣ أيام في العيادة الافتراضية.',
    n2Time: 'منذ ساعتين',
    n3Title: 'تحسن ٤٪ في مؤشر الاستقرار',
    n3Body: 'وصلت نتيجة تقريرك الصحي إلى ٨٨ من ١٠٠ بناءً على نبض الراحة.',
    n3Time: 'أمس',
    n4Title: 'مكافأة محفظة العضوية الذهبية',
    n4Body: 'تمت إضافة ٢٥٠,٠٠٠ تومان رصيد تشجيعي إلى محفظة MEDIC-PAY.',
    n4Time: 'منذ ٣ أيام',

    pkgHeaderTitle: 'تفاصيل الباقة الصحية',
    pkgBadge: 'DNA ذكي',
    pkgTitle: 'تحليل الدم والبول الشامل',
    pkgDesc:
      'تحليل دقيق لـ ٦٨ مؤشراً حيوياً وأيضياً مع مزامنة تلقائية للنتائج في ملف التوأم الرقمي الخاص بك.',
    attr1Val: '٢٤ ساعة',
    attr1Lbl: 'النتائج',
    attr2Val: '٦٨ مؤشراً',
    attr2Lbl: 'مؤشر حيوي',
    attr3Val: 'منزل / عيادة',
    attr3Lbl: 'سحب العينة',
    includedTitle: 'الفحوصات المشمولة',
    inc1: 'تعداد الدم الكامل (CBC) ومؤشر الالتهاب',
    inc2: 'ملف الدهون والكوليسترول (LDL/HDL) والدهون الثلاثية',
    inc3: 'إنزيمات الكبد (ALT/AST) ووظائف الكلى والبول',
    inc4: 'مستوى فيتامين D3 والفيريتين والحديد وسكر الصيام',
    samplingTitle: 'طريقة سحب العينة',
    sampleHome: 'زيارة منزلية',
    sampleHomeSub: 'مجانية للعضوية الذهبية',
    sampleClinic: 'زيارة العيادة',
    sampleClinicSub: 'أقرب مركز شريك',
    reserveBtn: 'عرض الفاتورة والدفع',

    artHeaderTitle: 'مقال المدونة الطبية',
    artTag: 'صحة النوم • ٥ دقائق',
    artDate: '٥ ديسمبر ٢٠٢٦',
    artTitle: 'تأثير الإيقاع اليومي على تجدد الخلايا والتوازن الهرموني',
    authorName: 'د. سارة أحمدي',
    authorRole: 'أخصائية الطب الوقائي والصحة الأيضية',
    artBody1:
      'يعمل الإيقاع اليومي للجسم كساعة بيولوجية مركزية تنظم إفراز الميلاتونين والكورتيزول وعمليات إصلاح الحمض النووي أثناء النوم العميق.',
    takeawaysTitle: 'النقاط السريرية الرئيسية',
    take1: 'النوم العميق بين الساعة ١١ مساءً و٣ فجراً يحقق أعلى معدل لتجدد الخلايا وتقليل الالتهاب.',
    take2: 'التعرض لضوء الشمس الطبيعي لمدة ١٠ دقائق صباحاً يضبط منحنى الكورتيزول وجودة النوم.',
    relLabel: 'الباقة الصحية المقترحة',
    relTitle: 'تحليل الدم وهرمونات النوم',
    relBtn: 'عرض الباقة',

    invHeaderTitle: 'رمز الخصم وفاتورة الشراء',
    pkgSamplingHome: 'زيارة منزلية',
    pkgSamplingClinic: 'زيارة العيادة',
    discountTitle: 'رمز الخصم',
    couponsCount: 'رمزان نشطان',
    applyBtn: 'تطبيق',
    removeBtn: 'إزالة',
    availableCouponsTitle: 'رموز الخصم المتاحة',
    coupon1Badge: 'خصم ٢٠٪',
    coupon1Desc: 'خصم خاص لباقات المختبر حتى ٣٥٠,٠٠٠ تومان',
    coupon1Exp: 'صالح حتى ٣٠ اسفند ١٤٠٣',
    coupon2Badge: '١٥٠ ألف تومان',
    coupon2Desc: 'هدية الولاء للأعضاء الذهبيين للطلب الأول',
    coupon2Exp: 'صالح حتى ١٥ فروردين ١٤٠٤',
    invoiceTitle: 'تفاصيل فاتورة الشراء',
    invoiceDate: '١٤ آذر ١٤٠٣',
    invPkgPriceLbl: 'سعر باقة التحليل',
    invSamplingLbl: 'رسوم الزيارة وسحب العينة',
    invSamplingVal: 'مجاني (ذهبي)',
    invDiscountLbl: 'الخصم المطبق',
    invTaxLbl: 'الضريبة ورسوم الخدمة',
    invTaxVal: '٠ تومان',
    invTotalLbl: 'المبلغ المستحق للدفع',
    paymentTitle: 'طريقة الدفع',
    payWallet: 'الدفع عبر المحفظة',
    payGateway: 'بوابة الدفع الإلكتروني',
    payGatewaySub: 'الدفع عبر الإنترنت بجميع البطاقات المصرفية',
    invalidCode: 'رمز الخصم المدخل غير صالح.',

    loginBrandSub: 'منصة تحليل الصحة وعلم الوراثة',
    step1Tag: 'الدخول والهوية / 01',
    step1Title: 'تسجيل الدخول',
    step1Sub: 'أدخل رقم جوالك وسيتم إرسال رمز التحقق.',
    phoneLabel: 'رقم الجوال',
    phoneErr: 'رقم الجوال غير صالح',
    orText: 'أو',
    googleBtn: 'الدخول عبر Google',
    termsNote: 'بتسجيل الدخول فإنك توافق على الشروط والأحكام.',
    sendOtpBtn: 'إرسال رمز التحقق',
    step2Tag: 'الدخول والهوية / 02',
    editPhoneBtn: 'تعديل رقم الجوال',
    resendBtn: 'إعادة إرسال الرمز',
    verifyBtn: 'تأكيد',
    step3Tag: 'الدخول والهوية / 03',
    step3Title: 'إكمال البيانات الأولية',
    step3Sub: 'أدخل بياناتك الشخصية للدخول الأول.',
    fnameLbl: 'الاسم',
    lnameLbl: 'اللقب',
    genderLbl: 'الجنس',
    maleSimple: 'ذكر',
    femaleSimple: 'أنثى',
    dobTitle: 'تاريخ الميلاد',
    dobDay: 'اليوم',
    dobMonth: 'الشهر',
    dobYear: 'السنة',
    submitInfoBtn: 'حفظ والدخول',

    labHeaderTitle: 'تحاليل الدم',
    labExistingTab: 'التحاليل المسجلة',
    labEmptyTab: 'حالة فارغة',
    labEmptyTitle: 'لا توجد تحاليل مسجلة بعد',
    labEmptyBody: 'قم برفع ورقة التحليل كصورة أو ملف PDF لاستخراج المؤشرات تلقائياً.',
    labUploadBtn: 'رفع تحليل جديد',
    labPickerTitle: 'اختر نوع ملف التحليل',
    labPhotoTitle: 'اختيار صورة من المعرض أو الكاميرا',
    labPhotoSub: 'صيغ JPG و PNG',
    labPdfTitle: 'اختيار ملف PDF للتحليل',
    labPdfSub: 'ملف المختبر المباشر',
    labConfirmHeader: 'مراجعة ورفع الملف',
    labConfirmTitle: 'هل هذا الملف أو الصورة صحيح؟',
    labConfirmBody: 'بعد التأكيد سيتم رفع الملف واستخراج المؤشرات الحيوية تلقائياً.',
    labConfirmBtn: 'تأكيد ورفع التحليل',
    labChooseOtherBtn: 'اختيار ملف آخر',
    labUploadingLbl: 'جاري الرفع واستخراج المؤشرات...',
    labUploadedDoneLbl: 'تم الرفع بنجاح! جاري التحويل للنتائج...',
    labExtractedHeader: 'المؤشرات المستخرجة',
    labMetaCardTitle: 'تفاصيل التحليل',
    labEditableBadge: 'قابل للتعديل',
    labDoctorLbl: 'اسم الطبيب',
    labNameLbl: 'اسم المختبر',
    labDateLbl: 'تاريخ التحليل',
    labValuesTitle: 'القيم المستخرجة',
    labAddRowBtn: 'إضافة صف',
    labSaveBtn: 'حفظ التحليل',
    labSaveToast: 'تم حفظ التحليل في سجلك الصحي بنجاح.',

    homeWelcome: 'مرحباً، علي العزيز',
    homeBioScoreTitle: 'حالة التوأم الرقمي اليوم',
    homeQuickActions: 'وصول سريري سريع',
    homeLabCard: 'تحاليلي الطبية',
    homeLabSub: 'رفع واستخراج ذكي',
    homePkgCard: 'الباقات الصحية',
    homePkgSub: 'فحوصات وجينات ميتافيرس',
    homeAncestryCard: 'النسب الجيني',
    homeAncestrySub: 'خريطة الأصول والـ DNA',
    homeNotifCard: 'التنبيهات السريرية',
    homeNotifSub: 'المزامنة والمواعيد',
    homeFeaturedPkg: 'الباقة المقترحة',
    homeBlogSection: 'الموسوعة الطبية ميتافيرس',
    homeReadArticle: 'اقرأ المقال',
    featuresTitle: 'المزايا والباقات الصحية',
    featuresSub: 'خدمات الجينوم الذكية، المختبرات والتوأم الرقمي',
    catAll: 'كل الخدمات',
    catLab: 'مختبرية',
    catGenetic: 'الجينوم والنسب',
    catEnterprise: 'المؤسسات',
  },
};

export function formatCurrency(num: number, lang: Language): string {
  if (lang === 'en') return `${num.toLocaleString('en-US')} Toman`;
  if (lang === 'ar') return `${num.toLocaleString('ar-EG')} تومان`;
  return `${num.toLocaleString('fa-IR')} تومان`;
}

export function formatNumber(num: number, lang: Language): string {
  if (lang === 'en') return num.toLocaleString('en-US');
  if (lang === 'ar') return num.toLocaleString('ar-EG');
  return num.toLocaleString('fa-IR');
}
