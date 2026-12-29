export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId = 'ink-saver' | 'peach-berry' | 'sage-clinic' | 'sunny-cream';

export type IllustrationSceneId = 'grooming' | 'veterinary' | 'daily-care';

export type ServiceIconId = 'dryer' | 'vet-cross' | 'bowl' | 'paw' | 'bath' | 'heart';

export interface FlyerServiceItem {
  id: string;
  iconId: ServiceIconId;
  label: string;
}

export interface PetCareFlyerFormState extends Record<string, unknown> {
  promoBadge: string;
  headline: string;
  aboutHeading: string;
  aboutBody: string;
  servicesHeading: string;
  servicesSubheading: string;
  services: FlyerServiceItem[];
  ctaBadgeText: string;
  address: string;
  contactHeading: string;
  contactPhone: string;
  contactExtra: string;
  sceneId: IllustrationSceneId;
  paperSize: PaperSize;
  themeId: ThemeId;
}

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
