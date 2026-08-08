---
name: Portal Akademik HIMATIKA
description: Sistem visual untuk portal akademik HIMATIKA FMIPA Universitas Hasanuddin, melayani permukaan anggota dan panel pengurus sekaligus.
colors:
  bg: 'light-dark(#ffffff, #0b0c0e)'
  surface: 'light-dark(#f6f7f8, #14161a)'
  surface-raised: 'light-dark(#ffffff, #191c21)'
  surface-hover: 'light-dark(#f0f1f3, #1e2127)'
  border: 'light-dark(#e3e4e7, #262930)'
  border-strong: 'light-dark(#cfd1d6, #363a43)'
  border-input: 'light-dark(#85898f, #686d78)'
  text: 'light-dark(#17181b, #f2f3f5)'
  text-secondary: 'light-dark(#52555c, #a5aab3)'
  text-muted: 'light-dark(#666a71, #828892)'
  text-inverted: 'light-dark(#ffffff, #0b0c0e)'
  accent: 'light-dark(#8c1c1c, #ff9a90)'
  accent-hover: 'light-dark(#711616, #ffb3a8)'
  accent-fg: 'light-dark(#ffffff, #0b0c0e)'
  accent-subtle: 'light-dark(#faeceb, #26100e)'
  accent-border: 'light-dark(#ecc9c5, #5c2620)'
  accent-text: 'light-dark(#6f1616, #ffb3a8)'
  success: 'light-dark(#0f6b40, #3ecf8e)'
  success-subtle: 'light-dark(#e7f4ed, #0e1f18)'
  success-border: 'light-dark(#bfdfcd, #1e4435)'
  success-fg: 'light-dark(#ffffff, #0b0c0e)'
  warning: 'light-dark(#8a5300, #e9a33c)'
  warning-subtle: 'light-dark(#fdf3e3, #211809)'
  warning-border: 'light-dark(#ecd7ac, #4a3617)'
  warning-fg: 'light-dark(#ffffff, #0b0c0e)'
  danger: 'light-dark(#c2261a, #e8483a)'
  danger-subtle: 'light-dark(#fdeae4, #2b0d09)'
  danger-border: 'light-dark(#f6c4b6, #5e2418)'
  danger-fg: 'light-dark(#ffffff, #0b0c0e)'
  info: 'light-dark(#1a6699, #5cb4ef)'
  info-subtle: 'light-dark(#e8f3fa, #0c1a24)'
  info-border: 'light-dark(#bfd9ea, #1e3b52)'
  info-fg: 'light-dark(#ffffff, #0b0c0e)'
  disabled-surface: 'light-dark(#f0f1f3, #191c21)'
  disabled-text: 'light-dark(#85898f, #666b74)'
  disabled-border: 'light-dark(#e3e4e7, #262930)'
typography:
  display:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: 'clamp(1.75rem, 1.15rem + 2.6vw, 2.5rem)'
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: '-0.03em'
  title:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  heading:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: '-0.011em'
  read:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.7
    letterSpacing: '0em'
  body:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: '0em'
  label:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.8125rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '-0.003em'
  micro:
    fontFamily: 'Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif'
    fontSize: '0.6875rem'
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: '0.05em'
  mono:
    fontFamily: 'Geist Mono, ui-monospace, SFMono-Regular, monospace'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: '0em'
rounded:
  sm: '4px'
  md: '6px'
  full: '999px'
