# MASTER DESIGN CONTRACT — Portal Layanan Terpadu

> **Kontrak Desain WANGUN**
> Seluruh spesifikasi aset brand (logo, favicon, banner), warna, tipografi, bentuk komponen, skema login, dan susunan blok WYSIWYG di bawah ini mengikat implementasi UI aplikasi.

- **Direktori Proyek:** `/workspace/wangun`
- **Nama Aplikasi:** **Portal Layanan Terpadu**
- **Deskripsi:** Workspace operasional dan manajemen data terintegrasi.
- **Technology Stack:** `react`
- **Tema Default:** `light`

---

## 1. Aset Identitas Brand (Logo, Favicon & Banner)
- **Logo Aplikasi:** Menggunakan mark geometris default (belum ada file logo kustom diunggah)
- **Favicon (`16x16` / `32x32` / `64x64`):** Menggunakan favicon SVG default (belum ada file favicon kustom diunggah)
- **Banner / Hero Visual:** Ilustrasi Vektor Arsitektural Sistem
- **Referensi Replikasi Style (21st.dev / Screenshot):** Menggunakan preset komponen langsung di kanvas WANGUN

---

## 2. Pustaka UI yang Digunakan (4 Pustaka)
- `lucide-icons`
- `radix-ui`
- `chakra-ui`
- `react-bits`

---

## 3. Karakter Gaya & Dimensi Bentuk
- **Gaya UI:** **Minimalism & Swiss Style** (`minimalism-and-swiss-style`)
- **Radius Kartu (`--radius-card`):** `16px`
- **Radius Kontrol/Input (`--radius-control`):** `10px`
- **Backdrop Blur (`--glass-blur`):** `12px`
- **Kepadatan Layout:** `comfortable`

---

## 4. Token Warna (`Civic Blue & Soft Mint (Clean Split Surface)`)
| Peran Token | Hex | Variabel CSS |
| :--- | :--- | :--- |
| **Primary** | `#1D63DC` | `var(--color-primary)` |
| **Secondary** | `#0D9488` | `var(--color-secondary)` |
| **Accent** | `#EAB308` | `var(--color-accent)` |
| **Background** | `#F4F7FA` | `var(--color-background)` |
| **Foreground** | `#0F172A` | `var(--color-foreground)` |
| **Card Surface** | `#FFFFFF` | `var(--color-card)` |
| **Muted Surface** | `#EAF5F6` | `var(--color-muted)` |
| **Border** | `#E2E8F0` | `var(--color-border)` |

---

## 5. Tipografi (`Plus Jakarta Sans + Inter`)
- **Heading Font:** `Plus Jakarta Sans`
- **Body Font:** `Inter`

---

## 6. Skema Login & Autentikasi
- **Kategori Akses:** **Internal (Wajib SSO)**
- **Tata Letak Login:** `split-card` (Internal — Split Panel & Single Sign-On)
- **Judul Sapaan:** `Selamat Datang` — *"Masuk menggunakan akun Anda untuk mengakses layanan"*
- **Judul Panel Informasi:** `Portal Kerja & Operasional Terpadu`
- **Metode Login Aktif:**
  - [x] **Username / Email + Kata Sandi** (`credentials`)
  - [x] **Single Sign-On Terpadu (OIDC / SAML / Portal SSO)** (`sso_primary`)
- **Label Tombol SSO / Provider:** `Masuk dengan SSO Terpadu`

---

## 7. Struktur Tata Letak WYSIWYG & Varian Komponen 21st.dev (Grid 12 Kolom)
1. **[NAVBAR] Glass Toolbar Navigasi** (`12/12 kolom` · Varian Komponen: `glass-toolbar` · Ref: https://21st.dev/@deepraj21/components/glass-toolbar) — Toolbar kapsul pil interaktif (@deepraj21 · 21st.dev)
2. **[KPI] Ringkasan Operasional** (`12/12 kolom` · Varian Komponen: `default`) — Metrik utama dalam satu permukaan terpadu
3. **[TABLE] Antrean Persetujuan & Jadwal** (`8/12 kolom` · Varian Komponen: `schedule-approval-queue`) — Moderasi publikasi dengan tombol Approve (@_code_and_chill_)
4. **[CHART] Peak Chart (Tren Mingguan)** (`4/12 kolom` · Varian Komponen: `peak-chart` · Ref: https://21st.dev/@louisstudios/components/peak-chart) — Kurva line chart bercahaya (@louisstudios · 21st.dev)
5. **[FORM] Glass Date Picker & Jadwal** (`12/12 kolom` · Varian Komponen: `glass-date-picker` · Ref: https://21st.dev/@deepraj21/components/glass-date-picker) — Kapsul pemilih tanggal interaktif (@deepraj21 · 21st.dev)

---

## 8. Standar Footer Ekosistem
- Menyertakan footer aplikasi dengan versi dan badge **`[BANGKIT] Beruang Ecosystem`**.
