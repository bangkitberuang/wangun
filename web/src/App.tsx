import React, { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Monitor,
  Tablet,
  Smartphone,
  Sun,
  Moon,
  Search,
  Copy,
  Upload,
  X,
  Plus,
  Wand2
} from 'lucide-react';
import {
  BlueprintPayload,
  CatalogResponse,
  Component21DevItem,
  AnimatedBgPresetItem,
  LandingTemplateItem,
  LoginPresetItem,
  WysiwygBlock,
  BlockType
} from './types';
import { WangunLogo } from './components/WangunLogo';
import { EcosystemFooter } from './components/EcosystemFooter';
import { LoginPreviewCanvas } from './components/LoginPreviewCanvas';
import { LandingPreviewCanvas } from './components/LandingPreviewCanvas';
import { AppWorkspaceCanvas } from './components/AppWorkspaceCanvas';

const DEFAULT_BLOCKS: WysiwygBlock[] = [
  {
    id: 'blk-navbar',
    type: 'navbar',
    title: 'Glass Toolbar Navigasi',
    subtitle: 'Toolbar kapsul pil interaktif (@deepraj21 · 21st.dev)',
    colSpan: 12,
    variant: 'glass-toolbar',
    sourceUrl: 'https://21st.dev/@deepraj21/components/glass-toolbar',
    enabled: true
  },
  {
    id: 'blk-kpi',
    type: 'kpi',
    title: 'Ringkasan Operasional',
    subtitle: 'Metrik utama dalam satu permukaan terpadu',
    colSpan: 12,
    variant: 'default',
    enabled: true
  },
  {
    id: 'blk-table',
    type: 'table',
    title: 'Antrean Persetujuan & Jadwal',
    subtitle: 'Moderasi publikasi dengan tombol Approve (@_code_and_chill_)',
    colSpan: 7 as any,
    variant: 'schedule-approval-queue',
    enabled: true
  },
  {
    id: 'blk-chart',
    type: 'chart',
    title: 'Peak Chart (Tren Mingguan)',
    subtitle: 'Kurva line chart bercahaya (@louisstudios · 21st.dev)',
    colSpan: 5 as any,
    variant: 'peak-chart',
    sourceUrl: 'https://21st.dev/@louisstudios/components/peak-chart',
    enabled: true
  },
  {
    id: 'blk-form',
    type: 'form',
    title: 'Glass Date Picker & Jadwal',
    subtitle: 'Kapsul pemilih tanggal interaktif (@deepraj21 · 21st.dev)',
    colSpan: 12,
    variant: 'glass-date-picker',
    sourceUrl: 'https://21st.dev/@deepraj21/components/glass-date-picker',
    enabled: true
  }
].map((b) => ({
  ...b,
  colSpan: (b.colSpan === 7 ? 8 : b.colSpan === 5 ? 4 : b.colSpan) as 4 | 6 | 8 | 12
}));

const AUTH_METHOD_OPTIONS = [
  { id: 'credentials', label: 'Username / Email + Password' },
  { id: 'sso_primary', label: 'Single Sign-On Terpadu (SSO)' },
  { id: 'totp_6digit', label: 'Authenticator 6-Digit (TOTP 2FA)' },
  { id: 'oauth_google', label: 'OAuth 2.0 (Google)' },
  { id: 'oauth_github', label: 'OAuth 2.0 (GitHub)' },
  { id: 'otp_channel', label: 'Kode OTP (WhatsApp / Email)' },
  { id: 'modular_deferred', label: 'Ditentukan Kemudian (Modular Auth)' }
];

function rgbToHex(r: number, g: number, b: number): string {
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  return (
    '#' +
    [clamp(r), clamp(g), clamp(b)]
      .map((x) => x.toString(16).padStart(2, '0'))
      .join('')
      .toUpperCase()
  );
}