spacing:
  1: '4px'
  2: '8px'
  3: '12px'
  4: '16px'
  6: '24px'
  8: '32px'
  12: '48px'
  16: '64px'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.accent-fg}'
    typography: '{typography.label}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  button-primary-hover:
    backgroundColor: '{colors.accent-hover}'
    textColor: '{colors.accent-fg}'
  button-secondary:
    backgroundColor: '{colors.surface-raised}'
    textColor: '{colors.text}'
    typography: '{typography.label}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  button-secondary-hover:
    backgroundColor: '{colors.surface-hover}'
    textColor: '{colors.text}'
  button-danger:
    backgroundColor: '{colors.danger}'
    textColor: '{colors.danger-fg}'
    typography: '{typography.label}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  button-disabled:
    backgroundColor: '{colors.disabled-surface}'
    textColor: '{colors.disabled-text}'
    typography: '{typography.label}'
    rounded: '{rounded.md}'
    padding: '8px 16px'
  input-text:
    backgroundColor: '{colors.bg}'
    textColor: '{colors.text}'
    typography: '{typography.body}'
    rounded: '{rounded.md}'
    padding: '8px 12px'
    height: '36px'
  badge-category:
    backgroundColor: '{colors.accent-subtle}'
    textColor: '{colors.accent-text}'
    typography: '{typography.micro}'
    rounded: '{rounded.sm}'
    padding: '2px 8px'
  badge-deadline-passed:
    backgroundColor: '{colors.danger-subtle}'
    textColor: '{colors.danger}'
    typography: '{typography.micro}'
    rounded: '{rounded.sm}'
    padding: '2px 8px'
  card:
    backgroundColor: '{colors.surface-raised}'
    textColor: '{colors.text}'
    rounded: '{rounded.md}'
    padding: '16px'
  table-header:
    backgroundColor: '{colors.surface}'
    textColor: '{colors.text-secondary}'
    typography: '{typography.micro}'
    padding: '8px 12px'
  nav-item:
    backgroundColor: 'transparent'
    textColor: '{colors.text-secondary}'
    typography: '{typography.label}'
    rounded: '{rounded.md}'
    padding: '8px 12px'
  nav-item-active:
    backgroundColor: '{colors.surface-hover}'
    textColor: '{colors.text}'
---

# Design System: Portal Akademik HIMATIKA

## Overview

**Creative North Star: "Buku Induk"**

Buku induk adalah daftar resmi sebuah organisasi: kertas bergaris, kolom angka yang rata, tulisan tangan yang rapi, dan satu stempel merah yang membuat halaman itu sah. Portal ini adalah buku induk HIMATIKA dalam bentuk layar. Ia menyimpan siapa anggotanya, periode kepengurusan mana yang berjalan, peluang apa yang terbit, dan siapa yang ikut. Nilainya terletak pada ketelitian catatannya, bukan pada hiasannya.

Karena itu permukaannya tenang dan hampir seluruhnya netral. Struktur dibawa oleh garis rambut, bukan oleh kotak melayang. Angka dijajarkan supaya kolom IPK, rupiah UKT, dan tanggal tenggat bisa dibandingkan sekilas tanpa dibaca satu per satu. Merah HIMATIKA diperlakukan persis seperti stempel: jarang, disengaja, dan selalu berarti "ini tindakan resmi". Begitu merah muncul di dua tempat pada satu layar, keduanya kehilangan wibawa.

Satu sistem ini melayani dua permukaan dengan sikap berbeda. Panel pengurus padat, kecil, dan berorientasi baris: alat kerja untuk orang yang membuka dua puluh baris sekaligus. Halaman anggota lebih lapang dan berorientasi paragraf: tempat orang membaca panduan atau deskripsi beasiswa sampai selesai di layar ponsel. Keduanya memakai palet, bentuk, dan aturan yang sama persis. Yang membedakan hanya kepadatan dan tingkat tipografi yang dipakai.

**Key Characteristics:**

- Netral hampir seluruhnya, dengan merah institusional yang langka dan bermakna.
- Garis rambut mendefinisikan struktur; bayangan hanya untuk yang benar-benar melayang.
- Angka selalu tabular, karena hampir semua data di sini berupa kolom yang dibandingkan.
- Mode gelap setara mode terang, dinyatakan sekali lewat `light-dark()`.
- Satu palet, dua kepadatan: padat untuk pengurus, lapang untuk anggota.
- Seluruh pasangan teks terverifikasi minimal WCAG AA di setiap latar tempat ia benar-benar berdiri.

## Colors

Palet ini hampir seluruhnya abu-abu netral yang sedikit dingin, ditusuk satu merah institusional dan empat warna status yang hanya boleh berbicara soal keadaan data.

### Primary

- **Merah Stempel** (`{colors.accent}`): merah resmi HIMATIKA. Hanya untuk tindakan utama, tautan, dan penanda menu aktif. Di mode gelap ia melunak jadi salmon karena merah pekat tidak mungkin mencapai kontras layak di atas kanvas nyaris hitam. Itu konsekuensi fisika warna, bukan pilihan rasa.
- **Merah Arsip** (`{colors.accent-subtle}` dengan `{colors.accent-text}`): latar badge kategori seperti LOMBA dan BEASISWA. Bukan penanda baris terpilih.

### Neutral

