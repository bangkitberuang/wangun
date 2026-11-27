import fs from 'node:fs';
import path from 'node:path';

const SAFE_PROJECT_NAME_RE = /^[a-zA-Z0-9._-]+$/;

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
  --color-secondary: ${p.secondary || '#059669'};
  --color-on-secondary: ${p.onSecondary || '#FFFFFF'};
  --color-accent: ${p.accent || '#F59E0B'};
  --color-on-accent: ${p.onAccent || '#0F172A'};
  --color-background: ${p.background || '#F4F9FB'};
  --color-foreground: ${p.foreground || '#0F172A'};
  --color-card: ${p.card || '#FFFFFF'};
  --color-card-foreground: ${p.cardForeground || '#0F172A'};
  --color-muted: ${p.muted || '#E8F6F8'};
  --color-muted-foreground: ${p.mutedForeground || '#475569'};
  --color-border: ${p.border || '#DCE6F2'};
  --color-destructive: ${p.destructive || '#DC2626'};
  --color-ring: ${p.ring || p.primary || '#1D63DC'};

  --font-heading: '${t.headingFont || 'Plus Jakarta Sans'}', sans-serif;
  --font-body: '${t.bodyFont || 'Inter'}', sans-serif;

  --radius-card: ${s.borderRadius ?? 16}px;
  --radius-control: ${Math.max(6, Math.round((s.borderRadius ?? 16) * 0.65))}px;
  --glass-blur: ${s.glassBlur ?? 14}px;
  --glass-opacity: ${((s.glassOpacity ?? 88) / 100).toFixed(2)};
  --content-density: ${s.density || 'comfortable'};
}
`;
  }

  generateMasterMarkdown(bp) {
    const p = bp.palette || {};
    const t = bp.typography || {};
    const s = bp.shape || {};
    const st = bp.style || {};
    const auth = bp.authSchema || {};
    const blocks = Array.isArray(bp.blocks) ? bp.blocks : [];
    const libs = Array.isArray(bp.selectedLibraries) ? bp.selectedLibraries : [];

    const authMethodLabels = {
      nip_password: 'Username / NIP + Kata Sandi Instansi',
      sso_smart_jabar: 'SSO Terpadu Pemprov Jabar (Login dengan Smart Jabar)',
      sso_authelia: 'SSO Internal Bangkit.io (Authelia ForwardAuth)',
      oauth_google: 'OAuth 2.0 Google Sign-In',
      oauth_github: 'OAuth 2.0 GitHub Sign-In',
      totp_6digit: 'Two-Factor Authenticator (6-Digit TOTP / Google Authenticator)',
      whatsapp_otp: 'WhatsApp OTP 6-Digit (RAKA Gateway)',
      magic_link: 'Email Magic Link Passwordless',
      email_password: 'Email & Password Standar + Rate Limit',
      modular_deferred: 'Modular Auth Adapter (Ditentukan Kemudian / Pluggable Provider)'
    };

    const enabledBlocks = blocks.filter((b) => b.enabled !== false);

    return `# MASTER DESIGN CONTRACT — ${bp.projectName || bp.targetProject}

> **DOKUMEN KONTRAK DESAIN WAJIB (Dihasilkan oleh WANGUN — NALAR UI Studio)**
> Setiap AI Agent (\`Antigravity\`, \`Claude Code\`, \`Codex\`, \`Gemini CLI\`) yang membangun atau memodifikasi proyek ini **WAJIB** mematuhi seluruh spesifikasi warna, tipografi, bentuk komponen, skema login, dan susunan blok WYSIWYG di bawah ini tanpa improvisasi liar.

- **Target Direktori Proyek:** \`/workspace/${bp.targetProject}\`
- **Nama Aplikasi:** **${bp.projectName || bp.targetProject}**
- **Subjudul / Deskripsi:** ${bp.projectSubtitle || 'Aplikasi Ekosistem NALAR & Bangkit Beruang'}
- **Technology Stack Utama:** \`${bp.stack || 'react'}\`
- **Mode Tema Default:** \`${s.themeMode || 'light'}\` (Mendukung Light & Dark Mode)

---

## 1. Pustaka Standar NALAR yang Dipilih (${libs.length} dari 17 Pustaka Resmi)
${libs.length > 0 ? libs.map((id) => `- \`${id}\``).join('\n') : '- `lucide-icons`\n- `radix-ui`\n- `react-bits`'}

---

