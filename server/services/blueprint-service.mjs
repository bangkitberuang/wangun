import fs from 'node:fs';
import path from 'node:path';

const SAFE_PROJECT_NAME_RE = /^[a-zA-Z0-9._-]+$/;

export const ALLOWED_IMAGE_MIMES = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/webp': 'webp',
  'image/svg+xml': 'svg',
  'image/x-icon': 'ico',
  'image/vnd.microsoft.icon': 'ico'
};

export class BlueprintService {
  constructor({ workspaceRoot, dataDir }) {
    this.workspaceRoot = path.resolve(workspaceRoot);
    this.dataDir = path.resolve(dataDir);
    this.storePath = path.join(this.dataDir, 'blueprints.json');
    fs.mkdirSync(this.dataDir, { recursive: true });
  }

  listWorkspaces() {
    if (!fs.existsSync(this.workspaceRoot)) return [];
    const entries = fs.readdirSync(this.workspaceRoot, { withFileTypes: true });
    const dirs = [];
    for (const entry of entries) {
      if (!entry.isDirectory()) continue;
      if (entry.name.startsWith('.')) continue;
      if (entry.name.startsWith('backup_')) continue;
      const fullPath = path.join(this.workspaceRoot, entry.name);
      const hasMaster = fs.existsSync(path.join(fullPath, 'design-system', 'MASTER.md'));
      const hasBlueprint = fs.existsSync(path.join(fullPath, 'design-system', 'ui-blueprint.json'));
      const hasPackageJson = fs.existsSync(path.join(fullPath, 'package.json'));
      dirs.push({
        name: entry.name,
        path: fullPath,
        hasMaster,
        hasBlueprint,
        hasPackageJson
      });
    }
    return dirs.sort((a, b) => a.name.localeCompare(b.name));
  }

