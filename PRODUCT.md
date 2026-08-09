# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Anggota HIMATIKA.** Mahasiswa aktif prodi Matematika, Sistem Informasi, dan Aktuaria FMIPA Universitas Hasanuddin. Identitasnya terverifikasi lewat NIM, prodi, dan angkatan (`Membership`). Mereka membuka portal untuk menemukan informasi akademik, terutama peluang lomba dan beasiswa, sebelum tenggatnya lewat.

**Pengurus HIMATIKA.** Anggota yang memegang penugasan pada periode kepengurusan berjalan (`RoleAssignment`: bidang, divisi, jabatan). Untuk mereka portal berperan sebagai panel admin: menerbitkan dan merawat konten, serta mendata partisipasi anggota. Pengurus juga memakai tampilan anggota, bukan hanya panelnya.

**Tidak ada pengunjung anonim.** Seluruh portal berada di balik login. Orang di luar keanggotaan tidak punya jalur masuk. "Tampilan publik" dalam istilah proyek ini berarti tampilan untuk seluruh anggota yang sudah login, sebagai lawan dari panel pengurus, bukan halaman terbuka untuk umum.

Pembina dan alumni bisa memiliki akun tanpa `Membership`, misalnya untuk ikut memelihara portal. Konsekuensinya mereka tidak bisa didata sebagai peserta kegiatan.

## Product Purpose

Portal akademik resmi HIMATIKA FMIPA Unhas: satu tempat bagi anggota untuk menemukan informasi dan layanan akademik himpunan, sekaligus alat kerja bagi pengurus yang menerbitkannya.

Berhasil kalau anggota menemukan peluang yang relevan sebelum tenggat, dan pengurus bisa menerbitkan serta merawat informasi itu di dalam portal, bukan di spreadsheet dan grup pesan.

## Positioning

Kewenangan di portal ini terikat struktur kepengurusan HIMATIKA yang sebenarnya. Siapa yang boleh menerbitkan info beasiswa ditentukan bidang, divisi, dan periode penugasannya, bukan daftar admin yang disunting manual. Ketika kepengurusan berganti periode, kewenangan ikut berpindah dengan sendirinya.

Sisi anggotanya juga bukan papan pengumuman terbuka: setiap pembaca adalah mahasiswa dengan identitas institusional yang terverifikasi, sehingga partisipasi bisa dicatat sebagai fakta keanggotaan.

## Operating Context

