# Tasks: Web Portofolio Pribadi

**Input**: Dokumen desain di `specs/001-portfolio-web/`  
**Prerequisites**: `spec.md` dan `plan.md`

## Format

Setiap tugas memiliki ID berurutan, jalur file yang jelas, dan label user story untuk pekerjaan pada fase cerita. Tugas [P] dapat dikerjakan paralel karena tidak mengubah file yang sama dan tidak bergantung pada tugas yang belum selesai.

## Phase 1: Setup

**Purpose**: Siapkan kerangka situs statis tanpa framework atau backend.

- [X] T001 Buat struktur file situs statis `index.html`, `assets/css/styles.css`, `assets/js/main.js`, dan `assets/data/projects.json` sesuai `specs/001-portfolio-web/plan.md`.

## Phase 2: Foundational

**Purpose**: Sediakan dokumen dan aset bersama yang dibutuhkan oleh semua user story.

- [X] T002 Tambahkan metadata dokumen, tautan stylesheet dan JavaScript lokal, serta shell semantik dasar pada `index.html`; pastikan dokumen dapat dimuat melalui server HTTP statis.

## Phase 3: User Story 1 - Menjelajahi Profil & Navigasi Utama (Priority: P1)

**Goal**: Pengunjung dapat melihat Hero dan Tentang Saya serta berpindah ke bagian proyek dan kontak.

**Independent Test**: Sajikan situs melalui HTTP; pada desktop dan viewport mobile, pastikan nama/peran, ringkasan Tentang Saya, tautan jangkar proyek/kontak, serta satu tema terang tampil dan berfungsi.

- [X] T003 [US1] Buat landmark halaman, navigasi dengan tautan jangkar, Hero dengan nama/peran, dan bagian Tentang Saya yang ringkas di `index.html`.
- [X] T004 [US1] Terapkan tipografi, warna tema terang tunggal, tata letak mobile-first, dan breakpoint desktop untuk Hero serta Tentang Saya di `assets/css/styles.css`.

## Phase 4: User Story 2 - Melihat Daftar Proyek & Keahlian (Priority: P2)

**Goal**: Pengunjung dapat melihat proyek, teknologi, dan kelompok keahlian; keadaan kosong atau kegagalan data memberi umpan balik yang jelas.

**Independent Test**: Dengan situs disajikan melalui HTTP, pastikan JSON valid merender semua field proyek, array kosong menampilkan pesan kosong, JSON rusak atau skema salah menampilkan pesan kegagalan tanpa kartu parsial, dan kegagalan request menampilkan pesan kegagalan.

- [X] T005 [P] [US2] Isi `assets/data/projects.json` dengan tiga proyek dari CV; simpan teknologi sebagai array kosong dan `github`/`demo` sebagai `null` bila detail spesifik tidak tersedia, tanpa membuat data atau URL.
- [X] T006 [US2] Tambahkan bagian Daftar Proyek dengan wadah status pemuatan/kosong/gagal dan bagian Keahlian dengan kelompok yang mudah dipindai di `index.html`.
- [X] T007 [US2] Implementasikan pemuatan `assets/data/projects.json`, pemeriksaan status HTTP, parsing dan validasi `title`, `description`, `role`, `technologies`, serta URL HTTP(S) opsional; render data sebagai teks di `assets/js/main.js`.
- [X] T008 [US2] Tampilkan status kosong terpisah dari kegagalan; render keterangan bila teknologi/tautan proyek tidak tersedia; cegah kartu parsial untuk JSON/skema invalid di `assets/js/main.js`.
- [X] T009 [US2] Gaya kartu proyek, tag teknologi, kelompok keahlian, dan status pemuatan/kosong/gagal agar konsisten serta responsif di `assets/css/styles.css`.

## Phase 5: User Story 3 - Menghubungi Pemilik Portofolio (Priority: P3)

**Goal**: Pengunjung dapat membuka kanal email dan media sosial tanpa formulir kontak.

