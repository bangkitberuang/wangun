import React, { useEffect, useMemo, useState } from 'react';
import {
  Palette,
  LayoutGrid,
  Shield,
  FileCode2,
  Check,
  Sparkles,
  Monitor,
  Tablet,
  Smartphone,
  Sun,
  Moon,
  Plus,
  Search,
  FolderGit2,
  Sliders,
  Type,
  Image as ImageIcon,
  Copy,
  CheckCircle2,
  Layers
} from 'lucide-react';
import {
  BlueprintPayload,
  CatalogResponse,
  LoginPresetItem,
  WysiwygBlock,
  BlockType
} from './types';
import { WangunLogo } from './components/WangunLogo';
import { EcosystemFooter } from './components/EcosystemFooter';
import { LoginPreviewCanvas } from './components/LoginPreviewCanvas';
import { AppWorkspaceCanvas } from './components/AppWorkspaceCanvas';

const DEFAULT_BLOCKS: WysiwygBlock[] = [
  {
    id: 'blk-navbar',
    type: 'navbar',
    title: 'Header & Navigasi Cepat Aplikasi',
    subtitle: 'Pencarian global, status SSO aktif, dan aksi cepat pengguna',
    colSpan: 12,
    variant: 'liquid-glass-topbar',
    enabled: true
  },
  {
    id: 'blk-hero',
    type: 'hero',
    title: 'Pusat Kendali Layanan Terintegrasi',
    subtitle:
      'Antarmuka bersih bebas AI-slop dengan hirarki visual tegas, palet warna terkunci, dan aset resmi Jawa Barat.',
    colSpan: 12,
    variant: 'jabar-split-banner',
    enabled: true
  },
  {
    id: 'blk-kpi',
    type: 'kpi',
    title: 'Ringkasan Indikator Utama (Bento KPI)',
    subtitle: 'Kartu metrik prioritas dengan kepadatan terukur',
    colSpan: 12,
    variant: 'bento-3col',
    enabled: true
  },
  {
    id: 'blk-table',
    type: 'table',
    title: 'Tabel Data & Antrean Verifikasi',
    subtitle: 'Dilengkapi filter instan, pencarian kolom, dan ekspor dokumen',
    colSpan: 8,
    variant: 'enterprise-dense-table',
    enabled: true
  },
  {
    id: 'blk-chart',
    type: 'chart',
    title: 'Tren Kinerja & Distribusi Bulanan',
    subtitle: 'Visualisasi data aksesibel dengan label langsung',
    colSpan: 4,
    variant: 'Bar & Area Chart',
    enabled: true
  },
  {
    id: 'blk-form',
    type: 'form',
    title: 'Panel Input & Pengajuan Cepat',
    subtitle: 'Form dengan label eksplisit, validasi inline, dan aksi utama tunggal',
    colSpan: 12,
    variant: 'split-2col-form',
    enabled: true
  }
];

const AUTH_METHOD_OPTIONS = [
  { id: 'nip_password', label: 'Username / NIP + Password', scope: 'both' },
  { id: 'sso_smart_jabar', label: 'SSO Smart Jabar (Pemprov)', scope: 'internal' },
  { id: 'sso_authelia', label: 'SSO Authelia (auth.bangkit.io)', scope: 'internal' },
  { id: 'totp_6digit', label: 'Authenticator 6-Digit (TOTP 2FA)', scope: 'both' },
  { id: 'oauth_google', label: 'OAuth 2.0 (Google Sign-In)', scope: 'public' },
  { id: 'oauth_github', label: 'OAuth 2.0 (GitHub Sign-In)', scope: 'public' },
  { id: 'whatsapp_otp', label: 'WhatsApp OTP (RAKA Gateway)', scope: 'public' },
  { id: 'modular_deferred', label: 'Ditentukan Kemudian (Modular AuthAdapter)', scope: 'public' }
];

