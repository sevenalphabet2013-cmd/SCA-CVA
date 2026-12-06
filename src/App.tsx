import {
  ChevronDown,
  ChevronUp,
  ClipboardList,
  Download,
  FileText,
  Globe,
  Plus,
  RotateCcw,
  Scale,
  Star,
  Upload,
  type LucideIcon,
} from 'lucide-react';
import React, {useCallback, useEffect, useRef, useState} from 'react';
import {AffectiveForm} from './components/AffectiveForm';
import {ConfirmDialog} from './components/ConfirmDialog';
import {DescriptiveForm} from './components/DescriptiveForm';
import {ExportModal} from './components/ExportModal';
import {ExtrinsicForm} from './components/ExtrinsicForm';
import {KiaLogo} from './components/KiaLogo';
import {OfflineIndicator} from './components/OfflineIndicator';
import {PhysicalForm} from './components/PhysicalForm';
import {PrintSheet} from './components/PrintSheet';
import {PWAInstallButton} from './components/PWAInstallButton';
import {SampleHeaderCard} from './components/SampleHeaderCard';
import {useLanguage} from './i18n/LanguageContext';
import type {CoffeeSample, ExportMode, FormTab, SessionState} from './types/sca';
import {
  STORAGE_KEY,
  calculateAffectiveScore,
  calculatePhysicalSummary,
  countSampleDescriptiveProgress,
  countSampleExtrinsicProgress,
  createEmptySample,
  createInitialSession,
  parseAndValidateSession,
  todayISO,
} from './utils/scaScoring';

function loadSavedSession(): SessionState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = parseAndValidateSession(raw);
      if (parsed) return parsed;
    }
  } catch {
    // Ignore storage access failures in private/restricted browsers
  }
  return createInitialSession();
}

