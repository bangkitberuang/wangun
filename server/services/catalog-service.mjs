import fs from 'node:fs';
import path from 'node:path';

export function parseCsvContent(content) {
  const rows = [];
  let row = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        row.push(field.trim());
        field = '';
      } else if (ch === '\n' || (ch === '\r' && next === '\n')) {
        if (ch === '\r') i++;
        row.push(field.trim());
        if (row.some((cell) => cell !== '')) {
          rows.push(row);
        }
        row = [];
        field = '';
      } else {
        field += ch;
      }
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== '')) {
      rows.push(row);
    }
  }

  if (rows.length === 0) return [];
  const headers = rows[0];
  return rows.slice(1).map((cells) => {
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cells[idx] ?? '';
    });
    return obj;
  });
}

export const NALAR_17_LIBRARIES = [
  {
    id: 'lucide-icons',
    name: 'Lucide Icons',
    category: 'Ikon & Animasi',
    repo: 'https://github.com/lucide-icons/lucide',
    focus: '2.000+ ikon SVG 24x24 konsisten lintas platform.',
    platforms: ['react', 'nextjs', 'vue', 'flutter', 'html-tailwind']
  },
  {
    id: 'radix-ui',
    name: 'Radix UI Primitives',
    category: 'React & Enterprise',
    repo: 'https://github.com/radix-ui/primitives',
    focus: 'Komponen headless aksesibel WAI-ARIA (Dialog, Popover, Tabs, Menu).',
    platforms: ['react', 'nextjs', 'shadcn']
  },
  {
    id: 'react-spectrum',
    name: 'Adobe React Spectrum & Aria',
    category: 'React & Enterprise',
    repo: 'https://github.com/adobe/react-spectrum',
    focus: 'Hooks interaksi aksesibel untuk keyboard, screen-reader, dan sentuhan.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'chakra-ui',
    name: 'Chakra UI',
    category: 'React & Enterprise',
    repo: 'https://github.com/chakra-ui/chakra-ui',
    focus: 'Sistem komponen modular berbasis token CSS untuk dashboard.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'mui',
    name: 'Material UI (MUI)',
    category: 'React & Enterprise',
    repo: 'https://github.com/mui/material-ui',
    focus: 'Komponen enterprise lengkap termasuk DataGrid dan DatePickers.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'segment-evergreen',
    name: 'Segment Evergreen',
    category: 'React & Enterprise',
    repo: 'https://github.com/segmentio/evergreen',
    focus: 'Kepadatan informasi B2B SaaS, tabel data, dan filter.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'tw-elements',
    name: 'TW Elements',
    category: 'React & Enterprise',
    repo: 'https://github.com/mdbootstrap/TW-Elements',
    focus: '500+ komponen Tailwind CSS berlisensi MIT.',
    platforms: ['html-tailwind', 'react', 'nextjs', 'vue']
  },
  {
    id: 'tambo-ai',
    name: 'Tambo AI',
    category: 'Ikon & Animasi',
    repo: 'https://github.com/tambo-ai/tambo',
    focus: 'Generative UI SDK untuk React dengan streaming props & MCP.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'react-bits',
    name: 'React Bits',
    category: 'Ikon & Animasi',
    repo: 'https://github.com/DavidHDev/react-bits',
    focus: '215+ komponen micro-interaction dan animasi interaktif React.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'naive-ui',
    name: 'Naive UI (Vue 3)',
    category: 'Vue & Streaming SSR',
    repo: 'https://github.com/tusen-ai/naive-ui',
    focus: '90+ komponen Vue 3 dengan TypeScript theme engine & llms.txt.',
    platforms: ['vue', 'nuxtjs', 'nuxt-ui']
  },
  {
    id: 'vuetify',
    name: 'Vuetify',
    category: 'Vue & Streaming SSR',
    repo: 'https://github.com/vuetifyjs/vuetify',
    focus: 'Komponen Material Design untuk aplikasi Vue.js.',
    platforms: ['vue', 'nuxtjs']
  },
  {
    id: 'marko',
    name: 'Marko',
    category: 'Vue & Streaming SSR',
    repo: 'https://github.com/marko-js/marko',
    focus: 'Streaming SSR berkecepatan tinggi dengan progressive hydration.',
    platforms: ['html-tailwind', 'astro']
  },
  {
    id: 'flutter',
    name: 'Flutter & Awesome Flutter',
    category: 'Mobile & Python GUI',
    repo: 'https://github.com/flutter/flutter',
    focus: 'SDK multi-platform native 60/120fps untuk iOS, Android, Desktop, & Web.',
    platforms: ['flutter']
  },
  {
    id: 'ionic',
    name: 'Ionic Framework',
    category: 'Mobile & Python GUI',
    repo: 'https://github.com/ionic-team/ionic-framework',
    focus: 'Komponen mobile & PWA lintas platform berbasis Web Components.',
    platforms: ['react', 'vue', 'angular']
  },
  {
    id: 'react-native-elements',
    name: 'React Native Elements',
    category: 'Mobile & Python GUI',
    repo: 'https://github.com/react-native-elements/react-native-elements',
    focus: 'Toolkit komponen React Native dengan tema terpusat.',
    platforms: ['react-native']
  },
  {
    id: 'nativebase',
    name: 'NativeBase',
    category: 'Mobile & Python GUI',
    repo: 'https://github.com/GeekyAnts/NativeBase',
    focus: 'Komponen mobile-first universal untuk React Native & Web.',
    platforms: ['react-native', 'nextjs']
  },
  {
    id: 'gradio',
    name: 'Gradio (Python GUI)',
    category: 'Mobile & Python GUI',
    repo: 'https://github.com/gradio-app/gradio',
    focus: 'Antarmuka web interaktif berbasis Python untuk aplikasi AI/ML.',
    platforms: ['python-gradio', 'html-tailwind']
  }
];