- **Periode kepengurusan tahunan.** Satu periode berjalan pada satu waktu, dijaga indeks unik parsial di database. Konten dan penugasan menempel pada periode.
- **Struktur organisasi berlapis.** Bidang menentukan siapa boleh membuka panel pengurus, divisi menentukan menu apa yang terbuka di dalamnya. Peran tingkat bidang (koordinator, sekretaris bidang) mengawasi seluruh divisi di bawahnya.
- **Alur penerbitan peluang.** `DRAFT` lalu `TERBIT` lalu `ARSIP`. Tenggat wajib terisi karena tampilan anggota memakainya untuk memisahkan yang masih berlaku dari yang sudah lewat.
- **Partisipasi tercatat.** Anggota yang mendaftar sebuah peluang berstatus `MENDAFTAR`, `LOLOS_SELEKSI`, `JUARA`, atau `TIDAK_LOLOS`.
- **Dua permukaan, satu produk.** Tampilan anggota dan panel pengurus hidup di aplikasi web yang sama, dan orang yang sama berpindah di antara keduanya.
- **Panel pengurus melayani tupoksi bidang Akademik dan Kemahasiswaan.** Ia bukan CMS umum, melainkan alat kerja untuk tugas yang sudah tertulis di struktur bidang. Tupoksi yang jadi acuan:

  | Peran                                       | Tugas yang harus ditunjang                                                                                                                                                                                           |
  | ------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | Koordinator bidang                          | Koordinasi seluruh bidang, monitoring progres tiap tugas, penghubung ke ketua himpunan dan departemen                                                                                                                |
  | Sekretaris bidang                           | Laporan pelaksanaan program kerja, rekap data kegiatan, peserta, dan capaian, notulensi rapat dan tindak lanjut, administrasi surat masuk dan keluar, penyusunan proposal, TOR, dan LPJ, pengingat untuk koordinator |
  | PJ Database Akademik                        | Mengelola database akademik: SKS, IPK, status akademik                                                                                                                                                               |
  | PJ Evaluasi Studi dan Pendampingan Akademik | Follow up mahasiswa yang jarang hadir atau bermasalah secara akademik, monitoring evaluasi studi semester 4, 10, dan 14                                                                                              |
  | PJ Administrasi Akademik                    | Kendala administrasi seperti jadwal bentrok, nilai, cuti, dan KKN, sekaligus penghubung administrasi                                                                                                                 |
  | PJ Beasiswa                                 | Pendataan penerima beasiswa, monitoring status terancam atau aman, penyebaran informasi beasiswa                                                                                                                     |
  | PJ Prestasi                                 | Rekap prestasi akademik dan non-akademik anggota, pendataan peserta lomba dan riwayat prestasi, penyebaran informasi lomba                                                                                           |
  | PJ Wisudawan                                | Pendataan calon wisudawan, rekap data wisudawan, koordinasi pengumpulan foto dan kelengkapan per orang                                                                                                               |

  Program kerja tambahan yang juga bersandar pada panel ini: pendampingan akademik adik-adik (pendataan IPK, monitoring perkembangan, pengingat tugas dan ujian), pendampingan akademik kakak-kakak dan skripsi (monitoring progres skripsi, bantuan administrasi termasuk UKT, pengingat tugas dan skripsi), UKT (pendataan pembayaran, pengingat, bantuan pengurusan cicilan dan penurunan), serta hubungan dengan departemen dan kemahasiswaan.

- **Ponsel dan laptop sama pentingnya.** Kedua permukaan, termasuk panel pengurus, harus bagus di layar kecil maupun besar. Tidak ada yang boleh diperlakukan sebagai kelas dua.
- **Persetujuan mendahului data pribadi.** `ConsentRecord` harus terisi sebelum portal menyimpan data pribadi sensitif.

## Capabilities and Constraints

**Sudah terpasang.**

- Modul Opportunity (kategori `LOMBA` dan `BEASISWA`) utuh dari skema sampai endpoint HTTP, dengan filter kategori, status, pencarian, dan paginasi.
- Otorisasi dua lapis: `ManageGuard` memutuskan boleh membuka panel pengurus atau tidak, service memeriksa lagi kategori per baris.
- Kontrak Zod bersama di `packages/contracts`, dipakai API dan web.

**Batasan yang berlaku sekarang.**

- **Autentikasi belum ada.** `ManageGuard` menolak setiap permintaan selama lapisan sesi belum terpasang, jadi endpoint pengurus tertutup dan bukan terbuka. Karena seluruh portal mensyaratkan login, tidak ada permukaan yang benar-benar bisa dipakai sebelum autentikasi dibangun.
- **`apps/web` belum punya UI produk.** Isinya baru halaman status kesehatan API.
- Aturan `manage`: `SUPERADMIN` penuh; selain itu hanya bidang `AKADEMIK_DAN_KEMAHASISWAAN` dengan divisi `LOMBA`, `BEASISWA`, atau `TANPA_DIVISI`. Divisi `PORTAL` sengaja tidak menyentuh peluang dan memakai jalur `SUPERADMIN` bila perlu membetulkan data.
- Aturan `read` terbuka untuk seluruh aktor yang terautentikasi, termasuk anggota tanpa jabatan.

**Terminologi.** Istilah domain berbahasa Indonesia dipertahankan di antarmuka dan kode: prodi, angkatan, periode, bidang, divisi, jabatan, peluang, tenggat. Bahasa antarmuka adalah bahasa Indonesia.

**Keputusan yang sudah diambil.** Cakupan tugas akademik ditentukan per prodi, bukan per angkatan.

**Cakupan yang direncanakan, masih arah kasar.** Pemilik produk menyatakan daftar berikut sebagai niat berarah, bukan janji yang mengikat: bentuk, alur, dan datanya belum ditentukan. Perlakukan sebagai peta wilayah, bukan spesifikasi.