- **Kanvas** (`{colors.bg}`): latar halaman.
- **Kertas Bergaris** (`{colors.surface}`): baris zebra, header tabel, panel yang tenggelam.
- **Lembar Terangkat** (`{colors.surface-raised}`): card, popover, modal.
- **Sentuhan** (`{colors.surface-hover}`): baris dan menu saat ditunjuk. Juga penanda baris terpilih.
- **Garis Rambut** (`{colors.border}`): pemisah tabel dan card. Halus dengan sengaja, dan tidak pernah dipakai sebagai batas komponen interaktif.
- **Garis Struktural** (`{colors.border-strong}`): pemisah antar wilayah besar.
- **Garis Kolom** (`{colors.border-input}`): batas input, select, textarea, checkbox, dan setiap kotak yang bisa disentuh. Nilainya jauh lebih gelap daripada garis rambut karena WCAG 1.4.11 menuntut 3:1 untuk batas komponen, dan garis rambut hanya mencapai 1.27:1.
- **Tinta** (`{colors.text}`), **Tinta Pudar** (`{colors.text-secondary}`), **Pensil** (`{colors.text-muted}`): tiga tingkat keterbacaan. Pensil tetap lolos AA bahkan di atas baris yang sedang ditunjuk, bukan hanya di atas kanvas kosong.

### Tertiary

Empat warna status, masing-masing dengan latar lembut, garis, dan warna teks di atas isian solid:

- **Lunas** (`{colors.success}`): UKT terbayar, verifikasi selesai, berkas lengkap.
- **Mendekat** (`{colors.warning}`): tenggat dekat, menunggu verifikasi, status beasiswa terancam.
- **Lewat** (`{colors.danger}`): tunggakan, tenggat terlewat, dan setiap tindakan menghapus. Di mode gelap ia sengaja merah pekat, bukan merah menyala, supaya tidak terbaca sebagai varian dari salmon aksen.
- **Catatan** (`{colors.info}`): keterangan netral dan status antrean.

### Named Rules

**Aturan Satu Stempel.** Merah aksen muncul paling banyak sekali sebagai tindakan utama dalam satu layar. Tombol kedua memakai `{colors.button-secondary.backgroundColor}` netral. Kelangkaannya itulah yang membuatnya berarti; dua stempel di satu halaman sama saja dengan tidak ada stempel.

**Aturan Satu Isyarat.** Satu keadaan baris, satu isyarat. Baris terpilih ditandai latar netral **Sentuhan** ditambah checkbox terisi, tidak pernah dengan tint merah. Tint merah pucat adalah milik eksklusif bahaya. Tanpa aturan ini "terpilih" dan "lewat tenggat" akan tampak identik, karena warna brand dan warna bahaya sama-sama merah.

**Aturan Status Bukan Hiasan.** Empat warna status hanya boleh menggambarkan keadaan data. Warna status tidak pernah dipakai untuk membedakan kategori, prodi, bidang, atau divisi. Untuk itu gunakan teks.

## Typography

**Display / Body Font:** Plus Jakarta Sans (fallback `ui-sans-serif, system-ui, sans-serif`)
**Mono Font:** Geist Mono (fallback `ui-monospace, SFMono-Regular, monospace`)

Keduanya dimuat lewat `next/font` di `apps/web/src/app/layout.tsx`. Tanpa itu seluruh karakter di bawah ini fiktif dan yang tampil adalah font sistem.

**Character:** Plus Jakarta Sans punya bentuk geometris yang bersih dengan terminal sedikit terbuka, jadi ia tetap terbaca pada 11px di kolom tabel padat sekaligus tidak terasa dingin pada paragraf panduan yang panjang. Geist Mono hanya muncul untuk kode, NIM, dan pengenal yang perlu dibaca karakter per karakter.

### Hierarchy

- **Display** (600, `clamp(1.75rem, 1.15rem + 2.6vw, 2.5rem)`, 1.15, -0.03em): judul beranda, artikel, e-book, dan panduan. Hanya untuk permukaan anggota. Tidak pernah muncul di panel pengurus.
- **Title** (600, 24px, 1.25, -0.02em): judul halaman dan judul modal.
- **Heading** (600, 18px, 1.4, -0.011em): judul bagian dan judul card.
- **Read** (400, 16px, 1.7): teks mengalir yang dibaca sampai selesai. Lebar maksimum `{spacing}`-independen: 68ch.
- **Body** (400, 14px, 1.55): tingkat bawaan seluruh antarmuka, termasuk sel tabel dan isian form.
- **Label** (500, 13px, 1.4): label form, teks tombol, item navigasi.
- **Micro** (600, 11px, 1.3, 0.05em): header kolom tabel, badge, dan penanda status. Umumnya huruf besar.

### Named Rules