export default function App() {
  const {lang, setLang, t} = useLanguage();
  const [session, setSession] = useState<SessionState>(loadSavedSession);
  const [metaExpanded, setMetaExpanded] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );
  const [exportOpen, setExportOpen] = useState(false);
  const [exportMode, setExportMode] = useState<ExportMode>('all');
  const [confirmAction, setConfirmAction] = useState<'delete' | 'reset' | null>(
    null,
  );
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const notify = useCallback((message: string) => {
    setToastMsg(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
    }, 2400);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    } catch {
      // Ignore quota errors
    }
  }, [session]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activeSampleIndex = Math.min(
    session.activeSampleIndex,
    Math.max(0, session.samples.length - 1),
  );
  const activeSample = session.samples[activeSampleIndex];
  const activePhysSummary = calculatePhysicalSummary(activeSample.physical);
  const activeDescProgress = countSampleDescriptiveProgress(activeSample);
  const activeAffScore = calculateAffectiveScore(activeSample.affective);
  const activeExtProgress = countSampleExtrinsicProgress(activeSample.extrinsic);

  const updateActiveSample = useCallback(
    (updater: (prev: CoffeeSample) => CoffeeSample) => {
      setSession((prev) => {
        const idx = Math.min(
          prev.activeSampleIndex,
          Math.max(0, prev.samples.length - 1),
        );
        const nextSamples = prev.samples.map((s, i) =>
          i === idx ? updater(s) : s,
        );
        return {...prev, samples: nextSamples};
      });
    },
    [],
  );

  const switchTab = (tab: FormTab) => {
    setSession((prev) => ({...prev, activeTab: tab}));
  };

  const selectSample = (index: number) => {
    setSession((prev) => ({...prev, activeSampleIndex: index}));
  };

  const addSample = () => {
    setSession((prev) => {
      const nextNum = prev.samples.length + 1;
      const nextSamples = [...prev.samples, createEmptySample(nextNum)];
      return {
        ...prev,
        samples: nextSamples,
        activeSampleIndex: nextSamples.length - 1,
      };
    });
    notify(t.toasts.sampleAdded);
  };

  const duplicateSample = () => {
    setSession((prev) => {
      const idx = Math.min(
        prev.activeSampleIndex,
        Math.max(0, prev.samples.length - 1),
      );
      const source = prev.samples[idx];
      const clone: CoffeeSample = JSON.parse(JSON.stringify(source));
      clone.id = `sample-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      clone.sampleNo = `${source.sampleNo || `S-${idx + 1}`}-Copy`;
      const nextSamples = [...prev.samples, clone];
      return {
        ...prev,
        samples: nextSamples,
        activeSampleIndex: nextSamples.length - 1,
      };
    });
    notify(t.toasts.sampleDuplicated);
  };

  const executeDeleteSample = () => {
    setSession((prev) => {
      if (prev.samples.length <= 1) return prev;
      const idx = Math.min(
        prev.activeSampleIndex,
        Math.max(0, prev.samples.length - 1),
      );
      const nextSamples = prev.samples.filter((_, i) => i !== idx);
      return {
        ...prev,
        samples: nextSamples,
        activeSampleIndex: Math.max(0, idx - 1),
      };
    });
    setConfirmAction(null);
    notify(t.toasts.sampleDeleted);
  };

  const executeResetSession = () => {
    setSession((prev) => ({
      assessorName: prev.assessorName,
      date: todayISO(),
      purpose: '',
      activeTab: prev.activeTab,
      activeSampleIndex: 0,
      samples: [createEmptySample(1)],
    }));
    setConfirmAction(null);
    notify(t.toasts.sessionReset);
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(session, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `KIA-Academy-SCA-CVA-${session.date || 'session'}.json`;
    link.click();
    URL.revokeObjectURL(url);
    notify(t.toasts.backupDownloaded);
  };

  const handleImportJSON = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const content =
        typeof ev.target?.result === 'string' ? ev.target.result : '';
      const restored = parseAndValidateSession(content);
      if (restored) {
        setSession(restored);
        notify(t.toasts.backupRestored(restored.samples.length));
      } else {
        notify(t.toasts.backupInvalid);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handlePrintPDF = (mode: ExportMode) => {
    setExportMode(mode);
    setExportOpen(false);
    window.setTimeout(() => {
      window.print();
    }, 120);
  };

  const navTabs: Array<{
    key: FormTab;
    label: string;
    meta: string;
    icon: LucideIcon;
  }> = [
    {
      key: 'physical',
      label: t.tabs.physical,
      meta: `${activePhysSummary.totalGreenDefects.toFixed(1)} ${t.tabsShortMeta.def}`,
      icon: Scale,
    },
    {
      key: 'descriptive',
      label: t.tabs.descriptive,
      meta: `${activeDescProgress}/7`,
      icon: ClipboardList,
    },
    {
      key: 'affective',
      label: t.tabs.affective,
      meta:
        activeAffScore.complete && activeAffScore.score !== null
          ? activeAffScore.score.toFixed(2)
          : `${activeAffScore.ratedCount}/8`,
      icon: Star,
    },
    {
      key: 'extrinsic',
      label: t.tabs.extrinsic,
      meta: `${activeExtProgress}/5`,
      icon: Globe,
    },
  ];

  const activeSampleLabel =
    activeSample.sampleNo || `${t.samples.samplePrefix} ${activeSampleIndex + 1}`;

  return (
    <>
      <div className="no-print min-h-screen bg-[#F4F5F6] pb-24 lg:pb-12">
        {/* Top Navigation Bar */}
        <header className="sticky top-0 z-40 h-16 border-b-2 border-[#FFCC00] bg-[#3D3E40] text-white">
          <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
            {/* Zone 1: KIA ACADEMY Brand Mark */}
            <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
              <KiaLogo variant="dark" className="h-9 w-auto sm:h-10" />
              <span className="hidden text-sm font-bold tracking-tight text-white md:inline">
                {t.brandSubtitle}
              </span>
            </div>

            {/* Zone 2: Clean 4-Form Desktop Tabs */}
            <nav
              aria-label="Assessment Forms"
              role="tablist"
              className="hidden items-center gap-5 text-sm font-medium lg:flex"
            >
              {navTabs.map((tab) => {
                const active = session.activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => switchTab(tab.key)}
                    className={`min-h-[40px] shrink-0 whitespace-nowrap border-b-2 px-1 py-1.5 tabular-nums transition-colors ${
                      active
                        ? 'border-[#FFCC00] font-bold text-[#FFCC00]'
                        : 'border-transparent text-[#D1D3D4] hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Language Tabs (فارسی / English) + Export PDF */}
            <div className="flex shrink-0 items-center gap-2">
              <div
                role="tablist"
                aria-label={t.languageAria}
                dir="ltr"
                className="inline-flex items-center rounded-xl border border-white/15 bg-[#2B2C2E] p-0.5"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === 'fa'}
                  onClick={() => setLang('fa')}
                  className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                    lang === 'fa'
                      ? 'bg-[#FFCC00] text-[#2B2C2E] shadow-xs'
                      : 'text-[#D1D3D4] hover:text-white'
                  }`}
                >
                  فارسی
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={lang === 'en'}
                  onClick={() => setLang('en')}
                  className={`min-h-[34px] rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                    lang === 'en'
                      ? 'bg-[#FFCC00] text-[#2B2C2E] shadow-xs'
                      : 'text-[#D1D3D4] hover:text-white'
                  }`}
                >
                  English
                </button>
              </div>

              <button
                type="button"
                onClick={() => setExportOpen(true)}
                className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#FFCC00] px-3 py-1.5 text-xs font-bold text-[#2B2C2E] transition-colors hover:bg-[#FFE26A] sm:min-h-[40px] sm:gap-2 sm:px-4 sm:py-2"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{t.exportPdf}</span>
                <span className="sm:hidden">{t.exportPdfShort}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Responsive Workspace */}
        <main className="mx-auto max-w-7xl px-4 pt-5 sm:px-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* SIDEBAR (Desktop Sticky) / TOP CONTROLS (Mobile) */}
            <aside className="space-y-4 lg:sticky lg:top-20 lg:col-span-4 xl:col-span-3">
              {/* Session Info Card */}
              <section className="rounded-2xl border border-[#E0E2E4] bg-white p-4 sm:p-5">
                <button
                  type="button"
                  onClick={() => setMetaExpanded((v) => !v)}
                  aria-expanded={metaExpanded}
                  className="flex w-full items-center justify-between text-start"
                >
                  <div>
                    <h1 className="text-sm font-bold text-[#2B2C2E]">
                      {t.session.title}
                    </h1>
                    <p className="text-xs text-[#808285] tabular-nums">
                      {session.assessorName.trim()
                        ? `${session.assessorName.trim()} · ${session.date || 'SCA CVA'}`
                        : t.session.defaultSubtitle}
                    </p>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg text-[#808285] hover:bg-[#F4F5F6]">
                    {metaExpanded ? (
                      <ChevronUp className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    )}
                  </span>
                </button>

                {metaExpanded && (
                  <div className="mt-4 space-y-3 border-t border-[#EFEFEF] pt-4">
                    <div>
                      <label
                        htmlFor="assessor-name"
                        className="mb-1 block text-xs font-bold uppercase tracking-wide text-[#808285]"
                      >
                        {t.session.assessorName}
                      </label>
                      <input
                        id="assessor-name"
                        type="text"
                        value={session.assessorName}
                        onChange={(e) =>
                          setSession((p) => ({
                            ...p,
                            assessorName: e.target.value,
                          }))
                        }
                        placeholder={t.session.assessorPlaceholder}
                        className="min-h-[44px] w-full rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="assessment-date"
                        className="mb-1 block text-xs font-bold uppercase tracking-wide text-[#808285]"
                      >
                        {t.session.date}
                      </label>
                      <input
                        id="assessment-date"
                        type="date"
                        value={session.date}
                        onChange={(e) =>
                          setSession((p) => ({...p, date: e.target.value}))
                        }
                        className="min-h-[44px] w-full rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-sm text-[#2B2C2E] tabular-nums focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="assessment-purpose"
                        className="mb-1 block text-xs font-bold uppercase tracking-wide text-[#808285]"
                      >
                        {t.session.purpose}
                      </label>
                      <input
                        id="assessment-purpose"
                        type="text"
                        value={session.purpose}
                        onChange={(e) =>
                          setSession((p) => ({...p, purpose: e.target.value}))
                        }
                        placeholder={t.session.purposePlaceholder}
                        className="min-h-[44px] w-full rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-sm text-[#2B2C2E] placeholder:text-[#808285] focus:border-[#3D3E40] focus:outline-none focus:ring-2 focus:ring-[#FFCC00]/50"
                      />
                    </div>
                  </div>
                )}
              </section>

              {/* Sample Roster */}
              <section className="rounded-2xl border border-[#E0E2E4] bg-white p-4 sm:p-5">
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-sm font-bold text-[#2B2C2E]">
                    {t.samples.title} ({session.samples.length})
                  </h2>
                  <button
                    type="button"
                    onClick={addSample}
                    className="inline-flex min-h-[38px] items-center gap-1 whitespace-nowrap rounded-lg bg-[#FFF8D6] px-3 py-1.5 text-xs font-bold text-[#2B2C2E] transition-colors hover:bg-[#FFCC00]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.samples.addSample}
                  </button>
                </div>

                <div
                  className="no-scrollbar flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible"
                  role="tablist"
                  aria-label="Coffee Samples"
                >
                  {session.samples.map((s, idx) => {
                    const isActive = idx === activeSampleIndex;
                    const affRes = calculateAffectiveScore(s.affective);
                    const descCount = countSampleDescriptiveProgress(s);
                    const label =
                      s.sampleNo.trim() || `${t.samples.samplePrefix} ${idx + 1}`;

                    return (
                      <button
                        key={s.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => selectSample(idx)}
                        className={`flex min-h-[44px] shrink-0 items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-start transition-colors lg:w-full ${
                          isActive
                            ? 'border-[#3D3E40] bg-[#3D3E40] text-white'
                            : 'border-[#E0E2E4] bg-[#FAFAFB] text-[#2B2C2E] hover:border-[#808285] hover:bg-white'
                        }`}
                      >
                        <span className="truncate text-xs font-bold">
                          {label}
                        </span>
                        <span
                          className={`whitespace-nowrap text-[11px] font-semibold tabular-nums ${
                            isActive ? 'text-[#FFCC00]' : 'text-[#808285]'
                          }`}
                        >
                          {affRes.complete && affRes.score !== null
                            ? affRes.score.toFixed(2)
                            : `${descCount}/7 ${t.tabsShortMeta.desc}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Session Tools (Desktop Sidebar) */}
              <section className="hidden rounded-2xl border border-[#E0E2E4] bg-white p-4 lg:block">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-xs font-semibold text-[#3D3E40] transition-colors hover:bg-[#F4F5F6]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.backupJson}
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-xs font-semibold text-[#3D3E40] transition-colors hover:bg-[#F4F5F6]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.restoreJson}
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmAction('reset')}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FFCDD2] bg-[#FFF5F5] px-3 py-2 text-xs font-semibold text-[#C62828] transition-colors hover:bg-[#FFEBEE]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.newSession}
                  </button>

                  <div className="w-full pt-1 empty:hidden">
                    <PWAInstallButton />
                  </div>
                </div>
              </section>
            </aside>

            {/* MAIN EVALUATION WORKSPACE */}
            <div className="space-y-5 lg:col-span-8 xl:col-span-9">
              {/* 4-Form Mode Switcher (Mobile / Tablet Only — Desktop uses Top Bar) */}
              <div
                className="grid grid-cols-2 gap-1.5 rounded-2xl border border-[#E0E2E4] bg-white p-1.5 sm:grid-cols-4 lg:hidden"
                role="tablist"
                aria-label="SCA CVA Form Mode"
              >
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const active = session.activeTab === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => switchTab(tab.key)}
                      className={`flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-xl px-2.5 py-2 text-xs font-bold transition-colors duration-100 ${
                        active
                          ? 'bg-[#FFCC00] text-[#2B2C2E]'
                          : 'bg-transparent text-[#6E7073] hover:bg-[#F4F5F6] hover:text-[#2B2C2E]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Sample Header (Shared across all 4 CVA Forms) */}
              <SampleHeaderCard
                sample={activeSample}
                sampleIndex={activeSampleIndex}
                totalSamples={session.samples.length}
                onChange={updateActiveSample}
                onDuplicate={duplicateSample}
                onRequestDelete={() => setConfirmAction('delete')}
              />

              {/* Active Evaluation Form */}
              {session.activeTab === 'physical' && (
                <PhysicalForm
                  sample={activeSample}
                  onChange={updateActiveSample}
                />
              )}
              {session.activeTab === 'descriptive' && (
                <DescriptiveForm
                  sample={activeSample}
                  onChange={updateActiveSample}
                  onNotify={notify}
                />
              )}
              {session.activeTab === 'affective' && (
                <AffectiveForm
                  sample={activeSample}
                  onChange={updateActiveSample}
                  onNotify={notify}
                />
              )}
              {session.activeTab === 'extrinsic' && (
                <ExtrinsicForm
                  sample={activeSample}
                  onChange={updateActiveSample}
                  onNotify={notify}
                />
              )}

              {/* Session Tools & PWA Install (Mobile Footer Section) */}
              <section className="rounded-2xl border border-[#E0E2E4] bg-white p-4 lg:hidden">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportJSON}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-xs font-semibold text-[#3D3E40] transition-colors hover:bg-[#F4F5F6]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.backupJson}
                  </button>

                  <button
                    type="button"
                    onClick={() => importInputRef.current?.click()}
                    className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#D5D8DC] bg-white px-3 py-2 text-xs font-semibold text-[#3D3E40] transition-colors hover:bg-[#F4F5F6]"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.restoreJson}
                  </button>

                  <button
                    type="button"
                    onClick={() => setConfirmAction('reset')}
                    className="inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FFCDD2] bg-[#FFF5F5] px-3 py-2 text-xs font-semibold text-[#C62828] transition-colors hover:bg-[#FFEBEE]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.tools.newSession}
                  </button>

                  <div className="w-full pt-1 empty:hidden">
                    <PWAInstallButton />
                  </div>
                </div>
              </section>

              <input
                ref={importInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportJSON}
                aria-label={t.tools.restoreAria}
                className="hidden"
              />
            </div>
          </div>
        </main>

        {/* Credits Footer */}
        <footer className="mx-auto mt-8 max-w-7xl px-4 pb-4 sm:px-6">
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-[#E0E2E4] bg-white px-5 py-4 text-center sm:flex-row sm:text-start">
            <KiaLogo variant="light" className="h-8 w-auto shrink-0" />
            <div className="space-y-1 text-xs text-[#6E7073]">
              <p>
                {t.footer.developedByLabel}{' '}
                <strong className="font-bold text-[#2B2C2E]">
                  {t.footer.developerName}
                </strong>{' '}
                {t.footer.atAcademy}
              </p>
              <p>
                {t.footer.reviewedByLabel}{' '}
                <strong className="font-bold text-[#2B2C2E]">
                  {t.footer.reviewerName}
                </strong>
              </p>
            </div>
          </div>
        </footer>

        {/* Mobile Compact 4-Tab Bottom Bar */}
        <nav
          aria-label="Quick Mobile Navigation"
          className="fixed right-0 bottom-0 left-0 z-40 h-14 border-t border-[#E0E2E4] bg-white/95 backdrop-blur-md lg:hidden"
        >
          <div className="mx-auto grid h-full max-w-lg grid-cols-4 items-center px-1">
            {navTabs.map((tab) => {
              const Icon = tab.icon;
              const active = session.activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => switchTab(tab.key)}
                  className={`flex h-full flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                    active ? 'text-[#2B2C2E]' : 'text-[#808285]'
                  }`}
                >
                  <Icon
                    className={`h-4.5 w-4.5 ${active ? 'text-[#7A5E00]' : ''}`}
                    aria-hidden="true"
                  />
                  <span className="whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        {/* Toast Feedback */}
        {toastMsg && (
          <div
            role="status"
            aria-live="polite"
            className="fixed top-16 left-1/2 z-50 -translate-x-1/2 whitespace-nowrap rounded-xl border border-[#FFCC00] bg-[#2B2C2E] px-4 py-2 text-xs font-semibold text-[#FFCC00] shadow-lg"
          >
            {toastMsg}
          </div>
        )}

        <OfflineIndicator />

        {/* PDF Export Modal */}
        <ExportModal
          open={exportOpen}
          session={session}
          exportMode={exportMode}
          onSelectMode={setExportMode}
          onPrint={handlePrintPDF}
          onClose={() => setExportOpen(false)}
        />

        {/* Safe Confirmation Dialog */}
        <ConfirmDialog
          open={confirmAction === 'delete'}
          title={t.confirm.deleteTitle}
          message={t.confirm.deleteMessage(activeSampleLabel)}
          confirmLabel={t.confirm.deleteConfirm}
          onConfirm={executeDeleteSample}
          onCancel={() => setConfirmAction(null)}
        />

        <ConfirmDialog
          open={confirmAction === 'reset'}
          title={t.confirm.resetTitle}
          message={t.confirm.resetMessage}
          confirmLabel={t.confirm.resetConfirm}
          onConfirm={executeResetSession}
          onCancel={() => setConfirmAction(null)}
        />
      </div>

      {/* Dedicated A4 Print / PDF Sheet */}
      <div id="sca-print-root">
        <PrintSheet session={session} mode={exportMode} />
      </div>
    </>
  );
}