Halaman tampilan anggota: beranda, e-book, bank soal, video, lomba, beasiswa, kalender, panduan, BAKAT (Bantuan Akademik Terpadu), dan konsultasi.

Panel pengurus: halamannya belum ditentukan sama sekali. Yang sudah pasti hanyalah tugas yang harus ditunjangnya, sebagaimana tercatat di Operating Context. Menurunkan daftar halaman dari tupoksi itu adalah pekerjaan desain yang belum dilakukan, bukan sesuatu yang sudah diputuskan.

**Jarak antara rencana dan skema.** Dari seluruh daftar di atas, hanya lomba dan beasiswa yang punya model data. E-book, bank soal, video, kalender, panduan, BAKAT, dan konsultasi belum punya tabel, kontrak, maupun endpoint apa pun.

Enum `Divisi` juga belum sepenuhnya sejalan dengan struktur bidang yang berlaku. `PJ Database Akademik` dan `PJ Evaluasi Studi dan Pendampingan Akademik` tidak punya nilai divisi yang mewakilinya, sedangkan `KONTEN` tidak muncul di struktur tersebut. Selisih ini perlu diselesaikan sebelum panel pengurus dipetakan ke kewenangan, karena otorisasi berjalan di atas `Divisi`.

**Belum diputuskan.** Urutan pengerjaan setelah modul peluang. `ConsentRecord` serta divisi `UKT`, `WISUDA`, `AKADEMIK_ADIK`, dan `AKADEMIK_KAKAK` tetap berstatus persiapan struktur, bukan fitur yang bentuknya sudah disepakati.

## Brand Commitments

- **Nama:** Portal Akademik HIMATIKA, HIMATIKA FMIPA Universitas Hasanuddin.
- **Merah HIMATIKA mengikat.** Draft token memakai `#8c1c1c` pada mode terang dan `#ff9a90` pada mode gelap sebagai aksen.
- **Logo HIMATIKA resmi wajib dipakai.** Berkasnya belum ada di repositori dan harus disediakan pemilik produk.
- **Sistem token sudah dievaluasi dan terpasang.** Draft `tokens.css` milik pemilik produk sudah dikritik, direvisi, dan masuk ke `apps/web/src/app/globals.css`. Komitmen yang bertahan: spacing kelipatan 4px, radius default 6px, tanpa gradient, mode gelap wajib, kontras minimal WCAG AA, Plus Jakarta Sans dan Geist Mono, angka data memakai tabular figures. Sistem visualnya didokumentasikan di `DESIGN.md`, dan itu yang berlaku sebagai otoritas, bukan catatan ini.

## Evidence on Hand

- Skema domain nyata beserta migrasi, seed, kontrak Zod, dan tes E2E di `apps/api`.
- README dan konvensi kerja repositori (`README.md`, `gitmessage`).
- Draft `tokens.css` yang dipegang pemilik produk, belum masuk repositori.

**Belum ada, dan tidak boleh dikarang:** berkas logo, foto atau materi visual himpunan, data peluang nyata, jumlah anggota, testimoni, angka pemakaian, dan tanggal peluncuran.

## Product Principles

1. **Login dulu, selalu.** Tidak ada permukaan anonim. Setiap layar mengasumsikan pembaca yang sudah dikenali.
2. **Kewenangan mengikuti mandat, bukan daftar admin.** Apa yang terlihat dan bisa disentuh seseorang diturunkan dari penugasannya pada periode berjalan.
3. **Dua permukaan, satu produk.** Tampilan anggota dan panel pengurus dipakai orang yang sama dan harus terasa satu sistem, meski tugasnya berbeda.
4. **Ponsel dan laptop sama kelas satu.** Termasuk panel pengurus.
5. **Data pribadi hanya dengan persetujuan tercatat.** Tidak ada layar yang meminta data sensitif sebelum consent tersimpan.

## Accessibility & Inclusion

Kontras minimal WCAG AA di seluruh antarmuka, mode terang dan gelap. Mode gelap adalah kewajiban, bukan tambahan.