**Aturan Dua Kecepatan.** Panel pengurus memakai Body 14px dan tidak pernah Read. Permukaan baca anggota memakai Read 16px dengan lebar baris dibatasi 68ch dan tidak pernah Body untuk teks mengalir. Mencampur keduanya membuat panel terasa kembung dan halaman baca terasa sempit.

**Aturan Angka Rata.** Setiap angka yang berdiri dalam kolom memakai `font-variant-numeric: tabular-nums`. Berlaku otomatis untuk `table` dan `input[type=number]`; di luar itu gunakan kelas `.tnum`. IPK, SKS, rupiah UKT, dan tanggal tenggat harus bisa dibandingkan tanpa dibaca.

## Layout

Basis spasi adalah 4px, dan seluruh skala Tailwind diturunkan dari satu token `--spacing`. Artinya `p-1` sama dengan 4px, `gap-6` sama dengan 24px, dan tidak ada nilai di luar kelipatan itu.

Tiga lebar kontainer: `prose` 68ch untuk teks mengalir, `content` 1120px untuk halaman anggota dan sebagian besar panel, `wide` 1440px untuk tabel lebar yang benar-benar butuh ruang.

Kepadatan berbeda per permukaan. Baris tabel panel pengurus memakai padding vertikal 8px; kartu dan bagian di halaman anggota memakai 16px sampai 24px. Jarak di atas sebuah judul selalu lebih besar daripada jarak di bawahnya, supaya judul menempel pada isinya, bukan mengambang di antara dua blok.

Breakpoint memakai bawaan Tailwind. Tidak ada skala buatan sendiri, karena tidak ada alasan produk yang menuntutnya. Tabel lebar di bawah `md` berubah menjadi daftar kartu, bukan tabel yang digulir ke samping.

## Elevation & Depth

Sistem ini datar saat diam. Kedalaman dibawa garis dan pergeseran tona, bukan bayangan. Card, tabel, dan panel dibedakan dari kanvas oleh garis rambut dan satu tingkat permukaan, bukan oleh shadow.

Bayangan hanya diberikan kepada lapisan yang secara harfiah melayang di atas konten lain dan bisa ditutup: dropdown, popover, modal, dan sheet. Di mode gelap bayangan nyaris tidak terbaca, jadi lapisan melayang di sana tetap mengandalkan garis untuk bentuknya, dan bayangan hanya menambah kedalaman.

### Shadow Vocabulary

- **`shadow-sm`** (`0 1px 2px 0 var(--shadow-tint-soft)`): dudukan sangat halus untuk elemen sticky seperti header tabel yang menempel.
- **`shadow-md`** (`0 4px 12px -2px var(--shadow-tint-key), 0 2px 4px -2px var(--shadow-tint-fill)`): satu-satunya bayangan untuk lapisan melayang.

Warna bayangan adalah token `light-dark()` tersendiri, sehingga mode gelap memakai hitam yang jauh lebih pekat tanpa perlu menulis ulang geometrinya.

### Named Rules

**Aturan Garis Dulu.** Kalau sebuah elemen bisa dijelaskan dengan garis, ia tidak boleh memakai bayangan. Bayangan disediakan untuk sesuatu yang bisa ditutup.

## Shapes

Radius bawaan 6px, cukup untuk melunakkan sudut tanpa membuat antarmuka terasa seperti mainan. Elemen di bawah 24px seperti checkbox dan tag mikro memakai 4px, karena 6px pada kotak 16px terlihat seperti lingkaran gagal. Bentuk pill hanya untuk pill sungguhan dan avatar.

Tidak ada gradient di mana pun. Tidak ada sudut miring, tidak ada bentuk khas, tidak ada ilustrasi dekoratif. Bahasa bentuknya persegi panjang bersudut lembut, dan variasinya datang dari kepadatan serta hierarki, bukan dari siluet.

### Named Rules

**Aturan Bentuk Tetap.** Fokus keyboard tidak pernah mengubah bentuk. Cincin fokus digambar di luar elemen dan tidak menyentuh radius, sehingga tombol pill tetap pill dan checkbox tetap kotak kecil saat di-tab.

## Components

### Buttons