  listSavedBlueprints() {
    if (!fs.existsSync(this.storePath)) return [];
    try {
      const parsed = JSON.parse(fs.readFileSync(this.storePath, 'utf8'));
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  validateTargetProject(targetProject) {
    if (!targetProject || typeof targetProject !== 'string') {
      throw new Error('Nama proyek tujuan (targetProject) wajib diisi.');
    }
    const trimmed = targetProject.trim();
    if (!SAFE_PROJECT_NAME_RE.test(trimmed) || trimmed === '.' || trimmed === '..') {
      throw new Error('Nama proyek tujuan tidak valid (hanya huruf, angka, titik, garis bawah, dan strip).');
    }
    const resolved = path.resolve(this.workspaceRoot, trimmed);
    if (!resolved.startsWith(this.workspaceRoot + path.sep)) {
      throw new Error('Akses path di luar workspace ditolak.');
    }
    return { slug: trimmed, projectDir: resolved };
  }

  saveDataUrlAsset(assetsDir, slotName, dataUrl) {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
      return null;
    }
    const match = dataUrl.match(/^data:([a-zA-Z0-9.+/-]+);base64,(.+)$/);
    if (!match) {
      throw new Error(`Format file ${slotName} tidak valid.`);
    }
    const mime = match[1].toLowerCase();
    const base64Data = match[2];
    const ext = ALLOWED_IMAGE_MIMES[mime];
    if (!ext) {
      throw new Error(`Tipe file ${mime} pada ${slotName} tidak didukung (gunakan PNG, SVG, WebP, JPG, atau ICO).`);
    }
    const buffer = Buffer.from(base64Data, 'base64');
    if (buffer.length > 5 * 1024 * 1024) {
      throw new Error(`Ukuran file ${slotName} melebihi batas 5 MB.`);
    }
    fs.mkdirSync(assetsDir, { recursive: true });
    const filename = `${slotName}.${ext}`;
    const fullPath = path.join(assetsDir, filename);
    fs.writeFileSync(fullPath, buffer);
    return {
      filename,
      fullPath,
      relativePath: `design-system/assets/${filename}`,
      mime,
      sizeBytes: buffer.length
    };
  }

  generateTokensCss(bp) {
    const p = bp.palette || {};
    const t = bp.typography || {};
    const s = bp.shape || {};
    return `/* ==========================================================================
 * WANGUN Design System Tokens — Generated for ${bp.projectName || bp.targetProject}
 * Generated At: ${new Date().toISOString()}
 * ========================================================================== */
${t.googleFontsUrl ? `@import url('${t.googleFontsUrl}');\n` : ''}
:root {
  --color-primary: ${p.primary || '#1D63DC'};
  --color-on-primary: ${p.onPrimary || '#FFFFFF'};
  --color-secondary: ${p.secondary || '#0D9488'};
  --color-on-secondary: ${p.onSecondary || '#FFFFFF'};
  --color-accent: ${p.accent || '#EAB308'};
  --color-on-accent: ${p.onAccent || '#0F172A'};
  --color-background: ${p.background || '#F4F7FA'};
  --color-foreground: ${p.foreground || '#0F172A'};
  --color-card: ${p.card || '#FFFFFF'};
  --color-card-foreground: ${p.cardForeground || '#0F172A'};
  --color-muted: ${p.muted || '#EAF5F6'};
  --color-muted-foreground: ${p.mutedForeground || '#475569'};
  --color-border: ${p.border || '#E2E8F0'};
  --color-destructive: ${p.destructive || '#DC2626'};
  --color-ring: ${p.ring || p.primary || '#1D63DC'};

  --font-heading: '${t.headingFont || 'Plus Jakarta Sans'}', sans-serif;
  --font-body: '${t.bodyFont || 'Inter'}', sans-serif;

  --radius-card: ${s.borderRadius ?? 16}px;
  --radius-control: ${Math.max(6, Math.round((s.borderRadius ?? 16) * 0.6))}px;
  --glass-blur: ${s.glassBlur ?? 12}px;
  --content-density: ${s.density || 'comfortable'};
  --bg-motion-preset: '${bp.animatedBg?.presetId || 'aurora-liquid-mesh'}';
  --bg-motion-speed: ${bp.animatedBg?.speed ?? 1}s;
  --bg-motion-intensity: ${((bp.animatedBg?.intensity ?? 70) / 100).toFixed(2)};
}
`;
  }

  generateMasterMarkdown(bp, savedAssets = {}) {
    const p = bp.palette || {};
    const t = bp.typography || {};
    const s = bp.shape || {};
    const st = bp.style || {};
    const auth = bp.authSchema || {};
    const animBg = bp.animatedBg || {};
    const landing = bp.landingPage || {};
    const blocks = Array.isArray(bp.blocks) ? bp.blocks : [];
    const libs = Array.isArray(bp.selectedLibraries) ? bp.selectedLibraries : [];

    const authMethodLabels = {
      credentials: 'Username / Email + Kata Sandi',
      sso_primary: 'Single Sign-On Terpadu (OIDC / SAML / Portal SSO)',
      oauth_google: 'OAuth 2.0 Google Sign-In',
      oauth_github: 'OAuth 2.0 GitHub Sign-In',
      totp_6digit: 'Two-Factor Authenticator (6-Digit TOTP)',
      otp_channel: 'Kode OTP Sekali Pakai (WhatsApp / Email Magic Link)',
      modular_deferred: 'Modular Auth Adapter (Provider Ditentukan Kemudian)'
    };

    const enabledBlocks = blocks.filter((b) => b.enabled !== false);

    const logoLine = savedAssets.logo
      ? `\`/workspace/${bp.targetProject}/${savedAssets.logo.relativePath}\` (Uploaded: \`${bp.brandAssets?.logoName || savedAssets.logo.filename}\`)`
      : 'Menggunakan mark geometris default (belum ada file logo kustom diunggah)';
    const faviconLine = savedAssets.favicon
      ? `\`/workspace/${bp.targetProject}/${savedAssets.favicon.relativePath}\` (Uploaded: \`${bp.brandAssets?.faviconName || savedAssets.favicon.filename}\`)`
      : 'Menggunakan favicon SVG default (belum ada file favicon kustom diunggah)';
    const bannerLine = savedAssets.banner
      ? `\`/workspace/${bp.targetProject}/${savedAssets.banner.relativePath}\` (Uploaded: \`${bp.brandAssets?.bannerName || savedAssets.banner.filename}\`)`
      : auth.visualType === 'landmark-photo'
      ? `Landmark Jawa Barat (\`/workspace/karakter-jabar/landmarks/${bp.selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'}\`)`
      : 'Ilustrasi Vektor Arsitektural Sistem';
    const styleRefLine = savedAssets.styleRef
      ? `\`/workspace/${bp.targetProject}/${savedAssets.styleRef.relativePath}\` (Screenshot Referensi Style: \`${bp.brandAssets?.styleRefName || savedAssets.styleRef.filename}\` — wajib diacu secara visual)`
      : bp.styleReferenceUrl
      ? `URL / Komponen Referensi: \`${bp.styleReferenceUrl}\``
      : 'Menggunakan preset komponen langsung di kanvas WANGUN';

    return `# MASTER DESIGN CONTRACT — ${bp.projectName || bp.targetProject}

> **Kontrak Desain WANGUN**
> Seluruh spesifikasi aset brand (logo, favicon, banner), warna, tipografi, bentuk komponen, skema login, dan susunan blok WYSIWYG di bawah ini mengikat implementasi UI aplikasi.

- **Direktori Proyek:** \`/workspace/${bp.targetProject}\`
- **Nama Aplikasi:** **${bp.projectName || bp.targetProject}**
- **Deskripsi:** ${bp.projectSubtitle || '-'}
- **Technology Stack:** \`${bp.stack || 'react'}\`
- **Tema Default:** \`${s.themeMode || 'light'}\`

---

## 1. Aset Identitas Brand (Logo, Favicon & Banner)
- **Logo Aplikasi:** ${logoLine}
- **Favicon (\`16x16\` / \`32x32\` / \`64x64\`):** ${faviconLine}
- **Banner / Hero Visual:** ${bannerLine}
- **Referensi Replikasi Style (21st.dev / Screenshot):** ${styleRefLine}

---

## 2. Pustaka UI yang Digunakan (${libs.length} Pustaka)
${libs.length > 0 ? libs.map((id) => `- \`${id}\``).join('\n') : '- `lucide-icons`\n- `radix-ui`'}

---

## 3. Karakter Gaya & Dimensi Bentuk
- **Gaya UI:** **${st.name || 'Clean Architectural UI'}** (\`${st.id || 'clean-ui'}\`)
- **Radius Kartu (\`--radius-card\`):** \`${s.borderRadius ?? 16}px\`
- **Radius Kontrol/Input (\`--radius-control\`):** \`${Math.max(6, Math.round((s.borderRadius ?? 16) * 0.6))}px\`
- **Backdrop Blur (\`--glass-blur\`):** \`${s.glassBlur ?? 12}px\`
- **Kepadatan Layout:** \`${s.density || 'comfortable'}\`

---

## 3B. Kontrak Animated Background & Landing Page
- **Preset Animated Background:** **${animBg.presetName || 'Aurora Liquid Glass Mesh'}** (\`${animBg.presetId || 'aurora-liquid-mesh'}\`)
- **Teknik Implementasi Animasi Latar:** ${animBg.cssTechnique || 'Animated radial-gradient blobs + backdrop-filter blur + GPU transform'}
- **Kecepatan & Intensitas Animasi:** Speed \`${animBg.speed ?? 1}x\` · Intensitas Opasitas \`${animBg.intensity ?? 70}%\` · Terapkan juga di Layar Login: \`${animBg.applyToLogin ? 'YA' : 'TIDAK'}\`
- **Aksesibilitas Motion:** Wajib menghormati \`@media (prefers-reduced-motion: reduce)\` untuk merender state statis yang tenang bagi pengguna sensitif gerak.
- **Template Landing Page:** **${landing.templateName || 'AI App Builder & Prompt Composer Landing'}** (\`${landing.templateId || 'ai-builder-landing'}\`)
  - **Eyebrow / Badge Hero:** \`${landing.heroEyebrow || 'Platform Otomasi & Generasi Antarmuka'}\`
  - **Headline Utama Landing Page:** \`${landing.heroTitle || bp.projectName || 'Bangun Aplikasi Produksi dari Kontrak Visual Anda'}\`
  - **Subheadline Landing Page:** ${landing.heroSubtitle || bp.projectSubtitle || '-'}
  - **Tombol CTA Primer & Sekunder:** \`[${landing.primaryCta || 'Mulai Sekarang'}]\` · \`[${landing.secondaryCta || 'Eksplorasi'}]\`
  - **Seksi Landing Page Aktif:** Prompt Composer (\`${landing.showPromptComposer ? 'ON' : 'OFF'}\`) · Bar Statistik (\`${landing.showStatsBar !== false ? 'ON' : 'OFF'}\`) · Bento Fitur (\`${landing.showFeatureBento !== false ? 'ON' : 'OFF'}\`) · Tabel Harga Bulanan/Tahunan (\`${landing.showPricingSection ? 'ON' : 'OFF'}\`)

---

## 4. Token Warna (\`${p.productType || 'Custom'}\`)
| Peran Token | Hex | Variabel CSS |
| :--- | :--- | :--- |
| **Primary** | \`${p.primary || '#1D63DC'}\` | \`var(--color-primary)\` |
| **Secondary** | \`${p.secondary || '#0D9488'}\` | \`var(--color-secondary)\` |
| **Accent** | \`${p.accent || '#EAB308'}\` | \`var(--color-accent)\` |
| **Background** | \`${p.background || '#F4F7FA'}\` | \`var(--color-background)\` |
| **Foreground** | \`${p.foreground || '#0F172A'}\` | \`var(--color-foreground)\` |
| **Card Surface** | \`${p.card || '#FFFFFF'}\` | \`var(--color-card)\` |
| **Muted Surface** | \`${p.muted || '#EAF5F6'}\` | \`var(--color-muted)\` |
| **Border** | \`${p.border || '#E2E8F0'}\` | \`var(--color-border)\` |

---

## 5. Tipografi (\`${t.name || 'Modern Sans'}\`)
- **Heading Font:** \`${t.headingFont || 'Plus Jakarta Sans'}\`
- **Body Font:** \`${t.bodyFont || 'Inter'}\`

---

## 6. Skema Login & Autentikasi
- **Kategori Akses:** **${auth.scope === 'internal' ? 'Internal (Wajib SSO)' : 'Umum / Publik'}**
- **Tata Letak Login:** \`${auth.layoutVariant || 'split-card'}\` (${auth.presetName || 'Custom Auth'})
- **Judul Sapaan:** \`${auth.greetingTitle || 'Selamat Datang'}\` — *"${auth.greetingSubtitle || 'Silakan masuk untuk melanjutkan'}"*
- **Judul Panel Informasi:** \`${auth.heroTitle || bp.projectName}\`
- **Metode Login Aktif:**
${(auth.authMethods || ['credentials', 'sso_primary']).map((m) => `  - [x] **${authMethodLabels[m] || m}** (\`${m}\`)`).join('\n')}
- **Label Tombol SSO / Provider:** \`${auth.ssoProviderName || 'Masuk dengan SSO Terpadu'}\`

---

## 7. Struktur Tata Letak WYSIWYG & Varian Komponen 21st.dev (Grid 12 Kolom)
${enabledBlocks
  .map(
    (b, idx) =>
      `${idx + 1}. **[${b.type.toUpperCase()}] ${b.title}** (\`${b.colSpan || 12}/12 kolom\` · Varian Komponen: \`${b.variant || 'default'}\`${b.sourceUrl ? ` · Ref: ${b.sourceUrl}` : ''}) — ${b.subtitle || '-'}`
  )
  .join('\n')}

