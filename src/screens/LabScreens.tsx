import React, { useEffect, useRef, useState } from 'react';
import { ContextualHeader } from '../components/AppShell';
import { useApp } from '../context/AppContext';
import { LabParameter } from '../types/app';

export const LabTestsScreen: React.FC = () => {
  const { navigate, t, labTests, setSelectedLabId, routeParams } = useApp();
  const [viewMode, setViewMode] = useState<'existing' | 'empty'>('existing');
  const [uploadModalOpen, setUploadModalOpen] = useState(false);

  const headerTitle = routeParams.labLabel || t.labHeaderTitle;

  return (
    <div className="min-h-screen flex flex-col relative">
      <ContextualHeader title={headerTitle} backTo="features" />

      <main className="flex-1 px-gutter-md pt-gutter-md pb-gutter-lg flex flex-col gap-gutter-md">
        <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant/60">
          <button
            type="button"
            onClick={() => setViewMode('existing')}
            className={`py-2 rounded-lg font-label text-label-sm transition-colors ${
              viewMode === 'existing'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {t.labExistingTab}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('empty')}
            className={`py-2 rounded-lg font-label text-label-sm transition-colors ${
              viewMode === 'empty'
                ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
            }`}
          >
            {t.labEmptyTab}
          </button>
        </div>

        {viewMode === 'existing' && labTests.length > 0 ? (
          <section className="flex flex-col gap-3">
            {labTests.map((test, idx) => (
              <button
                key={test.id}
                type="button"
                onClick={() => {
                  setSelectedLabId(test.id);
                  navigate('lab-extracted', { testId: test.id });
                }}
                className="w-full text-start rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex items-center justify-between gap-3 hover:border-brand-primary transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 ${
                      idx % 2 === 0
                        ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                        : 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                    }`}
                  >
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {test.category === 'hormone' ? 'science' : 'biotech'}
                    </span>
                  </div>
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <span className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface truncate">
                      {test.title}
                    </span>
                    <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                      {test.labName} • {test.date}
                    </span>
                  </div>
                </div>
                <span className="material-symbols-outlined text-[20px] text-light-outline shrink-0 rtl:rotate-0 ltr:rotate-180" aria-hidden="true">
                  chevron_left
                </span>
              </button>
            ))}
          </section>
        ) : (
          <section className="flex-1 flex flex-col items-center justify-center text-center gap-3 py-10 px-4 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-dashed border-light-outline-variant dark:border-dark-outline-variant">
            <div className="w-16 h-16 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
              <span className="material-symbols-outlined text-[32px]" aria-hidden="true">
                upload_file
              </span>
            </div>
            <h2 className="font-headline text-headline-sm">{t.labEmptyTitle}</h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.labEmptyBody}
            </p>
          </section>
        )}
      </main>

      <div className="sticky bottom-0 z-20 p-gutter-md bg-light-surface/95 dark:bg-dark-surface/95 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <button
          type="button"
          onClick={() => setUploadModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            cloud_upload
          </span>
          <span>{t.labUploadBtn}</span>
        </button>
      </div>

      {uploadModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-dark-surface/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-gutter-md"
          onClick={() => setUploadModalOpen(false)}
        >
          <div
            className="w-full max-w-[360px] rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-3 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-headline-sm">{t.labPickerTitle}</h3>
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                aria-label={t.close}
                className="w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setUploadModalOpen(false);
                navigate('lab-upload-confirm', { uploadType: 'image' });
              }}
              className="p-3.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-3 text-start hover:border-brand-primary transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  image
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.labPhotoTitle}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.labPhotoSub}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setUploadModalOpen(false);
                navigate('lab-upload-confirm', { uploadType: 'pdf' });
              }}
              className="p-3.5 rounded-xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center gap-3 text-start hover:border-brand-primary transition-colors"
            >
              <div className="w-11 h-11 rounded-lg bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                  picture_as_pdf
                </span>
              </div>
              <div className="flex flex-col">
                <span className="font-label text-label-lg">{t.labPdfTitle}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {t.labPdfSub}
                </span>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export const LabUploadConfirmScreen: React.FC = () => {
  const { navigate, t, routeParams, lang } = useApp();
  const isImage = routeParams.uploadType === 'image';
  const [customFile, setCustomFile] = useState<{ name: string; meta: string } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!uploading) return;
    const id = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 20;
        if (next >= 100) {
          clearInterval(id);
          setTimeout(() => {
            navigate('lab-extracted', { testId: 'new-upload' });
          }, 350);
          return 100;
        }
        return next;
      });
    }, 200);
    return () => clearInterval(id);
  }, [uploading, navigate]);

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    setCustomFile({
      name: file.name,
      meta: lang === 'en' ? `Selected file • ${mb} MB` : `فایل انتخابی • ${mb} مگابایت`,
    });
  };

  const displayName = customFile
    ? customFile.name
    : isImage
      ? 'Lab_Result_Photo.jpg'
      : 'Blood_Panel_1403_08.pdf';

  const displayMeta = customFile
    ? customFile.meta
    : isImage
      ? lang === 'en'
        ? 'Gallery photo • 2.1 MB'
        : 'تصویر گالری • ۲.۱ مگابایت'
      : lang === 'en'
        ? 'Size: 1.4 MB • Ready for smart extraction'
        : 'حجم: ۱.۴ مگابایت • آماده تحلیل هوشمند';

  return (
    <div className="min-h-screen flex flex-col">
      <ContextualHeader title={t.labConfirmHeader} backTo="lab-tests" />

      <main className="flex-1 px-gutter-md pt-gutter-md pb-gutter-lg flex flex-col justify-between gap-gutter-md">
        <input
          ref={inputRef}
          type="file"
          accept={isImage ? 'image/*' : '.pdf,application/pdf,image/*'}
          className="hidden"
          onChange={handleFilePick}
        />

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col items-center text-center gap-4">
          <div className="w-full h-56 rounded-xl bg-light-surface-container dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/60 flex flex-col items-center justify-center gap-2 p-4">
            <span className="material-symbols-outlined text-[56px] text-light-primary dark:text-dark-primary" aria-hidden="true">
              {isImage ? 'image' : 'description'}
            </span>
            <span dir="ltr" className="font-label text-label-lg text-light-on-surface dark:text-dark-on-surface break-all">
              {displayName}
            </span>
            <span className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              {displayMeta}
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-sm text-light-on-surface dark:text-dark-on-surface">
              {t.labConfirmTitle}
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
              {t.labConfirmBody}
            </p>
          </div>

          {uploading && (
            <div className="w-full flex flex-col gap-2 pt-2">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-primary dark:text-dark-primary">
                  {progress >= 100 ? t.labUploadedDoneLbl : t.labUploadingLbl}
                </span>
                <span dir="ltr" className="font-label text-label-sm text-light-primary dark:text-dark-primary tabular-nums">
                  {progress}%
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-primary dark:bg-dark-primary transition-[width] duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}
        </section>

        <div className="flex flex-col gap-2.5">
          <button
            type="button"
            disabled={uploading}
            onClick={() => {
              setProgress(0);
              setUploading(true);
            }}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm disabled:opacity-70"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              cloud_upload
            </span>
            <span>{t.labConfirmBtn}</span>
          </button>

          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="inline-flex items-center justify-center gap-2 w-full min-h-[44px] px-5 py-2.5 rounded-full border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
          >
            <span>{t.labChooseOtherBtn}</span>
          </button>
        </div>
      </main>
    </div>
  );
};

