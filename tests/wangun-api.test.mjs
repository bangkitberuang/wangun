import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CatalogService } from '../server/services/catalog-service.mjs';
import { BlueprintService } from '../server/services/blueprint-service.mjs';
import { createApp } from '../server/app.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

const SAMPLE_SVG_DATA_URL =
  'data:image/svg+xml;base64,' +
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="14" fill="#1D63DC"/></svg>'
  ).toString('base64');

test('CatalogService loads 17 NALAR libraries, 22 stacks, 80 styles, 194+ palettes, 74 font pairings, 12 21st.dev presets, and login presets', () => {
  const catalogService = new CatalogService({
    catalogDir: path.join(PROJECT_ROOT, 'data', 'catalog'),
    karakterJabarDir: '/workspace/karakter-jabar'
  });
  const catalog = catalogService.loadCatalog();

  assert.equal(catalog.counts.nalarLibraries, 17);
  assert.equal(catalog.counts.techStacks, 22);
  assert.equal(catalog.counts.styles, 80);
  assert.ok(catalog.counts.palettes >= 194);
  assert.equal(catalog.counts.typography, 74);
  assert.equal(catalog.counts.charts, 25);
  assert.equal(catalog.counts.componentMenu21Dev, 16);
  assert.equal(catalog.counts.animatedBackgrounds, 11);
  assert.equal(catalog.counts.landingTemplates, 4);
  assert.ok(catalog.animatedBackgrounds.some((b) => b.id === 'aurora-liquid-mesh'));
  assert.ok(catalog.animatedBackgrounds.some((b) => b.id === 'maliki-dark-damped-grid'));
  assert.ok(catalog.animatedBackgrounds.some((b) => b.id === 'papercraft-cardstock-layers'));
  assert.ok(catalog.landingTemplates.some((t) => t.id === 'ai-builder-landing'));
  assert.ok(catalog.componentMenu21Dev.some((c) => c.id === 'glass-toolbar'));
  assert.ok(catalog.componentMenu21Dev.some((c) => c.id === 'generative-ai-loader'));
  assert.ok(catalog.componentMenu21Dev.some((c) => c.id === 'oversight-revenue-token-pulse'));
  assert.ok(catalog.loginPresets.some((p) => p.id === 'internal-split-sso'));
  assert.ok(catalog.loginPresets.some((p) => p.id === 'public-deferred-modular'));
});