---

## 8. Standar UX Perceived Performance, 4 Interaction States & Linter Anti-Slop
- **Perceived Performance (\`@iamkakoy\` Standard):** Wajib menerapkan **Skeleton Loading** (shimmer instan) dan **Lazy Loading** pada komponen berat agar aplikasi tidak pernah menampilkan layar kosong saat mengambil data.
- **4 Interaction States Wajib:** Setiap halaman, tabel, dan komponen asinkron wajib memiliki:
  1. \`Loading State\` (Skeleton shimmer atau komponen \`generative-loaders\` untuk streaming teks/aktivitas AI).
  2. \`Empty State\` (Penjelasan jujur saat data kosong + tombol aksi pertama yang jelas).
  3. \`Error State\` (Menjelaskan apa yang gagal, alasan teknis singkat, dan tombol coba lagi / langkah pemulihan).
  4. \`Success State\` (Konfirmasi visual terukur lengkap dengan aksi \`Undo\` bila mengubah status penting).
- **Deterministic Design Linter (\`@enmera/ai-design-check\` — 147 Rules):** Wajib lulus pemeriksaan \`npx @enmera/ai-design-check\` (dilarang menghapus \`focus-ring\` tanpa pengganti aksesibilitas, dilarang ukuran mikro arbitrer di luar skala tipografi, dan dilarang huruf kapital dekoratif berlebihan).

---

## 9. Standar Footer Ekosistem
- Menyertakan footer aplikasi dengan versi dan badge **\`[BANGKIT] Beruang Ecosystem\`**.
`;
  }

  applyBlueprintToProject(blueprintPayload) {
    if (!blueprintPayload || typeof blueprintPayload !== 'object') {
      throw new Error('Payload blueprint tidak valid.');
    }
    const { slug, projectDir } = this.validateTargetProject(blueprintPayload.targetProject);
    const designSystemDir = path.join(projectDir, 'design-system');
    const assetsDir = path.join(designSystemDir, 'assets');
    fs.mkdirSync(designSystemDir, { recursive: true });

    const brandAssets = blueprintPayload.brandAssets || {};
    const savedAssets = {};

    if (brandAssets.logoDataUrl) {
      savedAssets.logo = this.saveDataUrlAsset(assetsDir, 'logo', brandAssets.logoDataUrl);
    }
    if (brandAssets.faviconDataUrl) {
      savedAssets.favicon = this.saveDataUrlAsset(assetsDir, 'favicon', brandAssets.faviconDataUrl);
    }
    if (brandAssets.bannerDataUrl) {
      savedAssets.banner = this.saveDataUrlAsset(assetsDir, 'banner', brandAssets.bannerDataUrl);
    }
    if (brandAssets.styleRefDataUrl) {
      savedAssets.styleRef = this.saveDataUrlAsset(assetsDir, 'style-reference', brandAssets.styleRefDataUrl);
    }

    const enriched = {
      ...blueprintPayload,
      targetProject: slug,
      savedAssetPaths: {
        logo: savedAssets.logo?.relativePath || null,
        favicon: savedAssets.favicon?.relativePath || null,
        banner: savedAssets.banner?.relativePath || null,
        styleRef: savedAssets.styleRef?.relativePath || null
      },
      updatedAt: new Date().toISOString()
    };

    const masterMdPath = path.join(designSystemDir, 'MASTER.md');
    const tokensCssPath = path.join(designSystemDir, 'tokens.css');
    const jsonPath = path.join(designSystemDir, 'ui-blueprint.json');

    const masterMd = this.generateMasterMarkdown(enriched, savedAssets);
    const tokensCss = this.generateTokensCss(enriched);

    fs.writeFileSync(masterMdPath, masterMd, 'utf8');
    fs.writeFileSync(tokensCssPath, tokensCss, 'utf8');
    fs.writeFileSync(jsonPath, JSON.stringify(enriched, null, 2), 'utf8');

    const history = this.listSavedBlueprints().filter((item) => item.targetProject !== slug);
    history.unshift({
      targetProject: slug,
      projectName: enriched.projectName || slug,
      stack: enriched.stack || 'react',
      styleName: enriched.style?.name || 'Clean UI',
      paletteName: enriched.palette?.productType || 'Civic Blue',
      authScope: enriched.authSchema?.scope || 'internal',
      authPresetName: enriched.authSchema?.presetName || 'Internal SSO',
      savedAssetPaths: enriched.savedAssetPaths,
      updatedAt: enriched.updatedAt,
      masterMdPath,
      tokensCssPath,
      jsonPath
    });
    fs.writeFileSync(this.storePath, JSON.stringify(history.slice(0, 50), null, 2), 'utf8');

    return {
      ok: true,
      targetProject: slug,
      projectDir,
      files: {
        masterMdPath,
        tokensCssPath,
        jsonPath,
        assets: enriched.savedAssetPaths
      },
      masterMd,
      tokensCss
    };
  }

  loadProjectBlueprint(targetProject) {
    const { projectDir } = this.validateTargetProject(targetProject);
    const jsonPath = path.join(projectDir, 'design-system', 'ui-blueprint.json');
    if (!fs.existsSync(jsonPath)) {
      return null;
    }
    return JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  }
}
