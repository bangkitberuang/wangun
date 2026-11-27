# MASTER DESIGN CONTRACT — JABAR SMART ASN

> **DOKUMEN KONTRAK DESAIN WAJIB (Dihasilkan oleh WANGUN — NALAR UI Studio)**
> Setiap AI Agent (`Antigravity`, `Claude Code`, `Codex`, `Gemini CLI`) yang membangun atau memodifikasi proyek ini **WAJIB** mematuhi seluruh spesifikasi warna, tipografi, bentuk komponen, skema login, dan susunan blok WYSIWYG di bawah ini tanpa improvisasi liar.

- **Target Direktori Proyek:** `/workspace/wangun`
- **Nama Aplikasi:** **JABAR SMART ASN**
- **Subjudul / Deskripsi:** Satu akun terintegrasi untuk kemudahan layanan kepegawaian Pemerintah Provinsi Jawa Barat.
- **Technology Stack Utama:** `react`
- **Mode Tema Default:** `light` (Mendukung Light & Dark Mode)

---

## 1. Pustaka Standar NALAR yang Dipilih (5 dari 17 Pustaka Resmi)
- `lucide-icons`
- `radix-ui`
- `react-bits`
- `tambo-ai`
- `chakra-ui`

---

## 2. Karakter Gaya Visual & Dimensi Bentuk (Shape & Surface)
- **Gaya UI Utama:** **Liquid Glass & Clean Enterprise Jabar** (`liquid-glass-enterprise`)
- **Kata Kunci Gaya:** Clean translucent surface, subtle Megamendung batik, sharp hierarchy, accessible contrast
- **Kelengkungan Sudut Kartu (`--radius-card`):** `18px`
- **Kelengkungan Tombol/Input (`--radius-control`):** `12px`
- **Efek Translusen / Liquid Glass Blur:** `backdrop-filter: blur(14px)` dengan opasitas permukaan `92%`
- **Kepadatan Informasi (Content Density):** `comfortable`
- **Ornamen Khas Jawa Barat:**
  - Motif Latar Megamendung Halus: **AKTIF (Wajib ditampilkan halus di latar halaman/auth)**
  - Garis Aksen Atas 3 Warna Jabar (Biru `#0284C7` – Kuning `#F59E0B` – Hijau `#059669`): **AKTIF**
  - Landmark Jawa Barat Pilihan: `20-jabar-gedung-sate-depan-siang.jpg`

---

## 3. Palet Warna Terkunci (`Jabar Smart ASN (Biru Pemprov & Mint Gedung Sate)`)
| Peran Token | Kode Hex | Variabel CSS |
| :--- | :--- | :--- |
| **Primary (Tombol & Aksi Utama)** | `#1D63DC` | `var(--color-primary)` |
| **On Primary (Teks di atas Primary)** | `#FFFFFF` | `var(--color-on-primary)` |
| **Secondary (Aksen Pendukung)** | `#059669` | `var(--color-secondary)` |
| **Accent (Sorotan / Badge)** | `#F59E0B` | `var(--color-accent)` |
| **Background (Latar Halaman)** | `#F4F9FB` | `var(--color-background)` |
| **Foreground (Teks Utama)** | `#0F172A` | `var(--color-foreground)` |
| **Card Surface (Permukaan Kartu)** | `#FFFFFF` | `var(--color-card)` |
| **Muted Surface (Panel Kiri / Sekunder)** | `#E8F6F8` | `var(--color-muted)` |
| **Border (Garis Tepi)** | `#DCE6F2` | `var(--color-border)` |
| **Destructive (Bahaya / Hapus)** | `#DC2626` | `var(--color-destructive)` |

---

## 4. Tipografi (`Modern Professional (Plus Jakarta Sans + Inter)`)
- **Heading Font:** `Plus Jakarta Sans`
- **Body Font:** `Inter`
- **Google Fonts URL:** `https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap`

---

## 5. Kontrak Skema Login & Autentikasi (Auth Gate Blueprint)
- **Kategori Akses:** **INTERNAL (Wajib SSO Terpadu)**
- **Preset Skema Login:** **Jabar Smart ASN — Split Card SSO (Standar Internal Pemprov)** (`jabar-smart-asn-sso`)
- **Sapaan Login:** `Wilujeng Sumping!` — *"Silakan masuk untuk mengakses akun Anda"*
- **Panel Hero Kiri:**
  - Badge Instansi: `Pemerintah Provinsi Jawa Barat`
  - Judul Sistem: `Sistem Informasi Manajemen ASN`
  - Subjudul Sistem: `Satu akun terintegrasi untuk kemudahan layanan kepegawaian Pemerintah Provinsi Jawa Barat.`
  - Ilustrasi Utama: `Ilustrasi Gedung Sate & ASN (/assets/gedung-sate-asn.png)`
- **Metode Autentikasi yang Diaktifkan:**
  - [x] **Username / NIP + Kata Sandi Instansi** (`nip_password`)
  - [x] **SSO Terpadu Pemprov Jabar (Login dengan Smart Jabar)** (`sso_smart_jabar`)
- **Label Tombol SSO / Provider Sekunder:** `Login dengan Smart Jabar`


---

## 6. Susunan Blok Tata Letak WYSIWYG (Urutan & Komposisi Halaman)
Berikut urutan blok komponen yang telah disusun secara WYSIWYG oleh pengguna dan **wajib** diimplementasikan sesuai urutan & lebar kolomnya (Grid 12 Kolom):

1. **[NAVBAR] Header & Navigasi Cepat Aplikasi** — Lebar: `12/12 kolom` · Varian: `liquid-glass-topbar`
   - Deskripsi/Konten: Pencarian global, status SSO aktif, dan aksi cepat pengguna
2. **[HERO] Pusat Kendali Layanan Terintegrasi** — Lebar: `12/12 kolom` · Varian: `jabar-split-banner`
   - Deskripsi/Konten: Antarmuka bersih bebas AI-slop dengan hirarki visual tegas, palet warna terkunci, dan aset resmi Jawa Barat.
3. **[KPI] Ringkasan Indikator Utama (Bento KPI)** — Lebar: `12/12 kolom` · Varian: `bento-3col`
   - Deskripsi/Konten: Kartu metrik prioritas dengan kepadatan terukur
4. **[TABLE] Tabel Data & Antrean Verifikasi** — Lebar: `8/12 kolom` · Varian: `enterprise-dense-table`
   - Deskripsi/Konten: Dilengkapi filter instan, pencarian kolom, dan ekspor dokumen
5. **[CHART] Tren Kinerja & Distribusi Bulanan** — Lebar: `4/12 kolom` · Varian: `Bar & Area Chart`
   - Deskripsi/Konten: Visualisasi data aksesibel dengan label langsung
6. **[FORM] Panel Input & Pengajuan Cepat** — Lebar: `12/12 kolom` · Varian: `split-2col-form`
   - Deskripsi/Konten: Form dengan label eksplisit, validasi inline, dan aksi utama tunggal

---

## 7. Standar Wajib Footer & Identitas Ekosistem
- Setiap layar (termasuk halaman Login dan Dashboard utama) **WAJIB** menampilkan footer bawah dengan versi aplikasi, atribusi instansi/proyek, serta pill badge **`[BANGKIT] Beruang Ecosystem`** sesuai `SOP-03` dan `/workspace/galur/src/components/common/EcosystemFooter.tsx`.
