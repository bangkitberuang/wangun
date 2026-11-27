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

test('CatalogService loads 17 NALAR libraries, 22 stacks, 80 styles, 194+ palettes, 74 font pairings, and login presets', () => {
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
  assert.ok(catalog.loginPresets.some((p) => p.id === 'jabar-smart-asn-sso'));
  assert.ok(catalog.loginPresets.some((p) => p.id === 'public-deferred-modular'));
});

test('BlueprintService writes MASTER.md, tokens.css, and ui-blueprint.json and blocks path traversal', async () => {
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
    // 1. Health check
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    const health = await healthRes.json();
    assert.equal(health.ok, true);
    assert.equal(health.counts.nalarLibraries, 17);

    // 2. Reject path traversal attack (SOP-02)
    const traversalRes = await fetch(`${baseUrl}/api/blueprints/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetProject: '../../etc/passwd',
        projectName: 'Attack'
      })
    });
    assert.equal(traversalRes.status, 400);

    // 3. Apply valid blueprint with Jabar Smart ASN SSO Login Schema
    const applyRes = await fetch(`${baseUrl}/api/blueprints/apply`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        targetProject: 'sim-asn-jabar',
        projectName: 'Jabar Smart ASN',
        projectSubtitle: 'Sistem Informasi Manajemen ASN Pemprov Jabar',
        stack: 'react',
        selectedLibraries: ['lucide-icons', 'radix-ui', 'react-bits'],
        palette: {
          productType: 'Jabar Smart ASN Official',
          primary: '#1D63DC',
          secondary: '#059669',
          accent: '#F59E0B',
          background: '#F4F9FB',
          foreground: '#0F172A',
          card: '#FFFFFF'
        },
        shape: {
          borderRadius: 18,
          glassBlur: 14,
          glassOpacity: 90,
          density: 'comfortable',
          themeMode: 'light'
        },
        authSchema: {
          scope: 'internal',
          presetId: 'jabar-smart-asn-sso',
          presetName: 'Jabar Smart ASN — Split Card SSO',
          greetingTitle: 'Wilujeng Sumping!',
          ssoProviderName: 'Login dengan Smart Jabar',
          authMethods: ['nip_password', 'sso_smart_jabar'],
          illustrationType: 'gedung-sate-asn',
          showMegamendung: true,
          showTriColorBar: true
        },
        blocks: [
          { id: 'b1', type: 'navbar', title: 'Topbar Jabar Smart ASN', colSpan: 12, enabled: true },
          { id: 'b2', type: 'kpi', title: 'Ringkasan Kepegawaian', colSpan: 12, enabled: true }
        ]
      })
    });
    assert.equal(applyRes.status, 200);
    const applied = await applyRes.json();
    assert.equal(applied.ok, true);
    assert.ok(fs.existsSync(applied.files.masterMdPath));
    assert.ok(fs.existsSync(applied.files.tokensCssPath));
    assert.ok(fs.existsSync(applied.files.jsonPath));

    const masterContent = fs.readFileSync(applied.files.masterMdPath, 'utf8');
    assert.match(masterContent, /Wilujeng Sumping!/);
    assert.match(masterContent, /Login dengan Smart Jabar/);
    assert.match(masterContent, /\[BANGKIT\] Beruang Ecosystem/);
  } finally {
    server.close();
    fs.rmSync(tmpWorkspace, { recursive: true, force: true });
    fs.rmSync(tmpData, { recursive: true, force: true });
  }
});
