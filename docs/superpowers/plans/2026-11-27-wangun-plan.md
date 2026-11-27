# WANGUN Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy **WANGUN** (`/workspace/wangun`, subdomain `wangun.bangkit.io`), the NALAR UI Manager & WYSIWYG Design Blueprint Studio with 17 NALAR Libraries, 80 UI styles, 194 color palettes, 74 font pairings, configurable Internal SSO ("Jabar Smart ASN — Split Card SSO") & Public Auth schemas, live WYSIWYG block composition, and direct `/workspace/<project>/design-system/MASTER.md` contract generation.

**Architecture:** Full-stack Node.js 22 (ESM) + Express backend serving REST endpoints (`/api/health`, `/api/catalog`, `/api/workspaces`, `/api/blueprints`, `/api/blueprints/apply`, `/jabar-assets/*`) and a React 19 + Vite 6 + Tailwind CSS v4 SPA frontend (`web/`). Self-contained CSV catalog in `data/catalog/` plus live asset mounting from `/workspace/karakter-jabar`.

**Tech Stack:** Node.js 22, Express 4, React 19, Vite 6, Tailwind CSS 4, Lucide React, Node native test runner (`node --test`).

**Spec:** `/workspace/wangun/docs/superpowers/specs/2026-11-27-wangun-design.md`

## Global Constraints
- Must include official Google-Workspace-style geometric folded logo for **WANGUN** (`64x64` viewBox, readable at `16x16` favicon) per `SOP-03`.
- Must include the mandatory **`[BANGKIT] Beruang Ecosystem`** footer and pill badge per `SOP-03`.
- Must enforce strict path-traversal protection when writing `MASTER.md`, `ui-blueprint.json`, and `tokens.css` into `/workspace/<targetProject>/design-system/` per `SOP-02`.
- Must include the exact **"Jabar Smart ASN — Split Card SSO"** login preset (`Wilujeng Sumping!`, Megamendung pattern, 3-color Jabar top bar, Gedung Sate & ASN illustration, NIP/Password + `Login dengan Smart Jabar` SSO button) plus Public/General Auth schemas (`OAuth 2.0`, `Authenticator TOTP 6-digit`, `Magic Link / WA OTP`, `Modular / Ditentukan Kemudian`).

## Review Focus
- Path traversal attempts on `targetProject` (e.g. `../../etc` or `/etc/passwd`) must be rejected with HTTP 400.
- Invalid or empty blueprint payloads on `POST /api/blueprints/apply` must return HTTP 400 without crashing.
- Switching between Internal (SSO) and Public (OAuth / Authenticator / Deferred) login schemas must immediately update both the WYSIWYG Login Preview canvas and the generated `MASTER.md` contract.
- Exporting a blueprint to an existing or newly named project folder inside `/workspace` must write `MASTER.md`, `ui-blueprint.json`, and `tokens.css` accurately.
- All images (Gedung Sate ASN illustration, 34 Jabar landmarks, WANGUN logo) must load with HTTP 200 and zero broken image icons.

---

### Task 1: Project Scaffolding, Catalog Data & Asset Pipeline
- [x] Copy CSV datasets (`styles.csv`, `colors.csv`, `typography.csv`, `charts.csv`) to `/workspace/wangun/data/catalog/`.
- [x] Extract/prepare the Jabar Smart ASN Gedung Sate & ASN illustration asset into `/workspace/wangun/web/public/assets/gedung-sate-asn.png` and create the official WANGUN geometric SVG logo (`wangun-logo.svg` & `favicon.svg`).
- [x] Create `package.json`, `vite.config.ts`, `.gitignore`, `.env.example`, and install dependencies.

### Task 2: Backend Catalog, Workspace & Blueprint Contract Generator (`server/`)
- [ ] Create `server/services/catalog-service.mjs` to parse the 80 styles, 194 palettes, 74 font pairings, 25 charts, 17 NALAR UI Libraries, 22 tech stacks, 34 Jabar landmarks, and Login Schema presets.
- [ ] Create `server/services/blueprint-service.mjs` to generate `MASTER.md`, `ui-blueprint.json`, and `tokens.css` and safely write them to `/workspace/<project>/design-system/`.
- [ ] Create `server/app.mjs` and `server/index.mjs` serving `/api/*`, `/jabar-assets/*`, and the built Vite frontend.

### Task 3: Backend Unit & Security Tests (`tests/`)
- [ ] Write `tests/wangun-api.test.mjs` testing `/api/health`, `/api/catalog`, `/api/workspaces`, blueprint CRUD, `MASTER.md` + `tokens.css` disk generation, and anti-path-traversal security rejection (`400`).

### Task 4: Frontend WYSIWYG Studio, Jabar Smart ASN Login Preset & Ecosystem Footer (`web/`)
- [ ] Build `web/src/components/EcosystemFooter.tsx` and `web/src/components/WangunLogo.tsx`.
- [ ] Build `web/src/components/LoginPreviewCanvas.tsx` featuring the **Jabar Smart ASN Split-Card SSO** preset, Corporate Glass SSO preset, and Public OAuth / 6-Digit Authenticator TOTP / Deferred Modular Auth live WYSIWYG preview.
- [ ] Build `web/src/components/AppWorkspaceCanvas.tsx` featuring reorderable, resizable, editable WYSIWYG blocks (Navbar, Sidebar, Jabar Hero Banner, Bento KPI Cards, Data Table, Interactive Chart, Form Panel, Modal) reacting live to the 194 color palettes, 80 styles, 74 fonts, radius, glass blur, density, and Light/Dark mode.
- [ ] Build `web/src/App.tsx` uniting the 3-panel WYSIWYG Studio, Contract Preview Modal (`MASTER.md` / `tokens.css` / `ui-blueprint.json`), and one-click **"Kunci & Pasang Blueprint ke Proyek (`/workspace/...`)"** button.

### Task 5: Deployment Config (`wangun.bangkit.io`), SOP Persistence, Visual QA & Git Push
- [ ] Create `Dockerfile`, `docker-compose.yml`, `traefik/wangun.yaml`, `deploy.sh`, and `README.md` for `wangun.bangkit.io`.
- [ ] Build production bundle (`npm run build`), run `npm test`, start the WANGUN server, and capture desktop & login preset screenshots via headless Chromium to visually inspect.
- [ ] Update `/workspace/nalar-sop/SOP-03-STANDAR-UI-LOGO-DAN-FOOTER.md` + `/workspace/ui-references/README.md` + Graphify + Engram with the WANGUN workflow & Login Schema SOP, and commit + push to Git.
