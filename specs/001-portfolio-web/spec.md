# Feature Specification: Web Portofolio Pribadi

**Feature Branch**: `001-portfolio-web`  
**Status**: Draft  
**Constitution Reference**: `.specify/memory/constitution.md`

## Overview
Website portofolio pribadi statis menggunakan HTML5, CSS3, dan JavaScript murni untuk menampilkan profil, proyek, keahlian, dan informasi kontak secara ringkas dan responsif.

## Clarifications

### Session 2026-12-01
- Q: Apakah bagian kontak cukup menampilkan tautan email dan media sosial, atau perlu formulir pesan yang bisa dikirim dari situs? → A: Tautan email dan media sosial saja.
- Q: Apakah portofolio perlu menyediakan pilihan tema terang/gelap, atau cukup memakai satu tema tetap? → A: Tema terang saja, tanpa pengalih.
- Q: Bagaimana daftar proyek sebaiknya disimpan agar pemilik portofolio dapat memperbaruinya? → A: File JSON statis terpisah yang dimuat oleh situs.
- Q: Apa yang sebaiknya dilihat pengunjung jika file JSON daftar proyek gagal dimuat? → A: Pesan kegagalan yang jelas pada bagian proyek.
- Q: Standar minimum aksesibilitas apa yang harus dipenuhi oleh portofolio? → A: Navigasi keyboard, fokus terlihat, dan kontras teks minimal 4,5:1.

## User Stories & Functional Requirements

### User Story 1 - Menjelajahi Profil & Navigasi Utama (Priority: P1)
Pengunjung membuka halaman utama dan langsung melihat bagian **Hero** (nama, peran singkat, serta tombol navigasi cepat menuju bagian proyek dan kontak) serta bagian **Tentang Saya**.
- **Acceptance Criteria**:
  - Nama, peran singkat, dan tombol navigasi ke proyek serta kontak tampil jelas di layar desktop maupun mobile.
  - Bagian **Tentang Saya** menjelaskan latar belakang dan fokus bidang secara ringkas.
  - Situs menggunakan satu tema terang tanpa pengalih tema.
  - Navigasi dapat digunakan dengan keyboard, fokus interaktif terlihat, dan teks memiliki rasio kontras minimal 4,5:1.

### User Story 2 - Melihat Daftar Proyek & Keahlian (Priority: P2)
Pengunjung melihat **Daftar Proyek** (judul, deskripsi singkat, daftar teknologi, dan tautan GitHub/demo) serta **Keahlian** yang dikuasai.
- **Acceptance Criteria**:
  - Setiap kartu proyek menampilkan judul, deskripsi singkat, tag teknologi, dan tautan GitHub/demo.
  - Bagian keahlian mengelompokkan kemampuan secara rapi dan mudah dipindai.
  - Data proyek disimpan dalam file JSON statis terpisah dari tampilan.
  - Jika file data proyek gagal dimuat, bagian proyek menampilkan pesan kegagalan yang jelas.

### User Story 3 - Menghubungi Pemilik Portofolio (Priority: P3)
Pengunjung membuka bagian **Kontak** untuk melihat kanal komunikasi atau tautan media sosial/email.
- **Acceptance Criteria**:
  - Informasi kontak/tautan sosial dapat diakses dengan jelas tanpa kendala tata letak.
  - Bagian kontak menyediakan tautan email dan media sosial langsung, tanpa formulir pengiriman pesan.
