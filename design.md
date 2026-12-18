---
name: Academic Operations System & Landing Page (Landingpage Sekolah)
colors:
    surface: "#faf8ff"
    surface-dim: "#d2d9f4"
    surface-bright: "#faf8ff"
    surface-container-lowest: "#ffffff"
    surface-container-low: "#f2f3ff"
    surface-container: "#eaedff"
    surface-container-high: "#e2e7ff"
    surface-container-highest: "#dae2fd"
    on-surface: "#131b2e"
    on-surface-variant: "#464555"
    inverse-surface: "#283044"
    inverse-on-surface: "#eef0ff"
    outline: "#777587"
    outline-variant: "#c7c4d8"
    surface-tint: "#4d44e3"
    primary: "#3525cd"
    on-primary: "#ffffff"
    primary-container: "#4f46e5"
    on-primary-container: "#dad7ff"
    inverse-primary: "#c3c0ff"
    secondary: "#0051d5"
    on-secondary: "#ffffff"
    secondary-container: "#316bf3"
    on-secondary-container: "#fefcff"
    tertiary: "#005338"
    on-tertiary: "#ffffff"
    tertiary-container: "#006e4c"
    on-tertiary-container: "#7df1bd"
    error: "#ba1a1a"
    on-error: "#ffffff"
    error-container: "#ffdad6"
    on-error-container: "#93000a"
    primary-fixed: "#e2dfff"
    primary-fixed-dim: "#c3c0ff"
    on-primary-fixed: "#0f0069"
    on-primary-fixed-variant: "#3323cc"
    secondary-fixed: "#dbe1ff"
    secondary-fixed-dim: "#b4c5ff"
    on-secondary-fixed: "#00174b"
    on-secondary-fixed-variant: "#003ea8"
    tertiary-fixed: "#85f8c4"
    tertiary-fixed-dim: "#68dba9"
    on-tertiary-fixed: "#002114"
    on-tertiary-fixed-variant: "#005137"
    background: "#faf8ff"
    on-background: "#131b2e"
    surface-variant: "#dae2fd"
typography:
    display:
        fontFamily: Plus Jakarta Sans
        fontSize: 36px
        fontWeight: "700"
        lineHeight: 44px
        letterSpacing: -0.025em
    headline-lg:
        fontFamily: Plus Jakarta Sans
        fontSize: 30px
        fontWeight: "600"
        lineHeight: 38px
        letterSpacing: -0.02em
    headline-md:
        fontFamily: Plus Jakarta Sans
        fontSize: 20px
        fontWeight: "600"
        lineHeight: 28px
        letterSpacing: -0.015em
    headline-sm:
        fontFamily: Plus Jakarta Sans
        fontSize: 16px
        fontWeight: "600"
        lineHeight: 24px
        letterSpacing: -0.01em
    body-lg:
        fontFamily: Inter
        fontSize: 16px
        fontWeight: "400"
        lineHeight: 24px
    body-md:
        fontFamily: Inter
        fontSize: 14px
        fontWeight: "400"
        lineHeight: 20px
    body-sm:
        fontFamily: Inter
        fontSize: 12px
        fontWeight: "400"
        lineHeight: 16px
rounded:
    sm: 0.125rem
    DEFAULT: 0.25rem
    md: 0.375rem
    lg: 0.5rem
    xl: 0.75rem
    full: 9999px
---

## 13 Sections Landing Page (Figma Node 785:1640)

