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
    id: 'tambo-ai',
    name: 'Tambo AI (@tambo-ai/react)',
    category: 'Generative AI UI & Micro-Interactions',
    repo: 'https://github.com/tambo-ai/tambo',
    focus: 'Generative UI SDK for React dengan streaming props, state management, & integrasi MCP.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'react-bits',
    name: 'React Bits (215+ Animated Blocks)',
    category: 'Generative AI UI & Micro-Interactions',
    repo: 'https://github.com/DavidHDev/react-bits',
    focus: '215+ komponen animasi teks, kartu interaktif, micro-interactions, & WebGL backgrounds.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'lucide-icons',
    name: 'Lucide Icons (2.000+ Vector SVG)',
    category: 'Generative AI UI & Micro-Interactions',
    repo: 'https://github.com/lucide-icons/lucide',
    focus: 'Standar ikon vektor utama NALAR 24x24 (2px stroke) menggantikan emoji sebagai ikon UI.',
    platforms: ['react', 'nextjs', 'vue', 'flutter', 'html-tailwind']
  },
  {
    id: 'radix-ui',
    name: 'Radix UI Primitives',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/radix-ui/primitives',
    focus: 'Headless accessible primitives (WAI-ARIA) untuk Dialog, Popover, Tabs, Menu (fondasi shadcn/ui).',
    platforms: ['react', 'nextjs', 'shadcn']
  },
  {
    id: 'react-spectrum',
    name: 'Adobe React Spectrum & React Aria',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/adobe/react-spectrum',
    focus: 'Standar emas aksesibilitas enterprise, navigasi keyboard/screen-reader, & internasionalisasi.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'mui',
    name: 'Material UI (MUI & MUI X)',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/mui/material-ui',
    focus: 'Komponen produksi enterprise lengkap (@mui/material & MUI X DataGrid/Charts/DatePickers).',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'chakra-ui',
    name: 'Chakra UI',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/chakra-ui/chakra-ui',
    focus: 'Sistem komponen React modular berbasis token CSS (seperti Purity UI Dashboard).',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'segment-evergreen',
    name: 'Segment Evergreen',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/segmentio/evergreen',
    focus: 'Enterprise B2B SaaS UI framework untuk kepadatan informasi (content density), tabel, & filter.',
    platforms: ['react', 'nextjs']
  },
  {
    id: 'tw-elements',
    name: 'TW Elements (500+ Tailwind MIT)',
    category: 'Headless A11y & Enterprise React',
    repo: 'https://github.com/mdbootstrap/TW-Elements',
    focus: '500+ komponen, seksi, plugin, dan dashboard Tailwind CSS gratis dengan dark mode.',
    platforms: ['html-tailwind', 'react', 'nextjs', 'vue']
  },
  {
    id: 'naive-ui',
    name: 'Naive UI (+ llms.txt Vue 3)',
    category: 'Vue 3 & High-Speed Streaming SSR',
    repo: 'https://github.com/tusen-ai/naive-ui',
    focus: '90+ komponen Vue 3 + TypeScript Theme Engine dengan indeks llms.txt bebas halusinasi prop.',
    platforms: ['vue', 'nuxtjs', 'nuxt-ui']
  },
  {
    id: 'vuetify',
    name: 'Vuetify',
    category: 'Vue 3 & High-Speed Streaming SSR',
    repo: 'https://github.com/vuetifyjs/vuetify',
    focus: 'Framework komponen Material Design enterprise untuk Vue.js (data tables, forms, semantic grid).',
    platforms: ['vue', 'nuxtjs']
  },
  {
    id: 'marko',
    name: 'Marko (eBay Streaming SSR)',
    category: 'Vue 3 & High-Speed Streaming SSR',
    repo: 'https://github.com/marko-js/marko',
    focus: 'Bahasa UI deklaratif berkecepatan tinggi dengan streaming SSR & progressive hydration.',
    platforms: ['html-tailwind', 'astro']
  },
  {
    id: 'flutter',
    name: 'Flutter & Awesome Flutter',
    category: 'Cross-Platform Mobile & Python AI GUI',
    repo: 'https://github.com/flutter/flutter',
    focus: 'SDK multi-platform native 60/120fps (iOS, Android, Desktop, Web) dengan mesin Impeller.',
    platforms: ['flutter']
  },
  {
    id: 'ionic',
    name: 'Ionic Framework',
    category: 'Cross-Platform Mobile & Python AI GUI',
    repo: 'https://github.com/ionic-team/ionic-framework',
    focus: '100+ komponen bergaya native iOS (Cupertino) & Android (Material) berbasis Web Components + Capacitor.',
    platforms: ['react', 'vue', 'angular']
  },
  {
    id: 'react-native-elements',
    name: 'React Native Elements',
    category: 'Cross-Platform Mobile & Python AI GUI',
    repo: 'https://github.com/react-native-elements/react-native-elements',
    focus: 'Cross-platform React Native UI toolkit dengan sistem tema terpusat untuk iOS & Android.',
    platforms: ['react-native']
  },
  {
    id: 'nativebase',
    name: 'NativeBase',
    category: 'Cross-Platform Mobile & Python AI GUI',
    repo: 'https://github.com/GeekyAnts/NativeBase',
    focus: 'Universal mobile-first components yang berbagi token desain di Android, iOS, dan Web.',
    platforms: ['react-native', 'nextjs']
  },
  {
    id: 'gradio',
    name: 'Gradio (Python AI/ML GUI)',
    category: 'Cross-Platform Mobile & Python AI GUI',
    repo: 'https://github.com/gradio-app/gradio',
    focus: 'Standar pembuatan GUI & Web App interaktif langsung dari Python untuk demo AI/ML & agent playground.',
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
    id: 'jabar-smart-asn-sso',
    scope: 'internal',
    name: 'Jabar Smart ASN — Split Card SSO (Standar Internal Pemprov)',
    badge: 'INTERNAL • SSO WAJIB',
    description:
      'Kartu split-screen elegan dengan latar batik Megamendung, aksen atas 3 warna Jabar (Biru-Kuning-Hijau), ilustrasi Gedung Sate & ASN di kiri, serta form NIP/Password + tombol SSO "Login dengan Smart Jabar" di kanan.',
    authMethods: ['nip_password', 'sso_smart_jabar'],
    ssoProviderName: 'Login dengan Smart Jabar',
    greetingTitle: 'Wilujeng Sumping!',
    greetingSubtitle: 'Silakan masuk untuk mengakses akun Anda',
    heroBadge: 'Pemerintah Provinsi Jawa Barat',
    heroTitle: 'Sistem Informasi Manajemen ASN',
    heroSubtitle: 'Satu akun terintegrasi untuk kemudahan layanan kepegawaian Pemerintah Provinsi Jawa Barat.',
    illustrationType: 'gedung-sate-asn',
    showMegamendung: true,
    showTriColorBar: true,
    showBerakhlak: true
  },
  {
    id: 'nalar-authelia-sso',
    scope: 'internal',
    name: 'NALAR Authelia Gate (auth.bangkit.io + TOTP 2FA)',
    badge: 'INTERNAL • AUTHELIA SSO',
    description:
      'Portal SSO internal ekosistem Bangkit Beruang yang dilindungi Traefik ForwardAuth & verifikasi 2 langkah Google Authenticator (TOTP).',
    authMethods: ['sso_authelia', 'totp_6digit'],
    ssoProviderName: 'Masuk dengan SSO Bangkit.io (Authelia)',
    greetingTitle: 'Autentikasi Internal Ekosistem',
    greetingSubtitle: 'Gunakan akun SSO tunggal dan kode 6-digit Google Authenticator Anda.',
    heroBadge: 'Bangkit Beruang Ecosystem',
    heroTitle: 'Portal Kendali Terpadu NALAR',
    heroSubtitle: 'Akses aman satu pintu dengan proteksi Zero-Trust ForwardAuth & TOTP 2FA.',
    illustrationType: 'landmark-jabar',
    showMegamendung: true,
    showTriColorBar: true,
    showBerakhlak: false
  },
  {
    id: 'public-oauth-totp',
    scope: 'public',
    name: 'Publik Modern — OAuth 2.0 + Authenticator (TOTP)',
    badge: 'UMUM • OAUTH / 2FA',
    description:
      'Skema login aplikasi publik dengan tombol Social OAuth (Google / GitHub), email/password, serta input 6-kotak kode OTP Authenticator.',
    authMethods: ['oauth_google', 'oauth_github', 'email_password', 'totp_6digit'],
    ssoProviderName: 'Lanjutkan dengan Google OAuth',
    greetingTitle: 'Selamat Datang Kembali',
    greetingSubtitle: 'Masuk menggunakan akun OAuth atau kredensial terdaftar Anda',
    heroBadge: 'Layanan Publik Digital',
    heroTitle: 'Platform Layanan Terbuka',
    heroSubtitle: 'Akses cepat, aman, dan transparan dengan dukungan OAuth 2.0 & Two-Factor Authenticator.',
    illustrationType: 'landmark-jabar',
    showMegamendung: false,
    showTriColorBar: false,
    showBerakhlak: false
  },
  {
    id: 'public-whatsapp-otp',
    scope: 'public',
    name: 'Publik Praktis — WhatsApp OTP (RAKA Gateway) / Magic Link',
    badge: 'UMUM • WA OTP',
    description:
      'Login tanpa kata sandi menggunakan nomor WhatsApp aktif yang diverifikasi lewat kode OTP 6-digit via RAKA Gateway.',
    authMethods: ['whatsapp_otp', 'magic_link'],
    ssoProviderName: 'Kirim Kode OTP ke WhatsApp',
    greetingTitle: 'Masuk Tanpa Kata Sandi',
    greetingSubtitle: 'Masukkan nomor WhatsApp aktif Anda untuk menerima 6-digit kode OTP',
    heroBadge: 'Akses Cepat Warga',
    heroTitle: 'Verifikasi Instan via WhatsApp',
    heroSubtitle: 'Tidak perlu menghafal password baru — cukup verifikasi kode sekali pakai di ponsel Anda.',
    illustrationType: 'landmark-jabar',
    showMegamendung: false,
    showTriColorBar: true,
    showBerakhlak: false
  },
  {
    id: 'public-deferred-modular',
    scope: 'public',
    name: 'Umum / Ditentukan Kemudian (Modular Auth Adapter)',
    badge: 'UMUM • DITENTUKAN KEMUDIAN',
    description:
      'Menyiapkan antarmuka login yang bersih beserta kontrak AuthAdapter modular di backend agar metode final (OAuth, Authenticator, SSO, atau OTP) bisa ditentukan/diubah kapan saja tanpa merombak kode.',
    authMethods: ['modular_deferred', 'oauth_google', 'totp_6digit'],
    ssoProviderName: 'Masuk dengan Provider Pilihan (Modular)',
    greetingTitle: 'Masuk ke Aplikasi',
    greetingSubtitle: 'Provider autentikasi bersifat modular (OAuth / Authenticator / Kredensial)',
    heroBadge: 'Arsitektur Auth Modular',
    heroTitle: 'Siap Dipasang Provider Apa Pun',
    heroSubtitle: 'Kontrak desain mengunci AuthAdapter interface sehingga skema login dapat diputuskan atau diganti kapan saja.',
    illustrationType: 'gedung-sate-asn',
    showMegamendung: true,
    showTriColorBar: true,
    showBerakhlak: false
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

    const jabarSignaturePalettes = [
      {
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
        notes: 'Palet resmi referensi Jabar Smart ASN: tombol biru tegas #1D63DC, panel kiri mint/cyan lembut #E8F6F8, & tri-color bar Biru-Kuning-Hijau.'
      },
      {
        id: 'nalar-emerald-liquid-glass',
        no: -1,
        productType: 'NALAR Bangkit Beruang (Emerald & Teal Liquid Glass)',
        primary: '#059669',
        onPrimary: '#FFFFFF',
        secondary: '#0D9488',
        onSecondary: '#FFFFFF',
        accent: '#0284C7',
        onAccent: '#FFFFFF',
        background: '#F0FDF4',
        foreground: '#072419',
        card: '#FFFFFF',
        cardForeground: '#072419',
        muted: '#DCFCE7',
        mutedForeground: '#166534',
        border: '#BBF7D0',
        destructive: '#DC2626',
        ring: '#10B981',
        notes: 'Palet identitas ekosistem Bangkit Beruang (#10B981 Emerald, #0D9488 Teal, #0284C7 Blue, #072419 Forest Dark).'
      }
    ];

    const palettes = [
      ...jabarSignaturePalettes,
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
        loginPresets: LOGIN_SCHEMA_PRESETS.length
      },
      nalarLibraries: NALAR_17_LIBRARIES,
      techStacks: TECH_STACKS_22,
      loginPresets: LOGIN_SCHEMA_PRESETS,
      styles,
      palettes,
      typography,
      charts,
      landmarks
    };

    return this.cache;
  }
}