export function App() {
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [workspaces, setWorkspaces] = useState<Array<{ name: string; hasMaster: boolean }>>([]);
  const [activeCanvasTab, setActiveCanvasTab] = useState<
    'login' | 'landing' | 'workspace' | 'contract'
  >('landing');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>('blk-table');

  const [paletteSearch, setPaletteSearch] = useState('');
  const [styleSearch, setStyleSearch] = useState('');
  const [fontSearch, setFontSearch] = useState('');
  const [componentCategoryFilter, setComponentCategoryFilter] = useState('Semua');
  const [inspectorTab, setInspectorTab] = useState<
    'components21' | 'palette' | 'shape' | 'style' | 'libraries'
  >('components21');

  const [contractPreview, setContractPreview] = useState<{ masterMd: string; tokensCss: string }>({
    masterMd: '',
    tokensCss: ''
  });
  const [saveStatus, setSaveStatus] = useState<{
    loading: boolean;
    message: string | null;
    error: string | null;
  }>({ loading: false, message: null, error: null });
  const [copiedContract, setCopiedContract] = useState(false);

  const [blueprint, setBlueprint] = useState<BlueprintPayload>({
    targetProject: 'aplikasi-baru',
    projectName: 'Portal Layanan Terpadu',
    projectSubtitle: 'Workspace operasional dan manajemen data terintegrasi.',
    appVersion: 'v1.0.0',
    organizationName: 'Bangkit Beruang Ecosystem',
    stack: 'react',
    selectedLibraries: ['lucide-icons', 'radix-ui', 'chakra-ui', 'react-bits'],
    brandAssets: {
      logoDataUrl: null,
      logoName: null,
      faviconDataUrl: null,
      faviconName: null,
      bannerDataUrl: null,
      bannerName: null,
      styleRefDataUrl: null,
      styleRefName: null
    },
    styleReferenceUrl: '',
    style: {
      id: 'minimalism-and-swiss-style',
      no: 1,
      name: 'Minimalism & Swiss Style',
      type: 'General',
      keywords: 'Clean, simple, spacious, functional, high contrast, geometric, grid-based',
      primaryColors: '#1D63DC, #0D9488',
      effects: 'Subtle transitions, clear type hierarchy',
      bestFor: 'Enterprise apps, dashboards, SaaS platforms',
      variables: '--radius-card: 16px',
      status: 'active'
    },
    palette: {
      id: 'civic-royal-blue',
      no: 0,
      productType: 'Civic Blue & Soft Mint (Clean Split Surface)',
      primary: '#1D63DC',
      onPrimary: '#FFFFFF',
      secondary: '#0D9488',
      onSecondary: '#FFFFFF',
      accent: '#EAB308',
      onAccent: '#0F172A',
      background: '#F4F7FA',
      foreground: '#0F172A',
      card: '#FFFFFF',
      cardForeground: '#0F172A',
      muted: '#EAF5F6',
      mutedForeground: '#475569',
      border: '#E2E8F0',
      destructive: '#DC2626',
      ring: '#1D63DC',
      notes: 'Biru tegas #1D63DC di atas permukaan kartu putih bersih dan panel sekunder mint lembut #EAF5F6.'
    },
    typography: {
      id: 'font-2',
      no: 2,
      name: 'Plus Jakarta Sans + Inter',
      category: 'Sans + Sans',
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      keywords: 'clean, modern, legible',
      bestFor: 'Web applications & dashboards',
      googleFontsUrl:
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
      notes: 'Pasangan font standar antarmuka modern'
    },
    shape: {
      borderRadius: 16,
      glassBlur: 12,
      glassOpacity: 94,
      density: 'comfortable',
      themeMode: 'light',
      showSidebar: true
    },
    authSchema: {
      scope: 'internal',
      presetId: 'internal-split-sso',
      presetName: 'Internal — Split Panel & Single Sign-On',
      authMethods: ['credentials', 'sso_primary'],
      ssoProviderName: 'Masuk dengan SSO Terpadu',
      greetingTitle: 'Selamat Datang',
      greetingSubtitle: 'Masuk menggunakan akun Anda untuk mengakses layanan',
      heroBadge: 'Akses Internal Terintegrasi',
      heroTitle: 'Portal Kerja & Operasional Terpadu',
      heroSubtitle:
        'Satu akun terintegrasi untuk mengakses seluruh modul layanan dan pengelolaan data secara aman.',
      layoutVariant: 'split-card',
      visualType: 'architectural-vector',
      showBatikPattern: true,
      showTopAccentBar: true
    },
    animatedBg: {
      presetId: 'aurora-liquid-mesh',
      presetName: 'Aurora Liquid Glass Mesh',
      cssTechnique:
        'Animated radial-gradient blobs + backdrop-filter blur(60px) + GPU transform translate3d',
      speed: 1,
      intensity: 78,
      paused: false,
      applyToLogin: false
    },
    landingPage: {
      templateId: 'ai-builder-landing',
      templateName: 'AI App Builder & Prompt Composer Landing',
      heroEyebrow: 'Platform Otomasi & Generasi Antarmuka',
      heroTitle: 'Bangun Aplikasi Produksi dari Kontrak Visual Anda',
      heroSubtitle:
        'Rancang struktur halaman, pilih animated background, kunci token warna, dan biarkan AI Agent mengeksekusi aplikasi utuh.',
      primaryCta: 'Mulai Rancang Sekarang',
      secondaryCta: 'Eksplorasi Komponen',
      showPromptComposer: true,
      showPricingSection: true,
      showFeatureBento: true,
      showStatsBar: true
    },
    selectedLandmark: '20-jabar-gedung-sate-depan-siang.jpg',
    blocks: DEFAULT_BLOCKS
  });

  useEffect(() => {
    Promise.all([
      fetch('/api/catalog').then((r) => r.json()),
      fetch('/api/workspaces').then((r) => r.json())
    ])
      .then(([catData, wsData]) => {
        setCatalog(catData);
        if (wsData?.workspaces) {
          setWorkspaces(wsData.workspaces);
        }
      })
      .catch((err) => {
        console.error('Failed loading catalog:', err);
      });
  }, []);

  useEffect(() => {
    const url = blueprint.typography?.googleFontsUrl;
    if (!url) return;
    let linkEl = document.getElementById('wangun-dynamic-google-font') as HTMLLinkElement | null;
    if (!linkEl) {
      linkEl = document.createElement('link');
      linkEl.id = 'wangun-dynamic-google-font';
      linkEl.rel = 'stylesheet';
      document.head.appendChild(linkEl);
    }
    if (linkEl.href !== url) {
      linkEl.href = url;
    }
  }, [blueprint.typography?.googleFontsUrl]);

  useEffect(() => {
    fetch('/api/blueprints/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(blueprint)
    })
      .then((r) => r.json())
      .then((data) => {
        if (data?.masterMd) {
          setContractPreview({ masterMd: data.masterMd, tokensCss: data.tokensCss || '' });
        }
      })
      .catch(() => {});
  }, [blueprint]);

  const handleAssetFileChange = (
    slot: 'logo' | 'favicon' | 'banner',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setSaveStatus({
        loading: false,
        message: null,
        error: `Ukuran file ${file.name} melebihi batas 5 MB.`
      });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : null;
      if (!dataUrl) return;
      setBlueprint((prev) => ({
        ...prev,
        brandAssets: {
          ...prev.brandAssets,
          [`${slot}DataUrl`]: dataUrl,
          [`${slot}Name`]: file.name
        },
        authSchema:
          slot === 'banner'
            ? { ...prev.authSchema, visualType: 'custom-banner' }
            : prev.authSchema
      }));
    };
    reader.readAsDataURL(file);
  };

  const clearAssetSlot = (slot: 'logo' | 'favicon' | 'banner' | 'styleRef') => {
    setBlueprint((prev) => ({
      ...prev,
      brandAssets: {
        ...prev.brandAssets,
        [`${slot}DataUrl`]: null,
        [`${slot}Name`]: null
      },
      authSchema:
        slot === 'banner' && prev.authSchema.visualType === 'custom-banner'
          ? { ...prev.authSchema, visualType: 'architectural-vector' }
          : prev.authSchema
    }));
  };

  const handleResetDefaultBlueprint = () => {
    setBlueprint((prev) => ({
      ...prev,
      projectName: 'Portal Layanan Terpadu',
      projectSubtitle: 'Workspace operasional dan manajemen data terintegrasi.',
      appVersion: 'v1.0.0',
      brandAssets: {
        logoDataUrl: null,
        logoName: null,
        faviconDataUrl: null,
        faviconName: null,
        bannerDataUrl: null,
        bannerName: null,
        styleRefDataUrl: null,
        styleRefName: null
      },
      styleReferenceUrl: '',
      blocks: DEFAULT_BLOCKS
    }));
    setSaveStatus({
      loading: false,
      message: 'Kanvas berhasil direset ke template default',
      error: null
    });
  };

  // Extract dominant color tokens from an uploaded reference screenshot (Style Replicator)
  const handleReplicateFromScreenshot = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = typeof reader.result === 'string' ? reader.result : null;
      if (!dataUrl) return;

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 48;
        canvas.height = 48;
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 48, 48);
        const { data } = ctx.getImageData(0, 0, 48, 48);

        let bgR = 0,
          bgG = 0,
          bgB = 0,
          bgCount = 0;
        let bestSat = -1,
          primR = 29,
          primG = 99,
          primB = 220;
        let secondSat = -1,
          secR = 13,
          secG = 148,
          secB = 136;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          const sat = max === 0 ? 0 : (max - min) / max;
          const lum = (r + g + b) / 3;

          if (sat < 0.15) {
            bgR += r;
            bgG += g;
            bgB += b;
            bgCount++;
          } else if (lum > 35 && lum < 230) {
            if (sat > bestSat) {
              secondSat = bestSat;
              secR = primR;
              secG = primG;
              secB = primB;
              bestSat = sat;
              primR = r;
              primG = g;
              primB = b;
            } else if (sat > secondSat && Math.abs(r - primR) + Math.abs(g - primG) > 45) {
              secondSat = sat;
              secR = r;
              secG = g;
              secB = b;
            }
          }
        }

        const avgLum = bgCount > 0 ? (bgR + bgG + bgB) / (3 * bgCount) : 245;
        const isDarkRef = avgLum < 90;
        const primaryHex = rgbToHex(primR, primG, primB);
        const secondaryHex = rgbToHex(secR, secG, secB);
        const bgHex =
          bgCount > 0
            ? rgbToHex(bgR / bgCount, bgG / bgCount, bgB / bgCount)
            : isDarkRef
            ? '#0B111E'
            : '#F4F7FA';

        setBlueprint((prev) => ({
          ...prev,
          brandAssets: {
            ...prev.brandAssets,
            styleRefDataUrl: dataUrl,
            styleRefName: file.name
          },
          shape: {
            ...prev.shape,
            themeMode: isDarkRef ? 'dark' : 'light'
          },
          palette: {
            ...prev.palette,
            id: 'replicated-from-screenshot',
            productType: `Replikasi Screenshot (${file.name})`,
            primary: primaryHex,
            secondary: secondaryHex,
            background: bgHex,
            card: isDarkRef ? '#111827' : '#FFFFFF',
            muted: isDarkRef ? '#1E293B' : '#EEF4F8'
          }
        }));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  };

  const apply21DevComponent = (comp: Component21DevItem, forceAdd = false) => {
    setBlueprint((prev) => {
      if (!forceAdd) {
        const existingIdx = prev.blocks.findIndex(
          (b) => b.id === selectedBlockId && b.type === comp.blockType
        );
        const fallbackIdx = prev.blocks.findIndex((b) => b.type === comp.blockType);
        const targetIdx = existingIdx >= 0 ? existingIdx : fallbackIdx;

        if (targetIdx >= 0) {
          const updated = [...prev.blocks];
          updated[targetIdx] = {
            ...updated[targetIdx],
            title: `${comp.name} (${comp.author})`,
            subtitle: comp.description,
            variant: comp.variant,
            colSpan: comp.colSpan,
            sourceUrl: comp.url
          };
          setSelectedBlockId(updated[targetIdx].id);
          return {
            ...prev,
            styleReferenceUrl: comp.url,
            blocks: updated
          };
        }
      }

      const newBlock: WysiwygBlock = {
        id: `blk-${Date.now()}`,
        type: comp.blockType,
        title: `${comp.name} (${comp.author})`,
        subtitle: comp.description,
        colSpan: comp.colSpan,
        variant: comp.variant,
        sourceUrl: comp.url,
        enabled: true
      };
      setSelectedBlockId(newBlock.id);
      return {
        ...prev,
        styleReferenceUrl: comp.url,
        blocks: [...prev.blocks, newBlock]
      };
    });
    setActiveCanvasTab('workspace');
  };

  const handleLoadProjectBlueprint = async (projectName?: string) => {
    const slug = (projectName ?? blueprint.targetProject).trim();
    if (!slug) return;
    setSaveStatus({ loading: true, message: null, error: null });
    try {
      const res = await fetch(`/api/blueprints/${encodeURIComponent(slug)}`);
      const data = await res.json();
      if (!res.ok || !data?.blueprint) {
        throw new Error(data?.error || `Belum ada blueprint tersimpan di /workspace/${slug}`);
      }
      setBlueprint((prev) => ({
        ...prev,
        ...data.blueprint,
        brandAssets: {
          ...prev.brandAssets,
          ...(data.blueprint.brandAssets || {})
        }
      }));
      setSaveStatus({
        loading: false,
        message: `Blueprint /workspace/${slug} berhasil dimuat`,
        error: null
      });
    } catch (err: any) {
      setSaveStatus({
        loading: false,
        message: null,
        error: err.message || 'Gagal memuat blueprint proyek.'
      });
    }
  };

  const handleParseCssOrTokenInput = (rawInput: string) => {
    setBlueprint((prev) => {
      const hexMatches = rawInput.match(/#[0-9a-fA-F]{6}\b/g) || [];
      const radiusMatch = rawInput.match(/--radius[-a-z]*\s*:\s*(\d+)px/i);
      const nextPalette = { ...prev.palette };
      if (hexMatches.length >= 1) nextPalette.primary = hexMatches[0].toUpperCase();
      if (hexMatches.length >= 2) nextPalette.secondary = hexMatches[1].toUpperCase();
      if (hexMatches.length >= 3) nextPalette.accent = hexMatches[2].toUpperCase();
      if (hexMatches.length >= 4) nextPalette.background = hexMatches[3].toUpperCase();
      if (hexMatches.length >= 1) {
        nextPalette.id = 'custom-token-import';
        nextPalette.productType = 'Token CSS / 21st.dev Imported';
      }
      return {
        ...prev,
        styleReferenceUrl: rawInput,
        palette: nextPalette,
        shape: radiusMatch
          ? { ...prev.shape, borderRadius: Math.min(28, Math.max(0, Number(radiusMatch[1]))) }
          : prev.shape
      };
    });
  };

  const downloadTextFile = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const filteredComponents21 = useMemo(() => {
    const list = catalog?.componentMenu21Dev || [];
    if (componentCategoryFilter === 'Semua') return list;
    return list.filter((c) => c.category === componentCategoryFilter);
  }, [catalog, componentCategoryFilter]);

  const filteredPalettes = useMemo(() => {
    if (!catalog) return [];
    const q = paletteSearch.trim().toLowerCase();
    if (!q) return catalog.palettes.slice(0, 60);
    return catalog.palettes.filter(
      (p) =>
        p.productType.toLowerCase().includes(q) ||
        p.notes.toLowerCase().includes(q) ||
        p.primary.toLowerCase().includes(q)
    );
  }, [catalog, paletteSearch]);

  const filteredStyles = useMemo(() => {
    if (!catalog) return [];
    const q = styleSearch.trim().toLowerCase();
    if (!q) return catalog.styles;
    return catalog.styles.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.keywords.toLowerCase().includes(q) ||
        s.bestFor.toLowerCase().includes(q)
    );
  }, [catalog, styleSearch]);

  const filteredFonts = useMemo(() => {
    if (!catalog) return [];
    const q = fontSearch.trim().toLowerCase();
    if (!q) return catalog.typography;
    return catalog.typography.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.headingFont.toLowerCase().includes(q) ||
        f.bodyFont.toLowerCase().includes(q)
    );
  }, [catalog, fontSearch]);

  const applyLoginPreset = (preset: LoginPresetItem) => {
    setBlueprint((prev) => ({
      ...prev,
      authSchema: {
        ...prev.authSchema,
        scope: preset.scope,
        presetId: preset.id,
        presetName: preset.name,
        authMethods: [...preset.authMethods],
        ssoProviderName: preset.ssoProviderName,
        greetingTitle: preset.greetingTitle,
        greetingSubtitle: preset.greetingSubtitle,
        heroBadge: preset.heroBadge,
        heroTitle: preset.heroTitle,
        heroSubtitle: preset.heroSubtitle,
        layoutVariant: preset.layoutVariant,
        showBatikPattern: preset.showBatikPattern,
        showTopAccentBar: preset.showTopAccentBar
      }
    }));
  };

  const toggleAuthMethod = (methodId: string) => {
    setBlueprint((prev) => {
      const exists = prev.authSchema.authMethods.includes(methodId);
      const nextMethods = exists
        ? prev.authSchema.authMethods.filter((m) => m !== methodId)
        : [...prev.authSchema.authMethods, methodId];
      return {
        ...prev,
        authSchema: {
          ...prev.authSchema,
          authMethods: nextMethods
        }
      };
    });
  };

  const toggleLibrary = (libId: string) => {
    setBlueprint((prev) => {
      const exists = prev.selectedLibraries.includes(libId);
      const next = exists
        ? prev.selectedLibraries.filter((id) => id !== libId)
        : [...prev.selectedLibraries, libId];
      return { ...prev, selectedLibraries: next };
    });
  };

  const addBlock = (type: BlockType) => {
    const defaults: Record<BlockType, { title: string; subtitle: string; colSpan: 4 | 6 | 8 | 12 }> = {
      navbar: {
        title: 'Header Navigasi & Pencarian',
        subtitle: 'Baris kontrol atas dengan pencarian dan tombol aksi',
        colSpan: 12
      },
      hero: {
        title: 'Ringkasan Layanan Utama',
        subtitle: 'Deskripsi singkat fungsi halaman dan tombol aksi primer',
        colSpan: 12
      },
      kpi: {
        title: 'Indikator Kinerja Utama',
        subtitle: '3 metrik kunci dalam satu kontainer terpadu',
        colSpan: 12
      },
      table: {
        title: 'Tabel Data & Riwayat',
        subtitle: 'Dilengkapi filter dan ekspor data',
        colSpan: 8
      },
      chart: {
        title: 'Grafik Perbandingan',
        subtitle: 'Visualisasi tren mingguan',
        colSpan: 4
      },
      form: {
        title: 'Formulir Input Data',
        subtitle: 'Input terstruktur dua kolom',
        colSpan: 12
      },
      cards: {
        title: 'Daftar Modul Layanan',
        subtitle: 'Kartu pilihan modul',
        colSpan: 6
      },
      'split-panel': {
        title: 'Panel Inspeksi Detail',
        subtitle: 'Tampilan dua sisi untuk pratinjau dokumen',
        colSpan: 6
      }
    };
    const meta = defaults[type];
    const newBlock: WysiwygBlock = {
      id: `blk-${Date.now()}`,
      type,
      title: meta.title,
      subtitle: meta.subtitle,
      colSpan: meta.colSpan,
      variant: 'default',
      enabled: true
    };
    setBlueprint((prev) => ({
      ...prev,
      blocks: [...prev.blocks, newBlock]
    }));
    setSelectedBlockId(newBlock.id);
    setActiveCanvasTab('workspace');
  };

  const updateBlock = (id: string, patch: Partial<WysiwygBlock>) => {
    setBlueprint((prev) => ({
      ...prev,
      blocks: prev.blocks.map((b) => (b.id === id ? { ...b, ...patch } : b))
    }));
  };

  const moveBlock = (id: string, dir: -1 | 1) => {
    setBlueprint((prev) => {
      const idx = prev.blocks.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const targetIdx = idx + dir;
      if (targetIdx < 0 || targetIdx >= prev.blocks.length) return prev;
      const copy = [...prev.blocks];
      const [item] = copy.splice(idx, 1);
      copy.splice(targetIdx, 0, item);
      return { ...prev, blocks: copy };
    });
  };

  const duplicateBlock = (id: string) => {
    setBlueprint((prev) => {
      const idx = prev.blocks.findIndex((b) => b.id === id);
      if (idx < 0) return prev;
      const orig = prev.blocks[idx];
      const clone: WysiwygBlock = {
        ...orig,
        id: `blk-${Date.now()}`,
        title: `${orig.title} (Salinan)`
      };
      const copy = [...prev.blocks];
      copy.splice(idx + 1, 0, clone);
      return { ...prev, blocks: copy };
    });
  };

  const deleteBlock = (id: string) => {
    setBlueprint((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((b) => b.id !== id)
    }));
  };

  const handleApplyBlueprint = async () => {
    setSaveStatus({ loading: true, message: null, error: null });
    try {
      const res = await fetch('/api/blueprints/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(blueprint)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Gagal menyimpan kontrak desain.');
      }
      setSaveStatus({
        loading: false,
        message: `Tersimpan ke /workspace/${data.targetProject}/design-system/MASTER.md`,
        error: null
      });
      fetch('/api/workspaces')
        .then((r) => r.json())
        .then((wsData) => {
          if (wsData?.workspaces) setWorkspaces(wsData.workspaces);
        })
        .catch(() => {});
    } catch (err: any) {
      setSaveStatus({
        loading: false,
        message: null,
        error: err.message || 'Terjadi kesalahan saat menyimpan blueprint.'
      });
    }
  };

  const viewportWidthClass =
    viewportMode === 'mobile'
      ? 'max-w-[412px]'
      : viewportMode === 'tablet'
      ? 'max-w-[768px]'
      : 'max-w-[1100px]';

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      {/* QUIET ARCHITECTURAL TOP STUDIO BAR */}
      <header className="sticky top-0 z-30 h-13 border-b border-zinc-200 bg-white px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <WangunLogo size={24} />
            <span className="font-bold text-sm tracking-tight text-zinc-900">WANGUN</span>
          </div>

          <div className="h-4 w-px bg-zinc-200" />

          <div className="flex items-center gap-1 bg-zinc-100 border border-zinc-200/80 rounded-md px-2.5 py-1">
            <span className="text-[11px] text-zinc-400 font-mono">/workspace/</span>
            <input
              type="text"
              list="workspace-project-list"
              value={blueprint.targetProject}
              onChange={(e) =>
                setBlueprint((prev) => ({ ...prev, targetProject: e.target.value }))
              }
              aria-label="Target folder proyek di workspace"
              placeholder="nama-proyek"
              className="bg-transparent text-xs font-mono font-semibold text-zinc-800 outline-none w-32"
            />
            <datalist id="workspace-project-list">
              {workspaces.map((ws) => (
                <option key={ws.name} value={ws.name} />
              ))}
            </datalist>
            <button
              type="button"
              onClick={() => handleLoadProjectBlueprint()}
              title="Muat blueprint proyek jika sudah pernah disimpan"
              className="ml-1 px-2 py-0.5 rounded bg-white hover:bg-zinc-200 border border-zinc-300 text-[10px] font-semibold text-zinc-700 cursor-pointer"
            >
              Muat
            </button>
            <button
              type="button"
              onClick={handleResetDefaultBlueprint}
              title="Reset kanvas ke template default"
              className="px-2 py-0.5 rounded bg-white hover:bg-zinc-200 border border-zinc-300 text-[10px] font-semibold text-zinc-600 cursor-pointer"
            >
              Reset
            </button>
          </div>

          {saveStatus.message && (
            <span className="hidden xl:inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-md">
              <Check className="w-3.5 h-3.5" />
              <span>{saveStatus.message}</span>
            </span>
          )}
          {saveStatus.error && (
            <span className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-2.5 py-0.5 rounded-md">
              {saveStatus.error}
            </span>
          )}
        </div>

        {/* Center Segmented Mode Control */}
        <div className="flex items-center bg-zinc-100 p-0.5 rounded-lg border border-zinc-200/80">
          {[
            { id: 'login', label: 'Layar Login' },
            { id: 'landing', label: 'Landing & Animated BG' },
            { id: 'workspace', label: 'Kanvas Aplikasi' },
            { id: 'contract', label: 'Kontrak Desain (MASTER.md)' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveCanvasTab(tab.id as any)}
              className={`px-3 py-1 rounded-md text-xs font-semibold transition-all cursor-pointer ${
                activeCanvasTab === tab.id
                  ? 'bg-white text-zinc-900 shadow-2xs'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <div className="hidden md:flex items-center bg-zinc-100 border border-zinc-200/80 rounded-md p-0.5">
            {[
              { id: 'desktop', icon: Monitor, label: 'Desktop' },
              { id: 'tablet', icon: Tablet, label: 'Tablet' },
              { id: 'mobile', icon: Smartphone, label: 'Mobile' }
            ].map((vp) => {
              const Icon = vp.icon;
              return (
                <button
                  key={vp.id}
                  type="button"
                  onClick={() => setViewportMode(vp.id as any)}
                  title={`Viewport ${vp.label}`}
                  className={`p-1 rounded text-xs transition-colors cursor-pointer ${
                    viewportMode === vp.id
                      ? 'bg-white text-zinc-900 shadow-2xs'
                      : 'text-zinc-500 hover:text-zinc-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() =>
              setBlueprint((prev) => ({
                ...prev,
                shape: {
                  ...prev.shape,
                  themeMode: prev.shape.themeMode === 'light' ? 'dark' : 'light'
                }
              }))
            }
            className="px-2.5 py-1 rounded-md border border-zinc-200 bg-white text-xs font-medium text-zinc-700 flex items-center gap-1.5 hover:bg-zinc-50 cursor-pointer"
            title="Tema Artboard (Light / Dark)"
          >
            {blueprint.shape.themeMode === 'light' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-500" />
                <span>Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-indigo-500" />
                <span>Dark</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleApplyBlueprint}
            disabled={saveStatus.loading}
            className="px-3.5 py-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-xs transition-colors cursor-pointer"
          >
            {saveStatus.loading ? 'Menyimpan...' : 'Simpan Blueprint ke Proyek'}
          </button>
        </div>
      </header>

      {/* 3-COLUMN STUDIO BODY */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-[calc(100vh-96px)]">
        {/* LEFT SIDEBAR */}
        <aside className="w-full lg:w-[295px] shrink-0 border-r border-zinc-200 bg-white overflow-y-auto max-h-[calc(100vh-96px)] divide-y divide-zinc-200">
          {/* Section 1: Identitas Proyek & Stack */}
          <div className="p-4 space-y-3">
            <div className="text-xs font-bold text-zinc-900">Proyek & Stack</div>
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                Nama Aplikasi
              </label>
              <input
                type="text"
                value={blueprint.projectName}
                onChange={(e) =>
                  setBlueprint((prev) => ({ ...prev, projectName: e.target.value }))
                }
                className="w-full px-2.5 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-900 outline-none focus:border-zinc-900"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2">
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                  Technology Stack (22)
                </label>
                <select
                  value={blueprint.stack}
                  onChange={(e) =>
                    setBlueprint((prev) => ({ ...prev, stack: e.target.value }))
                  }
                  aria-label="Technology Stack"
                  className="w-full px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-900 outline-none"
                >
                  {(catalog?.techStacks || []).map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-zinc-500 mb-1">Versi</label>
                <input
                  type="text"
                  value={blueprint.appVersion}
                  onChange={(e) =>
                    setBlueprint((prev) => ({ ...prev, appVersion: e.target.value }))
                  }
                  className="w-full px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs font-mono text-zinc-900 outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 1B: Upload Aset Brand (Logo, Favicon, Banner) */}
          <div className="p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900">
                Aset Brand (Logo, Favicon, Banner)
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {/* Slot 1: Logo */}
              <div className="border border-zinc-200 rounded-md p-2 bg-zinc-50/70 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-semibold text-zinc-700">Logo</span>
                  {blueprint.brandAssets.logoDataUrl && (
                    <button
                      type="button"
                      onClick={() => clearAssetSlot('logo')}
                      title="Hapus Logo"
                      className="text-zinc-400 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {blueprint.brandAssets.logoDataUrl ? (
                  <div className="h-10 flex items-center justify-center bg-white rounded border border-zinc-200/80 p-1 mb-1">
                    <img
                      src={blueprint.brandAssets.logoDataUrl}
                      alt="Logo Preview"
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-10 flex items-center justify-center border border-dashed border-zinc-300 rounded text-[10px] text-zinc-400 mb-1">
                    SVG / PNG
                  </div>
                )}
                <label className="w-full py-1 px-1.5 rounded bg-white hover:bg-zinc-100 border border-zinc-200 text-[10px] font-semibold text-zinc-700 flex items-center justify-center gap-1 cursor-pointer">
                  <Upload className="w-2.5 h-2.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/webp,image/jpeg"
                    onChange={(e) => handleAssetFileChange('logo', e)}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Slot 2: Favicon */}
              <div className="border border-zinc-200 rounded-md p-2 bg-zinc-50/70 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-semibold text-zinc-700">Favicon</span>
                  {blueprint.brandAssets.faviconDataUrl && (
                    <button
                      type="button"
                      onClick={() => clearAssetSlot('favicon')}
                      title="Hapus Favicon"
                      className="text-zinc-400 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {blueprint.brandAssets.faviconDataUrl ? (
                  <div className="h-10 flex items-center justify-center bg-white rounded border border-zinc-200/80 p-1 mb-1">
                    <img
                      src={blueprint.brandAssets.faviconDataUrl}
                      alt="Favicon Preview"
                      className="w-5 h-5 object-contain"
                    />
                  </div>
                ) : (
                  <div className="h-10 flex items-center justify-center border border-dashed border-zinc-300 rounded text-[10px] text-zinc-400 mb-1">
                    16×16 / ICO
                  </div>
                )}
                <label className="w-full py-1 px-1.5 rounded bg-white hover:bg-zinc-100 border border-zinc-200 text-[10px] font-semibold text-zinc-700 flex items-center justify-center gap-1 cursor-pointer">
                  <Upload className="w-2.5 h-2.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/png,image/svg+xml,image/x-icon,image/vnd.microsoft.icon,image/webp"
                    onChange={(e) => handleAssetFileChange('favicon', e)}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Slot 3: Banner */}
              <div className="border border-zinc-200 rounded-md p-2 bg-zinc-50/70 flex flex-col justify-between">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-semibold text-zinc-700">Banner</span>
                  {blueprint.brandAssets.bannerDataUrl && (
                    <button
                      type="button"
                      onClick={() => clearAssetSlot('banner')}
                      title="Hapus Banner"
                      className="text-zinc-400 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
                {blueprint.brandAssets.bannerDataUrl ? (
                  <div className="h-10 flex items-center justify-center bg-white rounded border border-zinc-200/80 overflow-hidden mb-1">
                    <img
                      src={blueprint.brandAssets.bannerDataUrl}
                      alt="Banner Preview"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : (
                  <div className="h-10 flex items-center justify-center border border-dashed border-zinc-300 rounded text-[10px] text-zinc-400 mb-1">
                    Hero / Cover
                  </div>
                )}
                <label className="w-full py-1 px-1.5 rounded bg-white hover:bg-zinc-100 border border-zinc-200 text-[10px] font-semibold text-zinc-700 flex items-center justify-center gap-1 cursor-pointer">
                  <Upload className="w-2.5 h-2.5" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/svg+xml"
                    onChange={(e) => handleAssetFileChange('banner', e)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>

          {/* Section 1C: Animated Background & Landing Page Configurator */}
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900">
                Animated Background & Landing
              </span>
              <button
                type="button"
                onClick={() => setActiveCanvasTab('landing')}
                className="text-[11px] font-semibold text-blue-600 hover:underline cursor-pointer"
              >
                Buka Landing
              </button>
            </div>

            {/* 8 Animated Background Presets */}
            <div className="space-y-1">
              <label className="block text-[11px] font-medium text-zinc-500">
                Preset Animated Background ({catalog?.animatedBackgrounds?.length || 8} Pilihan)
              </label>
              <div className="space-y-1 max-h-[210px] overflow-y-auto pr-1">
                {(catalog?.animatedBackgrounds || []).map((bg: AnimatedBgPresetItem) => {
                  const active = blueprint.animatedBg.presetId === bg.id;
                  return (
                    <button
                      key={bg.id}
                      type="button"
                      onClick={() => {
                        setBlueprint((prev) => ({
                          ...prev,
                          animatedBg: {
                            ...prev.animatedBg,
                            presetId: bg.id,
                            presetName: bg.name,
                            cssTechnique: bg.cssTechnique
                          }
                        }));
                        setActiveCanvasTab('landing');
                      }}
                      className={`w-full text-left px-2.5 py-1.5 rounded-md border text-xs transition-colors flex items-center justify-between cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white border-zinc-900 font-semibold'
                          : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                      }`}
                    >
                      <span className="truncate">{bg.name}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ml-2 ${
                          active ? 'bg-white/15 text-white' : 'bg-zinc-100 text-zinc-500'
                        }`}
                      >
                        {bg.badge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Speed & Intensity Sliders */}
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-500">Kecepatan</span>
                  <span className="font-mono font-semibold text-zinc-800">
                    {blueprint.animatedBg.speed}x
                  </span>
                </div>
                <input
                  type="range"
                  min={0.5}
                  max={2.5}
                  step={0.25}
                  value={blueprint.animatedBg.speed}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      animatedBg: { ...prev.animatedBg, speed: Number(e.target.value) }
                    }))
                  }
                  className="w-full accent-zinc-900"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-zinc-500">Intensitas</span>
                  <span className="font-mono font-semibold text-zinc-800">
                    {blueprint.animatedBg.intensity}%
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={5}
                  value={blueprint.animatedBg.intensity}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      animatedBg: { ...prev.animatedBg, intensity: Number(e.target.value) }
                    }))
                  }
                  className="w-full accent-zinc-900"
                />
              </div>
            </div>

            {/* Template Landing Page Preset */}
            <div>
              <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                Struktur Template Landing Page
              </label>
              <select
                value={blueprint.landingPage.templateId}
                onChange={(e) => {
                  const tpl = (catalog?.landingTemplates || []).find(
                    (t: LandingTemplateItem) => t.id === e.target.value
                  );
                  if (!tpl) return;
                  const matchingBg = (catalog?.animatedBackgrounds || []).find(
                    (b) => b.id === tpl.recommendedBg
                  );
                  setBlueprint((prev) => ({
                    ...prev,
                    animatedBg: matchingBg
                      ? {
                          ...prev.animatedBg,
                          presetId: matchingBg.id,
                          presetName: matchingBg.name,
                          cssTechnique: matchingBg.cssTechnique
                        }
                      : prev.animatedBg,
                    landingPage: {
                      templateId: tpl.id,
                      templateName: tpl.name,
                      heroEyebrow: tpl.heroEyebrow,
                      heroTitle: tpl.heroTitle,
                      heroSubtitle: tpl.heroSubtitle,
                      primaryCta: tpl.primaryCta,
                      secondaryCta: tpl.secondaryCta,
                      showPromptComposer: tpl.showPromptComposer,
                      showPricingSection: tpl.showPricingSection,
                      showFeatureBento: tpl.showFeatureBento,
                      showStatsBar: tpl.showStatsBar
                    }
                  }));
                  setActiveCanvasTab('landing');
                }}
                aria-label="Template Landing Page"
                className="w-full px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs font-medium text-zinc-900 outline-none"
              >
                {(catalog?.landingTemplates || []).map((tpl: LandingTemplateItem) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Landing Section Checkboxes */}
            <div className="grid grid-cols-2 gap-1.5 pt-1 text-xs text-zinc-700">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.landingPage.showPromptComposer}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, showPromptComposer: e.target.checked }
                    }))
                  }
                  className="accent-zinc-900"
                />
                <span>Prompt Box</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.landingPage.showStatsBar}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, showStatsBar: e.target.checked }
                    }))
                  }
                  className="accent-zinc-900"
                />
                <span>Bar Statistik</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.landingPage.showFeatureBento}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, showFeatureBento: e.target.checked }
                    }))
                  }
                  className="accent-zinc-900"
                />
                <span>Bento Fitur</span>
              </label>
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.landingPage.showPricingSection}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      landingPage: { ...prev.landingPage, showPricingSection: e.target.checked }
                    }))
                  }
                  className="accent-zinc-900"
                />
                <span>Tabel Harga</span>
              </label>
            </div>

            <label className="flex items-center gap-2 pt-1 text-xs text-zinc-700 cursor-pointer">
              <input
                type="checkbox"
                checked={blueprint.animatedBg.applyToLogin}
                onChange={(e) =>
                  setBlueprint((prev) => ({
                    ...prev,
                    animatedBg: { ...prev.animatedBg, applyToLogin: e.target.checked }
                  }))
                }
                className="accent-zinc-900"
              />
              <span>Gunakan Animated BG juga di Layar Login</span>
            </label>
          </div>

          {/* Section 2: Skema Login & Autentikasi */}
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900">Skema Login</span>
              <div className="inline-flex bg-zinc-100 p-0.5 rounded-md border border-zinc-200 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    const preset = catalog?.loginPresets.find(
                      (p) => p.id === 'internal-split-sso'
                    );
                    if (preset) applyLoginPreset(preset);
                    setActiveCanvasTab('login');
                  }}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    blueprint.authSchema.scope === 'internal'
                      ? 'bg-white text-zinc-900 shadow-2xs'
                      : 'text-zinc-500'
                  }`}
                >
                  Internal (SSO)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const preset = catalog?.loginPresets.find(
                      (p) => p.id === 'public-deferred-modular'
                    );
                    if (preset) applyLoginPreset(preset);
                    setActiveCanvasTab('login');
                  }}
                  className={`px-2 py-0.5 rounded cursor-pointer ${
                    blueprint.authSchema.scope === 'public'
                      ? 'bg-white text-zinc-900 shadow-2xs'
                      : 'text-zinc-500'
                  }`}
                >
                  Umum
                </button>
              </div>
            </div>

            <div className="space-y-1">
              {(catalog?.loginPresets || []).map((preset) => {
                const active = blueprint.authSchema.presetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      applyLoginPreset(preset);
                      setActiveCanvasTab('login');
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-md border text-xs transition-colors flex items-center justify-between cursor-pointer ${
                      active
                        ? 'bg-zinc-900 text-white border-zinc-900 font-semibold'
                        : 'bg-white text-zinc-700 border-zinc-200 hover:bg-zinc-50'
                    }`}
                  >
                    <span className="truncate">{preset.name}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded shrink-0 ml-2 ${
                        active ? 'bg-white/15 text-white' : 'bg-zinc-100 text-zinc-500'
                      }`}
                    >
                      {preset.badge}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1 space-y-1.5">
              <div className="text-[11px] font-medium text-zinc-500">Metode Autentikasi Aktif</div>
              {AUTH_METHOD_OPTIONS.map((opt) => {
                const checked = blueprint.authSchema.authMethods.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2 text-xs text-zinc-700 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAuthMethod(opt.id)}
                      className="rounded accent-zinc-900"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>

            <div className="pt-2 border-t border-zinc-100 space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                    Bentuk Kartu Login
                  </label>
                  <select
                    value={blueprint.authSchema.layoutVariant}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        authSchema: {
                          ...prev.authSchema,
                          layoutVariant: e.target.value as 'split-card' | 'centered-card'
                        }
                      }))
                    }
                    className="w-full px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs text-zinc-800"
                  >
                    <option value="split-card">Split 2 Panel</option>
                    <option value="centered-card">Kartu Tunggal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-zinc-500 mb-1">
                    Visual Panel Kiri
                  </label>
                  <select
                    value={blueprint.authSchema.visualType}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        authSchema: {
                          ...prev.authSchema,
                          visualType: e.target.value as any
                        }
                      }))
                    }
                    className="w-full px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs text-zinc-800"
                  >
                    <option value="architectural-vector">Vektor Sistem</option>
                    <option value="custom-banner">Banner Unggahan</option>
                    <option value="landmark-photo">Ilustrasi Landmark</option>
                    <option value="minimal-typography">Tipografi Minimal</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Komponen Blok WYSIWYG */}
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-zinc-900">Tambah Blok Standar</span>
              <label className="flex items-center gap-1.5 text-xs text-zinc-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.shape.showSidebar}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      shape: { ...prev.shape, showSidebar: e.target.checked }
                    }))
                  }
                  className="accent-zinc-900"
                />
                <span>Sidebar Navigasi</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {[
                { type: 'navbar', label: '+ Topbar' },
                { type: 'hero', label: '+ Banner Hero' },
                { type: 'kpi', label: '+ Ringkasan KPI' },
                { type: 'table', label: '+ Tabel Data' },
                { type: 'chart', label: '+ Grafik' },
                { type: 'form', label: '+ Formulir' },
                { type: 'cards', label: '+ Grid Modul' },
                { type: 'split-panel', label: '+ Panel Detail' }
              ].map((btn) => (
                <button
                  key={btn.type}
                  type="button"
                  onClick={() => addBlock(btn.type as BlockType)}
                  className="py-1.5 px-2.5 rounded-md bg-zinc-50 hover:bg-zinc-100 border border-zinc-200 text-left text-xs font-medium text-zinc-700 transition-colors cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER ARTBOARD */}
        <main className="flex-1 min-w-0 bg-studio-canvas p-5 sm:p-8 overflow-y-auto max-h-[calc(100vh-96px)] flex flex-col items-center justify-start">
          <div
            className={`w-full ${viewportWidthClass} rounded-xl overflow-hidden shadow-lg border border-zinc-300/80 bg-white transition-all duration-200`}
          >
            {activeCanvasTab === 'login' && (
              <LoginPreviewCanvas
                blueprint={blueprint}
                onUpdateAuth={(patch) =>
                  setBlueprint((prev) => ({
                    ...prev,
                    authSchema: { ...prev.authSchema, ...patch }
                  }))
                }
                onSimulateSuccess={() => setActiveCanvasTab('workspace')}
              />
            )}

            {activeCanvasTab === 'landing' && (
              <LandingPreviewCanvas
                blueprint={blueprint}
                onUpdateLanding={(patch) =>
                  setBlueprint((prev) => ({
                    ...prev,
                    landingPage: { ...prev.landingPage, ...patch }
                  }))
                }
                onUpdateAnimatedBg={(patch) =>
                  setBlueprint((prev) => ({
                    ...prev,
                    animatedBg: { ...prev.animatedBg, ...patch }
                  }))
                }
                onNavigateToLogin={() => setActiveCanvasTab('login')}
                onNavigateToWorkspace={() => setActiveCanvasTab('workspace')}
              />
            )}

            {activeCanvasTab === 'workspace' && (
              <AppWorkspaceCanvas
                blueprint={blueprint}
                selectedBlockId={selectedBlockId}
                onSelectBlock={setSelectedBlockId}
                onUpdateBlock={updateBlock}
                onMoveBlock={moveBlock}
                onDuplicateBlock={duplicateBlock}
                onDeleteBlock={deleteBlock}
              />
            )}

            {activeCanvasTab === 'contract' && (
              <div className="bg-white p-6 space-y-5 text-zinc-800">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-zinc-200 pb-4">
                  <div>
                    <h2 className="text-sm font-bold text-zinc-900">
                      Dokumen Kontrak Desain (`design-system/MASTER.md` & `tokens.css`)
                    </h2>
                    <p className="text-xs text-zinc-500">
                      Lokasi penyimpanan:{' '}
                      <code className="text-zinc-800 font-semibold">
                        /workspace/{blueprint.targetProject}/design-system/MASTER.md
                      </code>
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(contractPreview.masterMd);
                        setCopiedContract(true);
                        setTimeout(() => setCopiedContract(false), 2000);
                      }}
                      className="px-3 py-1.5 rounded-md bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedContract ? 'Tersalin' : 'Salin MASTER.md'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadTextFile('MASTER.md', contractPreview.masterMd)}
                      className="px-3 py-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      Unduh MASTER.md
                    </button>
                    <button
                      type="button"
                      onClick={() => downloadTextFile('tokens.css', contractPreview.tokensCss)}
                      className="px-3 py-1.5 rounded-md bg-zinc-100 hover:bg-zinc-200 border border-zinc-200 text-xs font-semibold cursor-pointer"
                    >
                      Unduh tokens.css
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-zinc-700">MASTER.md</div>
                  <pre className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 text-[11px] font-mono text-zinc-800 overflow-x-auto max-h-[380px] whitespace-pre-wrap leading-relaxed">
                    {contractPreview.masterMd}
                  </pre>
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-zinc-700">tokens.css</div>
                  <pre className="p-4 rounded-lg bg-zinc-50 border border-zinc-200 text-[11px] font-mono text-zinc-800 overflow-x-auto max-h-[200px] whitespace-pre-wrap leading-relaxed">
                    {contractPreview.tokensCss}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* RIGHT SIDEBAR: 21st.dev COMPONENT MENU + REPLIKASI STYLE + PALETTE + SHAPE + STYLE + LIBRARIES */}
        <aside className="w-full lg:w-[320px] shrink-0 border-l border-zinc-200 bg-white overflow-y-auto max-h-[calc(100vh-96px)] flex flex-col">
          <div className="grid grid-cols-5 border-b border-zinc-200 bg-zinc-50/60 text-[11px] font-semibold">
            {[
              { id: 'components21', label: '21st.dev' },
              { id: 'palette', label: 'Warna' },
              { id: 'shape', label: 'Bentuk' },
              { id: 'style', label: 'Gaya' },
              { id: 'libraries', label: 'Pustaka' }
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setInspectorTab(tab.id as any)}
                className={`py-2.5 text-center border-b-2 transition-colors cursor-pointer ${
                  inspectorTab === tab.id
                    ? 'border-zinc-900 text-zinc-900 bg-white font-bold'
                    : 'border-transparent text-zinc-500 hover:text-zinc-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* TAB 0: MENU KOMPONEN 21st.dev & REPLIKASI STYLE */}
          {inspectorTab === 'components21' && (
            <div className="divide-y divide-zinc-200">
              {/* Replikasi Style dari Screenshot atau Link 21st.dev */}
              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900 flex items-center gap-1.5">
                    <Wand2 className="w-3.5 h-3.5" />
                    <span>Replikasi Style & Referensi</span>
                  </span>
                </div>
                <p className="text-[11px] text-zinc-500 leading-snug">
                  Unggah screenshot UI yang Anda sukai untuk mengekstrak palet warnanya otomatis, atau tempel link komponen 21st.dev.
                </p>

                <div className="flex items-center gap-2">
                  <label className="flex-1 py-1.5 px-2.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold flex items-center justify-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>
                      {blueprint.brandAssets.styleRefName
                        ? 'Ganti Screenshot Style'
                        : 'Replikasi dari Screenshot'}
                    </span>
                    <input
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleReplicateFromScreenshot}
                      className="hidden"
                    />
                  </label>
                </div>

                {blueprint.brandAssets.styleRefDataUrl && (
                  <div className="flex items-center justify-between gap-2 p-2 rounded-md bg-zinc-50 border border-zinc-200">
                    <div className="flex items-center gap-2 truncate">
                      <img
                        src={blueprint.brandAssets.styleRefDataUrl}
                        alt="Style Reference"
                        className="w-8 h-8 object-cover rounded border border-zinc-300 shrink-0"
                      />
                      <div className="truncate">
                        <div className="text-[11px] font-semibold text-zinc-800 truncate">
                          {blueprint.brandAssets.styleRefName}
                        </div>
                        <div className="text-[10px] text-emerald-700 font-medium">
                          Warna diekstrak & dikunci ke MASTER.md
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => clearAssetSlot('styleRef')}
                      title="Hapus Screenshot Referensi"
                      className="p-1 text-zinc-400 hover:text-red-600 cursor-pointer shrink-0"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={blueprint.styleReferenceUrl || ''}
                    onChange={(e) => handleParseCssOrTokenInput(e.target.value)}
                    placeholder="Link 21st.dev / token CSS (#hex)..."
                    className="flex-1 px-2.5 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 text-xs text-zinc-800 outline-none focus:border-zinc-900"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      handleParseCssOrTokenInput(blueprint.styleReferenceUrl || '');
                      setSaveStatus({
                        loading: false,
                        message: 'Referensi style / token CSS diterapkan ke kanvas',
                        error: null
                      });
                    }}
                    className="px-2.5 py-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold shrink-0 cursor-pointer"
                  >
                    Terapkan
                  </button>
                </div>
              </div>

              {/* Menu Pilihan Komponen 21st.dev per Kategori */}
              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900">
                    Menu Komponen 21st.dev
                  </span>
                  <span className="text-[11px] text-zinc-400">
                    {catalog?.componentMenu21Dev?.length || 12} preset
                  </span>
                </div>

                {/* Category Filter Pills */}
                <div className="flex flex-wrap gap-1">
                  {[
                    'Semua',
                    'Toolbar & Navigasi',
                    'Hero & Header',
                    'Chart & KPI',
                    'Workspace & Tabel',
                    'Form & Picker'
                  ].map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setComponentCategoryFilter(cat)}
                      className={`px-2 py-1 rounded-md text-[10px] font-semibold border transition-colors cursor-pointer ${
                        componentCategoryFilter === cat
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-zinc-50 text-zinc-600 border-zinc-200 hover:bg-zinc-100'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Selectable 21st.dev Component Cards */}
                <div className="space-y-1.5 max-h-[430px] overflow-y-auto pr-1">
                  {filteredComponents21.map((comp) => {
                    const isUsed = blueprint.blocks.some(
                      (b) => b.type === comp.blockType && b.variant === comp.variant
                    );
                    return (
                      <div
                        key={comp.id}
                        className={`p-2.5 rounded-md border transition-colors ${
                          isUsed
                            ? 'bg-zinc-50 border-zinc-900'
                            : 'bg-white border-zinc-200 hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <div className="text-xs font-bold text-zinc-900 leading-snug">
                              {comp.name}
                            </div>
                            <div className="text-[10px] text-zinc-500 font-mono">
                              {comp.author} · {comp.category}
                            </div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => apply21DevComponent(comp, false)}
                              className={`px-2 py-1 rounded text-[10px] font-semibold flex items-center gap-1 cursor-pointer ${
                                isUsed
                                  ? 'bg-zinc-900 text-white'
                                  : 'bg-zinc-100 hover:bg-zinc-900 hover:text-white text-zinc-800'
                              }`}
                            >
                              {isUsed ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>Aktif</span>
                                </>
                              ) : (
                                <span>Terapkan</span>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => apply21DevComponent(comp, true)}
                              title="Tambahkan sebagai blok baru di kanvas"
                              className="px-1.5 py-1 rounded text-[10px] font-semibold bg-zinc-100 hover:bg-zinc-200 text-zinc-700 cursor-pointer"
                            >
                              + Blok
                            </button>
                          </div>
                        </div>
                        <p className="text-[11px] text-zinc-600 leading-snug">
                          {comp.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {inspectorTab === 'palette' && (
            <div className="divide-y divide-zinc-200">
              <div className="p-4 space-y-2.5">
                <div className="text-xs font-bold text-zinc-900">Token Warna Aktif</div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'primary', label: 'Primary' },
                    { key: 'secondary', label: 'Secondary' },
                    { key: 'accent', label: 'Accent' },
                    { key: 'background', label: 'Background' },
                    { key: 'card', label: 'Card' },
                    { key: 'muted', label: 'Surface Muted' }
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center gap-2 px-2 py-1.5 rounded-md bg-zinc-50 border border-zinc-200 cursor-pointer"
                    >
                      <input
                        type="color"
                        value={(blueprint.palette as any)[item.key] || '#1D63DC'}
                        onChange={(e) =>
                          setBlueprint((prev) => ({
                            ...prev,
                            palette: {
                              ...prev.palette,
                              [item.key]: e.target.value
                            }
                          }))
                        }
                        aria-label={item.label}
                        className="w-5 h-5 rounded border-0 bg-transparent cursor-pointer shrink-0"
                      />
                      <div className="truncate">
                        <div className="text-[10px] text-zinc-500 truncate">{item.label}</div>
                        <div className="text-[11px] font-mono font-semibold text-zinc-800">
                          {(blueprint.palette as any)[item.key]}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900">Katalog Palet</span>
                  <span className="text-[11px] text-zinc-400">
                    {catalog?.counts.palettes || 196} palet
                  </span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-50 border border-zinc-200">
                  <Search className="w-3.5 h-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={paletteSearch}
                    onChange={(e) => setPaletteSearch(e.target.value)}
                    placeholder="Cari kategori atau warna..."
                    className="w-full bg-transparent text-xs text-zinc-900 outline-none"
                  />
                </div>

                <div className="space-y-1 max-h-[420px] overflow-y-auto pr-1">
                  {filteredPalettes.map((pal) => {
                    const active = blueprint.palette.id === pal.id;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setBlueprint((prev) => ({ ...prev, palette: pal }))}
                        className={`w-full text-left px-2.5 py-2 rounded-md border transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-zinc-900 text-white border-zinc-900'
                            : 'bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50'
                        }`}
                      >
                        <span className="text-xs font-medium truncate">{pal.productType}</span>
                        <div className="flex items-center gap-1 shrink-0">
                          {[pal.primary, pal.secondary, pal.accent, pal.muted].map((hex, idx) => (
                            <span
                              key={idx}
                              className="w-3.5 h-3.5 rounded-full border border-black/15"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {inspectorTab === 'shape' && (
            <div className="divide-y divide-zinc-200">
              <div className="p-4 space-y-4">
                <div className="text-xs font-bold text-zinc-900">Geometri & Kepadatan</div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-600">Radius Sudut Kartu</span>
                    <span className="font-mono font-semibold text-zinc-900">
                      {blueprint.shape.borderRadius}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={28}
                    value={blueprint.shape.borderRadius}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        shape: { ...prev.shape, borderRadius: Number(e.target.value) }
                      }))
                    }
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-zinc-600">Intensitas Translusen (Blur)</span>
                    <span className="font-mono font-semibold text-zinc-900">
                      {blueprint.shape.glassBlur}px
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={24}
                    value={blueprint.shape.glassBlur}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        shape: { ...prev.shape, glassBlur: Number(e.target.value) }
                      }))
                    }
                    className="w-full accent-zinc-900"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-600 mb-1.5">
                    Kepadatan Informasi
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'compact', label: 'Padat' },
                      { id: 'comfortable', label: 'Seimbang' },
                      { id: 'spacious', label: 'Lega' }
                    ].map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() =>
                          setBlueprint((prev) => ({
                            ...prev,
                            shape: { ...prev.shape, density: d.id as any }
                          }))
                        }
                        className={`py-1.5 px-2 rounded-md text-xs font-medium border cursor-pointer ${
                          blueprint.shape.density === d.id
                            ? 'bg-zinc-900 border-zinc-900 text-white'
                            : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-zinc-900">Pasangan Font</span>
                  <span className="text-[11px] text-zinc-400">74 pilihan</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-50 border border-zinc-200">
                  <Search className="w-3.5 h-3.5 text-zinc-400" />
                  <input
                    type="text"
                    value={fontSearch}
                    onChange={(e) => setFontSearch(e.target.value)}
                    placeholder="Cari font..."
                    className="w-full bg-transparent text-xs text-zinc-900 outline-none"
                  />
                </div>
                <div className="space-y-1 max-h-[340px] overflow-y-auto pr-1">
                  {filteredFonts.map((f) => {
                    const active = blueprint.typography.id === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setBlueprint((prev) => ({ ...prev, typography: f }))}
                        className={`w-full text-left px-2.5 py-2 rounded-md border transition-colors cursor-pointer ${
                          active
                            ? 'bg-zinc-900 text-white border-zinc-900'
                            : 'bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50'
                        }`}
                      >
                        <div className="text-xs font-semibold">{f.name}</div>
                        <div
                          className={`text-[11px] font-mono ${
                            active ? 'text-zinc-300' : 'text-zinc-500'
                          }`}
                        >
                          {f.headingFont} / {f.bodyFont}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {inspectorTab === 'style' && (
            <div className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-zinc-900">Arah Gaya Visual</span>
                <span className="text-[11px] text-zinc-400">80 gaya</span>
              </div>
              <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-md bg-zinc-50 border border-zinc-200">
                <Search className="w-3.5 h-3.5 text-zinc-400" />
                <input
                  type="text"
                  value={styleSearch}
                  onChange={(e) => setStyleSearch(e.target.value)}
                  placeholder="Cari gaya (Minimalism, Glass, Bento)..."
                  className="w-full bg-transparent text-xs text-zinc-900 outline-none"
                />
              </div>
              <div className="space-y-1.5 max-h-[540px] overflow-y-auto pr-1">
                {filteredStyles.map((st) => {
                  const active = blueprint.style.id === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setBlueprint((prev) => ({ ...prev, style: st }))}
                      className={`w-full text-left p-2.5 rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-zinc-900 text-white border-zinc-900'
                          : 'bg-white text-zinc-800 border-zinc-200 hover:bg-zinc-50'
                      }`}
                    >
                      <div className="text-xs font-bold mb-0.5">{st.name}</div>
                      <p
                        className={`text-[11px] line-clamp-2 ${
                          active ? 'text-zinc-300' : 'text-zinc-500'
                        }`}
                      >
                        {st.keywords}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {inspectorTab === 'libraries' && (
            <div className="p-4 space-y-2.5">
              <div className="text-xs font-bold text-zinc-900">
                17 Pustaka Komponen Standar
              </div>
              <div className="space-y-1.5 max-h-[560px] overflow-y-auto pr-1">
                {(catalog?.nalarLibraries || []).map((lib) => {
                  const selected = blueprint.selectedLibraries.includes(lib.id);
                  return (
                    <label
                      key={lib.id}
                      className={`flex items-start gap-2.5 p-2.5 rounded-md border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-zinc-50 border-zinc-900 text-zinc-900'
                          : 'bg-white border-zinc-200 text-zinc-700 hover:bg-zinc-50/60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleLibrary(lib.id)}
                        className="mt-0.5 accent-zinc-900"
                      />
                      <div>
                        <div className="text-xs font-bold leading-snug">{lib.name}</div>
                        <p className="text-[11px] text-zinc-500 leading-snug mt-0.5">
                          {lib.focus}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* STUDIO FOOTER */}
      <EcosystemFooter
        appName="WANGUN"
        appVersion="v1.0.0"
        organizationText="UI Manager & WYSIWYG Blueprint Studio • wangun.bangkit.io"
        variant="light"
        compact
      />
    </div>
  );
}
