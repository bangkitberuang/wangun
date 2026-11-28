import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { ALLOWED_IMAGE_MIMES } from './services/blueprint-service.mjs';

function inferPreviewAsset(dataUrl, slotName, originalName) {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:')) {
    return null;
  }
  const match = dataUrl.match(/^data:([a-zA-Z0-9.+/-]+);base64,/);
  const mime = match ? match[1].toLowerCase() : 'image/png';
  const ext = ALLOWED_IMAGE_MIMES[mime] || 'png';
  const filename = `${slotName}.${ext}`;
  return {
    filename: originalName || filename,
    relativePath: `design-system/assets/${filename}`,
    mime
  };
}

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
      version: '1.1.0',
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
      return res.json({ ok: true, blueprint: bp });
    } catch (err) {
      return res.status(400).json({ error: err.message });
    }
  });

  app.post('/api/blueprints/preview', (req, res) => {
    try {
      const payload = req.body || {};
      const brand = payload.brandAssets || {};
      const previewAssets = {
        logo: inferPreviewAsset(brand.logoDataUrl, 'logo', brand.logoName),
        favicon: inferPreviewAsset(brand.faviconDataUrl, 'favicon', brand.faviconName),
        banner: inferPreviewAsset(brand.bannerDataUrl, 'banner', brand.bannerName),
        styleRef: inferPreviewAsset(brand.styleRefDataUrl, 'style-reference', brand.styleRefName)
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