## 2. Karakter Gaya Visual & Dimensi Bentuk (Shape & Surface)
- **Gaya UI Utama:** **${st.name || 'Liquid Glass & Clean Enterprise'}** (\`${st.id || 'liquid-glass'}\`)
- **Kata Kunci Gaya:** ${st.keywords || 'Clean, layered translucent surfaces, crisp typography, purposeful hierarchy'}
- **Kelengkungan Sudut Kartu (\`--radius-card\`):** \`${s.borderRadius ?? 16}px\`
- **Kelengkungan Tombol/Input (\`--radius-control\`):** \`${Math.max(6, Math.round((s.borderRadius ?? 16) * 0.65))}px\`
- **Efek Translusen / Liquid Glass Blur:** \`backdrop-filter: blur(${s.glassBlur ?? 14}px)\` dengan opasitas permukaan \`${s.glassOpacity ?? 88}%\`
- **Kepadatan Informasi (Content Density):** \`${s.density || 'comfortable'}\`
- **Ornamen Khas Jawa Barat:**
  - Motif Latar Megamendung Halus: **${auth.showMegamendung ? 'AKTIF (Wajib ditampilkan halus di latar halaman/auth)' : 'Nonaktif'}**
  - Garis Aksen Atas 3 Warna Jabar (Biru \`#0284C7\` – Kuning \`#F59E0B\` – Hijau \`#059669\`): **${auth.showTriColorBar ? 'AKTIF' : 'Nonaktif'}**
  - Landmark Jawa Barat Pilihan: \`${bp.selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'}\`

---

## 3. Palet Warna Terkunci (\`${p.productType || 'Custom Palette'}\`)
| Peran Token | Kode Hex | Variabel CSS |
| :--- | :--- | :--- |
| **Primary (Tombol & Aksi Utama)** | \`${p.primary || '#1D63DC'}\` | \`var(--color-primary)\` |
| **On Primary (Teks di atas Primary)** | \`${p.onPrimary || '#FFFFFF'}\` | \`var(--color-on-primary)\` |
| **Secondary (Aksen Pendukung)** | \`${p.secondary || '#059669'}\` | \`var(--color-secondary)\` |
| **Accent (Sorotan / Badge)** | \`${p.accent || '#F59E0B'}\` | \`var(--color-accent)\` |
| **Background (Latar Halaman)** | \`${p.background || '#F4F9FB'}\` | \`var(--color-background)\` |
| **Foreground (Teks Utama)** | \`${p.foreground || '#0F172A'}\` | \`var(--color-foreground)\` |
| **Card Surface (Permukaan Kartu)** | \`${p.card || '#FFFFFF'}\` | \`var(--color-card)\` |
| **Muted Surface (Panel Kiri / Sekunder)** | \`${p.muted || '#E8F6F8'}\` | \`var(--color-muted)\` |
| **Border (Garis Tepi)** | \`${p.border || '#DCE6F2'}\` | \`var(--color-border)\` |
| **Destructive (Bahaya / Hapus)** | \`${p.destructive || '#DC2626'}\` | \`var(--color-destructive)\` |

---

## 4. Tipografi (\`${t.name || 'Modern Professional'}\`)
- **Heading Font:** \`${t.headingFont || 'Plus Jakarta Sans'}\`
- **Body Font:** \`${t.bodyFont || 'Inter'}\`
- **Google Fonts URL:** \`${t.googleFontsUrl || 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap'}\`

---

## 5. Kontrak Skema Login & Autentikasi (Auth Gate Blueprint)
- **Kategori Akses:** **${auth.scope === 'internal' ? 'INTERNAL (Wajib SSO Terpadu)' : 'UMUM / PUBLIK (Fleksibel / Modular)'}**
- **Preset Skema Login:** **${auth.presetName || 'Jabar Smart ASN — Split Card SSO'}** (\`${auth.presetId || 'jabar-smart-asn-sso'}\`)
- **Sapaan Login:** \`${auth.greetingTitle || 'Wilujeng Sumping!'}\` — *"${auth.greetingSubtitle || 'Silakan masuk untuk mengakses akun Anda'}"*
- **Panel Hero Kiri:**
  - Badge Instansi: \`${auth.heroBadge || 'Pemerintah Provinsi Jawa Barat'}\`
  - Judul Sistem: \`${auth.heroTitle || bp.projectName || 'Sistem Informasi Manajemen ASN'}\`
  - Subjudul Sistem: \`${auth.heroSubtitle || bp.projectSubtitle || 'Satu akun terintegrasi untuk kemudahan layanan.'}\`
  - Ilustrasi Utama: \`${auth.illustrationType === 'gedung-sate-asn' ? 'Ilustrasi Gedung Sate & ASN (/assets/gedung-sate-asn.png)' : `Landmark Jabar (${bp.selectedLandmark || '20-jabar-gedung-sate-depan-siang.jpg'})`}\`
- **Metode Autentikasi yang Diaktifkan:**
${(auth.authMethods || ['nip_password', 'sso_smart_jabar']).map((m) => `  - [x] **${authMethodLabels[m] || m}** (\`${m}\`)`).join('\n')}
- **Label Tombol SSO / Provider Sekunder:** \`${auth.ssoProviderName || 'Login dengan Smart Jabar'}\`
${
  auth.scope === 'public' && (auth.authMethods || []).includes('modular_deferred')
    ? `- **Instruksi Arsitektur Modular (Ditentukan Kemudian):** Buat lapisan \`AuthAdapter\` (\`verifyLogin\`, \`initiateOAuth\`, \`verifyTotp\`) yang terpisah dari komponen UI sehingga provider autentikasi final dapat diaktifkan lewat variabel environment (\`.env\`) tanpa mengubah struktur halaman.`
    : ''
}

