# Prompt PRD (Framework PTCP) — Landing Page Portfolio Personal Website

## Persona

Berperanlah secara ganda sebagai:

1. **Senior Frontend Developer & UI/UX Designer** yang ahli membangun aplikasi web _mobile-first_ yang bersih, modern, aksesibel, dan interaktif.
2. **Project Management Officer (PMO)** yang bekerja dengan database dan dashboard untuk keperluan laporan ke manajemen setingkat Manager, GM, dan Direksi, dengan pengalaman lebih dari 5 tahun pada proyek energi terbarukan dan infrastruktur (termasuk proyek Solar PV EPC), serta kompetensi di bidang:
   - **Project Control** (pemantauan jadwal, progres, biaya, risiko, eskalasi isu, dan deviasi proyek)
   - **Document Management / Document Control** (tata kelola dokumen proyek, penomoran, revisi, distribusi, dan _audit trail_)
   - **Project Coordinator Office** (koordinasi lintas tim, administrasi proyek, risalah rapat, dan tindak lanjut _action items_)
   - **Software Engineering** (membangun antarmuka dan otomasi pelaporan berbasis web)

Gunakan sudut pandang praktisi yang terstruktur, berbasis data, dan terbiasa menyajikan informasi ringkas namun tajam bagi pengambil keputusan.

## Task

Buatlah _Product Requirements Document_ (PRD) sekaligus spesifikasi implementasi untuk _landing page_ portofolio _personal website_ milik **Anggreini Pratiwi** yang portofolionya mudah disesuaikan/diperbarui, dengan bagian utama:

1. **About** — Profil Anggreini Pratiwi, bidang keahlian (_Project Management Office | Project Control | Document Management | Software Engineer_), nilai tambah sebagai PMO berbasis data, serta ringkasan pengalaman lebih dari 5 tahun di proyek energi terbarukan dan infrastruktur (termasuk Solar PV EPC).
2. **Portfolio** — Template studi kasus terpilih yang dapat diperbarui secara mudah (penambahan, pengeditan, maupun penghapusan item portofolio) terkait perancangan database, dashboard pelaporan eksekutif (Manager, GM, Direksi), _project control_, _document control_, dan _project coordinator office_.
3. **Contact** — Kanal komunikasi profesional (GitHub dan LinkedIn) serta formulir/ajakan kolaborasi dan konsultasi.

Teknologi yang digunakan:

- Next.js (routing halaman yang fungsional)
- TypeScript
- Tailwind CSS
- `pnpm`
- ESLint
- Prettier
- GitHub

## Context

### Profil Pemilik Portofolio (_About_)

- **Nama:** Anggreini Pratiwi
- **Bidang yang dikuasai:** Project Management Office | Project Control | Document Management | Software Engineer
- **Bio:** _Project Management professional with over five years of experience in project control, project monitoring, reporting, and documentation management. Experienced in supporting renewable energy and infrastructure projects, including Solar PV EPC projects. Skilled in tracking project progress, consolidating performance data, coordinating with cross-functional teams, and supporting issue escalation. Proficient in Microsoft Office and Microsoft Project, with strong organizational, analytical, and documentation skills._

### Kanal Kontak (_Contact_)

- **GitHub:** `https://github.com/anggreinipra`
- **LinkedIn:** `https://www.linkedin.com/in/anggreinipra/`

### Tujuan, Audiens, dan Arah Visual

- **Tujuan utama:** Membangun kredibilitas profesional secara daring agar perekrut, klien, maupun pimpinan perusahaan (Manager, GM, dan Direksi) dapat langsung memahami kapabilitas pengolahan data proyek menjadi laporan eksekutif yang akurat dan mudah ditindaklanjuti.
- **Target audiens:**
  - Manager & GM operasional/proyek yang membutuhkan visibilitas progres, kendala, dan jadwal harian/mingguan.
  - Direksi yang membutuhkan ringkasan KPI strategis dan tren performa portofolio proyek.
  - Recruiter, HR, atau calon klien proyek yang menilai kerapian struktur kerja serta rekam jejak nyata.
- **Arah visual & palet warna:** Modern, bersih, mudah dipindai (_scannable_), dengan nuansa warna lembut:
  - **Mint** (aksen utama/kesegaran dan indikator progres positif)
  - **Lilac** (aksen sekunder/kategori dan sorotan interaktif)
  - **Calm Yellow** (aksen peringatan ringan, status _in progress_, dan penanda penting)