export const TECH_STACKS_22 = [
  { id: 'react', name: 'React 19 + Vite', group: 'Web & Fullstack' },
  { id: 'nextjs', name: 'Next.js App Router', group: 'Web & Fullstack' },
  { id: 'shadcn', name: 'React + shadcn/ui + Radix', group: 'Web & Fullstack' },
  { id: 'vue', name: 'Vue 3 + Vite', group: 'Web & Fullstack' },
  { id: 'nuxtjs', name: 'Nuxt 3 Fullstack', group: 'Web & Fullstack' },
  { id: 'nuxt-ui', name: 'Nuxt UI', group: 'Web & Fullstack' },
  { id: 'svelte', name: 'SvelteKit', group: 'Web & Fullstack' },
  { id: 'astro', name: 'Astro Islands / SSR', group: 'Web & Fullstack' },
  { id: 'angular', name: 'Angular Standalone', group: 'Web & Fullstack' },
  { id: 'laravel', name: 'Laravel + Inertia/Blade', group: 'Web & Fullstack' },
  { id: 'html-tailwind', name: 'HTML5 + Tailwind CSS + TS', group: 'Web & Fullstack' },
  { id: 'threejs', name: 'Three.js / WebGL / R3F', group: 'Web & Fullstack' },
  { id: 'flutter', name: 'Flutter Multi-Platform', group: 'Mobile & Desktop' },
  { id: 'react-native', name: 'React Native / Expo', group: 'Mobile & Desktop' },
  { id: 'swiftui', name: 'SwiftUI (iOS / macOS)', group: 'Mobile & Desktop' },
  { id: 'jetpack-compose', name: 'Jetpack Compose (Android)', group: 'Mobile & Desktop' },
  { id: 'javafx', name: 'JavaFX Desktop', group: 'Mobile & Desktop' },
  { id: 'wpf', name: 'WPF (.NET Desktop)', group: 'Mobile & Desktop' },
  { id: 'winui', name: 'WinUI 3', group: 'Mobile & Desktop' },
  { id: 'avalonia', name: 'Avalonia UI Cross-Platform', group: 'Mobile & Desktop' },
  { id: 'uno', name: 'Uno Platform', group: 'Mobile & Desktop' },
  { id: 'uwp', name: 'UWP Windows', group: 'Mobile & Desktop' }
];