- **Bentuk:** sudut lembut 6px (`{rounded.md}`), tinggi 36px, padding `8px 16px`.
- **Primary:** isian Merah Stempel dengan teks `{colors.accent-fg}`. Satu per layar.
- **Secondary:** isian `{colors.surface-raised}`, teks `{colors.text}`, garis `{colors.border-input}`. Ini pilihan bawaan untuk hampir semua tombol.
- **Danger:** isian `{colors.danger}` dengan teks `{colors.danger-fg}`. Hanya pada langkah konfirmasi yang sudah eksplisit, tidak pada tombol pemicu di dalam baris tabel.
- **Hover / Focus:** warna berpindah dalam `--duration` 120ms dengan `--ease-standard`. Fokus memunculkan cincin dua lapis dan tidak menyentuh radius.
- **Disabled:** `{colors.disabled-surface}` dengan teks `{colors.disabled-text}` yang tetap terbaca pada 3:1.

### Chips

- **Style:** badge kategori memakai `{colors.accent-subtle}` dengan teks `{colors.accent-text}`, tipografi Micro huruf besar, radius 4px.
- **State:** badge status data memakai pasangan `*-subtle` dan warna status yang sesuai. Badge tidak pernah bisa diklik; kalau bisa diklik, ia tombol.

### Cards / Containers

- **Sudut:** 6px.
- **Latar:** `{colors.surface-raised}`.
- **Bayangan:** tidak ada saat diam. Lihat Aturan Garis Dulu.
- **Garis:** 1px `{colors.border}`.
- **Padding dalam:** 16px di panel pengurus, 24px di halaman anggota.

Card tidak pernah bersarang di dalam card. Kalau butuh pengelompokan di dalam card, gunakan garis pemisah.

### Inputs / Fields

- **Style:** latar `{colors.bg}`, garis 1px `{colors.border-input}`, radius 6px, tinggi 36px, tipografi Body.
- **Focus:** cincin dua lapis `--focus-ring`. Komponen yang duduk di atas surface selain kanvas wajib menyetel ulang `--focus-ring-offset` ke warna latarnya sendiri, supaya cincin dalam tidak meninggalkan halo warna kanvas.
- **Error:** garis `{colors.danger}` dengan pesan Body di bawahnya berwarna `{colors.danger}`. Pesan menyebut masalah dan jalan keluarnya, bukan hanya menyatakan gagal.
- **Disabled:** trio token `disabled-*` dan kursor `not-allowed`.

### Navigation

- Item memakai tipografi Label dengan warna `{colors.text-secondary}`, radius 6px, padding `8px 12px`.
- Aktif: latar `{colors.surface-hover}` dengan teks `{colors.text}` dan penanda Merah Stempel tipis. Item aktif adalah satu-satunya tempat aksen boleh muncul di navigasi.
- Tautan navigasi mematikan garis bawah lewat `no-underline`. Garis bawah bawaan hanya berlaku untuk tautan di dalam teks mengalir.
- Di bawah `md`, navigasi panel pengurus menjadi sheet yang meluncur dengan `--duration-slow`.

## Do's and Don'ts

### Do:

- **Do** pakai `{colors.border-input}` untuk setiap batas komponen yang bisa disentuh. Garis rambut hanya untuk pemisah dekoratif.
- **Do** batasi teks mengalir pada 68ch dan naikkan ke tipografi Read 16px di permukaan anggota.
- **Do** setel ulang `--focus-ring-offset` di komponen yang berdiri di atas surface selain kanvas.
- **Do** tandai baris terpilih dengan latar netral dan checkbox, dan sisakan tint merah untuk bahaya.
- **Do** matikan garis bawah tautan hanya pada navigasi dan tombol, dan biarkan menyala di teks mengalir.
- **Do** pakai `.tnum` pada angka apa pun yang berdiri dalam kolom di luar `table`.
- **Do** nyatakan nilai baru sebagai satu token `light-dark()`, bukan sebagai dua blok tema.

### Don't:

- **Don't** memakai `outline: none` pada keadaan fokus. Mode kontras paksa akan menghapus cincin bayangannya dan pemakai keyboard kehilangan jejak.
- **Don't** menyetel `border-radius` di dalam aturan `:focus-visible`. Itu mengubah bentuk pill dan checkbox saat di-tab.
- **Don't** menaruh dua tombol beraksen di satu layar.
- **Don't** memakai warna status untuk membedakan kategori, prodi, bidang, atau divisi.
- **Don't** menyarangkan card di dalam card.
- **Don't** menambahkan gradient, glass, atau blur dekoratif. Sistem ini datar dan bergaris.
- **Don't** memakai tipografi Body untuk teks yang dibaca sampai selesai, dan jangan memakai Read di dalam tabel.
- **Don't** menyalin palet gelap sebagai blok terpisah. Duplikasi itu pernah ada dan salinannya diam-diam mengalahkan tombol tema karena spesifisitas.
