import React from 'react';
import {
  ArrowUp,
  ArrowDown,
  Trash2,
  Copy,
  Columns,
  Search,
  Bell,
  TrendingUp,
  CheckCircle2,
  Filter,
  Download,
  Plus,
  BarChart3,
  FileText,
  Settings,
  Home,
  Users
} from 'lucide-react';
import { BlueprintPayload, WysiwygBlock } from '../types';
import { JabarSmartAsnMark } from './WangunLogo';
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
  const { palette, shape, typography, blocks, selectedLandmark } = blueprint;
  const isDark = shape.themeMode === 'dark';

  const cardRadius = `${shape.borderRadius}px`;
  const controlRadius = `${Math.max(6, Math.round(shape.borderRadius * 0.65))}px`;

  const densityPadding =
    shape.density === 'compact'
      ? 'p-3.5'
      : shape.density === 'spacious'
      ? 'p-7'
      : 'p-5';

  const pageBg = isDark ? '#071712' : palette.background || '#F4F9FB';
  const cardBg = isDark ? 'rgba(13, 31, 24, 0.88)' : palette.card || '#FFFFFF';
  const mutedBg = isDark ? 'rgba(19, 42, 33, 0.75)' : palette.muted || '#E8F6F8';
  const textMain = isDark ? '#F8FAFC' : palette.foreground || '#0F172A';
  const textSub = isDark ? '#94A3B8' : palette.mutedForeground || '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.18)' : palette.border || '#DCE6F2';

  const enabledBlocks = blocks.filter((b) => b.enabled !== false);

  const cycleColSpan = (current: 4 | 6 | 8 | 12): 4 | 6 | 8 | 12 => {
    const order: Array<4 | 6 | 8 | 12> = [4, 6, 8, 12];
    const idx = order.indexOf(current);
    return order[(idx + 1) % order.length];
  };

  return (
    <div
      className="w-full min-h-[660px] flex flex-col justify-between transition-colors duration-300"
      style={{
        backgroundColor: pageBg,
        color: textMain,
        fontFamily: `'${typography.bodyFont || 'Inter'}', sans-serif`
      }}
    >
      {/* Top 3-color Jabar bar if enabled */}
      {blueprint.authSchema.showTriColorBar && (
        <div
          className="w-full h-1.5"
          style={{
            background:
              'linear-gradient(90deg, #0284C7 0%, #0EA5E9 30%, #EAB308 55%, #16A34A 85%, #059669 100%)'
          }}
        />
      )}

      <div className="flex-1 flex">
        {/* Optional Left App Sidebar */}
        {shape.showSidebar && (
          <aside
            className="hidden md:flex w-56 shrink-0 flex-col justify-between border-r p-4 select-none"
            style={{
              backgroundColor: cardBg,
              borderColor: borderCol,
              backdropFilter: `blur(${shape.glassBlur}px)`
            }}
          >
            <div>
              <div className="flex items-center gap-2.5 px-2 pb-4 mb-4 border-b" style={{ borderColor: borderCol }}>
                <JabarSmartAsnMark size={30} />
                <div className="truncate">
                  <div
                    className="text-xs font-black tracking-wide truncate"
                    style={{
                      fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                    }}
                  >
                    {blueprint.projectName}
                  </div>
                  <div className="text-[10px]" style={{ color: textSub }}>
                    Workspace Utama
                  </div>
                </div>
              </div>

              <div className="space-y-1 text-xs font-semibold">
                {[
                  { icon: Home, label: 'Ringkasan Utama', active: true },
                  { icon: FileText, label: 'Data & Dokumen', active: false },
                  { icon: BarChart3, label: 'Analitik & Grafik', active: false },
                  { icon: Users, label: 'Manajemen Tim', active: false },
                  { icon: Settings, label: 'Pengaturan Sistem', active: false }
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-2.5 px-3 py-2 transition-colors"
                      style={{
                        borderRadius: controlRadius,
                        backgroundColor: item.active ? palette.primary : 'transparent',
                        color: item.active ? palette.onPrimary : textSub
                      }}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              className="p-3 text-[11px] border"
              style={{
                borderRadius: controlRadius,
                backgroundColor: mutedBg,
                borderColor: borderCol
              }}
            >
              <div className="font-bold mb-0.5">Stack: {blueprint.stack.toUpperCase()}</div>
              <div style={{ color: textSub }}>
                {blueprint.selectedLibraries.length} Pustaka NALAR Aktif
              </div>
            </div>
          </aside>
        )}

        {/* Main 12-Column WYSIWYG Block Grid */}
        <div className="flex-1 p-4 sm:p-6">
          <div className="grid grid-cols-12 gap-4">
            {enabledBlocks.map((block, index) => {
              const isSelected = selectedBlockId === block.id;
              return (
                <div
                  key={block.id}
                  onClick={() => onSelectBlock(block.id)}
                  className={`${
                    COL_SPAN_CLASSES[block.colSpan] || 'col-span-12'
                  } group relative border transition-all duration-200 cursor-pointer ${densityPadding}`}
                  style={{
                    borderRadius: cardRadius,
                    backgroundColor: cardBg,
                    borderColor: isSelected ? palette.primary : borderCol,
                    boxShadow: isSelected
                      ? `0 0 0 2px ${palette.primary}`
                      : '0 4px 20px -4px rgba(15, 23, 42, 0.06)',
                    backdropFilter: `blur(${shape.glassBlur}px)`
                  }}
                >
                  {/* Floating WYSIWYG Block Toolbar (Move, Width, Duplicate, Delete) */}
                  <div
                    className={`absolute -top-3 right-3 z-20 flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold shadow-md border transition-opacity ${
                      isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.onPrimary,
                      borderColor: 'rgba(255,255,255,0.25)'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <span className="uppercase tracking-wider mr-1">
                      {block.type} ({block.colSpan}/12)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateBlock(block.id, { colSpan: cycleColSpan(block.colSpan) })
                      }
                      title="Ubah Lebar Kolom (4/12, 6/12, 8/12, 12/12)"
                      className="p-0.5 hover:bg-black/20 rounded"
                    >
                      <Columns className="w-3 h-3" />
                    </button>
                    {index > 0 && (
                      <button
                        type="button"
                        onClick={() => onMoveBlock(block.id, -1)}
                        title="Geser ke Atas"
                        className="p-0.5 hover:bg-black/20 rounded"
                      >
                        <ArrowUp className="w-3 h-3" />
                      </button>
                    )}
                    {index < enabledBlocks.length - 1 && (
                      <button
                        type="button"
                        onClick={() => onMoveBlock(block.id, 1)}
                        title="Geser ke Bawah"
                        className="p-0.5 hover:bg-black/20 rounded"
                      >
                        <ArrowDown className="w-3 h-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onDuplicateBlock(block.id)}
                      title="Duplikat Blok"
                      className="p-0.5 hover:bg-black/20 rounded"
                    >
                      <Copy className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteBlock(block.id)}
                      title="Hapus Blok"
                      className="p-0.5 hover:bg-red-600 rounded"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>

                  {/* Block Content Renderer */}
                  {block.type === 'navbar' && (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-base sm:text-lg font-extrabold tracking-tight outline-none"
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
                            onUpdateBlock(block.id, { subtitle: e.currentTarget.textContent || '' })
                          }
                          className="text-xs outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center gap-2.5">
                        <div
                          className="flex items-center gap-2 px-3 py-1.5 text-xs border"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: mutedBg,
                            borderColor: borderCol
                          }}
                        >
                          <Search className="w-3.5 h-3.5" style={{ color: textSub }} />
                          <span style={{ color: textSub }}>Cari modul atau data...</span>
                        </div>
                        <button
                          type="button"
                          className="p-2 border"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                          aria-label="Notifikasi"
                        >
                          <Bell className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 text-xs font-bold flex items-center gap-1.5 shadow-xs"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: palette.primary,
                            color: palette.onPrimary
                          }}
                        >
                          <Plus className="w-3.5 h-3.5" />
                          <span>Buat Baru</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {block.type === 'hero' && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                      <div className="md:col-span-7 space-y-2.5">
                        <div
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold"
                          style={{
                            backgroundColor: mutedBg,
                            color: palette.primary
                          }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{blueprint.authSchema.heroBadge}</span>
                        </div>
                        <h2
                          contentEditable
                          suppressContentEditableWarning
                          onBlur={(e) =>
                            onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                          }
                          className="text-xl sm:text-2xl font-extrabold tracking-tight outline-none"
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
                          className="text-xs sm:text-sm leading-relaxed outline-none"
                          style={{ color: textSub }}
                        >
                          {block.subtitle}
                        </p>
                        <div className="pt-1 flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            className="px-4 py-2 text-xs font-bold shadow-sm"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: palette.primary,
                              color: palette.onPrimary
                            }}
                          >
                            Mulai Proses Utama
                          </button>
                          <button
                            type="button"
                            className="px-4 py-2 text-xs font-semibold border"
                            style={{
                              borderRadius: controlRadius,
                              borderColor: borderCol
                            }}
                          >
                            Lihat Panduan SOP
                          </button>
                        </div>
                      </div>
                      <div className="md:col-span-5">
                        <div
                          className="h-36 sm:h-40 w-full overflow-hidden border shadow-inner"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          <img
                            src={`/jabar-assets/landmarks/${encodeURIComponent(
                              selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'
                            )}`}
                            alt="Banner Jawa Barat"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {block.type === 'kpi' && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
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
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: mutedBg, color: palette.secondary }}>
                          Contoh Data Terlabel
                        </span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        {[
                          { label: 'Dokumen Terverifikasi', val: '128 Berkas', badge: 'Contoh: Periode Aktif', color: palette.primary },
                          { label: 'Unit Kerja Terhubung', val: '27 Kabupaten/Kota', badge: 'Contoh: Jawa Barat', color: palette.secondary },
                          { label: 'Status Sinkronisasi SSO', val: 'Aktif (OIDC)', badge: 'Terproteksi 2FA', color: palette.accent }
                        ].map((kpi, idx) => (
                          <div
                            key={idx}
                            className="p-3.5 border"
                            style={{
                              borderRadius: controlRadius,
                              backgroundColor: mutedBg,
                              borderColor: borderCol
                            }}
                          >
                            <div className="text-[11px] font-medium mb-1" style={{ color: textSub }}>
                              {kpi.label}
                            </div>
                            <div className="text-sm sm:text-base font-extrabold tracking-tight leading-snug mb-1" style={{ color: kpi.color }}>
                              {kpi.val}
                            </div>
                            <div className="inline-flex items-center gap-1 text-[10px] font-semibold" style={{ color: textSub }}>
                              <TrendingUp className="w-3 h-3" />
                              <span>{kpi.badge}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'table' && (
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                          <h4
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) =>
                              onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                            }
                            className="text-sm font-bold outline-none"
                          >
                            {block.title}
                          </h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            {block.subtitle}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            className="px-2.5 py-1 text-[11px] font-semibold border flex items-center gap-1"
                            style={{ borderRadius: controlRadius, borderColor: borderCol }}
                          >
                            <Filter className="w-3 h-3" />
                            <span>Filter</span>
                          </button>
                          <button
                            type="button"
                            className="px-2.5 py-1 text-[11px] font-semibold border flex items-center gap-1"
                            style={{ borderRadius: controlRadius, borderColor: borderCol }}
                          >
                            <Download className="w-3 h-3" />
                            <span>Ekspor</span>
                          </button>
                        </div>
                      </div>
                      <div className="overflow-x-auto border" style={{ borderRadius: controlRadius, borderColor: borderCol }}>
                        <table className="w-full text-left text-xs">
                          <thead style={{ backgroundColor: mutedBg }}>
                            <tr>
                              <th className="py-2 px-3 font-bold">Kode / NIP (Contoh)</th>
                              <th className="py-2 px-3 font-bold">Nama Layanan / Modul</th>
                              <th className="py-2 px-3 font-bold">Unit / Instansi</th>
                              <th className="py-2 px-3 font-bold">Status</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y" style={{ borderColor: borderCol }}>
                            {[
                              { code: 'SAMPLE-01', name: 'Integrasi SSO Smart Jabar', unit: 'BKD Pemprov Jabar', status: 'Terverifikasi' },
                              { code: 'SAMPLE-02', name: 'Evaluasi Kinerja Bulanan', unit: 'Diskominfo Jabar', status: 'Proses Review' },
                              { code: 'SAMPLE-03', name: 'Sinkronisasi Token Desain', unit: 'Ekosistem NALAR', status: 'Siap Deploy' }
                            ].map((row, rIdx) => (
                              <tr key={rIdx}>
                                <td className="py-2 px-3 font-mono text-[11px]">{row.code}</td>
                                <td className="py-2 px-3 font-semibold">{row.name}</td>
                                <td className="py-2 px-3" style={{ color: textSub }}>{row.unit}</td>
                                <td className="py-2 px-3">
                                  <span
                                    className="px-2 py-0.5 rounded-full text-[10px] font-bold"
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

                  {block.type === 'chart' && (
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4
                            contentEditable
                            suppressContentEditableWarning
                            onBlur={(e) =>
                              onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                            }
                            className="text-sm font-bold outline-none"
                          >
                            {block.title}
                          </h4>
                          <p className="text-[11px]" style={{ color: textSub }}>
                            {block.subtitle} (Data Ilustratif)
                          </p>
                        </div>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: mutedBg, color: palette.primary }}
                        >
                          {block.variant || 'Bar & Area Chart'}
                        </span>
                      </div>
                      <div className="h-36 flex items-end gap-2.5 pt-6 px-3 pb-2 border" style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: borderCol }}>
                        {[42, 68, 55, 84, 73, 92, 79].map((val, bIdx) => (
                          <div key={bIdx} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end">
                            <div
                              className="w-full transition-all duration-300"
                              style={{
                                height: `${val}%`,
                                backgroundColor: bIdx % 2 === 0 ? palette.primary : palette.secondary,
                                borderRadius: '6px 6px 2px 2px'
                              }}
                            />
                            <span className="text-[10px] font-mono" style={{ color: textSub }}>
                              M{bIdx + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {block.type === 'form' && (
                    <div>
                      <h4
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                        }
                        className="text-sm font-bold mb-1 outline-none"
                      >
                        {block.title}
                      </h4>
                      <p className="text-[11px] mb-3" style={{ color: textSub }}>
                        {block.subtitle}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[11px] font-semibold mb-1">Judul Pengajuan / Dokumen</label>
                          <input
                            type="text"
                             readOnly
                            value="Contoh: Usulan Rebranding Modul Layanan"
                            className="w-full px-3 py-2 text-xs border"
                            style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: borderCol }}
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-semibold mb-1">Kategori Layanan</label>
                          <input
                            type="text"
                            readOnly
                            value="Internal Pemprov Jawa Barat"
                            className="w-full px-3 py-2 text-xs border"
                            style={{ borderRadius: controlRadius, backgroundColor: mutedBg, borderColor: borderCol }}
                          />
                        </div>
                      </div>
                      <div className="mt-3 flex justify-end gap-2">
                        <button
                          type="button"
                          className="px-3 py-1.5 text-xs font-semibold border"
                          style={{ borderRadius: controlRadius, borderColor: borderCol }}
                        >
                          Simpan Draf
                        </button>
                        <button
                          type="button"
                          className="px-3.5 py-1.5 text-xs font-bold"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: palette.primary,
                            color: palette.onPrimary
                          }}
                        >
                          Kirim & Verifikasi
                        </button>
                      </div>
                    </div>
                  )}

                  {(block.type === 'cards' || block.type === 'split-panel') && (
                    <div>
                      <h4
                        contentEditable
                        suppressContentEditableWarning
                        onBlur={(e) =>
                          onUpdateBlock(block.id, { title: e.currentTarget.textContent || '' })
                        }
                        className="text-sm font-bold mb-2 outline-none"
                      >
                        {block.title}
                      </h4>
                      <p className="text-xs" style={{ color: textSub }}>
                        {block.subtitle}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mandatory Bangkit Beruang Ecosystem Footer */}
      <EcosystemFooter
        appName={blueprint.projectName || 'Aplikasi NALAR'}
        appVersion={blueprint.appVersion || 'v1.0.0'}
        organizationText={blueprint.organizationName || blueprint.projectSubtitle}
        variant={isDark ? 'dark' : 'light'}
        compact
      />
    </div>
  );
}
