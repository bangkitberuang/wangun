import express from 'express';
import fs from 'node:fs';
import path from 'node:path';

export function createApp({ catalogService, blueprintService, karakterJabarDir, webDistDir }) {
  const app = express();

  app.disable('x-powered-by');
  app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'SAMEORIGIN');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    const catalog = catalogService.loadCatalog();
    res.json({
      ok: true,
      service: 'wangun-ui-studio',
      version: '1.0.0',
      domain: process.env.APP_DOMAIN || 'wangun.bangkit.io',
      counts: catalog.counts
    });
  });

  app.get('/api/catalog', (_req, res) => {
    const catalog = catalogService.loadCatalog();
    res.json(catalog);
  });

  app.get('/api/workspaces', (_req, res) => {
    res.json({
      workspaces: blueprintService.listWorkspaces(),
      savedBlueprints: blueprintService.listSavedBlueprints()
    });
  });

  app.get('/api/blueprints/:project', (req, res) => {
    try {
      const bp = blueprintService.loadProjectBlueprint(req.params.project);
      if (!bp) {
        return res.status(404).json({ error: 'Blueprint belum ditemukan untuk proyek ini.' });
      }
      return res.json({ blueprint: bp });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/blueprints/preview', (req, res) => {
    try {
      const payload = req.body || {};
      const brand = payload.brandAssets || {};
      const previewAssets = {
        logo: brand.logoDataUrl ? { relativePath: 'design-system/assets/logo.png', filename: brand.logoName || 'logo.png' } : null,
        favicon: brand.faviconDataUrl ? { relativePath: 'design-system/assets/favicon.png', filename: brand.faviconName || 'favicon.png' } : null,
        banner: brand.bannerDataUrl ? { relativePath: 'design-system/assets/banner.png', filename: brand.bannerName || 'banner.png' } : null
      };
      const masterMd = blueprintService.generateMasterMarkdown(payload, previewAssets);
      const tokensCss = blueprintService.generateTokensCss(payload);
      return res.json({ ok: true, masterMd, tokensCss });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/blueprints/apply', (req, res) => {
    try {
      const result = blueprintService.applyBlueprintToProject(req.body);
      return res.json(result);
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  if (karakterJabarDir && fs.existsSync(karakterJabarDir)) {
    app.use('/jabar-assets', express.static(karakterJabarDir, { maxAge: '1d' }));
  }

  if (webDistDir && fs.existsSync(webDistDir)) {
    app.use(express.static(webDistDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/') || req.path.startsWith('/jabar-assets/')) {
        return next();
      }
      return res.sendFile(path.join(webDistDir, 'index.html'));
    });
  }

  return app;
}
