import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock, Plus, Trash2 } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { PetCareFlyerCanvas, THEME_OPTIONS } from './components/PetCareFlyerCanvas';
import {
  ILLUSTRATION_SCENE_OPTIONS,
  SERVICE_ICON_OPTIONS,
  ServiceVectorIcon,
} from './components/PetCareIllustrations';
import type {
  FlyerServiceItem,
  HostContext,
  HostTier,
  IllustrationSceneId,
  PaperSize,
  PetCareFlyerFormState,
  ServiceIconId,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_TITLE = 'Illustration Pet Care Flyer Maker';
const TOOL_SUBTITLE = 'Customize headlines, services, pet illustrations & print themes';
const TOOL_SLUG = 'illustration-pet-care-flyer-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);
const SHEET_PAGE_COUNT = 1;

const DEFAULT_SERVICES: FlyerServiceItem[] = [
  { id: 'svc-1', iconId: 'dryer', label: 'Pet Grooming' },
  { id: 'svc-2', iconId: 'vet-cross', label: 'Veterinary Care' },
  { id: 'svc-3', iconId: 'bowl', label: 'Healthy Meals' },
];

const EXTRA_SERVICE_TEMPLATE: FlyerServiceItem = {
  id: 'svc-4',
  iconId: 'paw',
  label: 'Dog Walking & Play',
};

const DEFAULT_FORM_STATE: PetCareFlyerFormState = {
  promoBadge: '20% Off First Visit',
  headline: 'Pet Care',
  aboutHeading: 'About Our Pet Shop',
  aboutBody:
    "You'll find everything from nutritious food and fun toys to professional grooming and expert veterinary services.",
  servicesHeading: 'About Our Service',
  servicesSubheading: 'Pet Care',
  services: DEFAULT_SERVICES,
  ctaBadgeText: 'Book Now',
  address: '123 Maple Street, Suite B, Portland, OR 97205',
  contactHeading: 'More Information:',
  contactPhone: '(555) 234-5678',
  contactExtra: 'Open Mon–Sat · 8:00 AM – 6:00 PM',
  sceneId: 'grooming',
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));
const VALID_SCENE_IDS = new Set<IllustrationSceneId>(
  ILLUSTRATION_SCENE_OPTIONS.map((option) => option.id)
);
const VALID_ICON_IDS = new Set<ServiceIconId>(
  SERVICE_ICON_OPTIONS.map((option) => option.id)
);

function sanitizeServices(
  rawServices: unknown,
  fallback: FlyerServiceItem[]
): FlyerServiceItem[] {
  if (!Array.isArray(rawServices) || rawServices.length < 3) {
    return fallback.map((item) => ({ ...item }));
  }

  const sanitized: FlyerServiceItem[] = [];
  for (let i = 0; i < Math.min(rawServices.length, 4); i += 1) {
    const entry = rawServices[i];
    const defaultItem = fallback[i] ?? EXTRA_SERVICE_TEMPLATE;
    if (!entry || typeof entry !== 'object') {
      sanitized.push({ ...defaultItem, id: `svc-${i + 1}` });
      continue;
    }
    const record = entry as Record<string, unknown>;
    const iconId: ServiceIconId =
      typeof record.iconId === 'string' && VALID_ICON_IDS.has(record.iconId as ServiceIconId)
        ? (record.iconId as ServiceIconId)
        : defaultItem.iconId;
    const label =
      typeof record.label === 'string' ? record.label.slice(0, 34) : defaultItem.label;
    sanitized.push({
      id: `svc-${i + 1}`,
      iconId,
      label,
    });
  }

  return sanitized.length >= 3 ? sanitized : fallback.map((item) => ({ ...item }));
}

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: PetCareFlyerFormState
): PetCareFlyerFormState {
  const readString = (key: keyof PetCareFlyerFormState, maxLen: number): string => {
    const val = raw[key];
    return typeof val === 'string' ? val.slice(0, maxLen) : String(defaults[key]);
  };

  const sceneId: IllustrationSceneId =
    typeof raw.sceneId === 'string' &&
    VALID_SCENE_IDS.has(raw.sceneId as IllustrationSceneId)
      ? (raw.sceneId as IllustrationSceneId)
      : defaults.sceneId;

  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;

  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
    promoBadge: readString('promoBadge', 28),
    headline: readString('headline', 26),
    aboutHeading: readString('aboutHeading', 34),
    aboutBody: readString('aboutBody', 160),
    servicesHeading: readString('servicesHeading', 32),
    servicesSubheading: readString('servicesSubheading', 26),
    services: sanitizeServices(raw.services, defaults.services),
    ctaBadgeText: readString('ctaBadgeText', 18),
    address: readString('address', 64),
    contactHeading: readString('contactHeading', 30),
    contactPhone: readString('contactPhone', 34),
    contactExtra: readString('contactExtra', 40),
    sceneId,
    paperSize,
    themeId,
  };
}

