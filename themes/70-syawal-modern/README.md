# 70 — Syawal Modern (Halal Bihalal kantor / komunitas)

**Konsep:** halal bihalal yang **modern minimal, ramah korporat tapi tetap hangat** untuk kantor, perusahaan, instansi
maupun komunitas. Banyak ruang putih, latar **putih gading & pasir** berkisi bintang delapan sangat samar, **teal tua**
sebagai warna utama dan **koral / peach** sebagai aksen. Ilustrasi berupa **garis tipis geometris satu goresan**:
bintang delapan, gerbang lengkung runcing, bulan sabit & matahari peach. Sengaja berbeda dari Ketupat Syawal (ketupat,
janur, krem-hijau pandan) dan dari tema Islami gelap hijau-emas.
**SKU:** AD058 · **Demo:** `/demo-syawal-modern?to=Nama+Tamu` · contoh link klien: `/halalbihalal-arunika`
**Salam:** Assalamu'alaikum, "Taqabbalallahu minna wa minkum", "Selamat Idulfitri {tahun}", "Mohon Maaf Lahir & Batin", Wassalamu'alaikum.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Bingkai garis tipis bersudut koral, bintang delapan raksasa berputar sangat pelan, label "Halal Bihalal · {tahun}", **gerbang lengkung garis** dengan matahari peach & bulan sabit (atau foto berbingkai lengkung bila `foto_sampul`/`anak_foto` diisi), "*Selamat Idulfitri*", nama pendek besar (`anak_panggilan`), nama lengkap (`anak_nama`), **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan →** |
| Buka | Isi sampul memudar → **garis tipis menggambar bintang delapan** (plus lingkaran koral) → bintang **berputar setengah putaran** → bentuknya **berubah (morph 16 titik, SMIL) menjadi gerbang lengkung**, garis lantai tergambar → **dua daun pintu teal membuka** memancarkan cahaya peach bersinar → "Halal Bihalal · {tahun}", **"Selamat Idulfitri"** & nama penyelenggara naik → undangan muncul (±4,8 detik; langkah dirantai lewat `animationend`) |
| 1. Tentang | Assalamu'alaikum, "تقبل الله منا ومنكم" + transliterasi, kalimat undangan, **kartu penyelenggara** berpuncak lengkung (ilustrasi / foto, "Penyelenggara · {tahun}", nama instansi, tagline `anak_keterangan`, **Ketua Panitia** `pria_nama`), **Sambutan Panitia** (`anak_arti`, bergaris koral + nama ketua) — semua opsional hilang rapi bila kosong |
| Potret Bersama | Hanya bila `foto_berdua` diisi |
| Pesan Silaturahmi | Kutipan — hanya bila `kutipan` diisi |
| Rundown Acara | **Kartu agenda**: kepala teal dengan tanggal besar + hari, lalu baris sesi (kolom jam mulai–selesai + zona, "Sesi 01/02", judul, tempat & alamat, **Lihat Lokasi** & **Simpan**). Sesi berikutnya di lokasi sama → "Di lokasi yang sama"; beda hari → tanggalnya ditampilkan. Acara 2 kosong → barisnya hilang |
| Menuju Hari Silaturahmi | Latar teal: **angka besar tipis** Hari/Jam/Menit/Detik bersekat garis, **Dress Code** & **Narahubung** (nama + nomor + tombol **Chat** WhatsApp otomatis dari nomor) |
| Hidangan Silaturahmi | `jamuan` sebagai daftar menu bernomor (bila diisi) |
| Jejak Langkah {nama} | `cerita` sebagai lini masa tahun besar serif (bila diisi) · Galeri (bila `galeri` diisi) |
| RSVP | Form ramping bergaris bawah + kontrol segmen Hadir / Tidak Hadir / Ragu (nama tamu terisi otomatis) |
| Donasi & Santunan | Kartu rekening teal bermotif bintang + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan dengan inisial pengirim |
| Penutup | Gerbang garis, "Selamat Idulfitri {tahun}", **Mohon Maaf Lahir & Batin**, Taqabbalallahu minna wa minkum, Wassalamu'alaikum, nama instansi + ketua panitia |

Menu bawah: **Tentang · Acara · RSVP · Santunan · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Halal Bihalal · PT Arunika Teknologi Nusantara**.

## Kolom data
`template` = `AD058`
| Kolom data | Isi |
|---|---|
| `anak_nama` | Instansi / komunitas penyelenggara, mis. `PT Arunika Teknologi Nusantara`, `Komunitas Lari Senja` |
| `anak_panggilan` | Nama pendek, tampil besar di sampul (kosong → kata pertama `anak_nama`) |
| `anak_angkatan` | Tahun, mis. `1448 H` |
| `anak_keterangan` | Tema / tagline (opsional) |
| `anak_arti` | Sambutan panitia (opsional) |
| `pria_nama` | Ketua panitia (opsional) |
| `narahubung` | `Nama · 0821-…` (opsional; nomor → tombol WhatsApp) |
| `dress_code` | Opsional |
| `foto_sampul` / `anak_foto` | Foto bersama (opsional → ilustrasi garis) |
| `akad_*` | Acara 1 (judul kosong → "Halal Bihalal") |
| `resepsi_*` | Acara 2 opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri`, `foto_berdua` | Opsional (`cerita`: `2014\|Judul\|Teks` per baris) |
| `rekening`, `alamat_kado` | Opsional → bagian Donasi & Santunan, `Bank\|Nomor\|Atas Nama` per baris |
Kosongkan: `anak_gelar`, `anak_jurusan`, `anak_kampus`, `anak_lahir`, `anak_usia`, `wanita_nama`.

## Aset
- Bintang delapan, gerbang lengkung, bulan sabit & kisi latar digambar orisinal dengan SVG/CSS di `theme.js` / `theme.css`
  (bintang & gerbang dibangun dari 16 ruas kubik yang sama sehingga bisa di-morph).
- Musik bawaan sementara: `assets/music/rumah-baru.mp3`.

**Warna:** teal `#0f4c5c` (tua `#0a3843`, muda `#2f7a88`), koral `#ec7f61` / `#d1603f`, peach `#f6c4a8` / `#fdeee4`, pasir `#f4eee4`, putih `#fffdf9`, tinta `#17343c`
**Font:** Plus Jakarta Sans (judul & teks, sans geometris), Instrument Serif (aksen miring), Amiri (salam Arab singkat)