1. **Header (site-header)**: Logo sekolah, nama madrasah, navigasi menu (Beranda, Profil, Berita, Pengumuman, Program, Kontak), tombol primary "Daftar Sekarang".
2. **Hero (auto-slide)**: Slider otomatis dengan background foto kegiatan, headline "Mewujudkan Generasi Cerdas, Kreatif dan Berakhlak Mulia", deskripsi singkat, tombol CTA, indikator slide.
3. **Stats (hero-stats)**: Bar statistik pencapaian (Akreditasi A, 30+ Tenaga Pendidik, 120+ Siswa Aktif, 90+ Prestasi Diraih).
4. **Profil / Visi-Misi (profile-section)**: Section header "Profil Sekolah" & "Mengenal Lebih Dekat", card visi & misi dengan styling border/rounded khas.
5. **Berita (news-section)**: Section header "Berita & Artikel", grid / carousel berita utama dengan gambar, tanggal, judul, deskripsi, dan tautan "Selengkapnya".
6. **Pengumuman (announcement-section)**: Section header "Pengumuman", 3 card pengumuman dengan ikon, tanggal, judul, dan link rincian.
7. **Program (programs-section)**: Section header "Program Unggulan", grid 6 program madrasah (Tahfidz, ISMUBA, dll) dengan ikon dan deskripsi.
8. **Ekskul (ekskul-section)**: Section header "Ekstrakurikuler", grid kegiatan ekstrakurikuler siswa (Memanah, Drumband, Tapak Suci, dll).
9. **Galeri (gallery-section)**: Section header "Galeri Kegiatan", carousel foto aktivitas madrasah dengan overlay judul/nama kegiatan.
10. **PPDB (ppdb-section)**: Section informasi pendaftaran siswa baru, card informasi jalur pendaftaran dan persyaratan.
11. **FAQ (faq-section)**: Section header "Pertanyaan yang Sering Diajukan", list accordion interaktif untuk tanya jawab pendaftaran dan kegiatan.
12. **CTA (cta-section)**: Card ajakan bergabung dengan latar belakang kontras, teks ajakan, dan tombol aksi pendaftaran.
13. **Footer (site-footer)**: Identitas madrasah, deskripsi, tautan media sosial (IG, TikTok, YouTube, FB), tautan navigasi cepat, alamat, jam operasional, kontak telepon, dan email.

## Detail Berita (Figma Node 1085:985)

Halaman detail berita memakai `GuestLayout` yang sama dengan halaman daftar berita dan profil. Referensi ini berbeda dari `example-design/detail-berita.html`: Figma tidak memuat hero gelap, komentar, tags, galeri artikel, author box, atau tombol share.

1. **Header dan footer**: memakai `GuestLayout` yang sudah ada.
2. **Area artikel**: latar `bg-slate-50`, padding halaman 80 px pada desktop, dua kolom dengan rasio artikel 760 px dan sidebar 452 px, jarak 68 px.
3. **Kolom artikel**:
   - Tautan kembali di atas judul.
   - Judul berita 32 px, semibold, warna primer.
   - Baris metadata `Penulis: {nama} | {tanggal}` dengan ukuran 20 px.
   - Divider horizontal.
   - Gambar utama 760 x 450 px, sudut membulat besar, object cover.
   - Isi artikel 20 px, line height normal, rata kiri atau justify pada desktop.
4. **Sidebar "Berita Lainnya"**:
   - Judul 20 px, medium, warna primer.
   - Divider.
   - 5 kartu berita tanpa gambar: tanggal 12 px, judul 16 px, tautan "Selengkapnya".
   - Kartu memakai border tipis, latar terang, dan sudut membulat.
5. **CTA dan footer**: Figma menyertakan CTA landing page sebelum footer. CTA tidak dipakai di halaman detail karena tautannya khusus landing page dan tidak relevan dengan konteks artikel.

Catatan implementasi:

- Warna dan font Figma (Poppins, biru) tidak diterapkan. Ikuti tema shadcn dan halaman guest yang sudah ada sesuai `AGENTS.md`.
- Kategori berita, tombol share, jumlah views, read time, komentar, tags, dan galeri artikel tidak ada di Figma. Kategori dan share hanya ditambahkan bila diminta eksplisit.
- Data yang tampil: `title`, `author.name`, `published_at`, `image_url` dengan fallback `DEFAULT_THUMBNAIL`, `content`, dan daftar berita lain dari query terbaru.
