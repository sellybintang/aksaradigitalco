# 64 — Wisuda Cilik (Wisuda TK / SD · Pelepasan Siswa)

**Konsep:** syukuran wisuda anak TK / SD bergaya **gambar krayon** yang hangat & lucu. Kertas gambar krem bertekstur,
goresan krayon & pensil warna, **pelangi**, awan, **si kecil bertoga mini** memegang ijazah gulung (gambar orisinal,
bukan tokoh mana pun), stiker **bintang emas "Bintang Prestasi"**, **balok huruf ABC**, **tas sekolah** & pensil.
Sudut pandang orang tua ("Ananda", "buah hati kami"). Tanpa logo / lambang sekolah mana pun.
**SKU:** AD052 · **Demo:** `/demo-wisuda-cilik?to=Nama+Tamu` · contoh link klien: `/wisuda-rafa`
**Paling cocok untuk:** wisuda TK, kelulusan SD / pelepasan siswa, keluarga dari agama apa pun (tanpa bismillah/ayat bawaan;
kutipan hanya tampil bila kolom `kutipan` diisi).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kertas gambar krem berbingkai garis putus-putus, pensil warna, coretan krayon, balok ABC (bergoyang), tas sekolah & bintang berkelip; chip "Syukuran Wisuda"; **pelangi krayon** yang tergambar sendiri dengan awan & rumput, si kecil bertoga di bawahnya (`foto_sampul` → cadangan `anak_foto` → gambar anak; bila ada foto: foto dalam bingkai bulat krayon + toga miring); stiker **"Bintang Prestasi"**; "Hore, Ananda lulus!" + nama panggilan besar berstabilo kuning, nama lengkap (+gelar bila ada), "{kelas} · {sekolah} · {tahun}", label **Kepada Yth.** kertas bergaris berselotip (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **lima batang krayon** (merah, oranye, kuning, hijau, biru) berjalan melengkung & **menggambar pelangi** melintasi layar (goresan mengikuti ujung krayon, SVG `animateMotion`) → si kecil muncul memantul di bawah pelangi → **topi toga mini jatuh** dari atas & mendarat memantul di kepalanya → awan muncul di ujung pelangi → **bintang-bintang emas meletup** keluar → tulisan **"Selamat Lulus!"** → undangan terbuka (±4,4 detik) |
| 1. Wisudawan | "Pelepasan Siswa · Buah Hati Kami Lulus!", "Dengan penuh rasa syukur, kami mengundang …", **piagam kertas gambar** berbingkai biru: bingkai melengkung (foto / gambar anak bertoga di bawah pelangi), "Ananda" + nama, "biasa dipanggil …", chip kelas (`anak_jurusan`), sekolah (`anak_kampus`), "Lulus {tahun}", stiker **Bintang Prestasi** (`anak_keterangan`), "Buah hati dari Bapak … & Ibu …" (hanya bila diisi), **surat kertas bergaris** "Sepucuk Pesan" (`anak_arti`) |
| Keluarga Kecil Kami | Foto keluarga berselotip — hanya bila `foto_berdua` diisi |
| Pegangan Kami | Hanya bila `kutipan` diisi |
| Acara | "Catat Tanggalnya · Rangkaian Acara": kartu kertas berselotip dengan tanggal di **matahari krayon** yang berputar pelan, bulan, judul, jam + zona, tempat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → kartunya hilang. **Hitung mundur** berbentuk 4 **balok huruf A-B-C-D** warna-warni |
| Menu Hari Ini | Daftar `jamuan` bertitik krayon (bila diisi) |
| Langkah Kecil {nama} · Galeri | Opsional: `cerita` sebagai lini masa pensil warna bernomor balok ("Cerita Sekolah"), `galeri` foto berbingkai ("Album Kenangan") |
| RSVP | "Datang, ya! · Konfirmasi Kehadiran" (nama tamu terisi otomatis) |
| Kado Wisuda | Rekening / alamat kado + tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Ucapan tamu di kartu kertas warna-warni bertulisan tangan |
| Penutup | Pelangi, awan, rumput & si kecil bertoga, "Terima Kasih!", "Terima kasih atas doa & dukungannya …", nama orang tua "beserta Ananda {nama}" |

Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Syukuran Wisuda · Rafa Arkana Putra**.

## Kolom Sheets (tab "Wisuda")
`template` = `AD052`
| Kolom tab Wisuda | Kolom data | Isi |
|---|---|---|
| `wisudawan_nama` | `anak_nama` | Nama lengkap si kecil |
| `wisudawan_panggilan` | `anak_panggilan` | Nama panggilan (kosong → kata pertama), tampil besar di sampul |
| `gelar` | `anak_gelar` | Untuk TK/SD biasanya **kosong** (nama tampil tanpa koma) |
| `jurusan`, `kampus` | `anak_jurusan`, `anak_kampus` | Kelas (mis. `TK B`, `Kelas 6`) & nama sekolah (kosong → chip-nya hilang) |
| `tahun_lulus` | `anak_angkatan` | Tahun lulus (kosong → tahun acara 1) |
| `prestasi` | `anak_keterangan` | mis. `Juara 1 Lomba Mewarnai` → stiker Bintang Prestasi (opsional) |
| `pesan` | `anak_arti` | Pesan / harapan orang tua (opsional) |
| `foto_wisudawan` | `anak_foto` / `foto_sampul` | Foto si kecil (opsional → gambar krayon anak bertoga) |
| `ayah_nama`, `ibu_nama` | `pria_nama`, `wanita_nama` | Opsional |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Syukuran Wisuda") |
| `acara2_*` | `resepsi_*` | Acara 2, opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `foto_keluarga` | `foto_berdua` | Opsional |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `2025\|Hari Pertama Sekolah\|…` per baris) |
| `rekening`, `alamat_kado` | sama | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Anak bertoga, toga, pelangi, awan, krayon, pensil, balok ABC, tas sekolah, bintang & matahari dibuat orisinal dengan SVG/CSS di
  `theme.js` / `theme.css`; tekstur krayon & garis tangan memakai filter SVG (`#wc-crayon`, `#wc-rough`), tekstur kertas memakai noise SVG.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** kertas krem `#fff8e8`, biru langit `#8ccbf0` / `#3f8fd2`, kuning mentega `#ffd966`, hijau rumput `#7cc56f` / `#4b9a45`,
merah `#ef5b4c`, oranye `#f7a541`, emas bintang `#ffc93c`, tinta cokelat `#4a3428`
**Font:** Baloo 2 (judul & teks, bulat ramah, 400–800), Patrick Hand (aksen tulisan tangan: label, pesan, ucapan)