export const LOGIN_SCHEMA_PRESETS = [
  {
    id: 'internal-split-sso',
    scope: 'internal',
    name: 'Internal — Split Panel & Single Sign-On',
    badge: 'Internal SSO',
    description:
      'Layout dua panel bersih untuk aplikasi internal: panel identitas visual di kiri serta form kredensial + tombol Single Sign-On terpadu di kanan.',
    authMethods: ['credentials', 'sso_primary'],
    ssoProviderName: 'Masuk dengan SSO Terpadu',
    greetingTitle: 'Selamat Datang',
    greetingSubtitle: 'Masuk menggunakan akun internal Anda untuk melanjutkan',
    heroBadge: 'Akses Internal Terintegrasi',
    heroTitle: 'Portal Kerja & Operasional Terpadu',
    heroSubtitle: 'Satu akun SSO untuk mengakses seluruh modul layanan dan pengelolaan data secara aman.',
    layoutVariant: 'split-card',
    showBatikPattern: true,
    showTopAccentBar: true
  },
  {
    id: 'internal-authelia-gate',
    scope: 'internal',
    name: 'Internal — Zero-Trust SSO + TOTP 2FA',
    badge: 'SSO + 2FA',
    description:
      'Kartu login ringkas di tengah layar dengan tombol SSO gateway dan verifikasi kode 6-digit Authenticator.',
    authMethods: ['sso_primary', 'totp_6digit'],
    ssoProviderName: 'Lanjutkan dengan SSO Portal',
    greetingTitle: 'Verifikasi Akses Internal',
    greetingSubtitle: 'Masukkan kode 6-digit dari aplikasi Authenticator Anda',
    heroBadge: 'Keamanan Dua Langkah',
    heroTitle: 'Autentikasi Terproteksi 2FA',
    heroSubtitle: 'Setiap sesi internal diverifikasi menggunakan Single Sign-On dan token waktu nyata.',
    layoutVariant: 'centered-card',
    showBatikPattern: false,
    showTopAccentBar: true
  },
  {
    id: 'public-oauth-authenticator',
    scope: 'public',
    name: 'Umum — OAuth 2.0 & Authenticator (TOTP)',
    badge: 'OAuth / 2FA',
    description:
      'Skema aplikasi publik dengan login Google/GitHub OAuth, email/password, dan opsi 6-digit Authenticator.',
    authMethods: ['credentials', 'oauth_google', 'oauth_github', 'totp_6digit'],
    ssoProviderName: 'Masuk dengan Google',
    greetingTitle: 'Masuk ke Akun Anda',
    greetingSubtitle: 'Gunakan akun OAuth atau email terdaftar',
    heroBadge: 'Platform Layanan Digital',
    heroTitle: 'Kelola Workspace Anda dalam Satu Tempat',
    heroSubtitle: 'Autentikasi standar OAuth 2.0 dengan dukungan proteksi Two-Factor Authenticator.',
    layoutVariant: 'split-card',
    showBatikPattern: false,
    showTopAccentBar: false
  },
  {
    id: 'public-otp-passwordless',
    scope: 'public',
    name: 'Umum — Tanpa Password (OTP / Magic Link)',
    badge: 'OTP / Magic Link',
    description:
      'Login praktis menggunakan nomor WhatsApp atau email untuk menerima kode OTP sekali pakai.',
    authMethods: ['otp_channel'],
    ssoProviderName: 'Kirim Kode Verifikasi',
    greetingTitle: 'Masuk Tanpa Kata Sandi',
    greetingSubtitle: 'Masukkan nomor WhatsApp atau email untuk menerima kode OTP',
    heroBadge: 'Verifikasi Cepat',
    heroTitle: 'Akses Instan dengan Kode Sekali Pakai',
    heroSubtitle: 'Tanpa perlu mengingat kata sandi baru.',
    layoutVariant: 'centered-card',
    showBatikPattern: false,
    showTopAccentBar: false
  },
  {
    id: 'public-deferred-modular',
    scope: 'public',
    name: 'Umum — Ditentukan Kemudian (Modular Auth)',
    badge: 'Modular',
    description:
      'Menyiapkan antarmuka login bersih dan AuthAdapter modular di kode backend agar provider (OAuth, Authenticator, atau SSO) dapat dipilih belakangan.',
    authMethods: ['modular_deferred', 'credentials', 'oauth_google'],
    ssoProviderName: 'Masuk dengan Provider Pilihan',
    greetingTitle: 'Masuk ke Aplikasi',
    greetingSubtitle: 'Skema autentikasi bersifat modular dan dapat dikonfigurasi sesuai kebutuhan',
    heroBadge: 'Arsitektur Modular',
    heroTitle: 'Siap Dipasang Provider Autentikasi Apa Pun',
    heroSubtitle: 'Kontrak desain menyiapkan lapisan AuthAdapter sehingga metode login bisa ditetapkan kapan saja.',
    layoutVariant: 'split-card',
    showBatikPattern: false,
    showTopAccentBar: true
  }
];

