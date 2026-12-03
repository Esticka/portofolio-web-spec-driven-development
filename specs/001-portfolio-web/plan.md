# Implementation Plan: Web Portofolio Pribadi

**Branch**: `001-portfolio-web` | **Date**: 2026-12-02 | **Spec**: [spec.md](./spec.md)

## Summary

Membangun situs portofolio statis dengan HTML5 semantik, CSS3 mobile-first, dan JavaScript vanilla. Konten profil, keahlian, dan kontak disajikan pada satu halaman; daftar proyek dimuat dari file JSON lokal. Situs menggunakan tema terang tunggal, tidak memerlukan backend atau framework, dan menyediakan pesan yang jelas untuk data proyek kosong maupun gagal dimuat atau tidak valid.

## Technical Context

**Language/Version**: HTML5, CSS3, JavaScript vanilla (fitur browser modern)  
**Primary Dependencies**: Tidak ada framework atau dependensi runtime pihak ketiga  
**Storage**: File JSON statis di `assets/data/projects.json`; konten halaman lain di HTML  
**Testing**: Pemeriksaan manual melalui browser modern dan DevTools; tidak ada test runner yang diwajibkan  
**Target Platform**: Situs statis, Chrome, Edge, dan Firefox versi modern  
**Project Type**: Situs web statis satu halaman  
**Performance Goals**: Target dasar Lighthouse/DevTools pada simulasi mobile: LCP ≤ 2,5 detik dan CLS ≤ 0,1. Gunakan aset lokal dan hindari dependensi eksternal yang tidak diperlukan. Ini merupakan target verifikasi, bukan hasil pengukuran awal.  
**Constraints**: Tanpa backend, framework berat, formulir kontak, atau pengalih tema; responsif pada desktop dan mobile; navigasi keyboard, fokus terlihat, serta rasio kontras teks minimal 4,5:1  
**Scale/Scope**: Satu halaman dan kumpulan proyek berukuran portofolio pribadi; tidak memerlukan pagination atau penyimpanan dinamis

## Constitution Check

| Prinsip | Pemeriksaan dan keputusan |
|---|---|
| Static-First & Lightweight Stack | Lulus: hanya HTML, CSS, JavaScript vanilla, dan JSON statis; tidak ada backend. |
| Responsive & Accessible UI | Lulus: layout mobile-first, elemen semantik, navigasi keyboard, fokus terlihat, kontras minimal 4,5:1, dan pengujian ukuran desktop/mobile. |
| Clean & Maintainable Structure | Lulus: gaya, logika, dan data proyek dipisahkan ke file masing-masing; JSON divalidasi sebelum dirender. |
| Scope Discipline (YAGNI) | Lulus: satu halaman dan satu tema; kontak hanya tautan langsung, tanpa formulir atau layanan eksternal. |
| Kompatibilitas dan deploy statis | Lulus: tidak memerlukan proses backend saat deploy; uji pada Chrome, Edge, dan Firefox melalui server HTTP statis lokal. |

## Arsitektur Folder dan File

```text
/
├── index.html
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   └── main.js
│   └── data/
│       └── projects.json
└── specs/
    └── 001-portfolio-web/
        ├── spec.md
        ├── plan.md
        └── tasks.md
```

`index.html` menjadi dokumen halaman dan sumber markup konten tetap. `styles.css` memuat tema terang, tata letak, status fokus, serta breakpoint responsif. `main.js` hanya menangani pemuatan, validasi, dan render daftar proyek. `projects.json` menyimpan array proyek secara terpisah dari presentasi. Semua file yang dipakai halaman dimuat dari origin yang sama; tidak ada API atau layanan backend.

## Struktur Bagian Halaman

1. **Hero**: nama dan peran singkat sebagai heading utama, dengan tautan navigasi menuju proyek dan kontak.
2. **Tentang Saya**: ringkasan latar belakang dan fokus bidang.
3. **Daftar Proyek**: kartu berisi judul, deskripsi, teknologi, dan tautan GitHub/demo yang tersedia; status pemuatan, kosong, atau gagal ditampilkan pada bagian ini.
4. **Keahlian**: daftar kemampuan yang dikelompokkan secara statis dan mudah dipindai.
5. **Kontak**: tautan `mailto:` dan tautan media sosial langsung; tidak ada formulir.

Gunakan landmark semantik (`header`, `nav`, `main`, `section`, dan `footer` sesuai kebutuhan), heading berurutan, serta ID bagian yang stabil untuk navigasi jangkar.

## Data Proyek dan Penanganan Kegagalan

`assets/data/projects.json` berisi array JSON. Setiap item harus memiliki `title` dan `description` berupa string tidak kosong, `technologies` berupa array string tidak kosong, serta setidaknya satu tautan `github` atau `demo`. Tautan yang diberikan harus berupa URL HTTP atau HTTPS. Proyek kosong direpresentasikan sebagai array kosong `[]`.