test('BlueprintService & API: preview, apply, reload blueprint, save Logo/Favicon/Banner/StyleRef assets, and block path traversal & invalid MIME', async () => {
  const tmpWorkspace = fs.mkdtempSync(path.join(os.tmpdir(), 'wangun-ws-'));
  const tmpData = fs.mkdtempSync(path.join(os.tmpdir(), 'wangun-data-'));

  const catalogService = new CatalogService({
    catalogDir: path.join(PROJECT_ROOT, 'data', 'catalog'),
    karakterJabarDir: '/workspace/karakter-jabar'
  });
  const blueprintService = new BlueprintService({
    workspaceRoot: tmpWorkspace,
    dataDir: tmpData
  });

  const app = createApp({
    catalogService,
    blueprintService,
    karakterJabarDir: '/workspace/karakter-jabar',
    webDistDir: null
  });

  const server = app.listen(0);
  const port = server.address().port;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.counts.componentMenu21Dev, 16);

    // 1. Reject path traversal
    const traversalRes = await fetch(`${baseUrl}/api/blueprints/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetProject: '../../etc/passwd',
        projectName: 'Attack'
      })
    });
    assert.equal(traversalRes.status, 400);

    // 2. Reject non-image MIME upload
    const badMimeRes = await fetch(`${baseUrl}/api/blueprints/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetProject: 'aplikasi-baru',
        brandAssets: {
          logoDataUrl: 'data:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=='
        }
      })
    });
    assert.equal(badMimeRes.status, 400);

    // 3. Test live preview endpoint (/api/blueprints/preview) with SVG MIME & styleRef
    const payload = {
      targetProject: 'aplikasi-baru',
      projectName: 'Portal Operasional',
      projectSubtitle: 'Workspace manajemen layanan terpadu',
      stack: 'react',
      selectedLibraries: ['lucide-icons', 'radix-ui'],
      brandAssets: {
        logoDataUrl: SAMPLE_SVG_DATA_URL,
        logoName: 'brand-logo.svg',
        faviconDataUrl: SAMPLE_SVG_DATA_URL,
        faviconName: 'brand-favicon.svg',
        bannerDataUrl: SAMPLE_SVG_DATA_URL,
        bannerName: 'hero-banner.svg',
        styleRefDataUrl: SAMPLE_SVG_DATA_URL,
        styleRefName: '21dev-ref.svg'
      },
      palette: {
        productType: 'Civic Blue & Soft Mint',
        primary: '#1D63DC',
        secondary: '#0D9488',
        accent: '#EAB308',
        background: '#F4F7FA',
        foreground: '#0F172A',
        card: '#FFFFFF'
      },
      shape: {
        borderRadius: 16,
        glassBlur: 12,
        density: 'comfortable',
        themeMode: 'light'
      },
      authSchema: {
        scope: 'internal',
        presetId: 'internal-split-sso',
        presetName: 'Internal — Split Panel & Single Sign-On',
        greetingTitle: 'Selamat Datang',
        ssoProviderName: 'Masuk dengan SSO Terpadu',
        authMethods: ['credentials', 'sso_primary'],
        layoutVariant: 'split-card',
        visualType: 'custom-banner'
      },
      blocks: [
        {
          id: 'b1',
          type: 'navbar',
          title: 'Glass Toolbar Navigasi',
          colSpan: 12,
          variant: 'glass-toolbar',
          sourceUrl: 'https://21st.dev/@deepraj21/components/glass-toolbar',
          enabled: true
        }
      ]
    };

    const previewRes = await fetch(`${baseUrl}/api/blueprints/preview`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    assert.equal(previewRes.status, 200);
    const previewData = await previewRes.json();
    assert.match(previewData.masterMd, /design-system\/assets\/logo\.svg/);
    assert.match(previewData.masterMd, /design-system\/assets\/style-reference\.svg/);
    assert.match(previewData.masterMd, /glass-toolbar/);

    // 4. Save blueprint with uploaded Logo, Favicon, Banner, and StyleRef
    const applyRes = await fetch(`${baseUrl}/api/blueprints/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    assert.equal(applyRes.status, 200);
    const applied = await applyRes.json();
    assert.equal(applied.ok, true);
    assert.equal(applied.files.assets.logo, 'design-system/assets/logo.svg');
    assert.equal(applied.files.assets.favicon, 'design-system/assets/favicon.svg');
    assert.equal(applied.files.assets.banner, 'design-system/assets/banner.svg');
    assert.equal(applied.files.assets.styleRef, 'design-system/assets/style-reference.svg');

    assert.ok(fs.existsSync(path.join(tmpWorkspace, 'aplikasi-baru', 'design-system', 'assets', 'logo.svg')));
    assert.ok(fs.existsSync(path.join(tmpWorkspace, 'aplikasi-baru', 'design-system', 'assets', 'favicon.svg')));
    assert.ok(fs.existsSync(path.join(tmpWorkspace, 'aplikasi-baru', 'design-system', 'assets', 'banner.svg')));
    assert.ok(fs.existsSync(path.join(tmpWorkspace, 'aplikasi-baru', 'design-system', 'assets', 'style-reference.svg')));

    // 5. Reload saved blueprint via GET /api/blueprints/aplikasi-baru
    const loadRes = await fetch(`${baseUrl}/api/blueprints/aplikasi-baru`);
    assert.equal(loadRes.status, 200);
    const loaded = await loadRes.json();
    assert.equal(loaded.ok, true);
    assert.equal(loaded.blueprint.projectName, 'Portal Operasional');
    assert.equal(loaded.blueprint.blocks[0].variant, 'glass-toolbar');
  } finally {
    server.close();
    fs.rmSync(tmpWorkspace, { recursive: true, force: true });
    fs.rmSync(tmpData, { recursive: true, force: true });
  }
});