export const COMPONENT_MENU_21DEV = [
  {
    id: 'glass-toolbar',
    name: 'Glass Toolbar Pill',
    author: '@deepraj21',
    source: '21st.dev',
    url: 'https://21st.dev/@deepraj21/components/glass-toolbar',
    category: 'Toolbar & Navigasi',
    blockType: 'navbar',
    variant: 'glass-toolbar',
    colSpan: 12,
    description: 'Toolbar melayang bentuk kapsul pil dengan estetika liquid glass ala iOS & indikator tab aktif.'
  },
  {
    id: 'dropdown-navigation',
    name: 'Dropdown Multi-Level Navigation',
    author: '@ln-dev7',
    source: '21st.dev',
    url: 'https://21st.dev/@ln-dev7/components/dorpdown-navigation',
    category: 'Toolbar & Navigasi',
    blockType: 'navbar',
    variant: 'dropdown-navigation',
    colSpan: 12,
    description: 'Menu navigasi multi-level interaktif dengan pill submenu, kategori cepat, & aksi utama.'
  },
  {
    id: 'ai-app-builder-hero',
    name: 'AI App Builder Interactive Hero',
    author: '@kedhareswer',
    source: '21st.dev',
    url: 'https://21st.dev/@kedhareswer/templates/ai-app-builder-landing-page-template',
    category: 'Hero & Header',
    blockType: 'hero',
    variant: 'ai-app-builder-hero',
    colSpan: 12,
    description: 'Hero interaktif dengan prompt composer langsung, tag saran cepat, & kartu permukaan glass.'
  },
  {
    id: 'treasury-fintech-hero',
    name: 'Treasury Management Split Hero',
    author: '@kedhareswer',
    source: '21st.dev',
    url: 'https://21st.dev/@kedhareswer/templates/treasury-management-fintech-landing-page',
    category: 'Hero & Header',
    blockType: 'hero',
    variant: 'treasury-fintech-hero',
    colSpan: 12,
    description: 'Hero dua kolom berisi ringkasan saldo/anggaran interaktif, grafik mini, & aksi cepat.'
  },
  {
    id: 'peak-chart',
    name: 'Peak Chart (Glowing Line Curve)',
    author: '@louisstudios',
    source: '21st.dev',
    url: 'https://21st.dev/@louisstudios/components/peak-chart',
    category: 'Chart & KPI',
    blockType: 'chart',
    variant: 'peak-chart',
    colSpan: 6,
    description: 'Kartu statistik dengan kurva SVG line chart bercahaya halus, titik puncak, & tooltip metrik.'
  },
  {
    id: 'glassy-dashboard',
    name: 'Glassy Dashboard Stat Tiles',
    author: '@automateflows',
    source: '21st.dev',
    url: 'https://21st.dev/@automateflows/components/glassy-dashboard',
    category: 'Chart & KPI',
    blockType: 'kpi',
    variant: 'glassy-dashboard',
    colSpan: 12,
    description: 'Kartu KPI workspace responsif dengan progress bar berlapis, kontrol blur, & ringkasan laporan.'
  },
  {
    id: 'swiss-hairline-kpi',
    name: 'Swiss Hairline Metrics',
    author: 'NALAR Standard',
    source: '21st.dev / Swiss',
    url: 'https://21st.dev/community/templates/s/dashboard',
    category: 'Chart & KPI',
    blockType: 'kpi',
    variant: 'default',
    colSpan: 12,
    description: 'Metrik 3 kolom bersih dengan pemisah garis tipis 1px tanpa tumpukan kotak berlebih.'
  },
  {
    id: 'schedule-approval-queue',
    name: 'Schedule & Approval Moderation Queue',
    author: '@_code_and_chill_',
    source: 'UI Reference',
    url: 'https://www.instagram.com/reel/DfHXsvCPWV3/',
    category: 'Workspace & Tabel',
    blockType: 'table',
    variant: 'schedule-approval-queue',
    colSpan: 8,
    description: 'Antrean moderasi dengan badge Awaiting Approval, indikator jadwal waktu, & tombol Approve hijau zamrud.'
  },
  {
    id: 'coma-marketing-workspace',
    name: 'All-in-One Workspace Board',
    author: '@adiyashal',
    source: 'UI Reference',
    url: 'https://www.threads.com/@adiyashal/post/Df_yyb4EwcR',
    category: 'Workspace & Tabel',
    blockType: 'table',
    variant: 'coma-marketing-workspace',
    colSpan: 12,
    description: 'Workspace terpadu satu halaman dengan filter kategori (Campaign / Event / Content) & tombol + Request.'
  },
  {
    id: 'enterprise-dense-table',
    name: 'Enterprise Dense DataGrid',
    author: 'Segment / MUI X',
    source: 'NALAR 17 Lib',
    url: 'https://mui.com/x/react-data-grid/',
    category: 'Workspace & Tabel',
    blockType: 'table',
    variant: 'default',
    colSpan: 8,
    description: 'Tabel data enterprise kepadatan tinggi dengan filter instan, urutan kolom, & tombol ekspor.'
  },
  {
    id: 'glass-date-picker',
    name: 'Glass Date Picker & Schedule Composer',
    author: '@deepraj21',
    source: '21st.dev',
    url: 'https://21st.dev/@deepraj21/components/glass-date-picker',
    category: 'Form & Picker',
    blockType: 'form',
    variant: 'glass-date-picker',
    colSpan: 6,
    description: 'Kapsul pemilih tanggal liquid glass dengan gliding selection bubble & navigasi hari interaktif.'
  },
  {
    id: 'split-2col-form',
    name: 'Split 2-Column Enterprise Form',
    author: 'Radix / Chakra',
    source: 'NALAR 17 Lib',
    url: 'https://21st.dev/community/templates/s/admin-panel',
    category: 'Form & Picker',
    blockType: 'form',
    variant: 'default',
    colSpan: 12,
    description: 'Formulir input dua kolom dengan label eksplisit, helper text, dan tombol aksi primer tunggal.'
  },
  {
    id: 'generative-ai-loader',
    name: 'Generative AI Loader & 4-State UX Matrix',
    author: '@rammcodes_ / @iamkakoy',
    source: 'generativeloaders.com',
    url: 'https://generativeloaders.com',
    category: 'AI & Micro-Interaction',
    blockType: 'cards',
    variant: 'generative-ai-loader',
    colSpan: 12,
    description: '46 pola animasi streaming AI (Decode, Typewriter, Skeleton Shimmer, MCP Tool Activity) dipadukan dengan simulasi 4 Interaction States wajib (Loading, Empty, Error, Success).'
  },
  {
    id: 'oversight-revenue-token-pulse',
    name: 'Oversight Supply — AI Token & Revenue Pulse',
    author: '@oversightstudio',
    source: 'Oversight Supply (.tsx)',
    url: 'https://supply.madebyoversight.com/components',
    category: 'Chart & KPI',
    blockType: 'kpi',
    variant: 'oversight-revenue-token-pulse',
    colSpan: 12,
    description: 'Komponen dashboard single-file .tsx dari 300 koleksi Oversight Supply untuk memantau Usage Meters, Revenue Pulse, dan kuota Token AI secara real-time.'
  },
  {
    id: 'crest-stress-heatmap',
    name: 'Crest Capital — 2D Stress Test Heatmap & Gauge',
    author: '@_code_and_chill_',
    source: 'Pilar 03 Bank Inspirasi',
    url: 'https://www.instagram.com/reel/Dfo0F0Pvo4Y/',
    category: 'Chart & KPI',
    blockType: 'chart',
    variant: 'crest-stress-heatmap',
    colSpan: 6,
    description: 'Matriks heatmap 2D Stress Test Grid (+50..+250 bps vs penurunan nilai -5%..-15%) lengkap dengan semi-circular speedometer gauge LTV.'
  },
  {
    id: 'sylva-smoked-kanban',
    name: 'Sylva CRM — Smoked Glass Deal Board & Next Move',
    author: '@_code_and_chill_',
    source: 'Pilar 03 Bank Inspirasi',
    url: 'https://demo.codeandchill.store/sylva/',
    category: 'Workspace & Tabel',
    blockType: 'table',
    variant: 'sylva-smoked-kanban',
    colSpan: 12,
    description: 'Papan Kanban Smoked Forest Glass dengan 1px specular top rim, kartu rekomendasi NEXT BEST MOVE, dan otomasi Quote Accepted -> Deal Won + Undo.'
  }
];