---

## 6. Susunan Blok Tata Letak WYSIWYG (Urutan & Komposisi Halaman)
Berikut urutan blok komponen yang telah disusun secara WYSIWYG oleh pengguna dan **wajib** diimplementasikan sesuai urutan & lebar kolomnya (Grid 12 Kolom):

${enabledBlocks
  .map(
    (b, idx) =>
      `${idx + 1}. **[${b.type.toUpperCase()}] ${b.title}** — Lebar: \`${b.colSpan || 12}/12 kolom\` · Varian: \`${b.variant || 'default'}\`
   - Deskripsi/Konten: ${b.subtitle || b.description || '-'}`
  )
  .join('\n')}

---

## 7. Standar Wajib Footer & Identitas Ekosistem
- Setiap layar (termasuk halaman Login dan Dashboard utama) **WAJIB** menampilkan footer bawah dengan versi aplikasi, atribusi instansi/proyek, serta pill badge **\`[BANGKIT] Beruang Ecosystem\`** sesuai \`SOP-03\` dan \`/workspace/galur/src/components/common/EcosystemFooter.tsx\`.
`;
  }

  applyBlueprintToProject(blueprintPayload) {
    if (!blueprintPayload || typeof blueprintPayload !== 'object') {
      throw new Error('Payload blueprint tidak valid.');
    }
    const { slug, projectDir } = this.validateTargetProject(blueprintPayload.targetProject);
    const designSystemDir = path.join(projectDir, 'design-system');
    fs.mkdirSync(designSystemDir, { recursive: true });

    const enriched = {
      ...blueprintPayload,
      targetProject: slug,
      updatedAt: new Date().toISOString()
    };

    const masterMdPath = path.join(designSystemDir, 'MASTER.md');
    const tokensCssPath = path.join(designSystemDir, 'tokens.css');
    const jsonPath = path.join(designSystemDir, 'ui-blueprint.json');

    const masterMd = this.generateMasterMarkdown(enriched);
    const tokensCss = this.generateTokensCss(enriched);

    fs.writeFileSync(masterMdPath, masterMd, 'utf8');
    fs.writeFileSync(tokensCssPath, tokensCss, 'utf8');
    fs.writeFileSync(jsonPath, JSON.stringify(enriched, null, 2), 'utf8');

    // Also persist in Wangun's central history store
    const history = this.listSavedBlueprints().filter((item) => item.targetProject !== slug);
    history.unshift({
      targetProject: slug,
      projectName: enriched.projectName || slug,
      stack: enriched.stack || 'react',
      styleName: enriched.style?.name || 'Liquid Glass',
      paletteName: enriched.palette?.productType || 'Jabar Smart ASN',
      authScope: enriched.authSchema?.scope || 'internal',
      authPresetName: enriched.authSchema?.presetName || 'Jabar Smart ASN — Split Card SSO',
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
        jsonPath
      },
      masterMd,
      tokensCss
    };
  }

  loadProjectBlueprint(targetProject) {
    const { slug, projectDir } = this.validateTargetProject(targetProject);
    const jsonPath = path.join(projectDir, 'design-system', 'ui-blueprint.json');
    if (!fs.existsSync(jsonPath)) {
      return null;
    }
    return JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  }
}