export const LabExtractedScreen: React.FC = () => {
  const { t, lang, labTests, selectedLabId, saveLabTest, routeParams } = useApp();
  const isNewUpload = routeParams.testId === 'new-upload';
  const activeTest = isNewUpload
    ? null
    : labTests.find((item) => item.id === (routeParams.testId || selectedLabId)) || labTests[0];

  const [doctorName, setDoctorName] = useState(activeTest?.doctorName || 'دکتر مریم کریمی');
  const [labName, setLabName] = useState(activeTest?.labName || 'آزمایشگاه مسعود');
  const [date, setDate] = useState(activeTest?.date || '1403/08/14');
  const [params, setParams] = useState<LabParameter[]>(
    activeTest?.parameters || [
      { id: 'n-1', name: 'قند خون ناشتا (FBS)', value: '92', unit: 'mg/dL' },
      { id: 'n-2', name: 'ویتامین D3', value: '28', unit: 'ng/mL' },
      { id: 'n-3', name: 'هموگلوبین (Hb)', value: '14.2', unit: 'g/dL' },
      { id: 'n-4', name: 'کلسترول تام', value: '178', unit: 'mg/dL' },
    ],
  );
  const [savedToast, setSavedToast] = useState(false);

  const handleParamChange = (id: string, field: keyof LabParameter, val: string) => {
    setParams((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: val } : p)));
  };

  const handleAddRow = () => {
    setParams((prev) => [
      ...prev,
      { id: `row-${Date.now()}`, name: '', value: '', unit: '' },
    ]);
  };

  const handleSave = () => {
    saveLabTest({
      id: activeTest?.id,
      title: activeTest?.title || (lang === 'en' ? 'Uploaded Blood Panel' : 'آزمایش خون جدید'),
      doctorName,
      labName,
      date,
      category: activeTest?.category || 'blood',
      parameters: params.filter((p) => p.name.trim() || p.value.trim()),
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 3500);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <ContextualHeader title={t.labExtractedHeader} backTo="lab-tests" />

      <main className="flex-1 px-gutter-md pt-gutter-md pb-gutter-lg flex flex-col gap-gutter-md">
        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm">{t.labMetaCardTitle}</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-sm">
              {t.labEditableBadge}
            </span>
          </div>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {t.labDoctorLbl}
            </span>
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-md"
            />
          </label>

          <div className="grid grid-cols-2 gap-2.5">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.labNameLbl}
              </span>
              <input
                type="text"
                value={labName}
                onChange={(e) => setLabName(e.target.value)}
                className="w-full min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-sm"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                {t.labDateLbl}
              </span>
              <input
                type="text"
                dir="ltr"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full min-h-10 px-3 rounded-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-high font-body text-body-sm tabular-nums"
              />
            </label>
          </div>
        </section>

        <section className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md shadow-sm flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-sm">{t.labValuesTitle}</h2>
            <button
              type="button"
              onClick={handleAddRow}
              className="inline-flex items-center gap-1 font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                add
              </span>
              <span>{t.labAddRowBtn}</span>
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {params.map((row) => (
              <div
                key={row.id}
                className="p-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high border border-light-outline-variant/60 dark:border-dark-outline-variant/60 grid grid-cols-12 gap-2 items-center"
              >
                <input
                  type="text"
                  placeholder={lang === 'en' ? 'Parameter' : 'نام پارامتر'}
                  value={row.name}
                  onChange={(e) => handleParamChange(row.id, 'name', e.target.value)}
                  className="col-span-6 min-h-[38px] px-2 rounded-md border border-light-outline-variant/70 dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-label text-label-sm"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder={lang === 'en' ? 'Value' : 'مقدار'}
                  value={row.value}
                  onChange={(e) => handleParamChange(row.id, 'value', e.target.value)}
                  className="col-span-3 min-h-[38px] px-2 rounded-md border border-light-outline-variant/70 dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-body text-body-sm text-center tabular-nums"
                />
                <input
                  type="text"
                  dir="ltr"
                  placeholder={lang === 'en' ? 'Unit' : 'واحد'}
                  value={row.unit}
                  onChange={(e) => handleParamChange(row.id, 'unit', e.target.value)}
                  className="col-span-3 min-h-[38px] px-2 rounded-md border border-light-outline-variant/70 dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container font-body text-body-sm text-center"
                />
              </div>
            ))}
          </div>
        </section>

        {savedToast && (
          <div className="p-3 rounded-xl bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center gap-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              task_alt
            </span>
            <span className="font-label text-label-md">{t.labSaveToast}</span>
          </div>
        )}
      </main>

      <div className="sticky bottom-0 z-20 p-gutter-md bg-light-surface/95 dark:bg-dark-surface/95 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60">
        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center justify-center gap-2 w-full min-h-[48px] px-5 py-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
            save
          </span>
          <span>{t.labSaveBtn}</span>
        </button>
      </div>
    </div>
  );
};
