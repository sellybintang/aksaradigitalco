# Kolom Google Sheets (sheet "Klien")

Baris 1 berisi nama kolom persis seperti di bawah. Satu baris = satu klien.
Format kolom tanggal sebagai **Teks biasa** (Format → Angka → Teks biasa).

| Kolom | Contoh | Keterangan |
|---|---|---|
| `slug` | `raka-nadia` | Alamat undangan: `domainanda.com/raka-nadia`. Huruf kecil, pakai tanda `-`, tanpa spasi |
| `template` | `AD002` | Kode SKU tema = kode variasi di Shopee. **Pernikahan:** AD001 Analog Story · AD002 Boarding Pass · AD003 Cinema Premiere · AD004 Japandi · AD005 Café Menu · AD006 Arabesque · AD007 Celestial · AD008 Nusantara · AD009 Prambanan · AD010 Taman Istana · AD011 Lembah Wisteria · AD012 Danau Kembang Api · AD019 Kebun Teh · AD020 Pesisir Senja · AD021 Surat Kerajaan · AD022 Batik Modern · AD023 Polaroid Scrapbook · AD024 Minimalis Monokrom. **Syukuran Rumah Baru:** AD013 Rumah Baru · AD014 Rumah Hangat · AD015 Cahaya Rumah · AD016 Kunci Rumah · AD017 Griya Anyar · AD018 Cetak Biru (arti kolom lihat bagian *Syukuran Rumah Baru* di bawah). Nama folder (`01-boarding-pass`) juga masih bisa. |
| `status` | `aktif` / `draft` | `draft` = belum bisa dibuka (untuk dicek dulu) |
| `aktif_sampai` | `2027-05-14` | Setelah tanggal ini undangan otomatis berakhir |
| `pria_nama`, `wanita_nama` | `Raka Pradipta, S.T.` | Nama lengkap + gelar |
| `pria_panggilan`, `wanita_panggilan` | `Raka` | Nama panggilan |
| `pria_ortu`, `wanita_ortu` | `Bapak Hendra & Ibu Sari` | |
| `pria_foto`, `wanita_foto` | URL gambar | Kosongkan bila tanpa foto |
| `pria_ig`, `wanita_ig` | `raka.contoh` | Opsional |
| `akad_judul` | `Akad Nikah` / `Pemberkatan` | Opsional, default "Akad Nikah" |
| `akad_mulai`, `akad_selesai` | `2027-02-14 08:00` | |
| `akad_tempat`, `akad_alamat` | | |
| `akad_maps` | link Google Maps | Opsional; kalau kosong tombol "Lihat Peta" di kartu acara disembunyikan (bagian peta tema Taman Istana & Lembah Wisteria tetap memakai alamat) |
| `resepsi_*` | sama seperti akad | Kosongkan `resepsi_mulai` bila tidak ada resepsi |
| `kutipan`, `kutipan_sumber` | ayat / kutipan | Opsional |
| `cerita` | `2019\|Judul\|Isi cerita` | Satu momen per baris (Alt+Enter di sel) |
| `galeri` | URL, URL, URL | Pisahkan dengan koma atau baris baru |
| `foto_sampul` | URL | Foto utama |
| `foto_berdua` | URL | Foto pasangan di bagian pembuka (opsional, dipakai sebagian tema) |
| `kredit_foto` | `@namafotografer` | Kredit fotografer di footer (opsional) |
| `zona_waktu` | `WIB` / `WITA` / `WIT` | Label jam acara & zona tombol "Simpan ke Kalender". Kosong = WIB. Kolom boleh diletakkan di mana saja (dibaca dari nama kolom) |
| `jamuan` | `Nasi Tumpeng\|Sate Ayam\|Es Buah` | Opsional, daftar hidangan (pisahkan dengan `\|` atau baris baru). Dipakai tema syukuran (AD013) |
| `tanpa_foto` | `ya` / kosong | Versi tanpa foto: foto diganti ilustrasi beranimasi (tema Nusantara: wayang). Otomatis aktif juga bila tidak ada foto sama sekali |
| `musik` | URL file .mp3 / link Google Drive / `/assets/music/nama.mp3` | Opsional. Kosong = lagu bawaan tema (`themes/<tema>/meta.json` → `musik`, cadangan `config.js` → `musikDefault` = `default-wedding`). Isi `-` atau `tidak` untuk tanpa musik |
| `rekening` | `BCA\|1234567890\|Raka Pradipta` | Satu rekening per baris |
| `alamat_kado` | alamat lengkap | Opsional |

| `_no_pesanan`, `_kontak`, `_paket`, `_catatan` | bebas | **Catatan admin, privat.** Semua kolom berawalan `_` tidak pernah dikirim ke website |

Sheet **"Klien"** dan **"Ucapan"** dibuat otomatis dengan fungsi `siapkanSheet()` — lihat `docs/panduan-google-sheets.md`.

## Syukuran Rumah Baru (AD013–AD018): arti kolom

Tema syukuran memakai kolom yang sama dengan pernikahan, hanya artinya berbeda. Arahkan kursor ke judul kolom
di Sheets untuk melihat catatan ini juga.

