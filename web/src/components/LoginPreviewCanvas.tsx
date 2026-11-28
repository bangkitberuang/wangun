import React, { useState } from 'react';
import {
  Lock,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ShieldCheck,
  Smartphone,
  Globe,
  Code2,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { BlueprintPayload } from '../types';
import { WangunLogo } from './WangunLogo';
import { EcosystemFooter } from './EcosystemFooter';
import { AnimatedBackgroundLayer } from './AnimatedBackgroundLayer';

interface LoginPreviewCanvasProps {
  blueprint: BlueprintPayload;
  onUpdateAuth: (patch: Partial<BlueprintPayload['authSchema']>) => void;
  onSimulateSuccess?: () => void;
}

function ArchitecturalIllustration({
  primary,
  secondary,
  accent,
  isDark
}: {
  primary: string;
  secondary: string;
  accent: string;
  isDark: boolean;
}) {
  return (
    <svg
      viewBox="0 0 360 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[330px] h-auto select-none"
      aria-label="Ilustrasi Arsitektur Sistem"
    >
      <ellipse
        cx="180"
        cy="192"
        rx="132"
        ry="10"
        fill={isDark ? 'rgba(0,0,0,0.35)' : 'rgba(15, 23, 42, 0.06)'}
      />
      <rect
        x="42"
        y="26"
        width="210"
        height="136"
        rx="12"
        fill={isDark ? '#1E293B' : '#FFFFFF'}
        stroke={isDark ? '#334155' : '#DCE6F2'}
        strokeWidth="1.5"
      />
      <circle cx="58" cy="40" r="3.5" fill={primary} />
      <circle cx="70" cy="40" r="3.5" fill={accent} />
      <circle cx="82" cy="40" r="3.5" fill={secondary} />
      <line
        x1="43"
        y1="52"
        x2="251"
        y2="52"
        stroke={isDark ? '#334155' : '#EEF2F6'}
        strokeWidth="1.5"
      />
      <rect
        x="58"
        y="66"
        width="54"
        height="78"
        rx="7"
        fill={primary}
        fillOpacity={isDark ? '0.22' : '0.10'}
      />
      <rect
        x="122"
        y="66"
        width="114"
        height="34"
        rx="7"
        fill={secondary}
        fillOpacity={isDark ? '0.22' : '0.11'}
      />
      <rect
        x="122"
        y="110"
        width="53"
        height="34"
        rx="7"
        fill={isDark ? '#334155' : '#F1F5F9'}
      />
      <rect
        x="183"
        y="110"
        width="53"
        height="34"
        rx="7"
        fill={accent}
        fillOpacity={isDark ? '0.24' : '0.16'}
      />
      <rect
        x="174"
        y="74"
        width="146"
        height="104"
        rx="12"
        fill={isDark ? '#0F172A' : '#FFFFFF'}
        stroke={primary}
        strokeWidth="1.5"
      />
      <rect x="190" y="90" width="28" height="28" rx="8" fill={primary} />
      <path
        d="M199 104L202.5 107.5L210 100"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="226"
        y="94"
        width="74"
        height="7"
        rx="3.5"
        fill={isDark ? '#E2E8F0' : '#1E293B'}
      />
      <rect
        x="226"
        y="107"
        width="52"
        height="5"
        rx="2.5"
        fill={isDark ? '#64748B' : '#94A3B8'}
      />
      <rect
        x="190"
        y="132"
        width="114"
        height="28"
        rx="7"
        fill={secondary}
        fillOpacity={isDark ? '0.25' : '0.12'}
      />
      <circle cx="204" cy="146" r="4" fill={secondary} />
      <rect x="214" y="143" width="72" height="6" rx="3" fill={secondary} />
    </svg>
  );
}

export function LoginPreviewCanvas({
  blueprint,
  onUpdateAuth,
  onSimulateSuccess
}: LoginPreviewCanvasProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [usernameValue, setUsernameValue] = useState('nama.pengguna@instansi.go.id');
  const [passwordValue, setPasswordValue] = useState('••••••••••••');
  const [phoneValue, setPhoneValue] = useState('+62 812-0000-0000');
  const [totpDigits, setTotpDigits] = useState(['4', '8', '2', '9', '1', '5']);
  const [authFeedback, setAuthFeedback] = useState<string | null>(null);

  const { palette, shape, authSchema, typography, selectedLandmark, brandAssets } = blueprint;
  const isDark = shape.themeMode === 'dark';

  const methods = authSchema.authMethods || [];
  const hasCredential = methods.includes('credentials') || methods.length === 0;
  const hasTotp = methods.includes('totp_6digit');
  const hasOtpChannel = methods.includes('otp_channel');
  const hasOAuthGoogle = methods.includes('oauth_google');
  const hasOAuthGithub = methods.includes('oauth_github');
  const hasSso =
    methods.includes('sso_primary') ||
    methods.includes('modular_deferred') ||
    authSchema.scope === 'internal';

  const cardRadius = `${shape.borderRadius}px`;
  const controlRadius = `${Math.max(6, Math.round(shape.borderRadius * 0.6))}px`;

  const outerBgClass = authSchema.showBatikPattern
    ? isDark
      ? 'bg-batik-subtle-dark'
      : 'bg-batik-subtle-light'
    : '';

  const outerBgStyle: React.CSSProperties = authSchema.showBatikPattern
    ? {}
    : { backgroundColor: isDark ? '#0B111E' : palette.background || '#F4F7FA' };

  const cardSurfaceBg = isDark ? '#111827' : palette.card || '#FFFFFF';
  const leftPanelBg = isDark
    ? 'linear-gradient(155deg, rgba(30, 41, 59, 0.85) 0%, rgba(15, 23, 42, 0.95) 100%)'
    : `linear-gradient(155deg, ${palette.muted || '#EAF5F6'} 0%, #E3F2F5 55%, #E7F5EE 100%)`;

  const textMain = isDark ? '#F8FAFC' : palette.cardForeground || '#0F172A';
  const textSub = isDark ? '#94A3B8' : palette.mutedForeground || '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.18)' : palette.border || '#E2E8F0';
  const inputBg = isDark ? '#1E293B' : '#EEF3F9';

  const isSplit = authSchema.layoutVariant !== 'centered-card';
  const customLogo = brandAssets?.logoDataUrl;
  const customFavicon = brandAssets?.faviconDataUrl || customLogo;
  const customBanner = brandAssets?.bannerDataUrl;

  const triggerAuthSimulation = (methodLabel: string) => {
    setAuthFeedback(`Simulasi login berhasil melalui ${methodLabel}`);
  };

  return (
    <div
      className={`w-full min-h-[650px] flex flex-col justify-between transition-colors duration-200 ${outerBgClass}`}
      style={{
        ...outerBgStyle,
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
            <span className="truncate max-w-[200px]">{blueprint.projectName} — Login</span>
          </div>
        </div>
        <span className="font-mono text-[10px] opacity-75">
          {brandAssets?.faviconName ? `Favicon: ${brandAssets.faviconName}` : 'Favicon 16×16 Preview'}
        </span>
      </div>

      {/* Main Centered Login Card */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 relative overflow-hidden">
        {blueprint.animatedBg?.applyToLogin && (
          <AnimatedBackgroundLayer
            config={blueprint.animatedBg}
            palette={palette}
            isDark={isDark}
          />
        )}
        <div
          className={`relative z-10 w-full ${
            isSplit ? 'max-w-[920px]' : 'max-w-[460px]'
          } overflow-hidden transition-all duration-200 border`}
          style={{
            borderRadius: cardRadius,
            backgroundColor: cardSurfaceBg,
            borderColor: borderCol,
            boxShadow: isDark
              ? '0 24px 48px -12px rgba(0, 0, 0, 0.55)'
              : '0 20px 45px -15px rgba(15, 23, 42, 0.08)'
          }}
        >
          {authSchema.showTopAccentBar && (
            <div
              className="w-full h-1.5"
              style={{
                background: `linear-gradient(90deg, ${palette.primary} 0%, ${palette.accent} 52%, ${palette.secondary} 100%)`
              }}
            />
          )}

          <div className={`grid grid-cols-1 ${isSplit ? 'md:grid-cols-12 min-h-[500px]' : ''}`}>
            {/* LEFT PANEL */}
            {isSplit && (
              <div
                className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between"
                style={{ background: leftPanelBg }}
              >
                <div className="text-center flex flex-col items-center">
                  <div
                    className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-medium mb-4 border"
                    style={{
                      backgroundColor: isDark ? 'rgba(15, 23, 42, 0.7)' : '#FFFFFF',
                      color: isDark ? '#E2E8F0' : '#334155',
                      borderColor: isDark ? 'rgba(148, 163, 184, 0.2)' : '#E2E8F0'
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
                        onUpdateAuth({ heroBadge: e.currentTarget.textContent || '' })
                      }
                      className="outline-none cursor-text"
                      title="Klik untuk mengedit label"
                    >
                      {authSchema.heroBadge}
                    </span>
                  </div>

                  <h1
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => onUpdateAuth({ heroTitle: e.currentTarget.textContent || '' })}
                    className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-2.5 outline-none cursor-text"
                    style={{
                      color: textMain,
                      fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                    }}
                    title="Klik untuk mengedit judul"
                  >
                    {authSchema.heroTitle}
                  </h1>

                  <p
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) =>
                      onUpdateAuth({ heroSubtitle: e.currentTarget.textContent || '' })
                    }
                    className="text-xs sm:text-[13px] leading-relaxed max-w-xs outline-none cursor-text"
                    style={{ color: textSub }}
                  >
                    {authSchema.heroSubtitle}
                  </p>
                </div>

                {/* Visual Area */}
                <div className="my-4 flex items-center justify-center">
                  {(authSchema.visualType === 'custom-banner' || customBanner) && customBanner ? (
                    <div
                      className="w-full max-w-[330px] h-[205px] overflow-hidden border shadow-sm bg-white/50"
                      style={{ borderRadius: controlRadius, borderColor: borderCol }}
                    >
                      <img
                        src={customBanner}
                        alt="Banner Aplikasi Kustom"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : authSchema.visualType === 'landmark-photo' ? (
                    <div
                      className="w-full max-w-[320px] h-[200px] overflow-hidden border shadow-sm"
                      style={{ borderRadius: controlRadius, borderColor: borderCol }}
                    >
                      <img
                        src={`/jabar-assets/landmarks/${encodeURIComponent(
                          selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'
                        )}`}
                        alt="Ilustrasi Visual"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : authSchema.visualType === 'minimal-typography' ? (
                    <div
                      className="w-full max-w-[300px] p-5 border text-left space-y-2"
                      style={{
                        borderRadius: controlRadius,
                        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.5)' : 'rgba(255,255,255,0.75)',
                        borderColor: borderCol
                      }}
                    >
                      <div className="text-xs font-bold" style={{ color: textMain }}>
                        Standar Akses Terverifikasi
                      </div>
                      <p className="text-[11px] leading-relaxed" style={{ color: textSub }}>
                        Sesi pengguna dienkripsi end-to-end dan terhubung langsung dengan kebijakan hak akses berbasis peran (RBAC).
                      </p>
                    </div>
                  ) : (
                    <ArchitecturalIllustration
                      primary={palette.primary}
                      secondary={palette.secondary}
                      accent={palette.accent}
                      isDark={isDark}
                    />
                  )}
                </div>
              </div>
            )}

            {/* RIGHT PANEL: Form Login */}
            <div className={`${isSplit ? 'md:col-span-6' : ''} p-8 sm:p-10 flex flex-col justify-center`}>
              <div className="flex items-center gap-3 mb-6">
                {customLogo ? (
                  <img
                    src={customLogo}
                    alt={`${blueprint.projectName} Logo`}
                    className="w-9 h-9 object-contain rounded-md shrink-0"
                  />
                ) : (
                  <WangunLogo size={34} />
                )}
                <div className="leading-tight">
                  <div
                    className="text-xs sm:text-sm font-extrabold tracking-tight"
                    style={{ color: textMain }}
                  >
                    {blueprint.projectName}
                  </div>
                  <div className="text-[11px]" style={{ color: textSub }}>
                    {authSchema.scope === 'internal'
                      ? 'Single Sign-On Internal'
                      : 'Autentikasi Pengguna'}
                  </div>
                </div>
              </div>

              <h2
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdateAuth({ greetingTitle: e.currentTarget.textContent || '' })}
                className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1 outline-none cursor-text"
                style={{
                  color: textMain,
                  fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                }}
              >
                {authSchema.greetingTitle}
              </h2>
              <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) =>
                  onUpdateAuth({ greetingSubtitle: e.currentTarget.textContent || '' })
                }
                className="text-xs sm:text-[13px] mb-5 outline-none cursor-text"
                style={{ color: textSub }}
              >
                {authSchema.greetingSubtitle}
              </p>

              {/* Interactive Auth Simulation Feedback Banner */}
              {authFeedback && (
                <div
                  className="mb-4 p-3 border text-xs flex flex-col gap-2"
                  style={{
                    borderRadius: controlRadius,
                    backgroundColor: mutedBg(isDark, palette.muted),
                    borderColor: palette.secondary,
                    color: textMain
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: palette.secondary }} />
                      <span>{authFeedback}</span>
                    </span>
                    <button
                      type="button"
                      onClick={() => setAuthFeedback(null)}
                      className="text-[11px] underline opacity-75 hover:opacity-100 cursor-pointer"
                    >
                      Tutup
                    </button>
                  </div>
                  {onSimulateSuccess && (
                    <button
                      type="button"
                      onClick={onSimulateSuccess}
                      className="self-start px-2.5 py-1 rounded text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                      style={{
                        backgroundColor: palette.primary,
                        color: palette.onPrimary
                      }}
                    >
                      <span>Masuk ke Kanvas Aplikasi</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}

              {/* Dynamic Auth Inputs */}
              <div className="space-y-4">
                {hasCredential && (
                  <>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: textMain }}
                      >
                        Username / Email
                      </label>
                      <div
                        className="flex items-center gap-2.5 px-3.5 py-2.5 border transition-colors"
                        style={{
                          borderRadius: controlRadius,
                          backgroundColor: inputBg,
                          borderColor: borderCol
                        }}
                      >
                        <User className="w-4 h-4 shrink-0" style={{ color: textSub }} />
                        <input
                          type="text"
                          value={usernameValue}
                          onChange={(e) => setUsernameValue(e.target.value)}
                          aria-label="Username atau Email"
                          className="w-full bg-transparent text-xs sm:text-sm font-medium outline-none"
                          style={{ color: textMain }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: textMain }}
                      >
                        Password
                      </label>
                      <div
                        className="flex items-center gap-2.5 px-3.5 py-2.5 border transition-colors"
                        style={{
                          borderRadius: controlRadius,
                          backgroundColor: inputBg,
                          borderColor: borderCol
                        }}
                      >
                        <KeyRound className="w-4 h-4 shrink-0" style={{ color: textSub }} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={passwordValue}
                          onChange={(e) => setPasswordValue(e.target.value)}
                          aria-label="Password"
                          className="w-full bg-transparent text-xs sm:text-sm font-medium outline-none"
                          style={{ color: textMain }}
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          aria-label="Tampilkan atau sembunyikan password"
                          className="text-slate-400 hover:text-slate-600 cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {hasOtpChannel && (
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: textMain }}
                    >
                      Nomor WhatsApp / Email
                    </label>
                    <div
                      className="flex items-center gap-2.5 px-3.5 py-2.5 border"
                      style={{
                        borderRadius: controlRadius,
                        backgroundColor: inputBg,
                        borderColor: borderCol
                      }}
                    >
                      <Smartphone className="w-4 h-4 shrink-0" style={{ color: palette.secondary }} />
                      <input
                        type="text"
                        value={phoneValue}
                        onChange={(e) => setPhoneValue(e.target.value)}
                        aria-label="Nomor WhatsApp atau Email"
                        className="w-full bg-transparent text-xs sm:text-sm font-medium outline-none"
                        style={{ color: textMain }}
                      />
                    </div>
                  </div>
                )}

                {hasTotp && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        className="flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: textMain }}
                      >
                        <ShieldCheck className="w-3.5 h-3.5" style={{ color: palette.secondary }} />
                        <span>Kode 6-Digit Authenticator</span>
                      </label>
                      <span className="text-[11px]" style={{ color: textSub }}>
                        TOTP 2FA
                      </span>
                    </div>
                    <div className="grid grid-cols-6 gap-2">
                      {totpDigits.map((digit, idx) => (
                        <input
                          key={idx}
                          type="text"
                          maxLength={1}
                          value={digit}
                          aria-label={`Digit OTP ${idx + 1}`}
                          onChange={(e) => {
                            const next = [...totpDigits];
                            next[idx] = e.target.value.slice(-1);
                            setTotpDigits(next);
                          }}
                          className="w-full h-10 text-center font-mono text-sm font-bold border outline-none"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: inputBg,
                            borderColor: borderCol,
                            color: textMain
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={() =>
                    triggerAuthSimulation(
                      hasOtpChannel && !hasCredential
                        ? `OTP ke ${phoneValue}`
                        : `Kredensial (${usernameValue})`
                    )
                  }
                  className="w-full py-2.5 px-4 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-xs hover:opacity-95 transition-opacity cursor-pointer"
                  style={{
                    borderRadius: controlRadius,
                    backgroundColor: palette.primary || '#1D63DC',
                    color: palette.onPrimary || '#FFFFFF'
                  }}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{hasOtpChannel && !hasCredential ? 'Kirim Kode Verifikasi' : 'Masuk'}</span>
                </button>

                {hasCredential && (
                  <div className="text-center">
                    <button
                      type="button"
                      onClick={() =>
                        setAuthFeedback(`Tautan pemulihan kata sandi dikirim ke ${usernameValue}`)
                      }
                      className="text-xs font-medium cursor-pointer hover:underline"
                      style={{ color: palette.primary || '#1D63DC' }}
                    >
                      Lupa password?
                    </button>
                  </div>
                )}

                {(hasSso || hasOAuthGoogle || hasOAuthGithub) && (
                  <div className="relative flex items-center justify-center my-1.5">
                    <div className="border-t w-full" style={{ borderColor: borderCol }} />
                    <span
                      className="px-3 text-[11px]"
                      style={{ backgroundColor: cardSurfaceBg, color: textSub }}
                    >
                      atau
                    </span>
                    <div className="border-t w-full" style={{ borderColor: borderCol }} />
                  </div>
                )}

                {hasSso && (
                  <button
                    type="button"
                    onClick={() => triggerAuthSimulation(authSchema.ssoProviderName)}
                    className="w-full py-2.5 px-4 font-medium text-xs sm:text-sm flex items-center justify-center gap-2.5 border transition-colors hover:bg-slate-50/60 cursor-pointer"
                    style={{
                      borderRadius: controlRadius,
                      borderColor: borderCol,
                      color: textMain,
                      backgroundColor: isDark ? 'rgba(255,255,255,0.02)' : '#FFFFFF'
                    }}
                  >
                    <Globe className="w-4 h-4" style={{ color: palette.primary }} />
                    <span
                      contentEditable
                      suppressContentEditableWarning
                      onClick={(e) => e.stopPropagation()}
                      onBlur={(e) =>
                        onUpdateAuth({ ssoProviderName: e.currentTarget.textContent || '' })
                      }
                      className="outline-none"
                    >
                      {authSchema.ssoProviderName}
                    </span>
                  </button>
                )}

                {(hasOAuthGoogle || hasOAuthGithub) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {hasOAuthGoogle && (
                      <button
                        type="button"
                        onClick={() => triggerAuthSimulation('Google OAuth 2.0')}
                        className="py-2 px-3 text-xs font-medium border flex items-center justify-center gap-2 hover:bg-slate-50/60 cursor-pointer"
                        style={{
                          borderRadius: controlRadius,
                          borderColor: borderCol,
                          color: textMain
                        }}
                      >
                        <Globe className="w-3.5 h-3.5" style={{ color: palette.primary }} />
                        <span>Google</span>
                      </button>
                    )}
                    {hasOAuthGithub && (
                      <button
                        type="button"
                        onClick={() => triggerAuthSimulation('GitHub OAuth 2.0')}
                        className="py-2 px-3 text-xs font-medium border flex items-center justify-center gap-2 hover:bg-slate-50/60 cursor-pointer"
                        style={{
                          borderRadius: controlRadius,
                          borderColor: borderCol,
                          color: textMain
                        }}
                      >
                        <Code2 className="w-3.5 h-3.5" style={{ color: textMain }} />
                        <span>GitHub</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer inside Artboard */}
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

function mutedBg(isDark: boolean, muted?: string) {
  return isDark ? 'rgba(30, 41, 59, 0.7)' : muted || '#EAF5F6';
}