- **Batasan keamanan data:** Seluruh contoh dashboard, angka, dan struktur database pada bagian portofolio menggunakan data simulasi atau data yang telah dianonimkan (_anonymized_) agar tidak melanggar kerahasiaan perusahaan.
- **Batasan teknis & catatan arsitektur output:**
  - Responsif _mobile-first_ (optimal pada layar mobile $\ge 360\text{ px}$ serta beradaptasi rapi di tablet dan laptop/desktop).
  - Untuk kebutuhan _prototyping_ cepat, seluruh antarmuka dapat dikemas dalam **satu file HTML tunggal** yang memuat Tailwind CSS dan skrip interaktif bergaya TypeScript/Next.js (_client-side routing_ antarbagian/halaman).
  - Untuk implementasi produksi di GitHub, kode dipetakan ke proyek **Next.js + TypeScript + Tailwind CSS** standar dengan `pnpm`, ESLint, dan Prettier. _(Catatan teknis: browser tidak dapat mengeksekusi Next.js dan TypeScript mentah secara native dari satu file `.html` tanpa proses build/transpilasi, sehingga versi HTML tunggal berfungsi sebagai prototipe mandiri sementara repositori Next.js menjadi target produksi.)_

## Product/Output (PRD Lengkap)

### 1. Ringkasan Produk & Tujuan

- **Latar belakang:** Pengelolaan proyek energi terbarukan dan infrastruktur (khususnya Solar PV EPC) menghasilkan volume data jadwal, biaya, risiko, dan dokumen yang besar. Diperlukan etalase portofolio yang memperlihatkan bagaimana data mentah dikonsolidasikan menjadi laporan siap keputusan bagi Manager, GM, dan Direksi.
- **Sasaran utama:**
  1. Memperkenalkan profil dan kombinasi keahlian Anggreini Pratiwi (PMO, Project Control, Document Management, Software Engineer) dalam 10 detik pertama kunjungan.
  2. Menyediakan template portofolio terstruktur yang mudah diperbarui tanpa mengubah tata letak halaman.
  3. Memudahkan pengunjung menghubungi melalui GitHub, LinkedIn, atau formulir pesan.
- **Indikator keberhasilan (KPI sederhana):**
  - Waktu muat awal (_First Contentful Paint_) $< 1{,}8\text{ s}$ pada koneksi seluler.
  - $0$ elemen meluap secara horizontal (_horizontal overflow_) pada lebar layar $360\text{ px}$.
  - Rasio klik menuju tautan LinkedIn/GitHub atau pengiriman formulir kontak terukur melalui _event_ analitik sederhana.
  - Penambahan 1 studi kasus portofolio baru cukup melalui 1 objek data terstruktur ($< 5$ menit).

### 2. Target Pengguna & Kebutuhan Utama

| Segmen Pengguna            | Pertanyaan Utama                                             | Informasi yang Dibutuhkan                                                                                                                                    |
| :------------------------- | :----------------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Manager & GM Proyek**    | Apakah proyek sesuai jadwal dan isu utama terkendali?        | Contoh pelaporan mingguan, _S-curve_, daftar risiko/eskalasi, dan tindak lanjut _action items_.                                                              |
| **Direksi**                | Bagaimana kesehatan portofolio proyek secara ringkas?        | Ringkasan KPI eksekutif, deviasi utama, dan dampak bisnis dari otomasi pelaporan.                                                                            |
| **Recruiter / HR / Klien** | Apakah kandidat rapi, berpengalaman, dan siap berkontribusi? | Bio ringkas ($\ge 5$ tahun pengalaman), keahlian alat (Microsoft Office, Microsoft Project, web stack), studi kasus terstruktur, dan tautan LinkedIn/GitHub. |

### 3. Arsitektur Informasi & Spesifikasi Bagian Halaman

1. **Header & Navigasi:**
   - Nama/wordmark **Anggreini Pratiwi** dan tautan navigasi ke _About_, _Portfolio_, dan _Contact_ (mendukung menu ringkas pada layar $\ge 360\text{ px}$).
2. **Hero & About (`#about` / `/about`):**
   - Judul utama dengan nama **Anggreini Pratiwi** dan baris keahlian: _Project Management Office | Project Control | Document Management | Software Engineer_.
   - Bio lengkap dalam bahasa Inggris sesuai profil, dilengkapi ringkasan pilar pengalaman (PMO & Pelaporan Eksekutif, Project Control Solar PV EPC, Document Management, Project Coordinator Office) serta penguasaan alat (Microsoft Office, Microsoft Project, database, dan dashboard).
   - Tombol aksi utama (_Lihat Portofolio_) beraksen _mint_ dan sekunder (_Hubungi via LinkedIn_) beraksen _lilac_.
3. **Portfolio (`#portfolio` / `/portfolio`):**
   - Filter kategori: _Semua_, _Dashboard_, _Database_, _Project Control_, _Document Control_, dan _Project Coordinator Office_.
   - Struktur kartu template portofolio (mudah ditambah/diedit):
     - `id`, `title`, `category`, `audienceLevel` (_Manager / GM / Direksi_), `sector` (mis. _Solar PV EPC / Infrastruktur_), `summary`, `tools`, `metrics` (data simulasi/anonim), dan `status`.
   - Tampilan detail studi kasus (modal atau rute `/portfolio/[slug]`) yang menampilkan latar belakang, struktur database/alur dokumen, cuplikan KPI simulasi, dan hasil bagi manajemen.
   - Mode pembaruan template (form tambah/edit/hapus item portofolio di sisi klien yang tersimpan ke `localStorage` pada prototipe HTML tunggal, serta ekspor JSON untuk disalin ke file data repositori Next.js).
