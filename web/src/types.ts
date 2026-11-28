export interface NalarLibrary {
  id: string;
  name: string;
  category: string;
  repo: string;
  focus: string;
  platforms: string[];
}

export interface TechStackItem {
  id: string;
  name: string;
  group: string;
}

export interface UiStyleItem {
  id: string;
  no: number;
  name: string;
  type: string;
  keywords: string;
  primaryColors: string;
  effects: string;
  bestFor: string;
  variables: string;
  status: string;
}

export interface ColorPaletteItem {
  id: string;
  no: number;
  productType: string;
  primary: string;
  onPrimary: string;
  secondary: string;
  onSecondary: string;
  accent: string;
  onAccent: string;
  background: string;
  foreground: string;
  card: string;
  cardForeground: string;
  muted: string;
  mutedForeground: string;
  border: string;
  destructive: string;
  ring: string;
  notes: string;
}

export interface TypographyItem {
  id: string;
  no: number;
  name: string;
  category: string;
  headingFont: string;
  bodyFont: string;
  keywords: string;
  bestFor: string;
  googleFontsUrl: string;
  notes: string;
}

export interface ChartTypeItem {
  id: string;
  no: number;
  dataType: string;
  bestChartType: string;
  secondaryOptions: string;
  whenToUse: string;
  libraryRecommendation: string;
}

export interface JabarLandmarkItem {
  id: string;
  filename: string;
  title: string;
  url: string;
}

export interface LoginPresetItem {
  id: string;
  scope: 'internal' | 'public';
  name: string;
  badge: string;
  description: string;
  authMethods: string[];
  ssoProviderName: string;
  greetingTitle: string;
  greetingSubtitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  layoutVariant: 'split-card' | 'centered-card';
  showBatikPattern: boolean;
  showTopAccentBar: boolean;
}

export type BlockType =
  | 'navbar'
  | 'hero'
  | 'kpi'
  | 'table'
  | 'chart'
  | 'form'
  | 'cards'
  | 'split-panel';

export interface Component21DevItem {
  id: string;
  name: string;
  author: string;
  source: string;
  url: string;
  category: string;
  blockType: BlockType;
  variant: string;
  colSpan: 4 | 6 | 8 | 12;
  description: string;
}

export interface AnimatedBgPresetItem {
  id: string;
  name: string;
  source: string;
  url: string;
  badge: string;
  description: string;
  cssTechnique: string;
  recommendedFor: string;
}

export interface LandingTemplateItem {
  id: string;
  name: string;
  author: string;
  url: string;
  recommendedBg: string;
  badge: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  showPromptComposer: boolean;
  showPricingSection: boolean;
  showFeatureBento: boolean;
  showStatsBar: boolean;
}

export interface AnimatedBgConfig {
  presetId: string;
  presetName: string;
  cssTechnique: string;
  speed: number;
  intensity: number;
  paused: boolean;
  applyToLogin: boolean;
}

export interface LandingPageConfig {
  templateId: string;
  templateName: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryCta: string;
  secondaryCta: string;
  showPromptComposer: boolean;
  showPricingSection: boolean;
  showFeatureBento: boolean;
  showStatsBar: boolean;
}

export interface WysiwygBlock {
  id: string;
  type: BlockType;
  title: string;
  subtitle: string;
  colSpan: 4 | 6 | 8 | 12;
  variant: string;
  sourceUrl?: string;
  enabled: boolean;
}

export interface ShapeSettings {
  borderRadius: number;
  glassBlur: number;
  glassOpacity: number;
  density: 'compact' | 'comfortable' | 'spacious';
  themeMode: 'light' | 'dark';
  showSidebar: boolean;
}

export interface AuthSchemaConfig {
  scope: 'internal' | 'public';
  presetId: string;
  presetName: string;
  authMethods: string[];
  ssoProviderName: string;
  greetingTitle: string;
  greetingSubtitle: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  layoutVariant: 'split-card' | 'centered-card';
  visualType: 'architectural-vector' | 'custom-banner' | 'landmark-photo' | 'minimal-typography';
  showBatikPattern: boolean;
  showTopAccentBar: boolean;
}

export interface BrandAssetsConfig {
  logoDataUrl: string | null;
  logoName: string | null;
  faviconDataUrl: string | null;
  faviconName: string | null;
  bannerDataUrl: string | null;
  bannerName: string | null;
  styleRefDataUrl?: string | null;
  styleRefName?: string | null;
}

export interface BlueprintPayload {
  targetProject: string;
  projectName: string;
  projectSubtitle: string;
  appVersion: string;
  organizationName: string;
  stack: string;
  selectedLibraries: string[];
  brandAssets: BrandAssetsConfig;
  styleReferenceUrl?: string;
  style: UiStyleItem;
  palette: ColorPaletteItem;
  typography: TypographyItem;
  shape: ShapeSettings;
  authSchema: AuthSchemaConfig;
  animatedBg: AnimatedBgConfig;
  landingPage: LandingPageConfig;
  selectedLandmark: string;
  blocks: WysiwygBlock[];
}

export interface CatalogResponse {
  counts: {
    nalarLibraries: number;
    techStacks: number;
    styles: number;
    palettes: number;
    typography: number;
    charts: number;
    landmarks: number;
    loginPresets: number;
    componentMenu21Dev?: number;
    animatedBackgrounds?: number;
    landingTemplates?: number;
  };
  nalarLibraries: NalarLibrary[];
  techStacks: TechStackItem[];
  loginPresets: LoginPresetItem[];
  componentMenu21Dev?: Component21DevItem[];
  animatedBackgrounds?: AnimatedBgPresetItem[];
  landingTemplates?: LandingTemplateItem[];
  styles: UiStyleItem[];
  palettes: ColorPaletteItem[];
  typography: TypographyItem[];
  charts: ChartTypeItem[];
  landmarks: JabarLandmarkItem[];
}
