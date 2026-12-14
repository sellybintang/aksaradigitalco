# 76 — Natal Nusantara (Perayaan Natal)

**Konsep:** undangan ibadah & perayaan Natal bernuansa **adat Nusantara** yang anggun sekaligus meriah, cocok untuk
Natal keluarga besar, perkumpulan marga / kampung, maupun jemaat. Palet **merah marun, hitam, emas hangat & krem**.
Motif pusat: **gereja kampung putih bermenara lonceng** di antara bukit & **sawah berundak**, **rumah panggung beratap
pelana melengkung** di kejauhan, pohon & kelapa, di bawah **Bintang Natal emas bercincin** yang berkas cahayanya jatuh
ke gereja. Pendukung: **pita tenun** bergaris dengan deretan **belah ketupat** (terinspirasi umum dari tenun ikat / ulos —
pola orisinal, bukan salinan motif adat tertentu), **gigi segitiga emas**, **rumbai** tepi kain, watermark belah ketupat
bertingkat, sel hitung mundur berbentuk belah ketupat. Tanpa logo, merek, atau nama gereja asli.
**SKU:** AD064 · **Demo:** `/demo-natal-nusantara?to=Nama+Tamu` · contoh link klien: `/natal-todingpasang`
**Salam:** "Selamat Natal", "Salam damai Natal", "Imanuel, Allah beserta kita", "Tuhan Yesus memberkati"
(salam daerah seperti "Salama'" / "Horas" cukup ditulis klien di sambutan / ucapan; teks tema tetap bahasa Indonesia).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Pita tenun dengan gigi segitiga di atas & bawah layar, "Ibadah & Perayaan Natal ◆ {tahun}", **pemandangan gereja kampung di bawah bintang**, "*Selamat Natal*" (huruf sambung), nama singkat besar (`anak_panggilan`), penyelenggara huruf kapital (`anak_nama`), tema Natal (`anak_keterangan`), **kartu krem bertepi tenun "Kepada Yth. {tamu} beserta keluarga terkasih"** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **16 benang lungsin** (marun / hitam / emas) **turun satu per satu** dari atas → **11 benang pakan** bermotif (deretan belah ketupat, garis emas, garis rapat) **menyilang bergantian dari kiri & kanan** sampai terbentuk selembar **kain tenun** → **medali belah ketupat** muncul di tengah kain → **kain terbelah** ke kiri & kanan seperti tirai → **gereja kampung** tersingkap, bintang-bintang menyala, **Bintang Natal membesar & berkas cahayanya memancar**, jendela gereja & rumah panggung menyala keemasan → **"Selamat Natal" + penyelenggara + tema** muncul → undangan terbuka (±6 detik) |
| 1. Keluarga | "Salam damai Natal", ajakan untuk Bapak/Ibu/Saudara/i; **kartu marun berkepala pita tenun & berumbai**: foto keluarga berbingkai lengkung (`foto_sampul`/`anak_foto`) atau medali lengkung berisi gereja kampung, penyelenggara, lencana "Natal 2027", tema Natal + **subtema** (`subtema`), Ketua Panitia, **Pelayan Firman** (`pengkhotbah`) & Narahubung (hanya bila diisi); **Kata Sambutan** di kertas krem bertepi tenun di sisi kiri, ikon lonceng (`anak_arti`) |
| Terang yang Bercahaya | Ayat Alkitab dalam bingkai emas dengan medali belah ketupat berbintang — hanya bila `kutipan` diisi |
| Acara | Tiap acara = **kartu krem dengan kepala pita tenun** (label Acara Utama / Acara Kedua), tanggal di **belah ketupat marun**, jam + zona waktu, tempat, **Pelayan Firman** di kartu acara utama (bila `pengkhotbah` diisi), **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → kartu hilang. Kartu **Dress Code & Narahubung** + **Chat Narahubung** (WhatsApp). **Hitung mundur dalam 4 belah ketupat tenun** diapit dua pita tenun, "Menanti Hari Natal" |
| Susunan Acara | `susunan_acara` sebagai daftar tata ibadah: jam, belah ketupat emas di garis benang tenun, nama acara — hanya bila diisi (jam boleh kosong) |
| Hidangan Kasih | `jamuan` dalam kartu krem (bila diisi) |
| Cerita Natal Kami | `cerita` sebagai garis waktu benang tenun dengan titik belah ketupat (bila diisi) |
| Galeri | Opsional (`galeri`), foto pertama melengkung |
| RSVP | **"Hadir dalam Sukacita"**: kartu berkepala pita tenun, nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah yang hadir (1–10), salam & doa Natal |
| Persembahan / Donasi | Rekening + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | "Ucapan Natal": kartu krem berpinggir marun, ikon belah ketupat |
| Penutup | Pita tenun, gereja kampung di bawah bintang, "Selamat Natal", ajakan penutup, "Tuhan Yesus memberkati", penyelenggara, tema + subtema, tahun · ketua panitia |

Menu bawah: **Keluarga · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Keluarga Besar Toding Pasang**.

## Kolom Sheets (tab "Natal")
`template` = `AD064`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Keluarga Besar Toding Pasang`, `Punguan Marga Simanjuntak`, `Jemaat …` |
| `nama_singkat` | `anak_panggilan` | tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (kosong → "Natal {tahun acara 1}") |
| `tema_natal` | `anak_keterangan` | opsional, mis. `Terang bagi Bangsa-Bangsa` |
| `subtema` | `subtema` | opsional, tampil di bawah tema |
| `sambutan` | `anak_arti` | Kata sambutan panitia / gembala (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `pengkhotbah` | `pengkhotbah` | Opsional → "Pelayan Firman" di kartu keluarga & kartu acara utama |
| `narahubung` | `narahubung` | mis. `Ibu Martha · 0812-4271-2527` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional, mis. kain tenun / batik |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi gereja kampung |
| `acara1_*` | `akad_*` | Acara utama (judul kosong → "Ibadah Natal") |
| `acara2_*` | `resepsi_*` | Opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `susunan_acara` | `susunan_acara` | Opsional, `jam\|acara` per baris → Susunan Acara |
| `ayat`, `ayat_sumber` | `kutipan`, `kutipan_sumber` | Opsional, mis. Yohanes 1:5 (TB) |
| `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `1975\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → Persembahan / Donasi |

## Aset
- Gereja kampung, bintang, bukit, sawah berundak, rumah panggung, pohon, pita tenun, belah ketupat, gigi segitiga, rumbai & alat tenun animasi dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (pola tenun memakai SVG data-URI di variabel CSS).
- Musik bawaan: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** hitam `#12070a`, marun `#6e1423`, marun tua `#3d0a14`, marun terang `#8f2133`, emas `#d4a24c`, emas muda `#f0cf86`, emas tua `#a2742a`, krem `#f6ecd8`, tinta `#2a0e12`
**Font:** Prata (judul serif), Marcellus SC (label kapital), Parisienne ("Selamat Natal" huruf sambung), Mulish (teks)
