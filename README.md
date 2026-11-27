# WANGUN — NALAR UI Manager & WYSIWYG Design Blueprint Studio

> **"Merancang Wujud, Mengunci Selera, Membangun Aplikasi Tanpa Kompromi"**
> Subdomain Produksi: **`https://wangun.bangkit.io`** (Port `3050`)

**WANGUN** adalah aplikasi **UI Manager & WYSIWYG Design Blueprint Studio** resmi untuk ekosistem **NALAR & Bangkit Beruang**. Sebelum sebuah aplikasi dibangun oleh AI Agent, pengguna dapat membuka **WANGUN** untuk menentukan sendiri bentuk komponen, palet warna, tipografi, skema login (Internal SSO vs Umum OAuth/Authenticator/Modular), serta menyusun tata letak halaman secara WYSIWYG.

Saat menekan **"Kunci Kontrak Desain ke Proyek"**, WANGUN otomatis menulis file kontrak desain (`design-system/MASTER.md`, `design-system/tokens.css`, dan `design-system/ui-blueprint.json`) langsung ke folder `/workspace/<nama-proyek>/`.

---

## Fitur Utama

1. **Skema Login & Autentikasi Terstandar (`Internal SSO` vs `Umum / Publik`)**:
   - **Internal (Wajib SSO):** Dilengkapi preset utama **"Jabar Smart ASN — Split Card SSO"** (*latar motif batik Megamendung halus, garis aksen atas 3 warna Jabar Biru-Kuning-Hijau, panel kiri badge `Pemerintah Provinsi Jawa Barat` + ilustrasi Gedung Sate & ASN, panel kanan logo + sapaan `Wilujeng Sumping!` + input `Username / NIP` & `Password` + tombol `Masuk` + tombol SSO `Login dengan Smart Jabar`*), serta preset **NALAR Authelia Gate (`auth.bangkit.io`)**.
   - **Umum / Publik:** Mendukung **OAuth 2.0 (Google / GitHub)**, **Authenticator 6-Digit (TOTP 2FA)**, **WhatsApp OTP (RAKA Gateway)**, atau mode **"Ditentukan Kemudian (`Modular AuthAdapter`)"**.
2. **Katalog Penuh Ekosistem NALAR & `ui-ux-pro-max`**:
   - **17 Pustaka Standar NALAR** (`SOP-03`: *Tambo AI, React Bits, Lucide Icons, Radix UI, React Spectrum, MUI, Chakra UI, Segment Evergreen, TW Elements, Naive UI, Vuetify, Marko, Flutter, Ionic, React Native Elements, NativeBase, Gradio*).
   - **22 Technology Stacks**, **80 Gaya UI**, **196 Palet Warna** (termasuk palet resmi *Jabar Smart ASN* & *NALAR Emerald*), **74 Pasangan Font**, **25 Tipe Grafik**, dan **34 Aset Landmark Jawa Barat**.
3. **Kanvas WYSIWYG 12-Kolom Interaktif**:
   - Tambah, ubah lebar kolom (`4/12`, `6/12`, `8/12`, `12/12`), geser urutan, duplikat, hapus, dan edit teks langsung pada blok *Navbar, Hero Banner Jabar, Bento KPI Cards, Data Table, Chart, dan Form*.
   - Dilengkapi footer wajib **`[BANGKIT] Beruang Ecosystem`**.
4. **Sinkronisasi Kontrak Desain Langsung ke Disk (`/workspace/<proyek>/design-system/MASTER.md`)**:
   - AI Agent (`Antigravity`, `Claude Code`, `Codex`, `Gemini CLI`) langsung membaca `MASTER.md` dan `tokens.css` dari folder proyek tanpa *copy-paste* manual.

---

## Cara Menjalankan & Deploy (`wangun.bangkit.io`)

### Lokal / Development
```bash
cp .env.example .env
npm install --include=dev
npm run build
npm start
```

### Deploy ke VPS (Coolify Traefik `wangun.bangkit.io`)
```bash
chmod +x deploy.sh
./deploy.sh
```
