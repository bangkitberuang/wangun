import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CatalogService } from './services/catalog-service.mjs';
import { BlueprintService } from './services/blueprint-service.mjs';
import { createApp } from './app.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = path.resolve(__dirname, '..');

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx <= 0) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    let val = trimmed.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env) || process.env[key] === '') {
      process.env[key] = val;
    }
  }
}

loadDotEnv(path.join(PROJECT_ROOT, '.env'));

const PORT = Number(process.env.PORT || 3050);
const WORKSPACE_ROOT = path.resolve(process.env.WORKSPACE_ROOT || '/workspace');
const KARAKTER_JABAR_DIR = path.resolve(process.env.KARAKTER_JABAR_DIR || '/workspace/karakter-jabar');
const CATALOG_DIR = path.join(PROJECT_ROOT, 'data', 'catalog');
const DATA_DIR = path.join(PROJECT_ROOT, 'data');
const WEB_DIST_DIR = path.join(PROJECT_ROOT, 'web', 'dist');

const catalogService = new CatalogService({
  catalogDir: CATALOG_DIR,
  karakterJabarDir: KARAKTER_JABAR_DIR
});

const blueprintService = new BlueprintService({
  workspaceRoot: WORKSPACE_ROOT,
  dataDir: DATA_DIR
});

const app = createApp({
  catalogService,
  blueprintService,
  karakterJabarDir: KARAKTER_JABAR_DIR,
  webDistDir: WEB_DIST_DIR
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`[WANGUN] NALAR UI Manager & WYSIWYG Studio aktif di http://0.0.0.0:${PORT}`);
});