export function App() {
  const [catalog, setCatalog] = useState<CatalogResponse | null>(null);
  const [workspaces, setWorkspaces] = useState<Array<{ name: string; hasMaster: boolean }>>([]);
  const [activeCanvasTab, setActiveCanvasTab] = useState<'login' | 'workspace' | 'contract'>('login');
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>('blk-hero');

  // Filter search states in right inspector
  const [paletteSearch, setPaletteSearch] = useState('');
  const [styleSearch, setStyleSearch] = useState('');
  const [fontSearch, setFontSearch] = useState('');
  const [inspectorTab, setInspectorTab] = useState<'palette' | 'style' | 'shape' | 'libraries'>('palette');

  // Contract preview & save feedback
  const [contractPreview, setContractPreview] = useState<{ masterMd: string; tokensCss: string }>({
    masterMd: '',
    tokensCss: ''
  });
  const [saveStatus, setSaveStatus] = useState<{
    loading: boolean;
    message: string | null;
    error: string | null;
    masterPath?: string;
  }>({ loading: false, message: null, error: null });
  const [copiedContract, setCopiedContract] = useState(false);

  const [blueprint, setBlueprint] = useState<BlueprintPayload>({
    targetProject: 'sim-asn-jabar',
    projectName: 'JABAR SMART ASN',
    projectSubtitle: 'Satu akun terintegrasi untuk kemudahan layanan kepegawaian Pemerintah Provinsi Jawa Barat.',
    appVersion: 'v1.0.1',
    organizationName: 'Pemerintah Daerah Provinsi Jawa Barat • Badan Kepegawaian Daerah',
    stack: 'react',
    selectedLibraries: ['lucide-icons', 'radix-ui', 'react-bits', 'tambo-ai', 'chakra-ui'],
    style: {
      id: 'liquid-glass-enterprise',
      no: 1,
      name: 'Liquid Glass & Clean Enterprise Jabar',
      type: 'General',
      keywords: 'Clean translucent surface, subtle Megamendung batik, sharp hierarchy, accessible contrast',
      primaryColors: '#1D63DC, #059669, #F59E0B',
      effects: 'Smooth backdrop blur, tri-color Jabar top accent bar',
      bestFor: 'Portal pemerintahan, dashboard enterprise, SaaS & layanan publik',
      variables: '--radius-card: 18px, --glass-blur: 14px',
      status: 'active'
    },
    palette: {
      id: 'jabar-smart-asn-official',
      no: 0,
      productType: 'Jabar Smart ASN (Biru Pemprov & Mint Gedung Sate)',
      primary: '#1D63DC',
      onPrimary: '#FFFFFF',
      secondary: '#059669',
      onSecondary: '#FFFFFF',
      accent: '#F59E0B',
      onAccent: '#0F172A',
      background: '#F4F9FB',
      foreground: '#0F172A',
      card: '#FFFFFF',
      cardForeground: '#0F172A',
      muted: '#E8F6F8',
      mutedForeground: '#475569',
      border: '#DCE6F2',
      destructive: '#DC2626',
      ring: '#1D63DC',
      notes: 'Palet referensi Jabar Smart ASN'
    },
    typography: {
      id: 'font-2',
      no: 2,
      name: 'Modern Professional (Plus Jakarta Sans + Inter)',
      category: 'Sans + Sans',
      headingFont: 'Plus Jakarta Sans',
      bodyFont: 'Inter',
      keywords: 'modern, clean, authoritative, legible',
      bestFor: 'Enterprise apps, government portals, dashboards',
      googleFontsUrl:
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap',
      notes: 'Standar tipografi bersih ekosistem NALAR'
    },
    shape: {
      borderRadius: 18,
      glassBlur: 14,
      glassOpacity: 92,
      density: 'comfortable',
      themeMode: 'light',
      showSidebar: true
    },
    authSchema: {
      scope: 'internal',
      presetId: 'jabar-smart-asn-sso',
      presetName: 'Jabar Smart ASN — Split Card SSO (Standar Internal Pemprov)',
      authMethods: ['nip_password', 'sso_smart_jabar'],
      ssoProviderName: 'Login dengan Smart Jabar',
      greetingTitle: 'Wilujeng Sumping!',
      greetingSubtitle: 'Silakan masuk untuk mengakses akun Anda',
      heroBadge: 'Pemerintah Provinsi Jawa Barat',
      heroTitle: 'Sistem Informasi Manajemen ASN',
      heroSubtitle:
        'Satu akun terintegrasi untuk kemudahan layanan kepegawaian Pemerintah Provinsi Jawa Barat.',
      illustrationType: 'gedung-sate-asn',
      showMegamendung: true,
      showTriColorBar: true,
      showBerakhlak: false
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
        illustrationType: preset.illustrationType,
        showMegamendung: preset.showMegamendung,
        showTriColorBar: preset.showTriColorBar,
        showBerakhlak: preset.showBerakhlak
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
        subtitle: 'Baris kontrol atas dengan status SSO & tombol aksi utama',
        colSpan: 12
      },
      hero: {
        title: 'Banner Utama & Identitas Layanan',
        subtitle: 'Penjelasan singkat nilai utama aplikasi dengan ilustrasi Jawa Barat',
        colSpan: 12
      },
      kpi: {
        title: 'Kartu Indikator Kinerja (KPI)',
        subtitle: 'Ringkasan 3 metrik kunci yang mendorong keputusan',
        colSpan: 12
      },
      table: {
        title: 'Tabel Data & Riwayat Transaksi',
        subtitle: 'Dilengkapi filter, urutan kolom, dan aksi per baris',
        colSpan: 8
      },
      chart: {
        title: 'Grafik Analitik & Perbandingan',
        subtitle: 'Visualisasi data aksesibel sesuai standar NALAR',
        colSpan: 4
      },
      form: {
        title: 'Formulir Input & Verifikasi Data',
        subtitle: 'Input terstruktur dengan validasi jelas',
        colSpan: 12
      },
      cards: {
        title: 'Grid Katalog Modul Layanan',
        subtitle: 'Daftar kartu modul yang dapat dipilih pengguna',
        colSpan: 6
      },
      'split-panel': {
        title: 'Panel Detail & Pratinjau Dokumen',
        subtitle: 'Tampilan dua sisi untuk inspeksi data mendalam',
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
        message: `Kontrak Desain berhasil dikunci ke /workspace/${data.targetProject}/design-system/MASTER.md`,
        error: null,
        masterPath: data.files?.masterMdPath
      });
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
      : 'max-w-[1160px]';

  return (
    <div className="min-h-screen flex flex-col bg-[#06130E] text-slate-100">
      {/* TOP STUDIO HEADER BAR */}
      <header className="sticky top-0 z-30 border-b border-emerald-900/60 bg-[#071D15]/95 backdrop-blur-md px-4 py-2.5">
        <div className="max-w-[1800px] mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Left: WANGUN Brand & Target Project Selector */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2.5">
              <WangunLogo size={32} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-black text-base tracking-tight text-white">WANGUN</span>
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    NALAR UI & WYSIWYG Studio
                  </span>
                </div>
                <p className="text-[11px] text-emerald-200/70 hidden sm:block">
                  Tentukan selera bentuk, warna, skema login SSO/OAuth, & blok WYSIWYG sebagai Kontrak Desain AI
                </p>
              </div>
            </div>

            <div className="h-6 w-px bg-emerald-900/70 hidden md:block mx-1" />

            {/* Target Workspace Project Input / Dropdown */}
            <div className="flex items-center gap-1.5 bg-slate-900/90 border border-emerald-800/70 rounded-lg px-2.5 py-1">
              <FolderGit2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="text-[11px] text-slate-400 font-mono">/workspace/</span>
              <input
                type="text"
                list="workspace-project-list"
                value={blueprint.targetProject}
                onChange={(e) =>
                  setBlueprint((prev) => ({ ...prev, targetProject: e.target.value }))
                }
                aria-label="Target folder proyek di workspace"
                placeholder="nama-proyek"
                className="bg-transparent text-xs font-mono font-bold text-emerald-300 outline-none w-36"
              />
              <datalist id="workspace-project-list">
                {workspaces.map((ws) => (
                  <option key={ws.name} value={ws.name} />
                ))}
              </datalist>
            </div>
          </div>

          {/* Center: Mode Canvas Switcher (Login Schema | App WYSIWYG | Contract MASTER.md) */}
          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-xl border border-emerald-900/60">
            <button
              type="button"
              onClick={() => setActiveCanvasTab('login')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeCanvasTab === 'login'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>1. Skema Login (SSO / OAuth)</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCanvasTab('workspace')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeCanvasTab === 'workspace'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>2. Kanvas WYSIWYG Aplikasi</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveCanvasTab('contract')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                activeCanvasTab === 'contract'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileCode2 className="w-3.5 h-3.5" />
              <span>3. Kontrak Desain (MASTER.md)</span>
            </button>
          </div>

          {/* Right: Viewport + Light/Dark + Primary Action "Kunci Blueprint" */}
          <div className="flex items-center gap-2">
            {/* Viewport Switcher */}
            <div className="hidden xl:flex items-center bg-slate-900 border border-emerald-900/60 rounded-lg p-0.5">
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
                    title={`Pratinjau ${vp.label}`}
                    className={`p-1.5 rounded-md text-xs transition-colors cursor-pointer ${
                      viewportMode === vp.id
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                  </button>
                );
              })}
            </div>

            {/* Theme Light / Dark Toggle */}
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
              className="px-2.5 py-1.5 rounded-lg border border-emerald-800/70 bg-slate-900 text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-800 cursor-pointer"
              title="Ubah Tema Kanvas (Terang / Gelap)"
            >
              {blueprint.shape.themeMode === 'light' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span className="hidden sm:inline">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-sky-400" />
                  <span className="hidden sm:inline">Dark</span>
                </>
              )}
            </button>

            {/* Primary Save & Lock Blueprint CTA */}
            <button
              type="button"
              onClick={handleApplyBlueprint}
              disabled={saveStatus.loading}
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-black text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-950/50 cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>
                {saveStatus.loading ? 'Menyimpan...' : 'Kunci Kontrak Desain ke Proyek'}
              </span>
            </button>
          </div>
        </div>

        {/* Status Toast Bar when Blueprint is locked to disk */}
        {(saveStatus.message || saveStatus.error) && (
          <div
            className={`max-w-[1800px] mx-auto mt-2 px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between ${
              saveStatus.error
                ? 'bg-red-950/90 text-red-200 border border-red-700'
                : 'bg-emerald-950/90 text-emerald-200 border border-emerald-600/60'
            }`}
          >
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>{saveStatus.error || saveStatus.message}</span>
            </div>
            <button
              type="button"
              onClick={() => setSaveStatus({ loading: false, message: null, error: null })}
              className="text-[11px] underline ml-4"
            >
              Tutup
            </button>
          </div>
        )}
      </header>

      {/* MAIN 3-PANEL STUDIO WORKSPACE */}
      <div className="flex-1 max-w-[1800px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-0">
        {/* LEFT PANEL (3 COLS): LOGIN SCHEMA CONFIGURATOR & WYSIWYG BLOCK BUILDER */}
        <aside className="lg:col-span-3 border-r border-emerald-950 bg-[#081A13] p-4 overflow-y-auto max-h-[calc(100vh-110px)] space-y-5">
          {/* App Identity Quick Fields */}
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-2.5">
            <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Identitas Aplikasi & Stack</span>
            </div>
            <div>
              <label className="block text-[11px] text-slate-400 mb-1">Nama Aplikasi</label>
              <input
                type="text"
                value={blueprint.projectName}
                onChange={(e) =>
                  setBlueprint((prev) => ({ ...prev, projectName: e.target.value }))
                }
                className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-bold text-white outline-none focus:border-emerald-500"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Stack Utama (22)</label>
                <select
                  value={blueprint.stack}
                  onChange={(e) =>
                    setBlueprint((prev) => ({ ...prev, stack: e.target.value }))
                  }
                  aria-label="Pilih Technology Stack"
                  className="w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-semibold text-emerald-300 outline-none"
                >
                  {(catalog?.techStacks || []).map((st) => (
                    <option key={st.id} value={st.id}>
                      {st.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">Versi</label>
                <input
                  type="text"
                  value={blueprint.appVersion}
                  onChange={(e) =>
                    setBlueprint((prev) => ({ ...prev, appVersion: e.target.value }))
                  }
                  className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-white outline-none"
                />
              </div>
            </div>
          </div>

          {/* SECTION A: SKEMA LOGIN (INTERNAL SSO vs UMUM/PUBLIK OAUTH/AUTHENTICATOR) */}
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5" />
                <span>Skema Login & Autentikasi</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveCanvasTab('login')}
                className="text-[10px] font-bold text-sky-400 hover:underline"
              >
                Lihat Layar
              </button>
            </div>

            {/* Scope Switcher: Internal (SSO) vs Umum/Publik (OAuth / Authenticator / Ditentukan Kemudian) */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-950 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  const internalPreset = catalog?.loginPresets.find(
                    (p) => p.id === 'jabar-smart-asn-sso'
                  );
                  if (internalPreset) applyLoginPreset(internalPreset);
                  setActiveCanvasTab('login');
                }}
                className={`py-1.5 px-2 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                  blueprint.authSchema.scope === 'internal'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Internal (Wajib SSO)
              </button>
              <button
                type="button"
                onClick={() => {
                  const publicPreset = catalog?.loginPresets.find(
                    (p) => p.id === 'public-deferred-modular'
                  );
                  if (publicPreset) applyLoginPreset(publicPreset);
                  setActiveCanvasTab('login');
                }}
                className={`py-1.5 px-2 rounded-md text-[11px] font-bold transition-colors cursor-pointer ${
                  blueprint.authSchema.scope === 'public'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Umum (OAuth / 2FA)
              </button>
            </div>

            {/* Preset Cards */}
            <div className="space-y-1.5">
              <label className="block text-[11px] text-slate-400">
                Preset Skema Login ({catalog?.loginPresets.length || 5} Pilihan):
              </label>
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
                    className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                      active
                        ? 'bg-emerald-950/80 border-emerald-500 text-white'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span className="text-[10px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        {preset.badge}
                      </span>
                      {active && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                    </div>
                    <div className="text-xs font-bold leading-snug">{preset.name}</div>
                  </button>
                );
              })}
            </div>

            {/* Checkboxes for Auth Methods */}
            <div className="pt-1 space-y-1.5">
              <label className="block text-[11px] text-slate-400">
                Komponen Metode Login Aktif:
              </label>
              {AUTH_METHOD_OPTIONS.map((opt) => {
                const checked = blueprint.authSchema.authMethods.includes(opt.id);
                return (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2 text-xs text-slate-200 cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleAuthMethod(opt.id)}
                      className="rounded accent-emerald-500"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>

            {/* Illustration & Ornament Toggles */}
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <label className="block text-[11px] text-slate-400">
                Ilustrasi Panel Kiri Login:
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setBlueprint((prev) => ({
                      ...prev,
                      authSchema: { ...prev.authSchema, illustrationType: 'gedung-sate-asn' }
                    }))
                  }
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    blueprint.authSchema.illustrationType === 'gedung-sate-asn'
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  Gedung Sate & ASN
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setBlueprint((prev) => ({
                      ...prev,
                      authSchema: { ...prev.authSchema, illustrationType: 'landmark-jabar' }
                    }))
                  }
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                    blueprint.authSchema.illustrationType === 'landmark-jabar'
                      ? 'bg-emerald-950 border-emerald-500 text-emerald-300'
                      : 'bg-slate-950 border-slate-800 text-slate-400'
                  }`}
                >
                  34 Landmark Jabar
                </button>
              </div>

              {blueprint.authSchema.illustrationType === 'landmark-jabar' && (
                <select
                  value={blueprint.selectedLandmark}
                  onChange={(e) =>
                    setBlueprint((prev) => ({ ...prev, selectedLandmark: e.target.value }))
                  }
                  aria-label="Pilih Landmark Jawa Barat"
                  className="w-full px-2 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-slate-200"
                >
                  {(catalog?.landmarks || []).map((lm) => (
                    <option key={lm.id} value={lm.filename}>
                      {lm.title}
                    </option>
                  ))}
                </select>
              )}

              <div className="flex flex-col gap-1.5 pt-1">
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={blueprint.authSchema.showMegamendung}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        authSchema: { ...prev.authSchema, showMegamendung: e.target.checked }
                      }))
                    }
                    className="accent-emerald-500"
                  />
                  <span>Latar Motif Batik Megamendung Halus</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={blueprint.authSchema.showTriColorBar}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        authSchema: { ...prev.authSchema, showTriColorBar: e.target.checked }
                      }))
                    }
                    className="accent-emerald-500"
                  />
                  <span>Garis Aksen Atas 3 Warna Jabar</span>
                </label>
                <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={blueprint.authSchema.showBerakhlak}
                    onChange={(e) =>
                      setBlueprint((prev) => ({
                        ...prev,
                        authSchema: { ...prev.authSchema, showBerakhlak: e.target.checked }
                      }))
                    }
                    className="accent-emerald-500"
                  />
                  <span>Tampilkan Badge Resmi BerAKHLAK</span>
                </label>
              </div>
            </div>
          </div>

          {/* SECTION B: PALET BLOK WYSIWYG APLIKASI */}
          <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Tambah Blok WYSIWYG</span>
              </div>
              <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={blueprint.shape.showSidebar}
                  onChange={(e) =>
                    setBlueprint((prev) => ({
                      ...prev,
                      shape: { ...prev.shape, showSidebar: e.target.checked }
                    }))
                  }
                  className="accent-emerald-500"
                />
                <span>Sidebar Kiri</span>
              </label>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              {[
                { type: 'navbar', label: '+ Topbar / Search' },
                { type: 'hero', label: '+ Hero Banner Jabar' },
                { type: 'kpi', label: '+ Bento KPI Cards' },
                { type: 'table', label: '+ Tabel Data' },
                { type: 'chart', label: '+ Grafik Analitik' },
                { type: 'form', label: '+ Form Input' },
                { type: 'cards', label: '+ Katalog Modul' },
                { type: 'split-panel', label: '+ Split Detail' }
              ].map((btn) => (
                <button
                  key={btn.type}
                  type="button"
                  onClick={() => addBlock(btn.type as BlockType)}
                  className="py-1.5 px-2.5 rounded-lg bg-slate-950 hover:bg-emerald-950/80 border border-slate-800 hover:border-emerald-500/60 text-left text-[11px] font-bold text-slate-200 transition-colors cursor-pointer"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* CENTER PANEL (6 COLS): LIVE INTERACTIVE WYSIWYG CANVAS */}
        <main className="lg:col-span-6 bg-[#040D09] p-4 sm:p-6 overflow-y-auto max-h-[calc(100vh-110px)] flex flex-col items-center">
          {/* Canvas Contextual Tip Bar */}
          <div className="w-full max-w-[1160px] mb-3 flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-emerald-900/50 text-xs">
            <div className="flex items-center gap-2 text-emerald-300 font-semibold">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>
                {activeCanvasTab === 'login'
                  ? 'Kanvas WYSIWYG Login: Klik teks mana pun di kartu login untuk mengedit langsung, atau pilih preset di panel kiri.'
                  : activeCanvasTab === 'workspace'
                  ? 'Kanvas WYSIWYG Aplikasi: Klik blok untuk mengatur lebar (4/12, 6/12, 8/12, 12/12), urutan, atau teks.'
                  : 'Kontrak Desain Otomatis: File MASTER.md & tokens.css yang dibaca AI Agent saat membangun aplikasi Anda.'}
              </span>
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              Palet: <strong className="text-white">{blueprint.palette.productType}</strong>
            </div>
          </div>

          {/* LIVE RENDERED VIEWPORT FRAME */}
          <div
            className={`w-full ${viewportWidthClass} rounded-2xl overflow-hidden shadow-2xl border border-emerald-900/60 transition-all duration-300`}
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
              <div className="bg-slate-950 p-6 space-y-5 text-slate-200">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
                  <div>
                    <h2 className="text-base font-extrabold text-white">
                      Pratinjau Kontrak Desain (`design-system/MASTER.md` & `tokens.css`)
                    </h2>
                    <p className="text-xs text-slate-400">
                      Saat Anda klik &ldquo;Kunci Kontrak Desain ke Proyek&rdquo;, dokumen ini otomatis ditulis ke{' '}
                      <code className="text-emerald-400">
                        /workspace/{blueprint.targetProject}/design-system/MASTER.md
                      </code>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(contractPreview.masterMd);
                      setCopiedContract(true);
                      setTimeout(() => setCopiedContract(false), 2000);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>{copiedContract ? 'Tersalin!' : 'Salin MASTER.md'}</span>
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    1. MASTER.md (Kontrak Instruksi AI Agent)
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-200 overflow-x-auto max-h-[380px] whitespace-pre-wrap leading-relaxed">
                    {contractPreview.masterMd}
                  </pre>
                </div>

                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-sky-400">
                    2. tokens.css (Variabel CSS Siap Impor)
                  </div>
                  <pre className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-[11px] font-mono text-sky-200 overflow-x-auto max-h-[220px] whitespace-pre-wrap leading-relaxed">
                    {contractPreview.tokensCss}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </main>

        {/* RIGHT PANEL (3 COLS): TASTE INSPECTOR (194 PALETTES, 80 STYLES, SHAPE/RADIUS, 17 NALAR LIBRARIES) */}
        <aside className="lg:col-span-3 border-l border-emerald-950 bg-[#081A13] p-4 overflow-y-auto max-h-[calc(100vh-110px)] space-y-4">
          {/* Inspector Sub-Tabs */}
          <div className="grid grid-cols-4 gap-1 p-1 rounded-xl bg-slate-950 border border-emerald-900/60 text-[11px] font-bold">
            {[
              { id: 'palette', label: 'Warna (196)', icon: Palette },
              { id: 'shape', label: 'Bentuk & Font', icon: Sliders },
              { id: 'style', label: 'Gaya (80)', icon: Sparkles },
              { id: 'libraries', label: '17 Pustaka', icon: Layers }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setInspectorTab(tab.id as any)}
                  className={`py-1.5 px-1.5 rounded-lg flex flex-col items-center gap-1 transition-colors cursor-pointer ${
                    inspectorTab === tab.id
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* TAB 1: COLOR PALETTES (194+ PALETTES + LIVE HEX TUNER) */}
          {inspectorTab === 'palette' && (
            <div className="space-y-4">
              {/* Custom Hex Color Fine-Tuner */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-2.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                  Racik Warna Kustom (Live Hex)
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { key: 'primary', label: 'Primary (CTA)' },
                    { key: 'secondary', label: 'Secondary' },
                    { key: 'accent', label: 'Accent' },
                    { key: 'background', label: 'Background' },
                    { key: 'card', label: 'Card Surface' },
                    { key: 'muted', label: 'Panel Kiri / Muted' }
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-2 p-1.5 rounded-lg bg-slate-950 border border-slate-800"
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
                        className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                      />
                      <div className="truncate">
                        <div className="text-[10px] text-slate-400 truncate">{item.label}</div>
                        <div className="text-[11px] font-mono font-bold text-white">
                          {(blueprint.palette as any)[item.key]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Searchable 194+ Product Color Palettes */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                  <Search className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={paletteSearch}
                    onChange={(e) => setPaletteSearch(e.target.value)}
                    placeholder="Cari dari 196 palet warna (mis. Gov, Fintech, Emerald)..."
                    className="w-full bg-transparent text-xs text-white outline-none"
                  />
                </div>

                <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
                  {filteredPalettes.map((pal) => {
                    const active = blueprint.palette.id === pal.id;
                    return (
                      <button
                        key={pal.id}
                        type="button"
                        onClick={() => setBlueprint((prev) => ({ ...prev, palette: pal }))}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-950/80 border-emerald-400'
                            : 'bg-slate-900/60 border-slate-800/80 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold text-white truncate">
                            {pal.productType}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            {[pal.primary, pal.secondary, pal.accent, pal.muted, pal.card].map(
                              (hex, idx) => (
                                <span
                                  key={idx}
                                  className="w-3.5 h-3.5 rounded-full border border-white/20"
                                  style={{ backgroundColor: hex }}
                                />
                              )
                            )}
                          </div>
                        </div>
                        {pal.notes && (
                          <div className="text-[10px] text-slate-400 line-clamp-1">
                            {pal.notes}
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SHAPE, BORDER RADIUS, GLASS BLUR & TYPOGRAPHY (74 PAIRINGS) */}
          {inspectorTab === 'shape' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-3">
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400">
                  Dimensi Bentuk & Liquid Glass
                </div>

                {/* Border Radius Slider */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Kelengkungan Sudut (Radius)</span>
                    <span className="font-mono font-bold text-emerald-400">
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
                    className="w-full accent-emerald-500"
                  />
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>Tajam (0px)</span>
                    <span>Standar (12px)</span>
                    <span>Kapsul Lunak (24px+)</span>
                  </div>
                </div>

                {/* Liquid Glass Blur Slider */}
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">Liquid Glass Blur</span>
                    <span className="font-mono font-bold text-emerald-400">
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
                    className="w-full accent-emerald-500"
                  />
                </div>

                {/* Content Density Selector */}
                <div>
                  <label className="block text-xs text-slate-300 mb-1.5">
                    Kepadatan Tata Letak (Content Density)
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {[
                      { id: 'compact', label: 'Padat (B2B)' },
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
                        className={`py-1.5 px-2 rounded-lg text-[11px] font-bold border cursor-pointer ${
                          blueprint.shape.density === d.id
                            ? 'bg-emerald-600 border-emerald-400 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Typography Pairings (74 Pairings) */}
              <div className="p-3.5 rounded-xl bg-slate-900/70 border border-emerald-900/50 space-y-2.5">
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                  <Type className="w-3.5 h-3.5" />
                  <span>Pasangan Tipografi (74 Font Pairings)</span>
                </div>
                <div className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                  <Search className="w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={fontSearch}
                    onChange={(e) => setFontSearch(e.target.value)}
                    placeholder="Cari font (mis. Plus Jakarta, Inter, Poppins)..."
                    className="w-full bg-transparent text-xs text-white outline-none"
                  />
                </div>
                <div className="space-y-1.5 max-h-[280px] overflow-y-auto pr-1">
                  {filteredFonts.map((f) => {
                    const active = blueprint.typography.id === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setBlueprint((prev) => ({ ...prev, typography: f }))}
                        className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-950/80 border-emerald-400 text-white'
                            : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <div className="text-xs font-bold">{f.name}</div>
                        <div className="text-[11px] text-emerald-300/90 font-mono">
                          Heading: {f.headingFont} · Body: {f.bodyFont}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: 80 UI STYLES FROM UI-UX-PRO-MAX */}
          {inspectorTab === 'style' && (
            <div className="space-y-3">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
                <Search className="w-3.5 h-3.5 text-slate-400" />
                <input
                  type="text"
                  value={styleSearch}
                  onChange={(e) => setStyleSearch(e.target.value)}
                  placeholder="Cari dari 80 gaya UI (mis. Glass, Minimalism, Bento)..."
                  className="w-full bg-transparent text-xs text-white outline-none"
                />
              </div>
              <div className="space-y-2 max-h-[540px] overflow-y-auto pr-1">
                {filteredStyles.map((st) => {
                  const active = blueprint.style.id === st.id;
                  return (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setBlueprint((prev) => ({ ...prev, style: st }))}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                        active
                          ? 'bg-emerald-950/80 border-emerald-400 text-white'
                          : 'bg-slate-900/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="text-xs font-extrabold text-white">{st.name}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                          {st.type}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 line-clamp-2 mb-1">
                        {st.keywords}
                      </p>
                      <div className="text-[10px] text-emerald-300/80">
                        Cocok untuk: {st.bestFor}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 4: 17 NALAR STANDARD UI/GUI/UX LIBRARIES */}
          {inspectorTab === 'libraries' && (
            <div className="space-y-2.5 max-h-[580px] overflow-y-auto pr-1">
              <div className="text-xs font-bold text-emerald-300">
                Pilih Pustaka dari 17 Standar Resmi NALAR (`SOP-03`):
              </div>
              {(catalog?.nalarLibraries || []).map((lib) => {
                const selected = blueprint.selectedLibraries.includes(lib.id);
                return (
                  <label
                    key={lib.id}
                    className={`block p-2.5 rounded-xl border transition-all cursor-pointer ${
                      selected
                        ? 'bg-emerald-950/80 border-emerald-500 text-white'
                        : 'bg-slate-900/50 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <input
                        type="checkbox"
                        checked={selected}
                        onChange={() => toggleLibrary(lib.id)}
                        className="accent-emerald-500"
                      />
                      <span className="text-xs font-extrabold">{lib.name}</span>
                    </div>
                    <div className="text-[10px] text-emerald-300/80 font-semibold mb-1">
                      {lib.category}
                    </div>
                    <p className="text-[11px] text-slate-400 leading-snug">{lib.focus}</p>
                  </label>
                );
              })}
            </div>
          )}
        </aside>
      </div>

      {/* STUDIO GLOBAL FOOTER */}
      <EcosystemFooter
        appName="WANGUN"
        appVersion="v1.0.0"
        organizationText="NALAR UI Manager & WYSIWYG Design Blueprint Studio • wangun.bangkit.io"
        variant="dark"
      />
    </div>
  );
}