function toSafeFilename(rawTitle: string): string {
  const slug = rawTitle
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return `${slug || TOOL_SLUG}.pdf`;
}

const INPUT_CLASS =
  'w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors';

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );
  const {
    promoBadge,
    headline,
    aboutHeading,
    aboutBody,
    servicesHeading,
    servicesSubheading,
    services,
    ctaBadgeText,
    address,
    contactHeading,
    contactPhone,
    contactExtra,
    sceneId,
    paperSize,
    themeId,
  } = formState;
  const pageCount = SHEET_PAGE_COUNT;

  const [openIconPickerIndex, setOpenIconPickerIndex] = useState<number | null>(null);

  const updateFormField = useCallback(
    <K extends keyof PetCareFlyerFormState>(
      field: K,
      value: PetCareFlyerFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const updateServiceItem = useCallback(
    (index: number, patch: Partial<Pick<FlyerServiceItem, 'iconId' | 'label'>>) => {
      setFormState((prev) => {
        const nextServices = prev.services.map((item, idx) =>
          idx === index ? { ...item, ...patch } : item
        );
        return { ...prev, services: nextServices };
      });
    },
    [setFormState]
  );

  const handleAddFourthService = useCallback(() => {
    setFormState((prev) => {
      if (prev.services.length >= 4) {
        return prev;
      }
      return {
        ...prev,
        services: [...prev.services, { ...EXTRA_SERVICE_TEMPLATE, id: 'svc-4' }],
      };
    });
  }, [setFormState]);

  const handleRemoveService = useCallback(
    (index: number) => {
      setOpenIconPickerIndex(null);
      setFormState((prev) => {
        if (prev.services.length <= 3) {
          return prev;
        }
        const remaining = prev.services
          .filter((_, idx) => idx !== index)
          .map((item, idx) => ({ ...item, id: `svc-${idx + 1}` }));
        return { ...prev, services: remaining };
      });
    },
    [setFormState]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setOpenIconPickerIndex(null);
    setFormState({
      ...DEFAULT_FORM_STATE,
      services: DEFAULT_SERVICES.map((item) => ({ ...item })),
    });
    showToast({
      tone: 'info',
      title: 'Flyer reset',
      detail: 'Restored default pet care copy, services, grooming scene, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(headline);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const controls = (
    <>
      {/* 1. Header & Intro */}
      <section aria-labelledby="section-header" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-header" className="text-xs font-semibold text-slate-900">
            1. Header &amp; Intro
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="promo-badge" className="text-xs font-medium text-slate-700">
                Promo Badge
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {promoBadge.length}/28
              </span>
            </div>
            <input
              id="promo-badge"
              type="text"
              value={promoBadge}
              maxLength={28}
              onChange={(e) => updateFormField('promoBadge', e.target.value)}
              placeholder="20% Off First Visit"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="flyer-headline" className="text-xs font-medium text-slate-700">
                Main Headline
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {headline.length}/26
              </span>
            </div>
            <input
              id="flyer-headline"
              type="text"
              value={headline}
              maxLength={26}
              onChange={(e) => updateFormField('headline', e.target.value)}
              placeholder="Pet Care"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="about-heading" className="text-xs font-medium text-slate-700">
              Intro Heading
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {aboutHeading.length}/34
            </span>
          </div>
          <input
            id="about-heading"
            type="text"
            value={aboutHeading}
            maxLength={34}
            onChange={(e) => updateFormField('aboutHeading', e.target.value)}
            placeholder="About Our Pet Shop"
            className={INPUT_CLASS}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="about-body" className="text-xs font-medium text-slate-700">
              Shop Description
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {aboutBody.length}/160
            </span>
          </div>
          <textarea
            id="about-body"
            rows={3}
            value={aboutBody}
            maxLength={160}
            onChange={(e) => updateFormField('aboutBody', e.target.value)}
            placeholder="Describe your pet grooming, food, or clinic services..."
            className={`${INPUT_CLASS} resize-y min-h-[76px] leading-relaxed`}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Services & Call-to-Action */}
      <section aria-labelledby="section-services" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-services" className="text-xs font-semibold text-slate-900">
            2. Services &amp; Call-to-Action
          </h2>
          <span className="text-[11px] text-slate-500 font-tabular">
            {services.length}/4 items
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="services-heading" className="text-xs font-medium text-slate-700">
                Services Title
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {servicesHeading.length}/32
              </span>
            </div>
            <input
              id="services-heading"
              type="text"
              value={servicesHeading}
              maxLength={32}
              onChange={(e) => updateFormField('servicesHeading', e.target.value)}
              placeholder="About Our Service"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="services-subheading" className="text-xs font-medium text-slate-700">
                Title Line 2
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {servicesSubheading.length}/26
              </span>
            </div>
            <input
              id="services-subheading"
              type="text"
              value={servicesSubheading}
              maxLength={26}
              onChange={(e) => updateFormField('servicesSubheading', e.target.value)}
              placeholder="Pet Care"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">
              Service List &amp; Vector Icons
            </span>
            <span className="text-[11px] text-slate-400">Tap icon to swap</span>
          </div>

          {services.map((service, index) => {
            const isPickerOpen = openIconPickerIndex === index;
            return (
              <div key={service.id} className="space-y-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label={`Choose icon for service ${index + 1}`}
                    aria-expanded={isPickerOpen}
                    onClick={() =>
                      setOpenIconPickerIndex(isPickerOpen ? null : index)
                    }
                    className={`w-10 h-10 shrink-0 rounded-xl border flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                      isPickerOpen
                        ? 'border-slate-900 bg-slate-100'
                        : 'border-slate-300 bg-slate-50/70 hover:border-slate-400 hover:bg-white'
                    }`}
                  >
                    <svg
                      viewBox="0 0 32 32"
                      width={20}
                      height={20}
                      aria-hidden="true"
                      className="block"
                    >
                      <ServiceVectorIcon
                        iconId={service.iconId}
                        primary="#0F172A"
                        accent="#64748B"
                        accentSoft="#E2E8F0"
                        paperFill="#FFFFFF"
                      />
                    </svg>
                  </button>

                  <input
                    id={`service-label-${index}`}
                    type="text"
                    aria-label={`Service ${index + 1} name`}
                    value={service.label}
                    maxLength={34}
                    onChange={(e) =>
                      updateServiceItem(index, { label: e.target.value })
                    }
                    placeholder={`Service ${index + 1}`}
                    className={INPUT_CLASS}
                  />

                  {services.length > 3 ? (
                    <button
                      type="button"
                      onClick={() => handleRemoveService(index)}
                      aria-label={`Remove service ${index + 1}`}
                      className="w-10 h-10 shrink-0 rounded-xl border border-slate-200 bg-white text-slate-400 hover:text-red-600 hover:border-red-200 hover:bg-red-50/60 flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>

                {isPickerOpen ? (
                  <div
                    role="group"
                    aria-label={`Icon options for service ${index + 1}`}
                    className="grid grid-cols-3 gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200"
                  >
                    {SERVICE_ICON_OPTIONS.map((iconOpt) => {
                      const active = service.iconId === iconOpt.id;
                      return (
                        <button
                          key={iconOpt.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            updateServiceItem(index, { iconId: iconOpt.id });
                            setOpenIconPickerIndex(null);
                          }}
                          className={`px-2 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                            active
                              ? 'border-slate-900 bg-white text-slate-900 shadow-2xs'
                              : 'border-transparent bg-transparent text-slate-600 hover:bg-white hover:border-slate-200'
                          }`}
                        >
                          <svg
                            viewBox="0 0 32 32"
                            width={16}
                            height={16}
                            aria-hidden="true"
                            className="shrink-0 block"
                          >
                            <ServiceVectorIcon
                              iconId={iconOpt.id}
                              primary="#0F172A"
                              accent="#64748B"
                              accentSoft="#E2E8F0"
                              paperFill="#FFFFFF"
                            />
                          </svg>
                          <span className="truncate">{iconOpt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : null}
              </div>
            );
          })}

          {services.length < 4 ? (
            <button
              type="button"
              onClick={handleAddFourthService}
              className="w-full min-h-[38px] px-3 py-1.5 rounded-xl border border-dashed border-slate-300 text-xs font-medium text-slate-600 hover:text-slate-900 hover:border-slate-400 hover:bg-slate-50/80 inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900"
            >
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Add 4th Service</span>
            </button>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="cta-badge" className="text-xs font-medium text-slate-700">
              Starburst Callout Badge
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {ctaBadgeText.length}/18
            </span>
          </div>
          <input
            id="cta-badge"
            type="text"
            value={ctaBadgeText}
            maxLength={18}
            onChange={(e) => updateFormField('ctaBadgeText', e.target.value)}
            placeholder="Book Now"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 3. Location & Contact */}
      <section aria-labelledby="section-contact" className="space-y-3.5">
        <h2 id="section-contact" className="text-xs font-semibold text-slate-900">
          3. Location &amp; Contact
        </h2>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="flyer-address" className="text-xs font-medium text-slate-700">
              Street Address Ribbon
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {address.length}/64
            </span>
          </div>
          <input
            id="flyer-address"
            type="text"
            value={address}
            maxLength={64}
            onChange={(e) => updateFormField('address', e.target.value)}
            placeholder="123 Maple Street, Suite B, Portland, OR 97205"
            className={INPUT_CLASS}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="contact-heading" className="text-xs font-medium text-slate-700">
                Contact Heading
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {contactHeading.length}/30
              </span>
            </div>
            <input
              id="contact-heading"
              type="text"
              value={contactHeading}
              maxLength={30}
              onChange={(e) => updateFormField('contactHeading', e.target.value)}
              placeholder="More Information:"
              className={INPUT_CLASS}
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="contact-phone" className="text-xs font-medium text-slate-700">
                Phone Number
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {contactPhone.length}/34
              </span>
            </div>
            <input
              id="contact-phone"
              type="text"
              value={contactPhone}
              maxLength={34}
              onChange={(e) => updateFormField('contactPhone', e.target.value)}
              placeholder="(555) 234-5678"
              className={INPUT_CLASS}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="contact-extra" className="text-xs font-medium text-slate-700">
              Hours or Website (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {contactExtra.length}/40
            </span>
          </div>
          <input
            id="contact-extra"
            type="text"
            value={contactExtra}
            maxLength={40}
            onChange={(e) => updateFormField('contactExtra', e.target.value)}
            placeholder="Open Mon–Sat · 8:00 AM – 6:00 PM"
            className={INPUT_CLASS}
          />
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 4. Pet Illustration & Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            4. Illustration &amp; Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        {/* Pure-Vector Pet Scene Switcher */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Vector Pet Illustration
          </span>
          <div
            role="radiogroup"
            aria-label="Vector pet illustration scene"
            className="grid grid-cols-3 gap-2"
          >
            {ILLUSTRATION_SCENE_OPTIONS.map((scene) => {
              const isSelected = sceneId === scene.id;
              return (
                <button
                  key={scene.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('sceneId', scene.id)}
                  className={`px-2.5 py-2.5 rounded-xl border-2 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <span className="block text-xs font-semibold text-slate-900 leading-tight truncate">
                    {scene.name}
                  </span>
                  <span className="block mt-0.5 text-[11px] text-slate-500 leading-tight truncate">
                    {scene.caption}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4 Curated Print Themes */}
        <div className="space-y-1.5">
          <span className="text-xs font-medium text-slate-700 block">
            Color Palette
          </span>
          <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
            {THEME_OPTIONS.map((option) => {
              const isSelected = themeId === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => updateFormField('themeId', option.id)}
                  className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                      : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                    aria-hidden="true"
                  >
                    <div className="flex items-center gap-1">
                      {option.swatchClasses.map((bgClass, idx) => (
                        <span
                          key={idx}
                          className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs">
                      <span className="font-semibold text-slate-900 whitespace-nowrap">
                        {option.name}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      <span
                        className={`text-[11px] font-medium whitespace-nowrap ${
                          option.isPro ? 'text-slate-700' : 'text-slate-500'
                        }`}
                      >
                        {option.isPro ? 'Pro' : 'Free'}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Paper Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 28–65 lb (105–176 gsm) matte flyer paper
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; in your PDF viewer so
          your flyer margins, address banner, and illustration stay properly aligned.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Crisp Vector Illustrations
          </strong>
          Every pet scene, icon, starburst badge, and serif headline exports as pure scalable
          vector artwork that prints sharp at any home or print-shop DPI.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Handouts &amp; Bulletin Boards
          </strong>
          Use Ink Saver on standard office paper for high-volume neighborhood handouts, or Pro
          color palettes on bright white matte stock for window displays.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle={TOOL_TITLE}
      toolSubtitle={TOOL_SUBTITLE}
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <PetCareFlyerCanvas
          flyer={formState}
          paper={paper}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
