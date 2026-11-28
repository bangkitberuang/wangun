import React, { useState } from 'react';
import {
  Play,
  Pause,
  ArrowRight,
  Check,
  Shield,
  Zap,
  Layers,
  CheckCircle2,
  Wand2
} from 'lucide-react';
import { BlueprintPayload } from '../types';
import { WangunLogo } from './WangunLogo';
import { EcosystemFooter } from './EcosystemFooter';
import { AnimatedBackgroundLayer } from './AnimatedBackgroundLayer';

interface LandingPreviewCanvasProps {
  blueprint: BlueprintPayload;
  onUpdateLanding: (patch: Partial<BlueprintPayload['landingPage']>) => void;
  onUpdateAnimatedBg: (patch: Partial<BlueprintPayload['animatedBg']>) => void;
  onNavigateToLogin?: () => void;
  onNavigateToWorkspace?: () => void;
}

export function LandingPreviewCanvas({
  blueprint,
  onUpdateLanding,
  onUpdateAnimatedBg,
  onNavigateToLogin,
  onNavigateToWorkspace
}: LandingPreviewCanvasProps) {
  const [promptInput, setPromptInput] = useState('');
  const [billingAnnual, setBillingAnnual] = useState(true);
  const [landingToast, setLandingToast] = useState<string | null>(null);

  const { palette, shape, typography, animatedBg, landingPage, brandAssets } = blueprint;
  const isDark = shape.themeMode === 'dark';

  const cardRadius = `${shape.borderRadius}px`;
  const controlRadius = `${Math.max(6, Math.round(shape.borderRadius * 0.6))}px`;

  const pageBg = isDark ? '#080D1A' : palette.background || '#F4F7FA';
  const cardBg = isDark ? 'rgba(17, 24, 39, 0.78)' : 'rgba(255, 255, 255, 0.82)';
  const mutedBg = isDark ? 'rgba(30, 41, 59, 0.68)' : palette.muted || '#EAF5F6';
  const textMain = isDark ? '#F8FAFC' : palette.foreground || '#0F172A';
  const textSub = isDark ? '#94A3B8' : palette.mutedForeground || '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.2)' : palette.border || '#E2E8F0';

  const customLogo = brandAssets?.logoDataUrl;
  const customFavicon = brandAssets?.faviconDataUrl || customLogo;
  const customBanner = brandAssets?.bannerDataUrl;

  const triggerToast = (msg: string) => {
    setLandingToast(msg);
    setTimeout(() => {
      setLandingToast((prev) => (prev === msg ? null : prev));
    }, 3000);
  };

  return (
    <div
      className="w-full min-h-[680px] flex flex-col justify-between relative overflow-hidden transition-colors duration-200"
      style={{
        backgroundColor: pageBg,
        color: textMain,
        fontFamily: `'${typography.bodyFont || 'Inter'}', sans-serif`
      }}
    >
      {/* Top Browser Tab + Live Motion Status Bar */}
      <div
        className={`relative z-20 w-full h-9 px-3 flex items-center justify-between border-b text-[11px] select-none ${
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
            <span className="truncate max-w-[220px]">{blueprint.projectName} — Landing Page</span>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {landingToast && (
            <span
              className="inline-flex items-center gap-1 font-semibold px-2 py-0.5 rounded text-[10px]"
              style={{ backgroundColor: palette.primary, color: palette.onPrimary }}
            >
              <CheckCircle2 className="w-3 h-3" />
              <span>{landingToast}</span>
            </span>
          )}
          <span className="font-mono text-[10px] opacity-80 hidden sm:inline">
            BG: {animatedBg.presetName}
          </span>
          <button
            type="button"
            onClick={() => onUpdateAnimatedBg({ paused: !animatedBg.paused })}
            className="px-2 py-0.5 rounded border text-[10px] font-semibold flex items-center gap-1 cursor-pointer bg-white/80 dark:bg-slate-800 text-zinc-800 dark:text-slate-200"
            style={{ borderColor: borderCol }}
            title="Jeda atau Putar Animasi Latar (Reduced Motion Test)"
          >
            {animatedBg.paused ? (
              <>
                <Play className="w-2.5 h-2.5" />
                <span>Play BG</span>
              </>
            ) : (
              <>
                <Pause className="w-2.5 h-2.5" />
                <span>Pause BG</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* LIVE ANIMATED BACKGROUND SHADER LAYER */}
      <AnimatedBackgroundLayer config={animatedBg} palette={palette} isDark={isDark} />

      {/* MAIN LANDING CONTENT ABOVE ANIMATED BACKGROUND */}
      <div className="relative z-10 flex-1 flex flex-col justify-between p-6 sm:p-10 space-y-10">
        {/* 1. Floating Translucent Landing Navbar */}
        <div className="w-full max-w-5xl mx-auto">
          <div
            className="px-4 py-2.5 border flex flex-wrap items-center justify-between gap-3 shadow-sm"
            style={{
              borderRadius: '9999px',
              backgroundColor: cardBg,
              borderColor: borderCol,
              backdropFilter: `blur(${shape.glassBlur}px)`
            }}
          >
            <div className="flex items-center gap-2.5">
              {customLogo ? (
                <img
                  src={customLogo}
                  alt={blueprint.projectName}
                  className="w-6 h-6 object-contain rounded-xs"
                />
              ) : (
                <WangunLogo size={22} />
              )}
              <span
                className="text-xs sm:text-sm font-extrabold tracking-tight"
                style={{
                  fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                }}
              >
                {blueprint.projectName}
              </span>
            </div>

            <div className="hidden md:flex items-center gap-5 text-xs font-medium" style={{ color: textSub }}>
              {['Fitur Utama', 'Arsitektur', 'Katalog Modul', 'Dokumentasi'].map((nav) => (
                <button
                  key={nav}
                  type="button"
                  onClick={() => triggerToast(`Navigasi Landing: ${nav}`)}
                  className="hover:opacity-100 opacity-85 cursor-pointer"
                >
                  {nav}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (onNavigateToLogin) onNavigateToLogin();
                }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer"
                style={{ borderColor: borderCol, color: textMain }}
              >
                Masuk SSO
              </button>
              <button
                type="button"
                onClick={() => {
                  if (onNavigateToWorkspace) onNavigateToWorkspace();
                }}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer shadow-xs"
                style={{
                  backgroundColor: palette.primary,
                  color: palette.onPrimary
                }}
              >
                Buka Aplikasi
              </button>
            </div>
          </div>
        </div>

        {/* 2. Hero Centerpiece over Animated Background */}
        <div className="w-full max-w-4xl mx-auto text-center space-y-5 py-4">
          {/* Eyebrow Pill */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold border shadow-2xs"
            style={{
              backgroundColor: cardBg,
              borderColor: borderCol,
              backdropFilter: `blur(${shape.glassBlur}px)`
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: palette.secondary }}
            />
            <span
              contentEditable
              suppressContentEditableWarning
              onBlur={(e) =>
                onUpdateLanding({ heroEyebrow: e.currentTarget.textContent || '' })
              }
              className="outline-none cursor-text"
              title="Klik untuk mengedit eyebrow hero"
            >
              {landingPage.heroEyebrow}
            </span>
          </div>

          {/* Headline */}
          <h1
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => onUpdateLanding({ heroTitle: e.currentTarget.textContent || '' })}
            className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight max-w-3xl mx-auto outline-none cursor-text"
            style={{
              fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
            }}
            title="Klik untuk mengedit judul utama landing page"
          >
            {landingPage.heroTitle}
          </h1>

          {/* Subtitle */}
          <p
            contentEditable
            suppressContentEditableWarning
            onBlur={(e) => onUpdateLanding({ heroSubtitle: e.currentTarget.textContent || '' })}
            className="text-xs sm:text-base max-w-2xl mx-auto leading-relaxed outline-none cursor-text"
            style={{ color: textSub }}
            title="Klik untuk mengedit subjudul landing page"
          >
            {landingPage.heroSubtitle}
          </p>

          {/* Interactive Prompt Composer (21st.dev @kedhareswer AI Builder Landing Style) */}
          {landingPage.showPromptComposer && (
            <div
              className="max-w-2xl mx-auto p-2.5 border shadow-lg text-left space-y-2.5"
              style={{
                borderRadius: cardRadius,
                backgroundColor: cardBg,
                borderColor: borderCol,
                backdropFilter: `blur(${shape.glassBlur}px)`
              }}
            >
              <div className="flex items-center gap-2 px-2">
                <Wand2 className="w-4 h-4 shrink-0" style={{ color: palette.primary }} />
                <input
                  type="text"
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  placeholder="Deskripsikan modul atau alur layanan yang ingin Anda jalankan..."
                  className="w-full bg-transparent text-xs sm:text-sm outline-none"
                  style={{ color: textMain }}
                />
                <button
                  type="button"
                  onClick={() =>
                    triggerToast(
                      promptInput
                        ? `Menjalankan prompt: ${promptInput}`
                        : 'Komposer interaktif dijalankan'
                    )
                  }
                  className="px-3.5 py-1.5 text-xs font-bold shrink-0 flex items-center gap-1 cursor-pointer"
                  style={{
                    borderRadius: controlRadius,
                    backgroundColor: palette.primary,
                    color: palette.onPrimary
                  }}
                >
                  <span>Jalankan</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 px-2 pt-1 border-t" style={{ borderColor: borderCol }}>
                {[
                  'Portal SSO Terintegrasi',
                  'Dashboard Analitik Real-Time',
                  'Antrean Moderasi & Jadwal'
                ].map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => {
                      setPromptInput(chip);
                      triggerToast(`Template dipilih: ${chip}`);
                    }}
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-medium border cursor-pointer"
                    style={{
                      backgroundColor: mutedBg,
                      borderColor: borderCol,
                      color: textSub
                    }}
                  >
                    + {chip}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Primary & Secondary Hero CTA Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (onNavigateToWorkspace) onNavigateToWorkspace();
              }}
              className="px-5 py-2.5 font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer"
              style={{
                borderRadius: controlRadius,
                backgroundColor: palette.primary,
                color: palette.onPrimary
              }}
            >
              <span
                contentEditable
                suppressContentEditableWarning
                onClick={(e) => e.stopPropagation()}
                onBlur={(e) =>
                  onUpdateLanding({ primaryCta: e.currentTarget.textContent || '' })
                }
                className="outline-none"
              >
                {landingPage.primaryCta}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => triggerToast(`Membuka seksi: ${landingPage.secondaryCta}`)}
              className="px-5 py-2.5 font-semibold text-xs sm:text-sm border cursor-pointer"
              style={{
                borderRadius: controlRadius,
                backgroundColor: cardBg,
                borderColor: borderCol,
                color: textMain,
                backdropFilter: `blur(${shape.glassBlur}px)`
              }}
            >
              <span
                contentEditable
                suppressContentEditableWarning
                onClick={(e) => e.stopPropagation()}
                onBlur={(e) =>
                  onUpdateLanding({ secondaryCta: e.currentTarget.textContent || '' })
                }
                className="outline-none"
              >
                {landingPage.secondaryCta}
              </span>
            </button>
          </div>

          {/* Optional Custom Uploaded Banner Preview Frame */}
          {customBanner && (
            <div
              className="max-w-3xl mx-auto mt-4 h-44 overflow-hidden border shadow-xl"
              style={{ borderRadius: cardRadius, borderColor: borderCol }}
            >
              <img src={customBanner} alt="Landing Hero Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>

        {/* 3. Optional Stats Bar */}
        {landingPage.showStatsBar && (
          <div
            className="w-full max-w-4xl mx-auto p-4 border grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x text-center"
            style={{
              borderRadius: cardRadius,
              backgroundColor: cardBg,
              borderColor: borderCol,
              backdropFilter: `blur(${shape.glassBlur}px)`
            }}
          >
            {[
              { label: 'Performa Antarmuka', val: '60 FPS', desc: 'GPU Composited Motion' },
              { label: 'Standar Aksesibilitas', val: 'WCAG AA', desc: 'Navigasi Keyboard & Kontras' },
              { label: 'Arsitektur Kontrak', val: '100% Terkunci', desc: 'MASTER.md & tokens.css' }
            ].map((st, idx) => (
              <div key={idx} className="px-4 py-1">
                <div className="text-[11px] font-medium" style={{ color: textSub }}>
                  {st.label}
                </div>
                <div className="text-lg font-extrabold tracking-tight my-0.5" style={{ color: palette.primary }}>
                  {st.val}
                </div>
                <div className="text-[11px]" style={{ color: textSub }}>
                  {st.desc}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. Optional Feature Bento Grid */}
        {landingPage.showFeatureBento && (
          <div className="w-full max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Layers,
                title: 'Permukaan Liquid Glass',
                desc: 'Lapisan kartu translusen dengan blur terukur dan kontras tipografi yang tetap tajam.'
              },
              {
                icon: Shield,
                title: 'Autentikasi SSO & 2FA',
                desc: 'Mendukung Single Sign-On internal, OAuth 2.0, hingga verifikasi 6-digit Authenticator.'
              },
              {
                icon: Zap,
                title: 'Sinkronisasi Blueprint AI',
                desc: 'Menghasilkan kontrak desain MASTER.md dan tokens.css langsung ke direktori proyek.'
              }
            ].map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <div
                  key={idx}
                  className="p-5 border space-y-2"
                  style={{
                    borderRadius: cardRadius,
                    backgroundColor: cardBg,
                    borderColor: borderCol,
                    backdropFilter: `blur(${shape.glassBlur}px)`
                  }}
                >
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: mutedBg, color: palette.primary }}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold">{feat.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: textSub }}>
                    {feat.desc}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* 5. Optional Interactive Pricing Toggle Section (@kedhareswer 21st.dev style) */}
        {landingPage.showPricingSection && (
          <div
            className="w-full max-w-4xl mx-auto p-6 border space-y-5"
            style={{
              borderRadius: cardRadius,
              backgroundColor: cardBg,
              borderColor: borderCol,
              backdropFilter: `blur(${shape.glassBlur}px)`
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-extrabold">Skema Lisensi & Kapasitas Unit</h3>
                <p className="text-xs" style={{ color: textSub }}>
                  Transparan tanpa biaya tersembunyi (Data Ilustratif)
                </p>
              </div>
              <div
                className="inline-flex p-1 rounded-full border text-xs font-semibold"
                style={{ backgroundColor: mutedBg, borderColor: borderCol }}
              >
                <button
                  type="button"
                  onClick={() => setBillingAnnual(false)}
                  className="px-3 py-1 rounded-full cursor-pointer transition-colors"
                  style={{
                    backgroundColor: !billingAnnual ? palette.primary : 'transparent',
                    color: !billingAnnual ? palette.onPrimary : textSub
                  }}
                >
                  Bulanan
                </button>
                <button
                  type="button"
                  onClick={() => setBillingAnnual(true)}
                  className="px-3 py-1 rounded-full cursor-pointer transition-colors"
                  style={{
                    backgroundColor: billingAnnual ? palette.primary : 'transparent',
                    color: billingAnnual ? palette.onPrimary : textSub
                  }}
                >
                  Tahunan (Hemat 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  tier: 'Unit Standar',
                  price: billingAnnual ? 'Gratis / Open-Source' : 'Gratis / Self-Hosted',
                  features: ['Akses penuh editor WYSIWYG', 'Ekspor MASTER.md & tokens.css', '17 Pustaka Standar NALAR']
                },
                {
                  tier: 'Instansi & Enterprise',
                  price: billingAnnual ? 'Terintegrasi SSO Penuh' : 'Cluster Multi-Unit',
                  highlighted: true,
                  features: ['Single Sign-On & Authelia 2FA', 'Sinkronisasi multi-repositori', 'Audit aksesibilitas & keamanan']
                }
              ].map((plan, idx) => (
                <div
                  key={idx}
                  className="p-4 border space-y-3"
                  style={{
                    borderRadius: controlRadius,
                    backgroundColor: plan.highlighted ? mutedBg : 'transparent',
                    borderColor: plan.highlighted ? palette.primary : borderCol
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold">{plan.tier}</span>
                    {plan.highlighted && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{ backgroundColor: palette.primary, color: palette.onPrimary }}
                      >
                        Rekomendasi
                      </span>
                    )}
                  </div>
                  <div className="text-base font-extrabold">{plan.price}</div>
                  <ul className="space-y-1.5 text-xs" style={{ color: textSub }}>
                    {plan.features.map((f, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 shrink-0" style={{ color: palette.secondary }} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Ecosystem Footer */}
      <div className="relative z-10">
        <EcosystemFooter
          appName={blueprint.projectName}
          appVersion={blueprint.appVersion}
          organizationText={blueprint.organizationName}
          customLogoUrl={customLogo}
          variant={isDark ? 'dark' : 'light'}
          compact
        />
      </div>
    </div>
  );
}
