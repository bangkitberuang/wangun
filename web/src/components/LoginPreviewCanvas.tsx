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
  Layers,
  Sparkles
} from 'lucide-react';
import { BlueprintPayload } from '../types';
import { JabarSmartAsnMark } from './WangunLogo';
import { EcosystemFooter } from './EcosystemFooter';

interface LoginPreviewCanvasProps {
  blueprint: BlueprintPayload;
  onUpdateAuth: (patch: Partial<BlueprintPayload['authSchema']>) => void;
}

export function LoginPreviewCanvas({ blueprint, onUpdateAuth }: LoginPreviewCanvasProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [nipValue, setNipValue] = useState('198505202008011002');
  const [passwordValue, setPasswordValue] = useState('••••••••••••');
  const [totpDigits, setTotpDigits] = useState(['4', '8', '2', '9', '1', '5']);

  const { palette, shape, authSchema, typography, selectedLandmark } = blueprint;
  const isDark = shape.themeMode === 'dark';

  const methods = authSchema.authMethods || [];
  const hasCredential =
    methods.includes('nip_password') ||
    methods.includes('email_password') ||
    methods.length === 0;
  const hasTotp = methods.includes('totp_6digit');
  const hasWaOtp = methods.includes('whatsapp_otp');
  const hasOAuthGoogle = methods.includes('oauth_google');
  const hasOAuthGithub = methods.includes('oauth_github');
  const hasSso =
    methods.includes('sso_smart_jabar') ||
    methods.includes('sso_authelia') ||
    methods.includes('modular_deferred') ||
    authSchema.scope === 'internal';
  const isDeferredModular = methods.includes('modular_deferred');

  const cardRadius = `${shape.borderRadius}px`;
  const controlRadius = `${Math.max(6, Math.round(shape.borderRadius * 0.65))}px`;

  const outerBgClass = authSchema.showMegamendung
    ? isDark
      ? 'bg-megamendung-dark'
      : 'bg-megamendung-light'
    : '';

  const outerBgStyle: React.CSSProperties = authSchema.showMegamendung
    ? {}
    : { backgroundColor: isDark ? '#071712' : palette.background };

  const cardSurfaceBg = isDark ? '#0D1F18' : palette.card;
  const leftPanelBg = isDark
    ? 'linear-gradient(160deg, rgba(6, 78, 59, 0.55) 0%, rgba(15, 23, 42, 0.85) 100%)'
    : `linear-gradient(160deg, ${palette.muted || '#E8F6F8'} 0%, #E0F4F4 55%, #DCF3EC 100%)`;

  const textMain = isDark ? '#F8FAFC' : palette.cardForeground || '#0F172A';
  const textSub = isDark ? '#94A3B8' : palette.mutedForeground || '#475569';
  const borderCol = isDark ? 'rgba(148, 163, 184, 0.2)' : palette.border || '#DCE6F2';

  const illustrationUrl =
    authSchema.illustrationType === 'gedung-sate-asn'
      ? '/assets/gedung-sate-asn.png'
      : `/jabar-assets/landmarks/${encodeURIComponent(
          selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'
        )}`;

  return (
    <div
      className={`w-full min-h-[640px] flex flex-col justify-between transition-all duration-300 ${outerBgClass}`}
      style={{
        ...outerBgStyle,
        fontFamily: `'${typography.bodyFont || 'Inter'}', sans-serif`
      }}
    >
      {/* Top Floating Scope Pill Indicator inside Canvas */}
      <div className="w-full pt-4 px-6 flex items-center justify-between">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-semibold bg-slate-900/80 text-white backdrop-blur-md border border-white/10 shadow-xs">
          <span
            className={`w-2 h-2 rounded-full ${
              authSchema.scope === 'internal' ? 'bg-emerald-400' : 'bg-amber-400'
            }`}
          />
          <span>
            Mode Skema Login:{' '}
            <strong className="uppercase tracking-wider">
              {authSchema.scope === 'internal'
                ? 'Internal Instansi (Wajib SSO)'
                : 'Umum / Publik (OAuth / Authenticator / Modular)'}
            </strong>
          </span>
        </div>

        {isDeferredModular && (
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
            <Layers className="w-3.5 h-3.5" />
            <span>AuthAdapter Modular Aktif (Provider Dapat Ditentukan Kemudian)</span>
          </div>
        )}
      </div>

      {/* Main Centered Split Auth Card */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-8">
        <div
          className="w-full max-w-[940px] overflow-hidden shadow-2xl transition-all duration-300 border"
          style={{
            borderRadius: cardRadius,
            backgroundColor: cardSurfaceBg,
            borderColor: borderCol,
            backdropFilter: `blur(${shape.glassBlur}px)`
          }}
        >
          {/* Top 3-Color Jabar Gradient Accent Bar (Blue -> Gold -> Green) */}
          {authSchema.showTriColorBar && (
            <div
              className="w-full h-1.5"
              style={{
                background:
                  'linear-gradient(90deg, #0284C7 0%, #0EA5E9 30%, #EAB308 55%, #16A34A 85%, #059669 100%)'
              }}
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 min-h-[510px]">
            {/* LEFT PANEL: Jabar Smart ASN Identity & Gedung Sate Illustration */}
            <div
              className="md:col-span-6 p-7 sm:p-9 flex flex-col justify-between relative overflow-hidden"
              style={{ background: leftPanelBg }}
            >
              {/* Top Pill Badge & System Title */}
              <div className="z-10 text-center flex flex-col items-center">
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold shadow-2xs mb-4 border"
                  style={{
                    backgroundColor: isDark ? 'rgba(15, 23, 42, 0.75)' : '#FFFFFF',
                    color: isDark ? '#E2E8F0' : '#334155',
                    borderColor: isDark ? 'rgba(16, 185, 129, 0.3)' : '#E2E8F0'
                  }}
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span
                    contentEditable
                    suppressContentEditableWarning
                    onBlur={(e) => onUpdateAuth({ heroBadge: e.currentTarget.textContent || '' })}
                    className="outline-none focus:ring-1 focus:ring-emerald-500 rounded px-0.5 cursor-text"
                    title="Klik untuk mengedit teks badge instansi langsung di kanvas"
                  >
                    {authSchema.heroBadge}
                  </span>
                </div>

                <h1
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => onUpdateAuth({ heroTitle: e.currentTarget.textContent || '' })}
                  className="text-xl sm:text-2xl font-extrabold tracking-tight leading-snug mb-2.5 outline-none focus:ring-2 focus:ring-sky-500/50 rounded px-1 cursor-text"
                  style={{
                    color: textMain,
                    fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                  }}
                  title="Klik untuk mengubah judul di kanvas"
                >
                  {authSchema.heroTitle}
                </h1>

                <p
                  contentEditable
                  suppressContentEditableWarning
                  onBlur={(e) => onUpdateAuth({ heroSubtitle: e.currentTarget.textContent || '' })}
                  className="text-xs sm:text-[13px] leading-relaxed max-w-sm outline-none focus:ring-1 focus:ring-sky-500/40 rounded px-1 cursor-text"
                  style={{ color: textSub }}
                  title="Klik untuk mengubah deskripsi di kanvas"
                >
                  {authSchema.heroSubtitle}
                </p>
              </div>

              {/* Center/Bottom Illustration (Gedung Sate & ASN or Selected Jabar Landmark) */}
              <div className="my-3 flex flex-col items-center justify-center z-10">
                {authSchema.illustrationType === 'gedung-sate-asn' ? (
                  <img
                    src={illustrationUrl}
                    alt="Ilustrasi Gedung Sate dan ASN Jawa Barat"
                    className={`w-full max-w-[340px] max-h-[250px] object-contain rounded-xl select-none ${
                      isDark ? 'drop-shadow-md' : 'mix-blend-multiply'
                    }`}
                  />
                ) : (
                  <div className="w-full max-w-[340px] h-[220px] rounded-xl overflow-hidden shadow-md border border-white/40 relative">
                    <img
                      src={illustrationUrl}
                      alt="Landmark Jawa Barat"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                {authSchema.showBerakhlak && (
                  <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/85 dark:bg-slate-900/75 backdrop-blur-xs border border-slate-200/70 dark:border-slate-700">
                    <img
                      src="/jabar-assets/logos/logo-berakhlak-1024x1024.png"
                      alt="BerAKHLAK"
                      className="h-4 w-auto object-contain"
                    />
                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">
                      ASN BerAKHLAK • Bangga Melayani Bangsa
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT PANEL: Interactive Login Form & Configurable Auth Schema */}
            <div className="md:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
              {/* Brand Mark & App Title */}
              <div className="flex items-center gap-3 mb-5">
                <JabarSmartAsnMark size={40} />
                <div className="leading-tight">
                  <div
                    className="text-xs sm:text-sm font-black uppercase tracking-wide"
                    style={{ color: textMain }}
                  >
                    {blueprint.projectName || 'JABAR SMART ASN'}
                  </div>
                  <div className="text-[11px] font-medium" style={{ color: textSub }}>
                    {authSchema.scope === 'internal'
                      ? 'Single Sign-On Internal'
                      : 'Portal Akses Pengguna'}
                  </div>
                </div>
              </div>

              {/* Greeting Title ("Wilujeng Sumping!") */}
              <h2
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdateAuth({ greetingTitle: e.currentTarget.textContent || '' })}
                className="text-xl sm:text-2xl font-extrabold tracking-tight mb-1 outline-none focus:ring-2 focus:ring-sky-500/40 rounded px-0.5 cursor-text"
                style={{
                  color: textMain,
                  fontFamily: `'${typography.headingFont || 'Plus Jakarta Sans'}', sans-serif`
                }}
                title="Klik untuk mengedit sapaan login"
              >
                {authSchema.greetingTitle}
              </h2>
              <p
                contentEditable
                suppressContentEditableWarning
                onBlur={(e) => onUpdateAuth({ greetingSubtitle: e.currentTarget.textContent || '' })}
                className="text-xs sm:text-[13px] mb-5 outline-none focus:ring-1 focus:ring-sky-500/40 rounded px-0.5 cursor-text"
                style={{ color: textSub }}
              >
                {authSchema.greetingSubtitle}
              </p>

              {/* Form Fields based on Selected Auth Methods */}
              <div className="space-y-3.5">
                {hasCredential && (
                  <>
                    <div>
                      <label
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: textMain }}
                      >
                        {methods.includes('nip_password') || authSchema.scope === 'internal'
                          ? 'Username / NIP'
                          : 'Email / Username'}
                      </label>
                      <div
                        className="flex items-center gap-2.5 px-3.5 py-2.5 border transition-colors"
                        style={{
                          borderRadius: controlRadius,
                          backgroundColor: isDark ? '#132A21' : '#EEF3FA',
                          borderColor: borderCol
                        }}
                      >
                        <User className="w-4 h-4 shrink-0" style={{ color: textSub }} />
                        <input
                          type="text"
                          value={nipValue}
                          onChange={(e) => setNipValue(e.target.value)}
                          aria-label="Username atau NIP"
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
                          backgroundColor: isDark ? '#132A21' : '#EEF3FA',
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
                          className="text-slate-400 hover:text-slate-600"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                  </>
                )}

                {hasWaOtp && (
                  <div>
                    <label
                      className="block text-xs font-semibold mb-1.5"
                      style={{ color: textMain }}
                    >
                      Nomor WhatsApp Aktif (OTP 6-Digit)
                    </label>
                    <div
                      className="flex items-center gap-2.5 px-3.5 py-2.5 border"
                      style={{
                        borderRadius: controlRadius,
                        backgroundColor: isDark ? '#132A21' : '#EEF3FA',
                        borderColor: borderCol
                      }}
                    >
                      <Smartphone className="w-4 h-4 shrink-0 text-emerald-600" />
                      <input
                        type="text"
                        defaultValue="+62 812-2035-0360"
                        aria-label="Nomor WhatsApp"
                        className="w-full bg-transparent text-xs sm:text-sm font-medium outline-none"
                        style={{ color: textMain }}
                      />
                    </div>
                  </div>
                )}

                {hasTotp && (
                  <div className="pt-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <label
                        className="flex items-center gap-1.5 text-xs font-semibold"
                        style={{ color: textMain }}
                      >
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Kode 6-Digit Authenticator (TOTP 2FA)</span>
                      </label>
                      <span className="text-[10px] font-medium" style={{ color: textSub }}>
                        Google Authenticator / Authelia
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
                          className="w-full h-10 text-center font-mono text-sm font-bold border outline-none focus:ring-2"
                          style={{
                            borderRadius: controlRadius,
                            backgroundColor: isDark ? '#132A21' : '#F8FAFC',
                            borderColor: borderCol,
                            color: textMain
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Primary Submit Button ("Masuk") */}
                <button
                  type="button"
                  className="w-full py-2.5 px-4 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md hover:opacity-95 transition-all cursor-pointer"
                  style={{
                    borderRadius: controlRadius,
                    backgroundColor: palette.primary || '#1D63DC',
                    color: palette.onPrimary || '#FFFFFF'
                  }}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>{hasWaOtp && !hasCredential ? 'Kirim Kode OTP' : 'Masuk'}</span>
                </button>

                {hasCredential && (
                  <div className="text-center">
                    <span
                      className="text-xs font-semibold cursor-pointer hover:underline"
                      style={{ color: palette.primary || '#1D63DC' }}
                    >
                      Lupa password?
                    </span>
                  </div>
                )}

                {/* Divider "atau" */}
                {(hasSso || hasOAuthGoogle || hasOAuthGithub) && (
                  <div className="relative flex items-center justify-center my-2">
                    <div className="border-t w-full" style={{ borderColor: borderCol }} />
                    <span
                      className="px-3 text-[11px] font-medium"
                      style={{ backgroundColor: cardSurfaceBg, color: textSub }}
                    >
                      atau
                    </span>
                    <div className="border-t w-full" style={{ borderColor: borderCol }} />
                  </div>
                )}

                {/* Secondary SSO Button ("Login dengan Smart Jabar" / Custom SSO) */}
                {hasSso && (
                  <button
                    type="button"
                    className="w-full py-2.5 px-4 font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 border transition-all hover:bg-slate-50/60 dark:hover:bg-slate-800/50 cursor-pointer"
                    style={{
                      borderRadius: controlRadius,
                      borderColor: borderCol,
                      color: textMain,
                      backgroundColor: isDark ? 'rgba(255,255,255,0.03)' : '#FFFFFF'
                    }}
                  >
                    <span className="w-5 h-5 rounded-full flex items-center justify-center bg-sky-500/15 text-sky-600 border border-sky-500/30">
                      <Globe className="w-3 h-3" />
                    </span>
                    <span
                      contentEditable
                      suppressContentEditableWarning
                      onBlur={(e) =>
                        onUpdateAuth({ ssoProviderName: e.currentTarget.textContent || '' })
                      }
                      className="outline-none"
                      title="Klik untuk mengedit label tombol SSO"
                    >
                      {authSchema.ssoProviderName}
                    </span>
                  </button>
                )}

                {/* Public OAuth Buttons (Google / GitHub) */}
                {(hasOAuthGoogle || hasOAuthGithub) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {hasOAuthGoogle && (
                      <button
                        type="button"
                        className="py-2 px-3 text-xs font-semibold border flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800"
                        style={{
                          borderRadius: controlRadius,
                          borderColor: borderCol,
                          color: textMain
                        }}
                      >
                        <Globe className="w-3.5 h-3.5 text-sky-500" />
                        <span>Google OAuth</span>
                      </button>
                    )}
                    {hasOAuthGithub && (
                      <button
                        type="button"
                        className="py-2 px-3 text-xs font-semibold border flex items-center justify-center gap-2 hover:bg-slate-50 dark:hover:bg-slate-800"
                        style={{
                          borderRadius: controlRadius,
                          borderColor: borderCol,
                          color: textMain
                        }}
                      >
                        <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                        <span>GitHub OAuth</span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Official Footer inside Login Preview */}
      <EcosystemFooter
        appName={blueprint.projectName || 'Jabar Smart ASN'}
        appVersion={blueprint.appVersion || 'v1.0.1'}
        organizationText={
          blueprint.organizationName ||
          'Pemerintah Daerah Provinsi Jawa Barat • Badan Kepegawaian Daerah'
        }
        variant={isDark ? 'dark' : 'light'}
        compact
      />
    </div>
  );
}
