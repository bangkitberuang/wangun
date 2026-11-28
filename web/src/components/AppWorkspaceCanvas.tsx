import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  Columns,
  Search,
  Bell,
  Filter,
  Download,
  Plus,
  BarChart3,
  FileText,
  Settings,
  Home,
  Users,
  Calendar,
  Check,
  Clock,
  ChevronDown,
  CheckCircle2
} from 'lucide-react';
import { BlueprintPayload, WysiwygBlock } from '../types';
import { WangunLogo } from './WangunLogo';
import { EcosystemFooter } from './EcosystemFooter';

interface AppWorkspaceCanvasProps {
  blueprint: BlueprintPayload;
  selectedBlockId: string | null;
  onSelectBlock: (id: string) => void;
  onUpdateBlock: (id: string, patch: Partial<WysiwygBlock>) => void;
  onMoveBlock: (id: string, dir: -1 | 1) => void;
  onDuplicateBlock: (id: string) => void;
  onDeleteBlock: (id: string) => void;
}

const COL_SPAN_CLASSES: Record<number, string> = {
  4: 'col-span-12 lg:col-span-4',
  6: 'col-span-12 lg:col-span-6',
  8: 'col-span-12 lg:col-span-8',
  12: 'col-span-12'
};

export function AppWorkspaceCanvas({
  blueprint,
  selectedBlockId,
  onSelectBlock,
  onUpdateBlock,
  onMoveBlock,
  onDuplicateBlock,
  onDeleteBlock
}: AppWorkspaceCanvasProps) {
  const [activeSidebarNav, setActiveSidebarNav] = useState(0);
  const [activeToolbarTab, setActiveToolbarTab] = useState(0);
  const [activeDateIdx, setActiveDateIdx] = useState(2);
  const [activeWorkspaceFilter, setActiveWorkspaceFilter] = useState('Semua');
  const [approvedIndices, setApprovedIndices] = useState<number[]>([]);
  const [tableFilterActive, setTableFilterActive] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [heroPromptText, setHeroPromptText] = useState('');
  const [formEntryName, setFormEntryName] = useState('Pembaruan Konfigurasi Layanan');
  const [formUnitName, setFormUnitName] = useState('Divisi Sistem Informasi');
  const [selectedDocId, setSelectedDocId] = useState('DOC-101');
  const [aiLoaderMode, setAiLoaderMode] = useState<'decode' | 'skeleton' | 'mcp-tool'>('decode');
  const [uxInteractionState, setUxInteractionState] = useState<'loading' | 'empty' | 'error' | 'success'>('loading');
  const [wonDealIndices, setWonDealIndices] = useState<number[]>([]);
  const [selectedStressCell, setSelectedStressCell] = useState<string>('+150 bps / -10%');
  const [canvasFeedback, setCanvasFeedback] = useState<string | null>(null);

  const { palette, shape, typography, blocks, brandAssets } = blueprint;
  const isDark = shape.themeMode === 'dark';

  const cardRadius = `${shape.borderRadius}px`;
  const controlRadius = `${Math.max(6, Math.round(shape.borderRadius * 0.6))}px`;

  const densityPadding =
    shape.density === 'compact' ? 'p-4' : shape.density === 'spacious' ? 'p-7' : 'p-5';

  const pageBg = isDark ? '#0B111E' : palette.background || '#F4F7FA';
  const cardBg = isDark ? '#111827' : palette.card || '#FFFFFF';
  const mutedBg = isDark ? '#1E293B' : palette.muted || '#EAF5F6';
  const textMain = isDark ? '#F8FAFC' : palette.foreground || '#0F172A';
  const textSub = isDark ? '#94A3B8' : palette.mutedForeground || '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.16)' : palette.border || '#E2E8F0';

  const enabledBlocks = blocks.filter((b) => b.enabled !== false);
  const customLogo = brandAssets?.logoDataUrl;
  const customFavicon = brandAssets?.faviconDataUrl || customLogo;
  const customBanner = brandAssets?.bannerDataUrl;

  const showToast = (msg: string) => {
    setCanvasFeedback(msg);
    setTimeout(() => {
      setCanvasFeedback((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  const cycleColSpan = (current: 4 | 6 | 8 | 12): 4 | 6 | 8 | 12 => {
    const order: Array<4 | 6 | 8 | 12> = [4, 6, 8, 12];
    const idx = order.indexOf(current);
    return order[(idx + 1) % order.length];
  };

  const toggleApproveItem = (idx: number, title: string) => {
    setApprovedIndices((prev) => {
      const exists = prev.includes(idx);
      const next = exists ? prev.filter((i) => i !== idx) : [...prev, idx];
      showToast(exists ? `Status dikembalikan: ${title}` : `Disetujui: ${title}`);
      return next;
    });
  };

  const splitDocs = [
    {
      id: 'DOC-101',
      title: 'Dokumen Spesifikasi Teknis',
      status: 'Terverifikasi',
      summary: 'Pratinjau metadata dokumen spesifikasi teknis dan riwayat persetujuan langsung di satu layar.'
    },
    {
      id: 'DOC-102',
      title: 'Berita Acara Verifikasi',
      status: 'Disetujui',
      summary: 'Catatan pemeriksaan kelayakan layanan dan daftar tanda tangan elektronik pejabat terkait.'
    },
    {
      id: 'DOC-103',
      title: 'Lampiran Konfigurasi SSO',
      status: 'Aktif',
      summary: 'Parameter integrasi OpenID Connect (OIDC), endpoint callback, dan kebijakan Zero-Trust 2FA.'
    }
  ];
  const currentDoc = splitDocs.find((d) => d.id === selectedDocId) || splitDocs[0];

  return (
    <div
      className="w-full min-h-[650px] flex flex-col justify-between transition-colors duration-200"
      style={{
        backgroundColor: pageBg,
        color: textMain,
        fontFamily: `'${typography.bodyFont || 'Inter'}', sans-serif`
      }}
    >
      {/* Browser Tab & Favicon Live Preview Strip */}
      <div
        className={`w-full h-9 px-3 flex items-center justify-between border-b text-[11px] select-none ${
          isDark
            ? 'bg-slate-900/90 border-slate-800 text-slate-300'
            : 'bg-zinc-100/90 border-zinc-200/90 text-zinc-600'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-300 dark:bg-slate-700" />
          </div>
          <div
            className={`inline-flex items-center gap-2 px-3 py-1 rounded-t-md border-t border-x text-[11px] font-medium ${
              isDark
                ? 'bg-slate-950 border-slate-800 text-slate-200'
                : 'bg-white border-zinc-200 text-zinc-800'
            }`}
          >
            {customFavicon ? (
              <img
                src={customFavicon}
                alt="Favicon Preview"
                className="w-3.5 h-3.5 object-contain rounded-2xs shrink-0"
              />
            ) : (
              <WangunLogo size={14} />
            )}
            <span className="truncate max-w-[220px]">{blueprint.projectName} — Workspace</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {canvasFeedback && (
            <span
              className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded text-[10px]"
              style={{ backgroundColor: palette.primary, color: palette.onPrimary }}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>{canvasFeedback}</span>
            </span>
          )}
          <span className="font-mono text-[10px] opacity-75">
            {brandAssets?.faviconName ? `Favicon: ${brandAssets.faviconName}` : 'Favicon 16×16 Preview'}
          </span>
        </div>
      </div>

      {blueprint.authSchema.showTopAccentBar && (
        <div
          className="w-full h-1"
          style={{
            background: `linear-gradient(90deg, ${palette.primary} 0%, ${palette.accent} 52%, ${palette.secondary} 100%)`
          }}
        />
      )}

      <div className="flex-1 flex">
        {/* Optional Sidebar */}
        {shape.showSidebar && (
          <aside
            className="hidden md:flex w-52 shrink-0 flex-col justify-between border-r p-4 select-none"
            style={{
              backgroundColor: cardBg,
              borderColor: borderCol
            }}
          >
            <div>
              <div
                className="flex items-center gap-2.5 px-2 pb-4 mb-3 border-b"
                style={{ borderColor: borderCol }}
              >
                {customLogo ? (
                  <img
                    src={customLogo}
                    alt={`${blueprint.projectName} Logo`}
                    className="w-6 h-6 object-contain rounded-xs shrink-0"
                  />
                ) : (
                  <WangunLogo size={24} />
                )}
                <div className="truncate">
                  <div
                    className="text-xs font-bold tracking-tight truncate"
                    style={{
                      fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                    }}
                  >
                    {blueprint.projectName}
                  </div>
                  <div className="text-[10px]" style={{ color: textSub }}>
                    Workspace
                  </div>
                </div>
              </div>

              <nav className="space-y-0.5 text-xs font-medium">
                {[
                  { icon: Home, label: 'Ringkasan' },
                  { icon: FileText, label: 'Dokumen & Data' },
                  { icon: BarChart3, label: 'Laporan Analitik' },
                  { icon: Users, label: 'Pengguna & Peran' },
                  { icon: Settings, label: 'Pengaturan' }
                ].map((item, i) => {
                  const Icon = item.icon;
                  const isActive = activeSidebarNav === i;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setActiveSidebarNav(i);
                        showToast(`Navigasi aktif: ${item.label}`);
                      }}
                      className="w-full flex items-center gap-2.5 px-2.5 py-2 transition-colors text-left cursor-pointer"
                      style={{
                        borderRadius: controlRadius,
                        backgroundColor: isActive ? palette.primary : 'transparent',
                        color: isActive ? palette.onPrimary : textSub
                      }}
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="pt-3 border-t text-[11px]" style={{ borderColor: borderCol, color: textSub }}>
              <div className="font-semibold" style={{ color: textMain }}>
                Stack: {blueprint.stack}
              </div>
              <div>{blueprint.selectedLibraries.length} pustaka dipilih</div>
            </div>
          </aside>
        )}

        {/* 12-Column WYSIWYG Block Grid */}
        <div className="flex-1 p-5 sm:p-6">
          {customBanner && !enabledBlocks.some((b) => b.type === 'hero') && (
            <div
              className="mb-4 overflow-hidden border relative h-36 flex items-end p-4"
              style={{ borderRadius: cardRadius, borderColor: borderCol }}
            >
              <img
                src={customBanner}
                alt="Banner Aplikasi"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
              <div className="relative z-10 text-white">
                <div className="text-sm font-bold">{blueprint.projectName}</div>
                <div className="text-xs text-white/80">{blueprint.projectSubtitle}</div>
              </div>
            </div>
          )}

          <div className="grid grid-cols-12 gap-4">
            {enabledBlocks.map((block, index) => {
              const isSelected = selectedBlockId === block.id;
              return (
                <div
                  key={block.id}
                  onClick={() => onSelectBlock(block.id)}
                  className={`${
                    COL_SPAN_CLASSES[block.colSpan] || 'col-span-12'
                  } group relative border transition-all duration-150 cursor-pointer ${densityPadding}`}
                  style={{
                    borderRadius: cardRadius,
                    backgroundColor: cardBg,
                    borderColor: isSelected ? palette.primary : borderCol,
                    boxShadow: isSelected
                      ? `0 0 0 1.5px ${palette.primary}`
                      : '0 1px 3px 0 rgba(15, 23, 42, 0.03)'
                  }}
                >
                  {/* Quiet Studio Action Bar on Selected/Hovered Block */}
                  <div
                    className={`absolute -top-2.5 right-3 z-20 flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-medium bg-zinc-900 text-zinc-100 shadow-sm transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="text-zinc-400 mr-1">
                      {block.variant && block.variant !== 'default'
                        ? `${block.variant} · ${block.colSpan}/12`
                        : `${block.type} · ${block.colSpan}/12`}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateBlock(block.id, { colSpan: cycleColSpan(block.colSpan) })
                      }
                      title="Ubah lebar kolom (4/12, 6/12, 8/12, 12/12)"
                      className="p-0.5 hover:bg-zinc-700 rounded cursor-pointer"
                    >
                      <Columns className="w-3 h-3" />
                    </button>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => onMoveBlock(block.id, -1)}
                        title="Geser ke atas"
                        className="p-0.5 hover:bg-zinc-700 rounded cursor-pointer"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                    )}
                    {index < enabledBlocks.length - 1 && (
                      <button
                        type="button"
                        onClick={() => onMoveBlock(block.id, 1)}
                        title="Geser ke bawah"
                        className="p-0.5 hover:bg-zinc-700 rounded cursor-pointer"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDuplicateBlock(block.id)}
                      title="Duplikat"
                      className="p-0.5 hover:bg-zinc-700 rounded cursor-pointer"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteBlock(block.id)}
                      title="Hapus"
                      className="p-0.5 hover:bg-red-600 rounded cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  {/* 1. NAVBAR VARIANTS */}
                  {block.type === 'navbar' && block.variant === 'glass-toolbar' && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2">
                        <span
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-xs font-bold outline-none"
                        >
                          {block.title}
                        </span>
                      </div>
                      <div
                        className="inline-flex items-center gap-1 p-1 rounded-full border shadow-sm"
                        style={{
                          backgroundColor: mutedBg,
                          borderColor: borderCol,
                          backdropFilter: `blur(${shape.glassBlur}px)`
                        }}
                      >
                        {['Ikhtisar', 'Jadwal', 'Moderasi', 'Analitik'].map((item, idx) => (
                          <button
                            key={item}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveToolbarTab(idx);
                              showToast(`Tab toolbar aktif: ${item}`);
                            }}
                            className="px-3.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer"
                            style={{
                              backgroundColor:
                                activeToolbarTab === idx ? palette.primary : 'transparent',
                              color: activeToolbarTab === idx ? palette.onPrimary : textSub
                            }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          showToast('Modal Aksi Cepat dibuka');
                        }}
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                        style={{
                          backgroundColor: palette.primary,
                          color: palette.onPrimary
                        }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Aksi Cepat</span>
                      </button>
                    </div>
                  )}

                  {block.type === 'navbar' && block.variant === 'dropdown-navigation' && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-5">
                        <span className="text-sm font-bold">{block.title}</span>
                        <div className="flex items-center gap-3 text-xs font-medium" style={{ color: textSub }}>
                          {['Produk & Modul', 'Alur Kerja', 'Dokumentasi'].map((menu, mIdx) => (
                            <button
                              key={menu}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveToolbarTab(mIdx);
                                showToast(`Submenu dipilih: ${menu}`);
                              }}
                              className="inline-flex items-center gap-1 cursor-pointer"
                              style={{
                                color: activeToolbarTab === mIdx ? palette.primary : textSub,
                                fontWeight: activeToolbarTab === mIdx ? 700 : 500
                              }}
                            >
                              <span>{menu}</span>
                              {mIdx < 2 && <ChevronDown className="w-3.5 h-3.5" />}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div
                          className="flex items-center gap-2 px-3 py-1 text-xs border"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          <Search className="w-3.5 h-3.5" style={{ color: textSub }} />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Cari menu..."
                            className="bg-transparent outline-none w-28 text-xs"
                            style={{ color: textMain }}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {block.type === 'navbar' &&
                    block.variant !== 'glass-toolbar' &&
                    block.variant !== 'dropdown-navigation' && (
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          {customLogo && !shape.showSidebar && (
                            <img
                              src={customLogo}
                              alt="Logo"
                              className="w-7 h-7 object-contain rounded-xs"
                            />
                          )}
                          <div>
                            <h3
                              contentEditable
                              suppressContentEditableWarning
                              onBlur={(e) =>
                                onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                              }
                              className="text-sm sm:text-base font-bold tracking-tight outline-none"
                              style={{
                                fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                              }}
                            >
                              {block.title}
                            </h3>
                            <p
                              contentEditable
                              suppressContentEditableWarning
                              onBlur={(e) =>
                                onUpdateBlock(block.id, {
                                  subtitle: e.currentTarget.textContent || ''
                                })
                              }
                              className="text-xs outline-none"
                              style={{ color: textSub }}
                            >
                              {block.subtitle}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <div
                            className="flex items-center gap-2 px-3 py-1.5 text-xs border"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                              borderColor: borderCol
                            }}
                          >
                            <Search className="w-3.5 h-3.5" style={{ color: textSub }} />
                            <input
                              type="text"
                              value={searchQuery}
                              onChange={(e) => setSearchQuery(e.target.value)}
                              placeholder="Cari data..."
                              className="bg-transparent outline-none w-28 text-xs"
                              style={{ color: textMain }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              showToast('Panel notifikasi: Tidak ada peringatan baru');
                            }}
                            className="p-1.5 border cursor-pointer"
                            style={{ borderRadius: controlRadius, borderColor: borderCol }}
                            aria-label="Notifikasi"
                          >
                            <Bell className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              showToast('Form entri baru dibuka');
                            }}
                            className="px-3 py-1.5 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: palette.primary,
                              color: palette.onPrimary
                            }}
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Tambah Baru</span>
                          </button>
                        </div>
                      </div>
                    )}

                  {/* 2. HERO VARIANTS */}
                  {block.type === 'hero' && block.variant === 'ai-app-builder-hero' && (
                    <div className="space-y-3">
                      <div className="max-w-xl">
                        <h2
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-lg sm:text-xl font-extrabold tracking-tight mb-1 outline-none"
                        >
                          {block.title}
                        </h2>
                        <p
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { subtitle: e.currentTarget.textContent || '' })
                          }
                          className="text-xs sm:text-sm outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                      </div>
                      <div
                        className="p-2.5 border flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5"
                        style={{
                          borderRadius: controlRadius,
                          backgroundColor: mutedBg,
                          borderColor: borderCol
                        }}
                      >
                        <input
                          type="text"
                          value={heroPromptText}
                          onChange={(e) => setHeroPromptText(e.target.value)}
                          placeholder="Ketik perintah atau instruksi modul yang ingin dijalankan..."
                          className="flex-1 bg-transparent text-xs font-medium px-2 py-1 outline-none"
                          style={{ color: textMain }}
                        />
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast(
                              heroPromptText
                                ? `Menjalankan instruksi: ${heroPromptText}`
                                : 'Instruksi komposer dijalankan'
                            );
                          }}
                          className="px-4 py-1.5 text-xs font-semibold shrink-0 cursor-pointer"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: palette.primary,
                            color: palette.onPrimary
                          }}
                        >
                          Jalankan
                        </button>
                      </div>
                    </div>
                  )}

                  {block.type === 'hero' && block.variant === 'treasury-fintech-hero' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-7 space-y-2">
                        <span
                          className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                          style={{ backgroundColor: mutedBg, color: palette.primary }}
                        >
                          Treasury & Operational Overview (@kedhareswer)
                        </span>
                        <h2
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-lg sm:text-xl font-extrabold tracking-tight outline-none"
                          style={{
                            fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                          }}
                        >
                          {block.title}
                        </h2>
                        <p
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { subtitle: e.currentTarget.textContent || '' })
                          }
                          className="text-xs leading-relaxed outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                        <div className="pt-1 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              showToast('Panel Alokasi Anggaran dibuka');
                            }}
                            className="px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: palette.primary,
                              color: palette.onPrimary
                            }}
                          >
                            Alokasi Anggaran
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              showToast('Rekapitulasi anggaran diunduh');
                            }}
                            className="px-3.5 py-1.5 text-xs font-medium border cursor-pointer"
                            style={{ borderRadius: controlRadius, borderColor: borderCol }}
                          >
                            Unduh Rekap
                          </button>
                        </div>
                      </div>
                      <div
                        className="md:col-span-5 p-4 border space-y-2"
                        style={{
                          borderRadius: controlRadius,
                          backgroundColor: mutedBg,
                          borderColor: borderCol
                        }}
                      >
                        <div className="flex items-center justify-between text-[11px]">
                          <span style={{ color: textSub }}>Realisasi Anggaran Aktif</span>
                          <span
                            className="font-bold px-1.5 py-0.5 rounded text-[10px]"
                            style={{ backgroundColor: cardBg, color: palette.secondary }}
                          >
                            Terkendali
                          </span>
                        </div>
                        <div className="text-lg font-extrabold tracking-tight" style={{ color: textMain }}>
                          Rp 1,42 Miliar
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: '78%', backgroundColor: palette.primary }}
                          />
                        </div>
                        <div className="text-[10px]" style={{ color: textSub }}>
                          78% terserap dari pagu triwulan berjalan (Data Ilustratif)
                        </div>
                      </div>
                    </div>
                  )}

                  {block.type === 'hero' &&
                    block.variant !== 'ai-app-builder-hero' &&
                    block.variant !== 'treasury-fintech-hero' && (
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                        <div className={`${customBanner ? 'md:col-span-7' : 'md:col-span-8'} space-y-1.5`}>
                          <h2
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) =>
                              onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                            }
                            className="text-lg sm:text-xl font-bold tracking-tight outline-none"
                            style={{
                              fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                            }}
                          >
                            {block.title}
                          </h2>
                          <p
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) =>
                              onUpdateBlock(block.id, {
                                subtitle: e.currentTarget.textContent || ''
                              })
                            }
                            className="text-xs sm:text-sm leading-relaxed outline-none"
                            style={{ color: textSub }}
                          >
                            {block.subtitle}
                          </p>
                          <div className="pt-2 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                showToast(`Aksi utama dijalankan pada: ${block.title}`);
                              }}
                              className="px-3.5 py-2 text-xs font-semibold cursor-pointer"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor: palette.primary,
                                color: palette.onPrimary
                              }}
                            >
                              Aksi Utama
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                showToast('Membuka dokumentasi modul');
                              }}
                              className="px-3.5 py-2 text-xs font-medium border cursor-pointer"
                              style={{
                                borderRadius: controlRadius,
                                borderColor: borderCol
                              }}
                            >
                              Dokumentasi
                            </button>
                          </div>
                        </div>
                        {customBanner && (
                          <div className="md:col-span-5">
                            <div
                              className="h-32 w-full overflow-hidden border"
                              style={{ borderRadius: controlRadius, borderColor: borderCol }}
                            >
                              <img
                                src={customBanner}
                                alt="Banner Hero"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                  {/* 3. KPI VARIANTS */}
                  {block.type === 'kpi' && block.variant === 'glassy-dashboard' && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-xs font-bold">{block.title}</h4>
                        <span className="text-[11px]" style={{ color: textSub }}>
                          Glassy Dashboard (@automateflows)
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { label: 'Kapasitas Layanan', val: '86%', bar: 86, col: palette.primary },
                          { label: 'Penyelesaian Antrean', val: '94%', bar: 94, col: palette.secondary },
                          { label: 'Kepatuhan Standar', val: '100%', bar: 100, col: palette.accent }
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 border"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: mutedBg,
                              borderColor: borderCol
                            }}
                          >
                            <div className="flex items-center justify-between text-xs mb-1">
                              <span style={{ color: textSub }}>{item.label}</span>
                              <span className="font-bold" style={{ color: textMain }}>
                                {item.val}
                              </span>
                            </div>
                            <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden mt-2">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${item.bar}%`, backgroundColor: item.col }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'kpi' && block.variant === 'oversight-revenue-token-pulse' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Oversight Supply .tsx — Usage Meters & AI Token Pulse (@oversightstudio)
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast('Metrik Oversight Supply diperbarui (Real-time Telemetry)');
                          }}
                          className="px-2.5 py-1 text-[11px] font-semibold border cursor-pointer"
                          style={{ borderRadius: controlRadius, borderColor: borderCol, color: palette.primary }}
                        >
                          Sinkronkan Telemetry
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          {
                            title: 'AI Token Throughput',
                            metric: '1,84M / 2,5M tok',
                            pct: 74,
                            sub: 'Latency p95: 182ms · Cache Hit 68%',
                            col: palette.primary
                          },
                          {
                            title: 'Operational Pulse',
                            metric: '99,94% Uptime',
                            pct: 99,
                            sub: '286 eksekusi aktif hari ini',
                            col: palette.secondary
                          },
                          {
                            title: 'Cost & Quota Guard',
                            metric: 'Hemat 36,2%',
                            pct: 64,
                            sub: 'Turnpack & Context Caching aktif',
                            col: palette.accent
                          }
                        ].map((m, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 border space-y-2"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: mutedBg,
                              borderColor: borderCol
                            }}
                          >
                            <div className="flex items-center justify-between text-[11px]">
                              <span style={{ color: textSub }}>{m.title}</span>
                              <span className="font-mono font-bold" style={{ color: m.col }}>
                                {m.pct}%
                              </span>
                            </div>
                            <div className="text-sm font-extrabold tracking-tight">{m.metric}</div>
                            <div className="w-full h-1.5 rounded-full bg-black/10 overflow-hidden">
                              <div
                                className="h-full rounded-full"
                                style={{ width: `${m.pct}%`, backgroundColor: m.col }}
                              />
                            </div>
                            <div className="text-[10px]" style={{ color: textSub }}>
                              {m.sub}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'kpi' &&
                    block.variant !== 'glassy-dashboard' &&
                    block.variant !== 'oversight-revenue-token-pulse' && (
                    <div>
                      <div
                        className="flex items-center justify-between pb-3 mb-3 border-b"
                        style={{ borderColor: borderCol }}
                      >
                        <h4
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-xs font-semibold outline-none"
                        >
                          {block.title}
                        </h4>
                        <span className="text-[11px]" style={{ color: textSub }}>
                          Data Ilustratif
                        </span>
                      </div>
                      <div
                        className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x"
                        style={{ borderColor: borderCol }}
                      >
                        {[
                          {
                            label: 'Total Dokumen Aktif',
                            val: '128',
                            note: 'Periode berjalan',
                            color: textMain
                          },
                          {
                            label: 'Unit Terintegrasi',
                            val: '27',
                            note: 'Sinkronisasi otomatis',
                            color: palette.primary
                          },
                          {
                            label: 'Status Autentikasi',
                            val: 'SSO Aktif',
                            note: 'Zero-Trust OIDC',
                            color: palette.secondary
                          }
                        ].map((kpi, idx) => (
                          <div
                            key={idx}
                            className={`${idx > 0 ? 'sm:pl-5 pt-3 sm:pt-0' : ''} ${
                              idx < 2 ? 'sm:pr-5 pb-3 sm:pb-0' : ''
                            }`}
                          >
                            <div className="text-[11px] mb-1" style={{ color: textSub }}>
                              {kpi.label}
                            </div>
                            <div
                              className="text-lg font-bold tracking-tight"
                              style={{ color: kpi.color }}
                            >
                              {kpi.val}
                            </div>
                            <div className="text-[11px] mt-0.5" style={{ color: textSub }}>
                              {kpi.note}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 4. TABLE & WORKSPACE VARIANTS */}
                  {block.type === 'table' && block.variant === 'schedule-approval-queue' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Antrean Persetujuan & Penjadwalan (@_code_and_chill_)
                          </p>
                        </div>
                        <span
                          className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                          style={{ backgroundColor: mutedBg, color: palette.secondary }}
                        >
                          {2 - approvedIndices.length} Menunggu Persetujuan
                        </span>
                      </div>
                      <div className="space-y-2">
                        {[
                          {
                            title: 'Rilis Pembaruan Modul Layanan Publik',
                            time: 'Jadwal: Hari ini, 16:00 WIB'
                          },
                          {
                            title: 'Sinkronisasi Data Laporan Bulanan',
                            time: 'Jadwal: Besok, 09:00 WIB'
                          }
                        ].map((item, idx) => {
                          const isApproved = approvedIndices.includes(idx);
                          return (
                            <div
                              key={idx}
                              className="p-3 border flex flex-wrap items-center justify-between gap-2"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor: mutedBg,
                                borderColor: borderCol
                              }}
                            >
                              <div>
                                <div className="text-xs font-bold">{item.title}</div>
                                <div
                                  className="flex items-center gap-2 text-[11px] mt-0.5"
                                  style={{ color: textSub }}
                                >
                                  <Clock className="w-3 h-3" />
                                  <span>{item.time}</span>
                                  <span>•</span>
                                  <span
                                    className={`font-medium ${
                                      isApproved ? 'text-emerald-600' : 'text-amber-600'
                                    }`}
                                  >
                                    {isApproved ? 'Approved' : 'Awaiting approval'}
                                  </span>
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleApproveItem(idx, item.title);
                                }}
                                className="px-3 py-1.5 rounded-md text-xs font-semibold text-white flex items-center gap-1 cursor-pointer transition-colors"
                                style={{
                                  backgroundColor: isApproved ? palette.primary : '#059669'
                                }}
                              >
                                <Check className="w-3.5 h-3.5" />
                                <span>{isApproved ? 'Approved' : 'Approve'}</span>
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {block.type === 'table' && block.variant === 'coma-marketing-workspace' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            All-in-One Workspace Board (@adiyashal)
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {['Semua', 'Campaign & Launch', 'Operasional', 'Laporan'].map((cat) => (
                            <button
                              key={cat}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveWorkspaceFilter(cat);
                              }}
                              className="px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer"
                              style={{
                                backgroundColor:
                                  activeWorkspaceFilter === cat ? palette.primary : 'transparent',
                                color:
                                  activeWorkspaceFilter === cat ? palette.onPrimary : textSub,
                                borderColor: borderCol
                              }}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          { tag: 'Campaign & Launch', title: 'Peluncuran Portal SSO', prog: 'Berjalan' },
                          { tag: 'Operasional', title: 'Audit Aksesibilitas UI', prog: 'Review' },
                          { tag: 'Laporan', title: 'Rekapitulasi Kinerja Q4', prog: 'Selesai' }
                        ]
                          .filter(
                            (c) =>
                              activeWorkspaceFilter === 'Semua' || c.tag === activeWorkspaceFilter
                          )
                          .map((card, idx) => (
                            <div
                              key={idx}
                              className="p-3 border space-y-1.5"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor: mutedBg,
                                borderColor: borderCol
                              }}
                            >
                              <span
                                className="text-[10px] font-semibold px-2 py-0.5 rounded"
                                style={{ backgroundColor: cardBg, color: palette.primary }}
                              >
                                {card.tag}
                              </span>
                              <div className="text-xs font-bold">{card.title}</div>
                              <div className="text-[11px]" style={{ color: textSub }}>
                                Status: {card.prog}
                              </div>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'table' && block.variant === 'sylva-smoked-kanban' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Sylva CRM Smoked Forest Glass — Deal Board & Next Best Move (@_code_and_chill_)
                          </p>
                        </div>
                        {wonDealIndices.length > 0 && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setWonDealIndices([]);
                              showToast('Undo berhasil: Status proposal dikembalikan ke Quote Review');
                            }}
                            className="px-2.5 py-1 text-[11px] font-semibold border cursor-pointer"
                            style={{ borderRadius: controlRadius, borderColor: borderCol, color: palette.primary }}
                          >
                            Undo Perubahan ({wonDealIndices.length})
                          </button>
                        )}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          {
                            name: 'Integrasi SSO Lintas OPD',
                            value: 'Prioritas Tinggi',
                            nextMove: 'NEXT BEST MOVE: Konfirmasi endpoint OIDC callback'
                          },
                          {
                            name: 'Migrasi Portal Layanan Publik',
                            value: 'Tahap Finalisasi',
                            nextMove: 'NEXT BEST MOVE: Verifikasi sertifikat & uji beban'
                          },
                          {
                            name: 'Otomasi Pelaporan Triwulan',
                            value: 'Siap Rilis',
                            nextMove: 'NEXT BEST MOVE: Setujui jadwal rilis produksi'
                          }
                        ].map((deal, idx) => {
                          const isWon = wonDealIndices.includes(idx);
                          return (
                            <div
                              key={idx}
                              className="p-3.5 border flex flex-col justify-between gap-2.5"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor: mutedBg,
                                borderColor: isWon ? palette.primary : borderCol,
                                boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.22)'
                              }}
                            >
                              <div className="space-y-1">
                                <div className="flex items-center justify-between text-[10px]">
                                  <span
                                    className="font-bold px-2 py-0.5 rounded"
                                    style={{
                                      backgroundColor: cardBg,
                                      color: isWon ? '#15803D' : palette.primary
                                    }}
                                  >
                                    {isWon ? 'DEAL WON / AKTIF' : deal.value}
                                  </span>
                                  <span className="font-mono" style={{ color: textSub }}>
                                    #{idx + 101}
                                  </span>
                                </div>
                                <div className="text-xs font-bold pt-0.5">{deal.name}</div>
                                <div className="text-[11px] leading-snug" style={{ color: textSub }}>
                                  {deal.nextMove}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setWonDealIndices((prev) =>
                                    prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
                                  );
                                  showToast(
                                    isWon
                                      ? `Status dikembalikan: ${deal.name}`
                                      : `Quote Accepted → Deal Won: ${deal.name}`
                                  );
                                }}
                                className="w-full py-1.5 text-[11px] font-semibold cursor-pointer transition-colors"
                                style={{
                                  borderRadius: controlRadius,
                                  backgroundColor: isWon ? cardBg : palette.primary,
                                  color: isWon ? textMain : palette.onPrimary,
                                  border: isWon ? `1px solid ${borderCol}` : 'none'
                                }}
                              >
                                {isWon ? 'Batalkan Status Won' : 'Quote Accepted → Deal Won'}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {block.type === 'table' &&
                    block.variant !== 'schedule-approval-queue' &&
                    block.variant !== 'coma-marketing-workspace' &&
                    block.variant !== 'sylva-smoked-kanban' && (
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div>
                            <h4
                              contentEditable
                              suppressContentEditableWarning
                              onBlur={(e) =>
                                onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                              }
                              className="text-xs sm:text-sm font-bold outline-none"
                            >
                              {block.title}
                            </h4>
                            <p className="text-[11px]" style={{ color: textSub }}>
                              {block.subtitle}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setTableFilterActive(!tableFilterActive);
                                showToast(
                                  !tableFilterActive
                                    ? 'Filter tabel aktif: Hanya status Aktif & Terverifikasi'
                                    : 'Filter tabel direset'
                                );
                              }}
                              className="px-2.5 py-1 text-[11px] font-medium border flex items-center gap-1 cursor-pointer"
                              style={{
                                borderRadius: controlRadius,
                                borderColor: tableFilterActive ? palette.primary : borderCol,
                                backgroundColor: tableFilterActive ? mutedBg : 'transparent'
                              }}
                            >
                              <Filter className="w-3 h-3" />
                              <span>{tableFilterActive ? 'Filter Aktif' : 'Filter'}</span>
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                showToast('Data tabel diekspor ke CSV');
                              }}
                              className="px-2.5 py-1 text-[11px] font-medium border flex items-center gap-1 cursor-pointer"
                              style={{ borderRadius: controlRadius, borderColor: borderCol }}
                            >
                              <Download className="w-3 h-3" />
                              <span>Ekspor</span>
                            </button>
                          </div>
                        </div>
                        <div
                          className="overflow-x-auto border"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          <table className="w-full text-left text-xs">
                            <thead style={{ backgroundColor: mutedBg }}>
                              <tr>
                                <th className="py-2 px-3 font-semibold">ID</th>
                                <th className="py-2 px-3 font-semibold">Nama Modul</th>
                                <th className="py-2 px-3 font-semibold">Kategori</th>
                                <th className="py-2 px-3 font-semibold">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y" style={{ borderColor: borderCol }}>
                              {[
                                {
                                  code: 'MOD-01',
                                  name: 'Autentikasi Single Sign-On',
                                  unit: 'Keamanan',
                                  status: 'Aktif'
                                },
                                {
                                  code: 'MOD-02',
                                  name: 'Manajemen Dokumen & Arsip',
                                  unit: 'Operasional',
                                  status: 'Terverifikasi'
                                },
                                {
                                  code: 'MOD-03',
                                  name: 'Pelaporan & Ekspor Data',
                                  unit: 'Analitik',
                                  status: 'Siap'
                                }
                              ]
                                .filter((row) => !tableFilterActive || row.status !== 'Siap')
                                .filter(
                                  (row) =>
                                    !searchQuery ||
                                    row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                                    row.unit.toLowerCase().includes(searchQuery.toLowerCase())
                                )
                                .map((row, rIdx) => (
                                  <tr key={rIdx}>
                                    <td className="py-2 px-3 font-mono text-[11px]">{row.code}</td>
                                    <td className="py-2 px-3 font-medium">{row.name}</td>
                                    <td className="py-2 px-3" style={{ color: textSub }}>
                                      {row.unit}
                                    </td>
                                    <td className="py-2 px-3">
                                      <span
                                        className="px-2 py-0.5 rounded text-[10px] font-semibold"
                                        style={{
                                          backgroundColor: mutedBg,
                                          color: palette.secondary
                                        }}
                                      >
                                        {row.status}
                                      </span>
                                    </td>
                                  </tr>
                                ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                  {/* 5. CHART VARIANTS */}
                  {block.type === 'chart' && block.variant === 'peak-chart' && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Peak Chart Glowing Curve (@louisstudios · 21st.dev)
                          </p>
                        </div>
                        <span
                          className="text-xs font-extrabold px-2 py-0.5 rounded"
                          style={{ backgroundColor: mutedBg, color: palette.primary }}
                        >
                          Peak: 94.2
                        </span>
                      </div>
                      <div className="w-full h-32 pt-2">
                        <svg viewBox="0 0 320 100" className="w-full h-full overflow-visible">
                          <defs>
                            <linearGradient id={`peak-grad-${block.id}`} x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor={palette.primary} stopOpacity="0.32" />
                              <stop offset="100%" stopColor={palette.primary} stopOpacity="0.0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M 10 78 C 50 72, 75 40, 115 48 C 155 56, 185 16, 225 22 C 260 28, 285 14, 310 18 L 310 95 L 10 95 Z"
                            fill={`url(#peak-grad-${block.id})`}
                          />
                          <path
                            d="M 10 78 C 50 72, 75 40, 115 48 C 155 56, 185 16, 225 22 C 260 28, 285 14, 310 18"
                            fill="none"
                            stroke={palette.primary}
                            strokeWidth="2.8"
                            strokeLinecap="round"
                          />
                          <circle
                            cx="225"
                            cy="22"
                            r="4.5"
                            fill="#FFFFFF"
                            stroke={palette.primary}
                            strokeWidth="2.5"
                          />
                        </svg>
                      </div>
                    </div>
                  )}

                  {block.type === 'chart' && block.variant === 'crest-stress-heatmap' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Crest Capital 2D Stress Test Grid & LTV Gauge (@_code_and_chill_)
                          </p>
                        </div>
                        <span
                          className="text-[11px] font-mono font-bold px-2 py-0.5 rounded"
                          style={{ backgroundColor: mutedBg, color: palette.primary }}
                        >
                          LTV: 63,8% ({selectedStressCell})
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                        {[
                          { label: '+50 bps / -5%', score: 'Aman (58%)', col: '#16A34A' },
                          { label: '+150 bps / -10%', score: 'Moderat (63,8%)', col: palette.primary },
                          { label: '+250 bps / -15%', score: 'Waspada (74%)', col: '#D97706' }
                        ].map((cell) => {
                          const active = selectedStressCell === cell.label;
                          return (
                            <button
                              key={cell.label}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedStressCell(cell.label);
                                showToast(`Simulasi Stress Grid dipilih: ${cell.label} → ${cell.score}`);
                              }}
                              className="p-2.5 border text-left cursor-pointer transition-all"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor: active ? mutedBg : cardBg,
                                borderColor: active ? cell.col : borderCol
                              }}
                            >
                              <div className="font-mono text-[10px]" style={{ color: textSub }}>
                                {cell.label}
                              </div>
                              <div className="font-bold text-xs mt-0.5" style={{ color: cell.col }}>
                                {cell.score}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {block.type === 'chart' &&
                    block.variant !== 'peak-chart' &&
                    block.variant !== 'crest-stress-heatmap' && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) =>
                              onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                            }
                            className="text-xs sm:text-sm font-bold outline-none"
                          >
                            {block.title}
                          </h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            {block.subtitle}
                          </p>
                        </div>
                      </div>
                      <div className="h-32 flex items-end gap-2 pt-4 px-2 pb-1">
                        {[40, 65, 52, 82, 70, 90, 76].map((val, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex-1 flex flex-col items-center gap-1 h-full justify-end"
                          >
                            <div
                              className="w-full"
                              style={{
                                height: `${val}%`,
                                backgroundColor:
                                  bIdx === 5 ? palette.primary : `${palette.primary}45`,
                                borderRadius: '4px 4px 0 0'
                              }}
                            />
                            <span className="text-[10px] font-mono" style={{ color: textSub }}>
                              H{bIdx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* 6. FORM VARIANTS */}
                  {block.type === 'form' && block.variant === 'glass-date-picker' && (
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Glass Date Picker Capsule (@deepraj21 · 21st.dev)
                          </p>
                        </div>
                        <Calendar className="w-4 h-4" style={{ color: palette.primary }} />
                      </div>
                      <div
                        className="p-1.5 rounded-2xl border grid grid-cols-5 gap-1"
                        style={{
                          backgroundColor: mutedBg,
                          borderColor: borderCol,
                          backdropFilter: `blur(${shape.glassBlur}px)`
                        }}
                      >
                        {[
                          { day: 'Sen', date: '24' },
                          { day: 'Sel', date: '25' },
                          { day: 'Rab', date: '26' },
                          { day: 'Kam', date: '27' },
                          { day: 'Jum', date: '28' }
                        ].map((d, idx) => {
                          const active = activeDateIdx === idx;
                          return (
                            <button
                              key={d.date}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveDateIdx(idx);
                                showToast(`Tanggal dipilih: ${d.day}, ${d.date} Nov`);
                              }}
                              className="py-2 rounded-xl flex flex-col items-center justify-center transition-all cursor-pointer"
                              style={{
                                backgroundColor: active ? palette.primary : 'transparent',
                                color: active ? palette.onPrimary : textMain
                              }}
                            >
                              <span className="text-[10px] opacity-80">{d.day}</span>
                              <span className="text-xs font-extrabold">{d.date}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {block.type === 'form' && block.variant !== 'glass-date-picker' && (
                    <div>
                      <h4
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                        }
                        className="text-xs sm:text-sm font-bold mb-1 outline-none"
                      >
                        {block.title}
                      </h4>
                      <p className="text-[11px] mb-3" style={{ color: textSub }}>
                        {block.subtitle}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-medium mb-1">Nama Entri</label>
                          <input
                            type="text"
                            value={formEntryName}
                            onChange={(e) => setFormEntryName(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs border outline-none"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                              borderColor: borderCol
                            }}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-medium mb-1">
                            Unit Penanggung Jawab
                          </label>
                          <input
                            type="text"
                            value={formUnitName}
                            onChange={(e) => setFormUnitName(e.target.value)}
                            className="w-full px-3 py-1.5 text-xs border outline-none"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: isDark ? '#1E293B' : '#F8FAFC',
                              borderColor: borderCol
                            }}
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setFormEntryName('Pembaruan Konfigurasi Layanan');
                            setFormUnitName('Divisi Sistem Informasi');
                            showToast('Input formulir direset');
                          }}
                          className="px-3 py-1.5 text-xs font-medium border cursor-pointer"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          Batal
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            showToast(`Data disimpan: ${formEntryName} (${formUnitName})`);
                          }}
                          className="px-3.5 py-1.5 text-xs font-semibold cursor-pointer"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: palette.primary,
                            color: palette.onPrimary
                          }}
                        >
                          Simpan Perubahan
                        </button>
                      </div>
                    </div>
                  )}

                  {/* 7. CARDS & SPLIT-PANEL */}
                  {block.type === 'cards' && block.variant === 'generative-ai-loader' && (
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <h4 className="text-xs sm:text-sm font-bold">{block.title}</h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Generative Loaders (46 Pola AI) & 4 Interaction States Wajib (@rammcodes_ / @iamkakoy)
                          </p>
                        </div>
                        <div className="flex items-center gap-1">
                          {(
                            [
                              { id: 'loading', label: '1. Loading' },
                              { id: 'empty', label: '2. Empty' },
                              { id: 'error', label: '3. Error' },
                              { id: 'success', label: '4. Success' }
                            ] as const
                          ).map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setUxInteractionState(st.id);
                                showToast(`Pratinjau Interaction State: ${st.label}`);
                              }}
                              className="px-2.5 py-1 text-[11px] font-semibold border cursor-pointer"
                              style={{
                                borderRadius: controlRadius,
                                backgroundColor:
                                  uxInteractionState === st.id ? palette.primary : 'transparent',
                                color: uxInteractionState === st.id ? palette.onPrimary : textSub,
                                borderColor: borderCol
                              }}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>
                      </div>

                      {uxInteractionState === 'loading' && (
                        <div
                          className="p-3.5 border space-y-2.5"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: mutedBg,
                            borderColor: borderCol
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              Mode Generative Loader:{' '}
                              <code className="font-mono text-[11px]">{aiLoaderMode}</code>
                            </span>
                            <div className="flex items-center gap-1">
                              {(
                                [
                                  { id: 'decode', label: '01 Decode Stream' },
                                  { id: 'skeleton', label: '03 Skeleton Shimmer' },
                                  { id: 'mcp-tool', label: 'MCP Tool Activity' }
                                ] as const
                              ).map((mode) => (
                                <button
                                  key={mode.id}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setAiLoaderMode(mode.id);
                                    showToast(`Pola Generative Loader: ${mode.label}`);
                                  }}
                                  className="px-2 py-0.5 text-[10px] font-semibold border cursor-pointer"
                                  style={{
                                    borderRadius: controlRadius,
                                    backgroundColor:
                                      aiLoaderMode === mode.id ? cardBg : 'transparent',
                                    color: aiLoaderMode === mode.id ? palette.primary : textSub,
                                    borderColor: borderCol
                                  }}
                                >
                                  {mode.label}
                                </button>
                              ))}
                            </div>
                          </div>
                          {aiLoaderMode === 'decode' && (
                            <div className="font-mono text-xs p-2.5 rounded border" style={{ backgroundColor: cardBg, borderColor: borderCol }}>
                              <span style={{ color: palette.primary }}>▋</span> Menyusun kontrak token CSS & memverifikasi 147 aturan <code className="font-semibold">@enmera/ai-design-check</code>...
                            </div>
                          )}
                          {aiLoaderMode === 'skeleton' && (
                            <div className="space-y-2">
                              <div className="h-3 w-2/3 rounded bg-slate-300/70 dark:bg-slate-700 animate-pulse" />
                              <div className="h-3 w-1/2 rounded bg-slate-300/50 dark:bg-slate-700/70 animate-pulse" />
                            </div>
                          )}
                          {aiLoaderMode === 'mcp-tool' && (
                            <div className="text-xs flex items-center justify-between p-2.5 rounded border" style={{ backgroundColor: cardBg, borderColor: borderCol }}>
                              <span>Memanggil <code className="font-mono">stitch-mcp / design-check</code>...</span>
                              <span className="font-mono text-[10px] font-bold" style={{ color: palette.secondary }}>RUNNING · 140ms</span>
                            </div>
                          )}
                        </div>
                      )}

                      {uxInteractionState === 'empty' && (
                        <div className="p-4 border text-center space-y-2" style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: borderCol }}>
                          <div className="text-xs font-bold">Belum Ada Dokumen pada Modul Ini</div>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            Mulai dengan membuat entri pertama atau mengimpor template standar.
                          </p>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUxInteractionState('success');
                              showToast('Entri pertama berhasil dibuat');
                            }}
                            className="px-3 py-1.5 text-xs font-semibold cursor-pointer"
                            style={{ borderRadius: controlRadius, backgroundColor: palette.primary, color: palette.onPrimary }}
                          >
                            + Buat Entri Pertama
                          </button>
                        </div>
                      )}

                      {uxInteractionState === 'error' && (
                        <div className="p-3.5 border flex flex-wrap items-center justify-between gap-2" style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: palette.destructive }}>
                          <div>
                            <div className="text-xs font-bold" style={{ color: palette.destructive }}>
                              Gagal Memuat Sinkronisasi Layanan (HTTP 503)
                            </div>
                            <p className="text-[11px]" style={{ color: textSub }}>
                              Koneksi ke gateway utama melebihi batas waktu 5 detik. Data lokal tetap aman.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUxInteractionState('loading');
                              showToast('Mencoba ulang koneksi ke gateway...');
                            }}
                            className="px-3 py-1.5 text-xs font-semibold cursor-pointer"
                            style={{ borderRadius: controlRadius, backgroundColor: palette.destructive, color: '#FFFFFF' }}
                          >
                            Coba Lagi
                          </button>
                        </div>
                      )}

                      {uxInteractionState === 'success' && (
                        <div className="p-3.5 border flex flex-wrap items-center justify-between gap-2" style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: palette.secondary }}>
                          <div>
                            <div className="text-xs font-bold" style={{ color: palette.secondary }}>
                              Sinkronisasi & Verifikasi Desain Selesai (0 Pelanggaran)
                            </div>
                            <p className="text-[11px]" style={{ color: textSub }}>
                              Seluruh 4 state interaksi dan skala tipografi telah lulus pemeriksaan kualitas.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setUxInteractionState('loading');
                              showToast('Status direset ke pratinjau Loading');
                            }}
                            className="px-3 py-1.5 text-xs font-medium border cursor-pointer"
                            style={{ borderRadius: controlRadius, borderColor: borderCol }}
                          >
                            Uji Ulang
                          </button>
                        </div>
                      )}
                    </div>
                  )}

                  {block.type === 'cards' && block.variant !== 'generative-ai-loader' && (
                    <div className="space-y-3">
                      <div>
                        <h4
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-xs sm:text-sm font-bold mb-0.5 outline-none"
                        >
                          {block.title}
                        </h4>
                        <p
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { subtitle: e.currentTarget.textContent || '' })
                          }
                          className="text-[11px] outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {[
                          {
                            name: 'Layanan Administrasi',
                            desc: 'Verifikasi dokumen & tanda tangan elektronik',
                            tag: 'Inti'
                          },
                          {
                            name: 'Integrasi SSO & API',
                            desc: 'Manajemen token akses dan sinkronisasi unit',
                            tag: 'Sistem'
                          },
                          {
                            name: 'Pusat Pelaporan',
                            desc: 'Ekspor laporan periodik PDF dan spreadsheet',
                            tag: 'Analitik'
                          }
                        ].map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 border flex flex-col justify-between gap-2"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: mutedBg,
                              borderColor: borderCol
                            }}
                          >
                            <div>
                              <span
                                className="inline-block text-[10px] font-semibold px-2 py-0.5 rounded mb-1.5"
                                style={{ backgroundColor: cardBg, color: palette.primary }}
                              >
                                {item.tag}
                              </span>
                              <div className="text-xs font-bold">{item.name}</div>
                              <p className="text-[11px] mt-0.5 leading-snug" style={{ color: textSub }}>
                                {item.desc}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                showToast(`Membuka modul: ${item.name}`);
                              }}
                              className="text-left text-[11px] font-semibold cursor-pointer hover:underline"
                              style={{ color: palette.primary }}
                            >
                              Buka Modul →
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'split-panel' && (
                    <div className="space-y-3">
                      <div>
                        <h4
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-xs sm:text-sm font-bold mb-0.5 outline-none"
                        >
                          {block.title}
                        </h4>
                        <p
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { subtitle: e.currentTarget.textContent || '' })
                          }
                          className="text-[11px] outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div
                          className="sm:col-span-5 border divide-y overflow-hidden"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          {splitDocs.map((doc) => (
                            <button
                              key={doc.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedDocId(doc.id);
                              }}
                              className="w-full p-2.5 text-xs flex items-center justify-between text-left cursor-pointer transition-colors"
                              style={{
                                backgroundColor:
                                  selectedDocId === doc.id ? mutedBg : 'transparent'
                              }}
                            >
                              <span className="font-semibold truncate">{doc.title}</span>
                              <span className="text-[10px] font-mono ml-2" style={{ color: textSub }}>
                                {doc.id}
                              </span>
                            </button>
                          ))}
                        </div>
                        <div
                          className="sm:col-span-7 p-3.5 border space-y-2"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: mutedBg,
                            borderColor: borderCol
                          }}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold">
                              Inspeksi: {currentDoc.id} — {currentDoc.title}
                            </span>
                            <span
                              className="text-[10px] font-semibold px-2 py-0.5 rounded"
                              style={{ backgroundColor: cardBg, color: palette.secondary }}
                            >
                              {currentDoc.status}
                            </span>
                          </div>
                          <p className="text-[11px] leading-relaxed" style={{ color: textSub }}>
                            {currentDoc.summary}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Ecosystem Footer */}
      <EcosystemFooter
        appName={blueprint.projectName}
        appVersion={blueprint.appVersion}
        organizationText={blueprint.organizationName}
        customLogoUrl={customLogo}
        variant={isDark ? 'dark' : 'light'}
        compact
      />
    </div>
  );
}
