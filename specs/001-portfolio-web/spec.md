# Feature Specification: Web Portofolio Pribadi

**Feature Branch**: `001-portfolio-web`  
**Status**: Draft  
**Constitution Reference**: `.specify/memory/constitution.md`

## Overview
Website portofolio statis milik Esticka Priscila Sibarani, Junior Engineer dan Software Engineering Technology Student di Institut Teknologi Del. Situs menggunakan HTML5, CSS3, dan JavaScript murni untuk menyajikan profil, keahlian, proyek dari JSON statis, dan kontak secara responsif.

## Clarifications

### Session 2026-12-01
- Q: Apakah bagian kontak cukup menampilkan tautan email dan media sosial, atau perlu formulir pesan yang bisa dikirim dari situs? → A: Tautan email dan media sosial saja.
- Q: Apakah portofolio perlu menyediakan pilihan tema terang/gelap, atau cukup memakai satu tema tetap? → A: Tema terang saja, tanpa pengalih.
- Q: Bagaimana daftar proyek sebaiknya disimpan agar pemilik portofolio dapat memperbaruinya? → A: File JSON statis terpisah yang dimuat oleh situs.
- Q: Apa yang sebaiknya dilihat pengunjung jika file JSON daftar proyek gagal dimuat? → A: Pesan kegagalan yang jelas pada bagian proyek.
- Q: Standar minimum aksesibilitas apa yang harus dipenuhi oleh portofolio? → A: Navigasi keyboard, fokus terlihat, dan kontras teks minimal 4,5:1.

### Session 2026-12-04
- Q: Bagaimana informasi CV yang diberikan digunakan pada portofolio? → A: Tampilkan nama, peran Junior Engineer, pendidikan dan IPK, pengalaman/keahlian, tiga proyek, serta kontak yang diberikan pemilik.
- Q: Apa yang ditampilkan jika CV tidak memberi teknologi atau URL spesifik untuk sebuah proyek? → A: Jangan mengarang; tampilkan keterangan bahwa informasi tersebut belum tersedia dan hanya render tautan proyek yang memakai URL HTTP(S) yang diberikan.
- Q: Apa isi bagian kontak? → A: Email, telepon, GitHub, dan lokasi; LinkedIn tidak ditampilkan karena URL-nya tidak diberikan.

## User Stories & Functional Requirements

### User Story 1 - Menjelajahi Profil & Navigasi Utama (Priority: P1)
Pengunjung membuka halaman utama dan langsung melihat bagian **Hero** (nama, peran singkat, serta tombol navigasi cepat menuju bagian proyek dan kontak) serta bagian **Tentang Saya**.
- **Acceptance Criteria**:
  - Hero menampilkan Esticka Priscila Sibarani sebagai **Junior Engineer & Software Engineering Technology Student (IT Del)**.
  - Bagian **Tentang Saya** menampilkan pendidikan Software Engineering Technology di Institut Teknologi Del, IPK 3,20/4,00, pengalaman Junior Engineer, serta ringkasan fokus pengujian, frontend UI, dan analisis sistem.
  - Navigasi ke proyek dan kontak tampil jelas pada layar desktop maupun mobile.
  - Situs menggunakan satu tema terang tanpa pengalih tema.
  - Navigasi dapat digunakan dengan keyboard, fokus interaktif terlihat, dan teks memiliki rasio kontras minimal 4,5:1.

### User Story 2 - Melihat Daftar Proyek & Keahlian (Priority: P2)
Pengunjung melihat **Daftar Proyek** (judul, deskripsi singkat, daftar teknologi, dan tautan GitHub/demo) serta **Keahlian** yang dikuasai.
- **Acceptance Criteria**:
  - Daftar proyek memuat Platform Retribusi Pasar Tapanuli Utara, Coffee Farmer Info System (Markopi), dan Web-Based Information System at SMP Negeri 1 Silaen, dengan peran yang diketahui dicantumkan per proyek.
  - Kartu proyek menampilkan judul, deskripsi, peran, teknologi, dan tautan yang tersedia. Jika teknologi atau URL proyek tidak diberikan, tampilkan keterangan bahwa informasinya belum tersedia tanpa membuat data atau tautan palsu.
  - Keahlian dikelompokkan menjadi Testing, Automation & Tools, Documentation & Modeling, dan Programming & Dev Tools.
  - Data proyek disimpan dalam file JSON statis terpisah dari tampilan.
  - Jika file data proyek gagal dimuat, bagian proyek menampilkan pesan kegagalan yang jelas.

### User Story 3 - Menghubungi Pemilik Portofolio (Priority: P3)
Pengunjung membuka bagian **Kontak** untuk menghubungi pemilik portofolio melalui kanal yang disediakan.
- **Acceptance Criteria**:
  - Bagian kontak menampilkan `estickas@gmail.com`, telepon `+62 812-6226-8195`, tautan `https://github.com/Esticka`, dan lokasi Sitoluama, Sumatera Utara.
  - Email menggunakan tautan `mailto:`, telepon menggunakan tautan `tel:`, dan GitHub hanya membuka URL HTTPS yang diberikan.
  - LinkedIn hanya ditampilkan jika URL profil disediakan; URL tersebut belum tersedia.
  - Bagian kontak responsif, tidak mengalami overflow, dan tidak menyediakan formulir pengiriman pesan.

## Success Criteria

- **SC-001**: Saat JSON valid berisi tiga proyek dimuat, ketiga judul dan peran tampil; bidang teknologi dan tautan yang tidak tersedia diberi keterangan tanpa menghalangi render proyek lain.
- **SC-002**: JSON kosong menampilkan status kosong; JSON rusak, skema tidak valid, HTTP gagal, atau request gagal menampilkan pesan kegagalan tanpa kartu parsial.
- **SC-003**: Pada viewport 320 px, 375 px, dan 1440 px, halaman tidak mengalami overflow horizontal dan seluruh isi kontak tetap terlihat.
- **SC-004**: Seluruh teks dan tautan yang digunakan memiliki rasio kontras minimal 4,5:1; tautan dan navigasi dapat digunakan dengan keyboard serta memiliki indikator fokus terlihat.
- **SC-005**: Pada simulasi mobile Lighthouse/DevTools, LCP ≤ 2,5 detik dan CLS ≤ 0,1.
