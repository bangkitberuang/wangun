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
      credentials: 'Username / Email + Kata Sandi',
      sso_primary: 'Single Sign-On Terpadu (OIDC / SAML / Portal SSO)',
      oauth_google: 'OAuth 2.0 Google Sign-In',
      oauth_github: 'OAuth 2.0 GitHub Sign-In',
      totp_6digit: 'Two-Factor Authenticator (6-Digit TOTP)',
      otp_channel: 'Kode OTP Sekali Pakai (WhatsApp / Email Magic Link)',
      modular_deferred: 'Modular Auth Adapter (Provider Ditentukan Kemudian)'
    };

    const enabledBlocks = blocks.filter((b) => b.enabled !== false);

    return `# MASTER DESIGN CONTRACT — ${bp.projectName || bp.targetProject}

> **Kontrak Desain WANGUN**
> Seluruh spesifikasi warna, tipografi, bentuk komponen, skema login, dan susunan blok WYSIWYG di bawah ini mengikat implementasi UI aplikasi.

- **Direktori Proyek:** \`/workspace/${bp.targetProject}\`
- **Nama Aplikasi:** **${bp.projectName || bp.targetProject}**
- **Deskripsi:** ${bp.projectSubtitle || '-'}
- **Technology Stack:** \`${bp.stack || 'react'}\`
- **Tema Default:** \`${s.themeMode || 'light'}\`

---

## 1. Pustaka UI yang Digunakan (${libs.length} Pustaka)
${libs.length > 0 ? libs.map((id) => `- \`${id}\``).join('\n') : '- `lucide-icons`\n- `radix-ui`'}

---

## 2. Karakter Gaya & Dimensi Bentuk
- **Gaya UI:** **${st.name || 'Clean Architectural UI'}** (\`${st.id || 'clean-ui'}\`)
- **Radius Kartu (\`--radius-card\`):** \`${s.borderRadius ?? 16}px\`
- **Radius Kontrol/Input (\`--radius-control\`):** \`${Math.max(6, Math.round((s.borderRadius ?? 16) * 0.6))}px\`
- **Backdrop Blur (\`--glass-blur\`):** \`${s.glassBlur ?? 12}px\`
- **Kepadatan Layout:** \`${s.density || 'comfortable'}\`

---

## 3. Token Warna (\`${p.productType || 'Custom'}\`)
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

## 4. Tipografi (\`${t.name || 'Modern Sans'}\`)
- **Heading Font:** \`${t.headingFont || 'Plus Jakarta Sans'}\`
- **Body Font:** \`${t.bodyFont || 'Inter'}\`

---

## 5. Skema Login & Autentikasi
- **Kategori Akses:** **${auth.scope === 'internal' ? 'Internal (Wajib SSO)' : 'Umum / Publik'}**
- **Tata Letak Login:** \`${auth.layoutVariant || 'split-card'}\` (${auth.presetName || 'Custom Auth'})
- **Judul Sapaan:** \`${auth.greetingTitle || 'Selamat Datang'}\` — *"${auth.greetingSubtitle || 'Silakan masuk untuk melanjutkan'}"*
- **Judul Panel Informasi:** \`${auth.heroTitle || bp.projectName}\`
- **Metode Login Aktif:**
${(auth.authMethods || ['credentials', 'sso_primary']).map((m) => `  - [x] **${authMethodLabels[m] || m}** (\`${m}\`)`).join('\n')}
- **Label Tombol SSO / Provider:** \`${auth.ssoProviderName || 'Masuk dengan SSO Terpadu'}\`

---

## 6. Struktur Tata Letak WYSIWYG (Grid 12 Kolom)
${enabledBlocks
  .map(
    (b, idx) =>
      `${idx + 1}. **[${b.type.toUpperCase()}] ${b.title}** (\`${b.colSpan || 12}/12 kolom\`) — ${b.subtitle || '-'}`
  )
  .join('\n')}

---

## 7. Standar Footer Ekosistem
- Menyertakan footer aplikasi dengan versi dan badge **\`[BANGKIT] Beruang Ecosystem\`**.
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

    const history = this.listSavedBlueprints().filter((item) => item.targetProject !== slug);
    history.unshift({
      targetProject: slug,
      projectName: enriched.projectName || slug,
      stack: enriched.stack || 'react',
      styleName: enriched.style?.name || 'Clean UI',
      paletteName: enriched.palette?.productType || 'Civic Blue',
      authScope: enriched.authSchema?.scope || 'internal',
      authPresetName: enriched.authSchema?.presetName || 'Internal SSO',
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
    const { projectDir } = this.validateTargetProject(targetProject);
    const jsonPath = path.join(projectDir, 'design-system', 'ui-blueprint.json');
    if (!fs.existsSync(jsonPath)) {
      return null;
    }
    return JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  }
}