export const ANIMATED_BG_PRESETS = [
  {
    id: 'aurora-liquid-mesh',
    name: 'Aurora Liquid Glass Mesh',
    source: 'React Bits / 21st.dev',
    url: 'https://reactbits.dev/',
    badge: 'Aurora Shader',
    description:
      'Gelombang gradien aurora organik yang bergerak halus mengikuti token warna Primary, Secondary, dan Accent dengan lapisan difusi kaca.',
    cssTechnique: 'Animated radial-gradient blobs + backdrop-filter blur(60px) + GPU transform translate3d',
    recommendedFor: 'SaaS Landing Page, AI Platform, Modern Portal'
  },
  {
    id: 'webgl-prism-sky',
    name: 'Dynamic Prism & Mosaic Sky',
    source: '@kedhareswer · 21st.dev',
    url: 'https://21st.dev/@kedhareswer/templates/ai-app-builder-landing-page-template',
    badge: 'Prism Mosaic',
    description:
      'Bias cahaya prisma geometris dan ubin mosaik bercahaya yang bergeser dinamis di belakang hero section.',
    cssTechnique: 'Conic & linear prism beams + animated mosaic grid tiles + subtle specular border highlight',
    recommendedFor: 'AI App Builder, Developer Tools, Product Launch'
  },
  {
    id: 'liquid-ripple-grid',
    name: 'Liquid Glass Tile & Caustic Ripple',
    source: '@shepovalovdenis · 21st.dev',
    url: 'https://21st.dev/@shepovalovdenis/components/liquid-glass-logo-reveal',
    badge: 'Liquid Caustics',
    description:
      'Permukaan ubin kaca cair translusen dengan gelombang riak air (caustic rings) yang memancar lembut dari pusat kanvas.',
    cssTechnique: 'Expanding concentric SVG/CSS ripple rings + frosted glass tile matrix',
    recommendedFor: 'Brand Reveal, Creative Studio, Fintech Hero'
  },
  {
    id: 'cyber-perspective-grid',
    name: 'Perspective Horizon Motion Grid',
    source: 'Scrolltide / React Bits',
    url: 'https://scrolltide.co',
    badge: '3D Grid',
    description:
      'Grid arsitektural 3D berperspektif yang mengalir maju secara kontinu dengan pendaran cahaya di garis cakrawala.',
    cssTechnique: 'CSS perspective(600px) rotateX(58deg) + animated background-position grid + horizon glow',
    recommendedFor: 'Infrastructure, Data Platform, Cloud & Security'
  },
  {
    id: 'constellation-particle-flow',
    name: 'Floating Particle & Constellation Network',
    source: 'React Bits / Three.js',
    url: 'https://reactbits.dev/',
    badge: 'Particles',
    description:
      'Partikel-partikel cahaya mikro dan simpul jaringan yang melayang lembut di latar belakang hero.',
    cssTechnique: 'HTML5 Canvas / SVG floating nodes with connecting constellation lines & opacity pulse',
    recommendedFor: 'Knowledge Graph, AI Agent, Analytics & IoT'
  },
  {
    id: 'spotlight-radial-beams',
    name: 'Architectural Spotlight Beams & Dot Matrix',
    source: 'Jiro.build / Linear Style',
    url: 'https://jiro.build',
    badge: 'Spotlight',
    description:
      'Sorotan sinar kerucut diagonal dari puncak halaman yang menyapu perlahan di atas matriks titik presisi.',
    cssTechnique: 'Animated conic-gradient spotlight cone + radial dot matrix mask',
    recommendedFor: 'Enterprise B2B, Design System, Documentation Portal'
  },
  {
    id: 'batik-megamendung-motion',
    name: 'Animated Megamendung Cloud Drift',
    source: 'Khas Jawa Barat · NALAR',
    url: 'https://wangun.bangkit.io',
    badge: 'Budaya Jabar',
    description:
      'Lapisan awan batik Megamendung vektor yang melayang perlahan secara horizontal (parallax drift) dengan pendaran warna tema.',
    cssTechnique: 'Dual-layer SVG Megamendung pattern with continuous horizontal keyframe drift',
    recommendedFor: 'Portal Pemerintahan, Layanan Publik Jawa Barat, Platform Edukasi'
  },
  {
    id: 'maliki-dark-damped-grid',
    name: 'Radial-Damped 56px Architectural Grid',
    source: 'Maliki Studio · GayaTutorV2',
    url: 'https://malikisaputra.biz.id',
    badge: '56px Dark Grid',
    description:
      'Grid struktural 56px × 56px bergaya terminal teknis dengan peredam radial-gradient di tengah layar agar tipografi utama tetap sangat tajam dan mudah dibaca.',
    cssTechnique: '56px linear-gradient hairline grid + center radial-gradient(ellipse at 50% 30%) damping mask + subtle cyan/indigo pulse',
    recommendedFor: 'AI Coding Studio, Developer Docs, Command Center, Vibe Coding Portal'
  },
  {
    id: 'papercraft-cardstock-layers',
    name: '3D Pop-Up Cardstock Papercraft Layers',
    source: 'xikhar/papercraft · GitHub',
    url: 'https://github.com/xikhar/papercraft',
    badge: '3D Papercraft',
    description:
      'Lapisan kertas lipat matte 3D (pop-up cardstock) dengan tepi potongan bercahaya halus, bayangan lembut mengikuti warna tema, dan gerak engsel organik.',
    cssTechnique: 'Multi-layer SVG matte cardstock contours + 1px specular cut-edge highlight + world-tinted drop-shadow',
    recommendedFor: 'Creative Product Launch, Interactive Storytelling, Educational Showcase'
  },
  {
    id: 'artzenne-solar-horizon',
    name: 'Minimalist Atmospheric Solar Horizon',
    source: '@artzenne · Violet Haze & Solar Peak',
    url: 'https://www.threads.com/@artzenne/post/DgQpnwyDyCm',
    badge: 'Solar Horizon',
    description:
      'Gradasi atmosferik lanskap minimalis dengan pendaran cakrawala lembut dan siluet puncak geometris yang tenang.',
    cssTechnique: 'Multi-stop atmospheric linear/radial gradient + floating solar halo + clean horizon silhouette',
    recommendedFor: 'Minimalist SaaS, Goal Tracker, Productivity & Wellness App'
  },
  {
    id: 'clean-static-minimal',
    name: 'Clean Static Architectural Surface',
    source: 'Swiss Minimal',
    url: 'https://21st.dev',
    badge: 'Static',
    description:
      'Permukaan bersih tanpa animasi latar untuk fokus penuh pada ketajaman tipografi dan kecepatan muat maksimal.',
    cssTechnique: 'Solid semantic background token with subtle top radial highlight',
    recommendedFor: 'High-Density Forms, Internal Tools, Low-Power Devices'
  }
];