| Kolom | Isi untuk syukuran | Contoh |
|---|---|---|
| `template` | AD013 … AD018 (sesuai variasi yang dibeli) | `AD018 · Syukuran · Cetak Biru` |
| `pria_nama`, `pria_panggilan` | Bapak / tuan rumah 1 (tampil "Bp. …") | `Dimas Prasetyo`, `Dimas` |
| `wanita_nama`, `wanita_panggilan` | Ibu / tuan rumah 2 (boleh kosong bila tuan rumah 1 orang) | `Laras Ayuningtyas`, `Laras` |
| `pria_ortu`, `wanita_ortu`, `*_ig` | kosongkan | |
| `akad_judul`, `akad_mulai` … `akad_maps` | acara utama | `Syukuran & Doa Bersama`, `2027-06-12 15:45` |
| `resepsi_*` | acara kedua (opsional; kosongkan `resepsi_mulai` bila tidak ada) | `Ramah Tamah & Makan Malam` |
| `foto_sampul` | foto rumah (opsional: tanpa foto tetap tampil ilustrasi) | |
| `foto_berdua` | foto keluarga (opsional) | |
| `jamuan` | daftar hidangan, dipisah `|` | `Nasi Tumpeng|Sate Ayam|Es Buah` |
| `cerita` | perjalanan membangun rumah: `tahun|judul|isi` | `2025|Batu Pertama|…` |
| `kutipan` | doa / ayat | `QS. Al-Mu'minun: 29` |
| `musik` | `rumah-baru` (bawaan) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional, sama seperti pernikahan | |

Jam acara otomatis diberi keterangan waktu salat (mis. 15:45 → *Ba'da Ashar*) di tema yang mendukung.

## Tampilan undangan

Semua undangan & demo tampil **per halaman (slide) yang berjalan otomatis**: ±3 detik per halaman
(`config.js` → `slideDetik`), halaman yang lebih panjang dari layar digulir pelan, dan otomatisnya berjeda
saat tamu berinteraksi. Pindah halaman: ketuk kanan/kiri layar, geser, panah ‹ ›, atau menu bawah
(warna mengikuti tema). Tidak ada kolom pengaturan tampilan. Alat katalog memakai `?shot=` (foto) dan
`?rekam=1` (video) untuk mendapat halaman utuh.

## Foto & musik dari Google Drive

Kolom foto (`pria_foto`, `wanita_foto`, `foto_sampul`, `foto_berdua`, `galeri`) dan `musik` boleh diisi **link share Google Drive**
(klik kanan file → Bagikan → Akses umum: *Siapa saja yang memiliki link* → Salin link). Website mengubahnya otomatis
menjadi gambar/audio. Link langsung lain (Cloudinary, dll.) dan alamat pendek file di situs (`/assets/music/cipaa.mp3`,
`/demo-data/img-private/bp-01.jpg`) juga bisa.

## Baris demo katalog (ad001 … ad018)

Demo per produk juga berupa baris di sheet Klien: slug = kode SKU huruf kecil (`ad011`), template = SKU (`AD011`),
`aktif_sampai` = `2099-12-31`. Link demo: `…/aksaradigitalco/ad011`. Foto, musik, nama & ucapan contoh cukup diubah di Sheets.
RSVP di link demo tidak dicatat. Baris demo diisi sekali dengan fungsi `imporDemo()` di Apps Script
(sumber: `demo-data/sheet-demo.json`, dibuat dengan `node tools/sheet-demo.js`); fungsi ini hanya menambah slug yang belum ada.
Bila baris demo belum ada / Sheets gagal dimuat, website memakai data demo bawaan tema.

## Dropdown pilihan (pasangPilihan)

Jalankan `pasangPilihan()` sekali dari editor Apps Script (juga otomatis di `siapkanSheet()` dan `imporDemo()`). Hasilnya:

| Kolom Klien | Pilihan | Wajib dari daftar? |
|---|---|---|
| `template` | `AD001 · Analog Story` … `AD012 · Danau Kembang Api`, `AD013 · Syukuran · Rumah Baru` … `AD018 · Syukuran · Cetak Biru`, `AD019 · Kebun Teh` … `AD024 · Minimalis Monokrom` | ya |
| `status` | `aktif`, `draft` | ya |
| `zona_waktu` | `WIB`, `WITA`, `WIT` | ya |
| `tanpa_foto` | `ya`, `tidak` | ya |
| `musik` | nama musik bawaan (`cipaa`, `srie-wedding`, …) | tidak — boleh tempel link Google Drive |
| `akad_judul`, `resepsi_judul` | Akad Nikah, Pemberkatan Nikah, Resepsi Pernikahan, Ngunduh Mantu, …, Syukuran & Doa Bersama, Pengajian, Ramah Tamah, Open House | tidak — boleh ketik sendiri |
| `_paket` | Dengan Foto, Tanpa Foto, DEMO | tidak |

- Daftar pilihan ada di tab **Pilihan** dan boleh ditambah sendiri (mis. tema baru `AD012 · Nama Tema`, musik baru) —
  dropdown langsung ikut. Tema baru tetap perlu didaftarkan juga di `config.js` → `sku`.
- Website hanya membaca kode tema (`AD011`), jadi label di belakang kode boleh berbeda.
- Musik cukup nama file di `assets/music/` tanpa `.mp3`.
- Kepala kolom (baris 1) diberi catatan format: arahkan kursor ke sel judul kolom untuk melihatnya.
- Kolom yang belum ada di sheet (mis. `zona_waktu`) otomatis ditambahkan di ujung kanan.
