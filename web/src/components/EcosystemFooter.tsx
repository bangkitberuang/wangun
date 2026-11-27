import React from 'react';
import { WangunLogo } from './WangunLogo';

interface EcosystemFooterProps {
  appName?: string;
  appVersion?: string;
  organizationText?: string;
  customLogoUrl?: string | null;
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function EcosystemFooter({
  appName = 'WANGUN',
  appVersion = 'v1.0.0',
  organizationText = 'NALAR UI Manager & WYSIWYG Design Blueprint Studio',
  customLogoUrl = null,
  variant = 'dark',
  compact = false
}: EcosystemFooterProps) {
  const isDark = variant === 'dark';

  return (
    <footer
      className={`w-full select-none transition-colors ${
        compact ? 'py-2.5 px-4 sm:px-6' : 'py-3.5 px-4 sm:px-8'
      } ${
        isDark
          ? 'bg-[#072419] text-emerald-100/75 border-t border-emerald-900/60'
          : 'bg-white/95 text-slate-500 border-t border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-6">
        {/* Sisi Kiri: Logo + Brand + Versi */}
        <div className="flex items-center gap-2 shrink-0">
          {customLogoUrl ? (
            <img
              src={customLogoUrl}
              alt={`${appName} Logo`}
              className="w-5 h-5 object-contain rounded-xs shrink-0"
            />
          ) : (
            <WangunLogo size={22} />
          )}
          <span className={`font-black text-xs sm:text-sm tracking-wide ${isDark ? 'text-white' : 'text-slate-800'}`}>
            {appName}
          </span>
          <span
            className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded-full border leading-none ${
              isDark
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-400/30'
                : 'bg-emerald-50 text-emerald-800 border-emerald-200'
            }`}
          >
            {appVersion}
          </span>
        </div>

        {/* Sisi Tengah: Deskripsi / Instansi */}
        <div
          className={`text-[11px] sm:text-xs font-medium text-center truncate max-w-md ${
            isDark ? 'text-emerald-200/80' : 'text-slate-500'
          }`}
        >
          {organizationText}
        </div>

        {/* Sisi Kanan: Mandatory [BANGKIT] Beruang Ecosystem Pill Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <div
            className={`ecosystem-badge inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border transition-all ${
              isDark
                ? 'bg-emerald-950/70 border-emerald-800/80 text-emerald-100'
                : 'bg-slate-50/90 border-slate-300/80 text-slate-700'
            }`}
          >
            <WangunLogo size={14} />
            <span className="ecosystem-tag text-[9px] font-black uppercase tracking-wider text-white bg-[#059669] px-1.5 py-0.5 rounded-full leading-none">
              BANGKIT
            </span>
            <span className="ecosystem-name text-[11px] font-bold tracking-tight">
              Beruang Ecosystem
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