export const LANDING_PAGE_TEMPLATES = [
  {
    id: 'ai-builder-landing',
    name: 'AI App Builder & Prompt Composer Landing',
    author: '@kedhareswer · 21st.dev',
    url: 'https://21st.dev/@kedhareswer/templates/ai-app-builder-landing-page-template',
    recommendedBg: 'webgl-prism-sky',
    badge: 'Interactive Prompt Hero',
    heroEyebrow: 'Platform Otomasi & Generasi Antarmuka',
    heroTitle: 'Bangun Aplikasi Produksi dari Kontrak Visual Anda',
    heroSubtitle:
      'Rancang struktur halaman, kunci token warna, dan biarkan AI Agent mengeksekusi kode aplikasi utuh tanpa kompromi visual.',
    primaryCta: 'Mulai Rancang Sekarang',
    secondaryCta: 'Eksplorasi Komponen',
    showPromptComposer: true,
    showPricingSection: true,
    showFeatureBento: true,
    showStatsBar: true
  },
  {
    id: 'treasury-fintech-landing',
    name: 'Treasury & Enterprise Operations Landing',
    author: '@kedhareswer · 21st.dev',
    url: 'https://21st.dev/@kedhareswer/templates/treasury-management-fintech-landing-page',
    recommendedBg: 'aurora-liquid-mesh',
    badge: 'Split Dashboard Hero',
    heroEyebrow: 'Manajemen Operasional & Keuangan Terpadu',
    heroTitle: 'Kendali Penuh Atas Alur Kerja, Anggaran, dan Pelaporan',
    heroSubtitle:
      'Visibilitas waktu nyata untuk setiap unit kerja dengan otorisasi berlapis, audit trail otomatis, dan analitik terukur.',
    primaryCta: 'Buka Workspace',
    secondaryCta: 'Pelajari Arsitektur',
    showPromptComposer: false,
    showPricingSection: true,
    showFeatureBento: true,
    showStatsBar: true
  },
  {
    id: 'civic-service-landing',
    name: 'Portal Layanan Publik & Pemerintahan Digital',
    author: 'NALAR Civic Standard',
    url: 'https://21st.dev/community/templates/s/landing-page',
    recommendedBg: 'batik-megamendung-motion',
    badge: 'Civic Portal',
    heroEyebrow: 'Portal Resmi Layanan Terintegrasi',
    heroTitle: 'Akses Cepat, Transparan, dan Terpadu dalam Satu Pintu',
    heroSubtitle:
      'Temukan modul layanan, pantau status pengajuan berkas secara langsung, dan masuk menggunakan akun Single Sign-On terverifikasi.',
    primaryCta: 'Akses Layanan Sekarang',
    secondaryCta: 'Panduan Pengguna',
    showPromptComposer: false,
    showPricingSection: false,
    showFeatureBento: true,
    showStatsBar: true
  },
  {
    id: 'immersive-product-landing',
    name: 'Immersive 3D & Scroll-Driven Product Showcase',
    author: 'Scrolltide / React Bits',
    url: 'https://scrolltide.co',
    recommendedBg: 'cyber-perspective-grid',
    badge: 'Immersive Showcase',
    heroEyebrow: 'Arsitektur Generasi Berikutnya',
    heroTitle: 'Kecepatan Native dengan Estetika Kaca Cair Berlapis',
    heroSubtitle:
      'Dirancang untuk performa tinggi 60fps, aksesibilitas keyboard penuh, dan adaptasi otomatis pada tema terang maupun gelap.',
    primaryCta: 'Coba Demo Interaktif',
    secondaryCta: 'Lihat Spesifikasi',
    showPromptComposer: false,
    showPricingSection: true,
    showFeatureBento: true,
    showStatsBar: true
  }
];

