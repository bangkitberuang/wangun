import React from 'react';
import { AnimatedBgConfig, ColorPaletteItem } from '../types';

interface AnimatedBackgroundLayerProps {
  config: AnimatedBgConfig;
  palette: ColorPaletteItem;
  isDark: boolean;
}

export function AnimatedBackgroundLayer({
  config,
  palette,
  isDark
}: AnimatedBackgroundLayerProps) {
  const { presetId, speed = 1, intensity = 75, paused = false } = config;
  const durationSec = Math.max(3, Math.round(10 / Math.max(0.25, speed)));
  const alpha = Math.max(0.15, Math.min(1, intensity / 100));

  const primary = palette.primary || '#1D63DC';
  const secondary = palette.secondary || '#0D9488';
  const accent = palette.accent || '#EAB308';

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none ${
        paused ? 'anim-paused' : ''
      }`}
      style={{
        ['--anim-duration' as any]: `${durationSec}s`,
        opacity: alpha
      }}
      aria-hidden="true"
    >
      {/* 1. AURORA LIQUID GLASS MESH (React Bits / 21st.dev) */}
      {presetId === 'aurora-liquid-mesh' && (
        <>
          <div
            className="anim-aurora-1 absolute -top-24 -left-20 w-[440px] h-[440px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${primary}${isDark ? '55' : '38'} 0%, transparent 70%)`
            }}
          />
          <div
            className="anim-aurora-2 absolute top-12 -right-20 w-[460px] h-[420px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${secondary}${isDark ? '50' : '36'} 0%, transparent 70%)`
            }}
          />
          <div
            className="anim-aurora-1 absolute -bottom-28 left-1/3 w-[380px] h-[360px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${accent}${isDark ? '40' : '28'} 0%, transparent 70%)`
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, ${
                isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)'
              } 1px, transparent 1px), linear-gradient(to bottom, ${
                isDark ? 'rgba(255,255,255,0.035)' : 'rgba(15,23,42,0.035)'
              } 1px, transparent 1px)`,
              backgroundSize: '44px 44px'
            }}
          />
        </>
      )}

      {/* 2. DYNAMIC PRISM & MOSAIC SKY (@kedhareswer · 21st.dev) */}
      {presetId === 'webgl-prism-sky' && (
        <>
          <div
            className="anim-prism-sweep absolute -top-32 left-1/2 -translate-x-1/2 w-[900px] h-[520px] blur-2xl"
            style={{
              background: `conic-gradient(from 180deg at 50% 0%, ${primary}45 0deg, ${secondary}40 120deg, ${accent}38 240deg, ${primary}45 360deg)`
            }}
          />
          {/* Mosaic Prism Tiles */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, ${primary}${
                isDark ? '22' : '16'
              } 1px, transparent 1px), linear-gradient(to bottom, ${secondary}${
                isDark ? '22' : '16'
              } 1px, transparent 1px)`,
              backgroundSize: '36px 36px',
              maskImage: 'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 80% 70% at 50% 35%, #000 40%, transparent 100%)'
            }}
          />
        </>
      )}

      {/* 3. LIQUID GLASS TILE & CAUSTIC RIPPLE (@shepovalovdenis · 21st.dev) */}
      {presetId === 'liquid-ripple-grid' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="anim-ripple-1 absolute w-[360px] h-[360px] rounded-full border-2"
            style={{
              borderColor: `${primary}55`,
              boxShadow: `0 0 60px ${primary}30, inset 0 0 40px ${secondary}25`
            }}
          />
          <div
            className="anim-ripple-2 absolute w-[520px] h-[520px] rounded-full border-2"
            style={{
              borderColor: `${secondary}45`,
              boxShadow: `0 0 80px ${secondary}25`
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(${primary}${
                isDark ? '28' : '22'
              } 1.5px, transparent 1.5px)`,
              backgroundSize: '28px 28px'
            }}
          />
        </div>
      )}

      {/* 4. PERSPECTIVE HORIZON MOTION GRID (Scrolltide / React Bits) */}
      {presetId === 'cyber-perspective-grid' && (
        <>
          <div
            className="absolute top-0 inset-x-0 h-56"
            style={{
              background: `radial-gradient(ellipse 75% 65% at 50% 0%, ${primary}${
                isDark ? '50' : '32'
              } 0%, transparent 80%)`
            }}
          />
          <div
            className="absolute inset-x-0 bottom-0 h-[340px] overflow-hidden"
            style={{ perspective: '420px' }}
          >
            <div
              className="anim-grid-scroll w-full h-[520px] origin-top"
              style={{
                transform: 'rotateX(58deg) translateY(-40px)',
                backgroundImage: `linear-gradient(to right, ${primary}${
                  isDark ? '45' : '30'
                } 1px, transparent 1px), linear-gradient(to bottom, ${secondary}${
                  isDark ? '45' : '30'
                } 1px, transparent 1px)`,
                backgroundSize: '48px 48px'
              }}
            />
          </div>
        </>
      )}

      {/* 5. FLOATING PARTICLE & CONSTELLATION NETWORK (React Bits) */}
      {presetId === 'constellation-particle-flow' && (
        <svg
          viewBox="0 0 900 540"
          className="anim-constellation w-full h-full object-cover"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <radialGradient id="node-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={primary} stopOpacity="0.45" />
              <stop offset="100%" stopColor={primary} stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="240" cy="180" r="140" fill="url(#node-glow)" />
          <circle cx="670" cy="240" r="160" fill="url(#node-glow)" />
          <g stroke={primary} strokeOpacity={isDark ? '0.32' : '0.22'} strokeWidth="1.2">
            <line x1="120" y1="110" x2="250" y2="170" />
            <line x1="250" y1="170" x2="410" y2="120" />
            <line x1="410" y1="120" x2="560" y2="195" />
            <line x1="560" y1="195" x2="730" y2="130" />
            <line x1="250" y1="170" x2="310" y2="320" />
            <line x1="310" y1="320" x2="560" y2="195" />
            <line x1="560" y1="195" x2="660" y2="345" />
            <line x1="150" y1="360" x2="310" y2="320" />
          </g>
          {[
            [120, 110, primary],
            [250, 170, secondary],
            [410, 120, accent],
            [560, 195, primary],
            [730, 130, secondary],
            [310, 320, primary],
            [660, 345, accent],
            [150, 360, secondary]
          ].map(([cx, cy, col], idx) => (
            <g key={idx}>
              <circle cx={cx as number} cy={cy as number} r="8" fill={col as string} fillOpacity="0.22" />
              <circle cx={cx as number} cy={cy as number} r="3.5" fill={col as string} />
            </g>
          ))}
        </svg>
      )}

      {/* 6. ARCHITECTURAL SPOTLIGHT BEAMS & DOT MATRIX (Jiro.build / Linear) */}
      {presetId === 'spotlight-radial-beams' && (
        <>
          <div
            className="anim-prism-sweep absolute -top-28 left-1/4 w-[620px] h-[440px] blur-2xl"
            style={{
              background: `conic-gradient(from 155deg at 50% 0%, transparent 0deg, ${primary}${
                isDark ? '48' : '30'
              } 28deg, ${secondary}${isDark ? '38' : '24'} 55deg, transparent 90deg)`
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(${
                isDark ? 'rgba(255,255,255,0.14)' : 'rgba(15,23,42,0.12)'
              } 1px, transparent 1px)`,
              backgroundSize: '22px 22px'
            }}
          />
        </>
      )}

      {/* 7. ANIMATED MEGAMENDUNG CLOUD DRIFT (Khas Jawa Barat) */}
      {presetId === 'batik-megamendung-motion' && (
        <>
          <div
            className="anim-aurora-1 absolute -top-20 left-1/3 w-[500px] h-[340px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${primary}35 0%, ${secondary}25 55%, transparent 80%)`
            }}
          />
          <div
            className="anim-cloud-drift absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='160' height='96' viewBox='0 0 160 96' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='${encodeURIComponent(
                primary
              )}' stroke-width='1.5' stroke-opacity='${isDark ? '0.18' : '0.13'}'%3E%3Cpath d='M22 58c-9 0-16-6-16-14 0-7 5-12 12-13 3-9 12-15 23-15 12 0 21 7 24 16 8 1 14 7 14 14 0 7-6 12-15 12H22z'/%3E%3Cpath d='M26 53c-6 0-11-4-11-9 0-5 4-8 9-9 2-6 9-10 17-10 9 0 15 5 17 11 6 1 10 5 10 9 0 5-4 8-10 8H26z'/%3E%3Cpath d='M98 84c-9 0-16-6-16-14 0-7 5-12 12-13 3-9 12-15 23-15 12 0 21 7 24 16 8 1 14 7 14 14 0 7-6 12-15 12H98z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '180px 108px'
            }}
          />
        </>
      )}

      {/* 8. RADIAL-DAMPED 56PX ARCHITECTURAL GRID (Maliki Studio · GayaTutorV2) */}
      {presetId === 'maliki-dark-damped-grid' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `linear-gradient(to right, ${primary}${
                isDark ? '2E' : '1F'
              } 1px, transparent 1px), linear-gradient(to bottom, ${secondary}${
                isDark ? '2E' : '1F'
              } 1px, transparent 1px)`,
              backgroundSize: '56px 56px'
            }}
          />
          {/* Center Radial Damping Mask so foreground typography remains crisp */}
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'radial-gradient(ellipse 68% 54% at 50% 34%, rgba(7, 9, 15, 0.72) 0%, rgba(7, 9, 15, 0.15) 75%, transparent 100%)'
                : 'radial-gradient(ellipse 68% 54% at 50% 34%, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.15) 75%, transparent 100%)'
            }}
          />
          <div
            className="anim-aurora-1 absolute -top-24 left-1/2 -translate-x-1/2 w-[540px] h-[260px] rounded-full blur-3xl"
            style={{
              background: `radial-gradient(circle, ${primary}38 0%, ${secondary}24 60%, transparent 85%)`
            }}
          />
        </>
      )}

      {/* 9. 3D POP-UP CARDSTOCK PAPERCRAFT LAYERS (xikhar/papercraft) */}
      {presetId === 'papercraft-cardstock-layers' && (
        <svg
          viewBox="0 0 1200 600"
          className="w-full h-full object-cover"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <filter id="paper-cut-shadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow
                dx="0"
                dy="-6"
                stdDeviation="8"
                floodColor={isDark ? '#000000' : primary}
                floodOpacity={isDark ? '0.45' : '0.18'}
              />
            </filter>
          </defs>
          <g className="anim-aurora-1" filter="url(#paper-cut-shadow)">
            <path
              d="M0 390 C 260 340, 460 440, 740 370 C 960 315, 1080 365, 1200 340 L 1200 600 L 0 600 Z"
              fill={primary}
              fillOpacity={isDark ? '0.24' : '0.14'}
              stroke={primary}
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
          </g>
          <g className="anim-aurora-2" filter="url(#paper-cut-shadow)">
            <path
              d="M0 455 C 220 495, 510 395, 810 445 C 1010 478, 1110 430, 1200 440 L 1200 600 L 0 600 Z"
              fill={secondary}
              fillOpacity={isDark ? '0.28' : '0.16'}
              stroke={secondary}
              strokeOpacity="0.5"
              strokeWidth="1.5"
            />
          </g>
          <g filter="url(#paper-cut-shadow)">
            <path
              d="M0 520 C 310 485, 620 545, 920 500 C 1070 478, 1150 510, 1200 505 L 1200 600 L 0 600 Z"
              fill={accent}
              fillOpacity={isDark ? '0.22' : '0.14'}
              stroke={accent}
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          </g>
        </svg>
      )}

      {/* 10. MINIMALIST ATMOSPHERIC SOLAR HORIZON (@artzenne · Violet Haze & Solar Peak) */}
      {presetId === 'artzenne-solar-horizon' && (
        <>
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${primary}${isDark ? '38' : '22'} 0%, ${secondary}${
                isDark ? '2E' : '1A'
              } 52%, ${accent}${isDark ? '28' : '18'} 100%)`
            }}
          />
          <div
            className="anim-aurora-1 absolute top-14 left-1/2 -translate-x-1/2 w-[320px] h-[320px] rounded-full blur-2xl"
            style={{
              background: `radial-gradient(circle, ${accent}${isDark ? '55' : '42'} 0%, ${primary}22 58%, transparent 78%)`
            }}
          />
          <svg
            viewBox="0 0 1200 320"
            className="absolute inset-x-0 bottom-0 w-full h-44 object-cover"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 240 L 220 155 L 430 225 L 690 120 L 940 215 L 1110 165 L 1200 205 L 1200 320 L 0 320 Z"
              fill={primary}
              fillOpacity={isDark ? '0.24' : '0.13'}
            />
            <path
              d="M0 275 L 310 195 L 570 255 L 860 175 L 1200 245 L 1200 320 L 0 320 Z"
              fill={secondary}
              fillOpacity={isDark ? '0.3' : '0.16'}
            />
          </svg>
        </>
      )}

      {/* 11. CLEAN STATIC ARCHITECTURAL SURFACE */}
      {presetId === 'clean-static-minimal' && (
        <div
          className="absolute top-0 inset-x-0 h-64"
          style={{
            background: `radial-gradient(ellipse 70% 50% at 50% 0%, ${primary}18 0%, transparent 100%)`
          }}
        />
      )}
    </div>
  );
}
