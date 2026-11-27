# WANGUN — NALAR UI Manager & WYSIWYG Design Blueprint Studio (Design Spec)

**Tanggal:** 2026-11-27
**Proyek:** `/workspace/wangun`
**Subdomain Produksi:** `https://wangun.bangkit.io`
**Repositori Git:** `https://github.com/bangkitberuang/wangun.git`

## 1. Tujuan & Filosofi (`WANGUN`)
Dalam bahasa Sunda, **Wangun** berarti *membangun / rancang bangun* sekaligus *serasi / pas*. **WANGUN** adalah aplikasi **UI Manager & WYSIWYG Blueprint Studio** untuk ekosistem **NALAR & Bangkit Beruang** yang memberikan kebebasan penuh kepada pengguna untuk:
1. Memilih **Framework & Pustaka UI** dari **17 Pustaka Standar NALAR** ([SOP-03](/workspace/nalar-sop/SOP-03-STANDAR-UI-LOGO-DAN-FOOTER.md)) dan **22 Technology Stacks** ([ui-ux-pro-max](/workspace/ui-references/README.md)).
2. Meracik **Selera Bentuk & Warna UI** dari **80 Gaya UI**, **194 Palet Warna**, **74 Pasangan Font**, dan **25 Tipe Grafik**, ditambah pengatur *Border Radius*, *Liquid Glass Blur/Opacity*, *Content Density*, dan tema *Light/Dark*.
3. Menyusun **Skema Login & Autentikasi** sesuai kebutuhan:
   - **Internal (Instansi / Pemprov Jabar / Tim Ekosistem):** Otomatis menggunakan skema **SSO Terpadu**, dengan Preset Utama **"Jabar Smart ASN — Split Card SSO"** (*Megamendung background, garis aksen 3 warna Jabar Biru-Kuning-Hijau, panel kiri badge Pemerintah Provinsi Jawa Barat + ilustrasi Gedung Sate & ASN, panel kanan logo + sapaan "Wilujeng Sumping!" + input Username/NIP & Password + tombol Masuk + tombol SSO "Login dengan Smart Jabar" / Authelia `auth.bangkit.io`*).
   - **Umum / Publik (Masyarakat / SaaS):** Mendukung pilihan **OAuth 2.0 (Google/GitHub)**, **Authenticator (TOTP 6-Digit)**, **Magic Link / WA OTP**, atau mode **"Ditentukan Kemudian (Modular Auth Adapter)"** yang menyiapkan *interface adapter* bersih di kode aplikasi.
4. Menyusun **Tata Letak Halaman Secara WYSIWYG** (*Navbar, Sidebar, Hero Banner Jabar, Bento KPI Cards, Data Table & Filter, Chart Analytics, Form Input, Modal/Drawer*) di kanvas HTML/CSS hidup dengan footer wajib **`[BANGKIT] Beruang Ecosystem`**.
5. Menyimpan & Mengunci **Kontrak Desain (`design-system/MASTER.md`, `design-system/ui-blueprint.json`, `design-system/tokens.css`)** langsung ke folder proyek tujuan di `/workspace/<nama-proyek>/` agar AI agent NALAR langsung membaca dan membangun aplikasi utuhnya 100% sesuai pilihan visual pengguna.

## 2. Arsitektur Teknis
- **Frontend:** React 19 + TypeScript + Vite 6 + Tailwind CSS v4 + Lucide Icons (`lucide-react`).
- **Backend:** Node.js 22 + Express (`server/index.mjs` & `server/app.mjs`, port internal/default `3050`, host port Docker `3050`).
- **Database Katalog Lokal:** Membaca langsung CSV `styles.csv` (80 gaya aktif/searchable), `colors.csv` (194 palet), `typography.csv` (74 pasangan font), `charts.csv` (25 tipe chart), daftar 17 Pustaka Standar NALAR, 22 Stack, serta 34 Aset Landmark Jawa Barat (`/workspace/karakter-jabar/landmarks`).
- **Penyimpanan Blueprint & Sinkronisasi Disk:**
  - Menyimpan daftar blueprint di `/workspace/wangun/data/blueprints.json`.
  - Endpoint `POST /api/blueprints/apply` menulis kontrak desain lengkap (`design-system/MASTER.md`, `design-system/ui-blueprint.json`, dan `design-system/tokens.css`) langsung ke `/workspace/<targetProject>/design-system/` dengan validasi keamanan anti-path-traversal sesuai [SOP-02](/workspace/nalar-sop/SOP-02-AUDIT-KEAMANAN-DAN-KERENTANAN.md).
- **Reverse Proxy & Deployment:**
  - `Dockerfile`, `docker-compose.yml` (terhubung ke network `coolify` dengan label Traefik `wangun.bangkit.io`), `traefik/wangun.yaml`, dan `deploy.sh`.