export class CatalogService {
  constructor({ catalogDir, karakterJabarDir }) {
    this.catalogDir = catalogDir;
    this.karakterJabarDir = karakterJabarDir;
    this.cache = null;
  }

  loadCatalog() {
    if (this.cache) return this.cache;

    const stylesPath = path.join(this.catalogDir, 'styles.csv');
    const colorsPath = path.join(this.catalogDir, 'colors.csv');
    const typographyPath = path.join(this.catalogDir, 'typography.csv');
    const chartsPath = path.join(this.catalogDir, 'charts.csv');

    const rawStyles = fs.existsSync(stylesPath)
      ? parseCsvContent(fs.readFileSync(stylesPath, 'utf8'))
      : [];
    const rawColors = fs.existsSync(colorsPath)
      ? parseCsvContent(fs.readFileSync(colorsPath, 'utf8'))
      : [];
    const rawTypography = fs.existsSync(typographyPath)
      ? parseCsvContent(fs.readFileSync(typographyPath, 'utf8'))
      : [];
    const rawCharts = fs.existsSync(chartsPath)
      ? parseCsvContent(fs.readFileSync(chartsPath, 'utf8'))
      : [];

    const styles = rawStyles
      .filter((s) => s['Status'] !== 'deprecated')
      .map((s) => ({
        id: s['Style ID'] || `style-${s['No']}`,
        no: Number(s['No'] || 0),
        name: s['Style Category'],
        type: s['Type'],
        keywords: s['Keywords'],
        primaryColors: s['Primary Colors'],
        effects: s['Effects & Animation'],
        bestFor: s['Best For'],
        variables: s['Design System Variables'],
        status: s['Status'] || 'active'
      }));

    const curatedPalettes = [
      {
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
      {
        id: 'nalar-emerald-clean',
        no: -1,
        productType: 'Emerald & Slate (Ekosistem NALAR)',
        primary: '#059669',
        onPrimary: '#FFFFFF',
        secondary: '#0284C7',
        onSecondary: '#FFFFFF',
        accent: '#F59E0B',
        onAccent: '#0F172A',
        background: '#F8FAFC',
        foreground: '#0F172A',
        card: '#FFFFFF',
        cardForeground: '#0F172A',
        muted: '#F0FDF4',
        mutedForeground: '#475569',
        border: '#E2E8F0',
        destructive: '#DC2626',
        ring: '#059669',
        notes: 'Hijau zamrud #059669 dengan permukaan putih bersih dan aksen biru langit.'
      },
      {
        id: 'maliki-dark-grid',
        no: -2,
        productType: 'Maliki Dark Grid — Cyan & Indigo Terminal',
        primary: '#0891B2',
        onPrimary: '#FFFFFF',
        secondary: '#6366F1',
        onSecondary: '#FFFFFF',
        accent: '#10B981',
        onAccent: '#0F172A',
        background: '#F3F6FB',
        foreground: '#07090F',
        card: '#FFFFFF',
        cardForeground: '#07090F',
        muted: '#E6EFF8',
        mutedForeground: '#475569',
        border: '#CBD5E1',
        destructive: '#EF4444',
        ring: '#22D3EE',
        notes: 'Terinspirasi GayaTutorV2 Maliki Studio (Cyan #0891B2/#22D3EE, Indigo #6366F1, Emerald #10B981, Space Grotesk + JetBrains Mono).'
      },
      {
        id: 'sylva-smoked-forest',
        no: -3,
        productType: 'Sylva Smoked Forest Glass — Emerald & Sky',
        primary: '#15803D',
        onPrimary: '#FFFFFF',
        secondary: '#0284C7',
        onSecondary: '#FFFFFF',
        accent: '#EA580C',
        onAccent: '#FFFFFF',
        background: '#F4F7F4',
        foreground: '#111513',
        card: '#FFFFFF',
        cardForeground: '#111513',
        muted: '#E7EFE9',
        mutedForeground: '#4B5563',
        border: '#D1DDD4',
        destructive: '#DC2626',
        ring: '#15803D',
        notes: 'Terinspirasi Sylva CRM Smoked Forest Glass (@_code_and_chill_ — Urbanist, radius 22px, 1px specular top rim).'
      }
    ];

    const palettes = [
      ...curatedPalettes,
      ...rawColors.map((c) => ({
        id: `palette-${c['No']}`,
        no: Number(c['No'] || 0),
        productType: c['Product Type'],
        primary: c['Primary'] || '#2563EB',
        onPrimary: c['On Primary'] || '#FFFFFF',
        secondary: c['Secondary'] || '#0D9488',
        onSecondary: c['On Secondary'] || '#FFFFFF',
        accent: c['Accent'] || '#F59E0B',
        onAccent: c['On Accent'] || '#000000',
        background: c['Background'] || '#F8FAFC',
        foreground: c['Foreground'] || '#0F172A',
        card: c['Card'] || '#FFFFFF',
        cardForeground: c['Card Foreground'] || '#0F172A',
        muted: c['Muted'] || '#F1F5F9',
        mutedForeground: c['Muted Foreground'] || '#64748B',
        border: c['Border'] || '#E2E8F0',
        destructive: c['Destructive'] || '#DC2626',
        ring: c['Ring'] || c['Primary'] || '#2563EB',
        notes: c['Notes'] || ''
      }))
    ];

    const typography = rawTypography.map((t) => ({
      id: `font-${t['No']}`,
      no: Number(t['No'] || 0),
      name: t['Font Pairing Name'],
      category: t['Category'],
      headingFont: t['Heading Font'],
      bodyFont: t['Body Font'],
      keywords: t['Mood/Style Keywords'],
      bestFor: t['Best For'],
      googleFontsUrl: t['Google Fonts URL'],
      notes: t['Notes']
    }));

    const charts = rawCharts.map((ch) => ({
      id: `chart-${ch['No']}`,
      no: Number(ch['No'] || 0),
      dataType: ch['Data Type'],
      bestChartType: ch['Best Chart Type'],
      secondaryOptions: ch['Secondary Options'],
      whenToUse: ch['When to Use'],
      libraryRecommendation: ch['Library Recommendation']
    }));

    const landmarksDir = path.join(this.karakterJabarDir, 'landmarks');
    let landmarks = [];
    if (fs.existsSync(landmarksDir)) {
      landmarks = fs
        .readdirSync(landmarksDir)
        .filter((f) => /\.(jpg|jpeg|png|webp|svg)$/i.test(f))
        .sort()
        .map((filename) => ({
          id: filename.replace(/\.[^.]+$/, ''),
          filename,
          title: filename
            .replace(/\.[^.]+$/, '')
            .replace(/-/g, ' ')
            .replace(/\b\w/g, (m) => m.toUpperCase()),
          url: `/jabar-assets/landmarks/${encodeURIComponent(filename)}`
        }));
    }

    this.cache = {
      counts: {
        nalarLibraries: NALAR_17_LIBRARIES.length,
        techStacks: TECH_STACKS_22.length,
        styles: styles.length,
        palettes: palettes.length,
        typography: typography.length,
        charts: charts.length,
        landmarks: landmarks.length,
        loginPresets: LOGIN_SCHEMA_PRESETS.length,
        componentMenu21Dev: COMPONENT_MENU_21DEV.length,
        animatedBackgrounds: ANIMATED_BG_PRESETS.length,
        landingTemplates: LANDING_PAGE_TEMPLATES.length
      },
      nalarLibraries: NALAR_17_LIBRARIES,
      techStacks: TECH_STACKS_22,
      loginPresets: LOGIN_SCHEMA_PRESETS,
      componentMenu21Dev: COMPONENT_MENU_21DEV,
      animatedBackgrounds: ANIMATED_BG_PRESETS,
      landingTemplates: LANDING_PAGE_TEMPLATES,
      styles,
      palettes,
      typography,
      charts,
      landmarks
    };

    return this.cache;
  }
}