- **Berhasil dan valid**: render semua kartu setelah seluruh dokumen lolos validasi.
- **Kosong (`[]`)**: tampilkan pesan ramah bahwa belum ada proyek; ini bukan kondisi error.
- **Gagal diambil atau respons HTTP gagal**: tampilkan pesan kegagalan yang jelas pada bagian proyek.
- **JSON sintaks tidak valid atau bentuk/field tidak sesuai kontrak**: tampilkan pesan kegagalan yang sama dan jangan merender data parsial.
- **Keamanan render**: buat elemen DOM dan masukkan teks dari JSON sebagai teks, bukan HTML; hanya izinkan tautan HTTP(S) untuk nilai URL.

Sediakan status pemuatan yang dapat dipahami pengguna selama permintaan berlangsung. Pesan pengguna menjelaskan bahwa proyek tidak dapat ditampilkan; rincian teknis boleh dicatat di konsol untuk membantu diagnosis.

## Desain Responsif dan Aksesibilitas

- Terapkan CSS mobile-first; konten tidak boleh meluber atau memerlukan gulir horizontal pada viewport mobile.
- Semua tautan dan kontrol dapat dijangkau serta digunakan dengan keyboard; urutan Tab mengikuti urutan baca dan indikator fokus terlihat jelas.
- Verifikasi kontras setiap kombinasi teks dan latar, termasuk tautan, hover, dan fokus, dengan rasio minimal 4,5:1.
- Gunakan label yang bermakna untuk tautan, heading hierarkis, dan status proyek yang diumumkan secara semantik kepada teknologi bantu.
- Jangan mengandalkan warna saja untuk membedakan status berhasil, kosong, atau gagal.

## Target Performa Dasar

- Pada Lighthouse atau Chrome DevTools dengan simulasi mobile, ukur LCP ≤ 2,5 detik dan CLS ≤ 0,1 setelah halaman stabil.
- Pastikan pemuatan halaman tidak memanggil backend atau layanan pihak ketiga yang tidak dibutuhkan.
- Pastikan permintaan JSON selesai dan kartu tampil tanpa penundaan tambahan atau perpindahan layout yang terlihat.
- Jika target tidak tercapai, tinjau ukuran aset, font eksternal, dan perubahan layout sebelum menambah tooling atau dependensi.

## Langkah Pengujian

1. Sajikan root proyek melalui server HTTP statis lokal; buka halaman dan periksa console serta Network untuk error atau permintaan tak terduga.
2. Uji alur P1 pada Chrome, Edge, dan Firefox: Hero dan Tentang Saya tampil, tautan jangkar bekerja, tema tetap terang, lalu ukur pada viewport mobile sekitar 375 px dan desktop sekitar 1440 px.
3. Uji data JSON valid: semua proyek menampilkan judul, deskripsi, teknologi, dan tautan yang disediakan.
4. Uji keadaan kosong dengan mengganti sementara isi `projects.json` menjadi `[]`; pastikan pesan kosong tampil tanpa pesan error.
5. Uji JSON sintaks rusak dan JSON dengan skema/field salah secara terpisah; pastikan pesan kegagalan tampil dan tidak ada kartu parsial.
6. Pulihkan JSON valid, lalu simulasikan kegagalan permintaan JSON melalui DevTools atau server; pastikan pesan kegagalan tampil. Pulihkan data dan server setelah uji.
7. Uji keyboard dari awal hingga kontak: urutan fokus logis, indikator fokus terlihat, tautan dapat diaktifkan, dan tidak ada kontrol yang hanya dapat digunakan dengan pointer.
8. Verifikasi rasio kontras teks minimal 4,5:1 dengan alat pemeriksa kontras dan ukur LCP serta CLS memakai Lighthouse/DevTools pada simulasi mobile.
9. Periksa tidak ada overflow horizontal dan tata letak, kartu, navigasi, serta kontak tetap terbaca pada ukuran mobile dan desktop.

## Asumsi dan Hal yang Perlu Dikonfirmasi Sebelum Rilis

- Spesifikasi belum memberikan konten faktual untuk profil, keahlian, proyek, alamat email, atau URL media sosial. Gunakan hanya materi yang disediakan pemilik portofolio; jangan menerbitkan nilai contoh sebagai informasi nyata.
- Perilaku data kosong, JSON tidak valid, serta ambang performa LCP/CLS di atas ditetapkan sebagai keputusan implementasi yang dapat diuji untuk menutup hal yang belum dirinci dalam spesifikasi.
- Validasi browser dilakukan manual karena repositori belum menetapkan test runner atau alat audit tertentu.
