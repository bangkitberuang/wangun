import React from 'react';

export function WangunLogo({ size = 28, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="WANGUN Logo"
    >
      <defs>
        <linearGradient id="wg-em" x1="6" y1="8" x2="36" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id="wg-tl" x1="20" y1="14" x2="54" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#0F766E" />
        </linearGradient>
        <linearGradient id="wg-bl" x1="28" y1="6" x2="58" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#0369A1" />
        </linearGradient>
        <linearGradient id="wg-am" x1="34" y1="34" x2="58" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <rect x="6" y="10" width="18" height="44" rx="7" fill="url(#wg-em)" />
      <path
        d="M18 16C18 11.5817 21.5817 8 26 8H38C42.4183 8 46 11.5817 46 16V36C46 40.4183 42.4183 44 38 44H26C21.5817 44 18 40.4183 18 36V16Z"
        fill="url(#wg-tl)"
        opacity="0.92"
      />
      <rect x="32" y="8" width="26" height="22" rx="7" fill="url(#wg-bl)" />
      <rect x="32" y="34" width="26" height="20" rx="7" fill="url(#wg-am)" />
      <rect x="23" y="20" width="15" height="15" rx="4" fill="#FFFFFF" fillOpacity="0.94" />
    </svg>
  );
}

export function JabarSmartAsnMark({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Brand Mark"
    >
      {/* 3-ribbon wave emblem matching Jabar Smart ASN mark */}
      <rect x="6" y="6" width="52" height="52" rx="16" fill="#F0F9FF" />
      <path
        d="M14 22C14 14.5 23 10 34 10C43 10 50 13.5 50 19.5C50 24.5 43 26.5 31 25.5C20 24.5 14 26 14 22Z"
        fill="#0284C7"
      />
      <path
        d="M14 33C14 27 24 25 35 27.5C45 29.8 50 32.5 50 38C50 42.5 41 43.5 29 40.5C19 38 14 37.5 14 33Z"
        fill="#16A34A"
      />
      <path
        d="M14 45.5C14 41 22 40.5 33 43C43 45.2 50 46 50 50.5C50 54.5 42 56 31 55C21 54 14 50 14 45.5Z"
        fill="#EAB308"
      />
    </svg>
  );
}