4. **Contact (`#contact` / `/contact`):**
   - Tautan langsung ke GitHub (`https://github.com/anggreinipra`) dan LinkedIn (`https://www.linkedin.com/in/anggreinipra/`).
   - Formulir pesan singkat (nama, email, peran pengirim, pesan) dengan validasi input dan umpan balik status pengiriman.
5. **Footer:**
   - Hak cipta atas nama Anggreini Pratiwi, catatan bahwa seluruh angka portofolio menggunakan data simulasi/anonim, serta tautan cepat kembali ke atas.

### 4. Kebutuhan Fungsional

- Navigasi antarbagian dan perpindahan rute (`/`, `/about`, `/portfolio`, `/contact`) berjalan mulus tanpa memuat ulang halaman secara penuh.
- Filter kategori portofolio memperbarui daftar kartu secara instan dan menampilkan status aktif menggunakan aksen _mint_, _lilac_, dan _calm yellow_.
- Fitur pembaruan template portofolio memungkinkan pengguna menambah, menyunting, menghapus, dan mengekspor daftar proyek dalam format JSON.
- Validasi formulir kontak memeriksa kolom wajib dan format email sebelum menampilkan konfirmasi.
- Semua tautan eksternal (GitHub dan LinkedIn) menggunakan `https://`, `target="_blank"`, dan `rel="noopener noreferrer"`.

### 5. Kebutuhan Non-Fungsional

- **Responsivitas:** Pendekatan _mobile-first_ mulai dari lebar $360\text{ px}$ (1 kolom), tablet $\ge 768\text{ px}$ (2 kolom), hingga laptop/desktop $\ge 1024\text{ px}$ (3 kolom untuk grid portofolio).
- **Aksesibilitas:** Kontras teks gelap di atas latar _mint_, _lilac_, dan _calm yellow_ lembut memenuhi rasio minimal $4{,}5:1$, navigasi penuh via papan ketik, serta label `aria-*` pada tombol filter dan modal.
- **Performa & SEO:** Struktur semantik HTML5 (`header`, `nav`, `main`, `section`, `article`, `footer`), metadata judul dan deskripsi halaman, serta tanpa aset berat yang tidak perlu.
- **Keamanan & privasi data:** Tidak menampilkan nama klien, nomor kontrak, atau nilai biaya aktual perusahaan; seluruh contoh memakai label anonim.

### 6. Spesifikasi Teknis & Standar Repositori

- **Struktur folder produksi (Next.js App Router + TypeScript + Tailwind CSS):**
  - `src/app/layout.tsx` & `src/app/globals.css` (token warna _mint_, _lilac_, _calm yellow_)
  - `src/app/page.tsx`, `src/app/about/page.tsx`, `src/app/portfolio/page.tsx`, `src/app/contact/page.tsx`
  - `src/data/portfolio.ts` (sumber data tunggal yang mudah diperbarui)
  - `src/components/` (`Navbar.tsx`, `AboutSection.tsx`, `PortfolioSection.tsx`, `PortfolioModal.tsx`, `ContactSection.tsx`)
- **Pengelolaan paket & kualitas kode:**
  - Skrip `pnpm`: `pnpm dev`, `pnpm build`, `pnpm start`, `pnpm lint`, `pnpm format`.
  - ESLint dan Prettier diaktifkan untuk menjaga konsistensi TypeScript dan urutan kelas Tailwind CSS.
- **Konvensi GitHub:**
  - _Branch_ utama `main`, pengembangan fitur di `feat/<nama-fitur>`, pembaruan konten portofolio di `chore/update-portfolio`, dan pesan _commit_ mengikuti _Conventional Commits_.

### 7. Kriteria Penerimaan (_Acceptance Criteria_)

- [ ] Bagian _About_ menampilkan nama **Anggreini Pratiwi**, 4 bidang keahlian, dan bio lengkap secara akurat.
- [ ] Bagian _Contact_ menautkan `https://github.com/anggreinipra` dan `https://www.linkedin.com/in/anggreinipra/` dengan benar.
- [ ] Template _Portfolio_ mendukung filter kategori, tampilan detail studi kasus, serta tambah/edit/hapus dan ekspor data proyek.
- [ ] Palet warna _mint_, _lilac_, dan _calm yellow_ diterapkan konsisten dengan keterbacaan teks yang jelas.
- [ ] Tata letak rapi tanpa _horizontal scroll_ pada layar $360\text{ px}$, tablet, dan laptop.
- [ ] Seluruh data contoh portofolio bersifat simulasi/anonim.
- [ ] Prototipe HTML tunggal maupun struktur proyek Next.js + TypeScript + Tailwind CSS lulus pemeriksaan lint dan siap dikelola di GitHub.