**Independent Test**: Pastikan email, telepon, GitHub, dan lokasi yang diberikan tampil; `mailto:`, `tel:`, dan HTTPS GitHub mengarah ke nilai yang benar; tidak ada tautan LinkedIn tanpa URL atau formulir kontak.

- [X] T010 [US3] Tambahkan kontak email, telepon, GitHub, dan lokasi ke `index.html`; jangan membuat tautan LinkedIn tanpa URL profil yang diberikan.
- [X] T011 [US3] Pastikan bagian kontak ringkas, responsif, terbaca, dan memiliki fokus keyboard terlihat di `assets/css/styles.css`.

## Phase 6: Polish & Pemeriksaan Lintas Fitur

**Purpose**: Verifikasi aksesibilitas, ukuran layar, keadaan data, dan target performa sebelum rilis.

- [X] T012 Periksa navigasi keyboard, urutan Tab, indikator fokus, dan rasio kontras minimal 4,5:1; perbaiki temuan pada `index.html` dan `assets/css/styles.css`.
- [X] T013 Uji alur JSON valid, `[]`, JSON sintaks rusak, skema salah, dan kegagalan request; pastikan hasil sesuai `specs/001-portfolio-web/plan.md` pada `assets/data/projects.json` dan `assets/js/main.js`, lalu pulihkan data proyek valid.
- [ ] T014 Verifikasi tampilan desktop/mobile dan tidak ada overflow pada 320 px, 375 px, dan 1440 px di Chrome, Edge, dan Firefox; embedded Chromium lulus pada ketiga lebar tanpa overflow horizontal dan seluruh isi kontak tetap di dalam section, tetapi Edge dan Firefox belum diuji.
- [ ] T015 Ukur LCP ≤ 2,5 detik dan CLS ≤ 0,1 pada simulasi mobile Lighthouse/DevTools; belum terverifikasi pada versi terkini karena pengukuran melalui preview `file://` tidak menghasilkan entri LCP yang dapat dipakai. Jalankan melalui HTTP lokal, catat hasil ukur, lalu optimalkan jika target gagal.
- [X] T016 Selaraskan `specs/001-portfolio-web/spec.md`, `plan.md`, dan `tasks.md` dengan konten CV, kontrak JSON, tautan yang belum tersedia, kontak, dan implementasi aktual.

## Dependencies & Execution Order

1. T001 → T002.
2. T002 → T003 → T004.
3. Setelah T002, T005 dan T006 dapat dikerjakan paralel karena mengubah file berbeda; T007 memerlukan T005 dan T006; T008 mengikuti T007; T009 memerlukan T006 dan T008.
4. T010 mengikuti T002 dan T011 mengikuti T010.
5. T012–T015 dijalankan setelah implementasi cerita terkait selesai; lakukan uji aksesibilitas/responsif sebelum pengukuran performa akhir.
6. T016 memperbarui dokumentasi SDD setelah keputusan konten pemilik dan kontrak data proyek diterapkan; T014 dan T015 tetap menjadi gerbang verifikasi yang belum selesai.

## Parallel Opportunities

- **User Story 2**: T005 (data JSON) dan T006 (markup bagian proyek/keahlian) dapat berjalan paralel setelah T002.
- Fase US1, US2, dan US3 dikerjakan berurutan berdasarkan prioritas untuk menjaga tugas mudah diverifikasi dan menghindari konflik pada file HTML/CSS bersama.

## Implementation Strategy

1. Selesaikan setup dan fondasi (T001–T002).
2. Deliver MVP P1 dengan Hero, Tentang Saya, tema terang responsif, dan navigasi (T003–T004); validasi kriteria independen US1.
3. Tambahkan proyek dan keahlian beserta validasi semua keadaan data (T005–T009); validasi kriteria independen US2.
4. Tambahkan kontak langsung (T010–T011); validasi kriteria independen US3.
5. Jalankan pemeriksaan lintas fitur T012–T015 sebelum rilis.
