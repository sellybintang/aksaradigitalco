# Kolom Google Sheets

Data klien dipisah **per topik**, satu tab per topik, dengan nama kolom yang sesuai kebutuhan topiknya:

| Tab | Topik | Kode tema |
|---|---|---|
| **Klien** | Pernikahan | AD001–AD012, AD019–AD024 |
| **Syukuran** | Syukuran Rumah Baru | AD013–AD018 |
| **Aqiqah** | Aqiqah & Kelahiran | AD025–AD030 |
| **Khitanan** | Khitanan / Sunatan | AD031–AD036 |
| **Ulang Tahun** | Ulang Tahun Anak | AD037–AD042 |
| **Lamaran** | Lamaran / Tunangan | AD043–AD048 |
| **Wisuda** | Wisuda / Syukuran Kelulusan | AD049–AD054 |
| **Reuni** | Reuni / Halal Bihalal | AD055–AD060 |
| **Natal** | Perayaan Natal | AD061–AD067 |
| **Tujuh Bulanan** | Tujuh Bulanan / Baby Shower | AD068–AD073 |

Slug (alamat link) harus unik di semua tab. Website tidak perlu tahu tab mana: Apps Script mencari slug di semua tab
dan menerjemahkan kolomnya (`TOPIK[..].peta` di `apps-script/Code.gs`). Topik baru = tambah satu entri `TOPIK` + temanya di `TEMA`.

Tabel di bawah ini kolom tab **Klien** (Pernikahan); kolom tab Syukuran & Aqiqah ada di bagiannya masing-masing.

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

## Tab "Syukuran" — Syukuran Rumah Baru (AD013–AD018)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `keluarga-dimas`, `AD018 · Cetak Biru` |
| `bapak_nama`, `bapak_panggilan`, `bapak_foto` | Bapak / tuan rumah 1 (tampil "Bp. …") | `Dimas Prasetyo`, `Dimas` |
| `ibu_nama`, `ibu_panggilan`, `ibu_foto` | Ibu / tuan rumah 2 (boleh kosong) | `Laras Ayuningtyas`, `Laras` |
| `acara1_judul`, `acara1_mulai` … `acara1_maps` | acara utama | `Syukuran & Doa Bersama`, `2027-06-12 15:45` |
| `acara2_*` | acara kedua (opsional; kosongkan `acara2_mulai` bila tidak ada) | `Ramah Tamah & Makan Malam` |
| `zona_waktu` | WIB / WITA / WIT | |
| `kutipan`, `kutipan_sumber` | doa / ayat | `QS. Al-Mu'minun: 29` |
| `jamuan` | daftar hidangan, dipisah `|` | `Nasi Tumpeng|Sate Ayam|Es Buah` |
| `cerita_rumah` | perjalanan membangun rumah: `tahun|judul|isi` | `2025|Batu Pertama|…` |
| `galeri`, `foto_rumah`, `foto_keluarga` | opsional (tanpa foto rumah tetap tampil ilustrasi) | |
| `musik` | `rumah-baru` (bawaan) atau link sendiri | |

Tanpa amplop digital (di syukuran, tuan rumah yang menjamu tamu).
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

## Baris demo katalog (ad001 … ad030)

Demo per produk juga berupa baris di tab topiknya (Klien / Syukuran / Aqiqah): slug = kode SKU huruf kecil (`ad011`), template = SKU (`AD011`),
`aktif_sampai` = `2099-12-31`. Link demo: `…/aksaradigitalco/ad011`. Foto, musik, nama & ucapan contoh cukup diubah di Sheets.
RSVP di link demo tidak dicatat. Baris demo diisi sekali dengan fungsi `imporDemo()` di Apps Script
(sumber: `demo-data/sheet-demo.json`, dibuat dengan `node tools/sheet-demo.js`); fungsi ini hanya menambah slug yang belum ada.
Bila baris demo belum ada / Sheets gagal dimuat, website memakai data demo bawaan tema.

## Dropdown pilihan (pasangPilihan)

Jalankan `pasangPilihan()` sekali dari editor Apps Script (juga otomatis di `siapkanSheet()` dan `imporDemo()`). Hasilnya:

| Kolom | Pilihan | Wajib dari daftar? |
|---|---|---|
| `template` | hanya tema topik tab itu (daftar `tema_nikah`, `tema_syukuran`, `tema_aqiqah` di tab Pilihan) | ya |
| `status` | `aktif`, `draft` | ya |
| `zona_waktu` | `WIB`, `WITA`, `WIT` | ya |
| `tanpa_foto` (Klien) | `ya`, `tidak` | ya |
| `musik` | musik bawaan topik itu (`musik_nikah`, `musik_syukuran`, `musik_aqiqah`) | tidak — boleh tempel link Google Drive |
| `akad_judul`/`resepsi_judul` (Klien), `acara1_judul`/`acara2_judul` (Syukuran, Aqiqah) | judul acara topik itu (`judul_nikah`, …) | tidak — boleh ketik sendiri |
| `_paket` | Dengan Foto, Tanpa Foto, DEMO | tidak |

- Daftar pilihan ada di tab **Pilihan** dan boleh ditambah sendiri (mis. tema baru di kolom `tema_aqiqah`, musik baru) —
  dropdown langsung ikut. Tema baru tetap perlu didaftarkan juga di `config.js` → `sku`.
- Website hanya membaca kode tema (`AD011`), jadi label di belakang kode boleh berbeda.
- Musik cukup nama file di `assets/music/` tanpa `.mp3`.
- Kepala kolom (baris 1) diberi catatan format: arahkan kursor ke sel judul kolom untuk melihatnya.
- Kolom yang belum ada di sheet (mis. `zona_waktu`) otomatis ditambahkan di ujung kanan.

## Tab "Aqiqah" — Aqiqah & Kelahiran (AD025–AD030)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `aqiqah-arsyila`, `AD025 · Bulan Bintang` |
| `anak_nama`, `anak_panggilan` | nama si kecil | `Arsyila Naura Rahmani`, `Syila` |
| `anak_lahir` | tanggal & jam lahir (jam boleh kosong) | `2027-01-10 04:30` |
| `anak_keterangan` | opsional: anak ke-, berat & panjang. Kata *Putra/Putri* menentukan "Putra dari"/"Putri dari" | `Putri pertama · 3,2 kg · 49 cm` |
| `anak_arti` | opsional: arti / doa di balik nama | `Anak perempuan yang lembut dan penuh rahmat` |
| `foto_bayi` | opsional: foto si kecil (kosong → ilustrasi) | |
| `ayah_nama`, `ayah_panggilan`, `ayah_foto` | Ayah | `Fajar Ramadhan`, `Fajar` |
| `ibu_nama`, `ibu_panggilan`, `ibu_foto` | Ibu | `Nisa Rahmawati`, `Nisa` |
| `acara1_*` | acara utama (judul kosong → "Tasyakuran Aqiqah") | `Tasyakuran Aqiqah`, `2027-02-07 10:00` |
| `acara2_*` | acara kedua (opsional), mis. `Ramah Tamah` | |
| `zona_waktu`, `kutipan`, `kutipan_sumber` | doa untuk anak | `QS. Ibrahim: 40` |
| `jamuan` | opsional: daftar hidangan, dipisah `|` | `Gulai Kambing|Sate Kambing|Es Buah` |
| `cerita`, `galeri`, `foto_keluarga` | opsional | |
| `musik` | `aqiqah` (bawaan) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Kado untuk Si Kecil" | `BSI|7123456789|Fajar Ramadhan` |

## Tab "Khitanan" — Khitanan / Sunatan (AD031–AD036)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `khitan-raffa`, `AD031 · Jagoan Cilik` |
| `anak_nama`, `anak_panggilan` | nama si jagoan | `Muhammad Raffa Alfarizi`, `Raffa` |
| `anak_keterangan` | opsional: anak ke-, usia, kelas | `Putra kedua · 8 tahun` |
| `anak_arti` | opsional: arti / doa di balik nama | |
| `foto_anak` | opsional: foto si jagoan (kosong → ilustrasi) | |
| `ayah_*`, `ibu_*` | nama, panggilan, foto orang tua | `Hendra Saputra`, `Wulan Sari` |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Tasyakuran Khitanan`, `Ramah Tamah` |
| `zona_waktu`, `kutipan`, `kutipan_sumber` | doa / ayat | `QS. Al-Furqan: 74` |
| `jamuan`, `cerita`, `galeri`, `foto_keluarga` | opsional | |
| `musik` | musik bawaan (sementara `aqiqah`) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Kado untuk Si Jagoan" | |

## Tab "Ulang Tahun" — Ulang Tahun Anak (AD037–AD042)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `ultah-kayla`, `AD038 · Kastil Peri` |
| `anak_nama`, `anak_panggilan` | nama si kecil yang berulang tahun | `Kayla Putri Andini`, `Kayla` |
| `anak_usia` | ulang tahun ke berapa, angka saja (tampil besar) | `5` |
| `anak_keterangan`, `anak_arti` | opsional: anak ke- / kelas, harapan untuk si kecil | `Putri pertama` |
| `foto_anak` | opsional: foto si kecil (kosong → ilustrasi) | |
| `ayah_*`, `ibu_*` | nama, panggilan, foto orang tua | `Rendi Pratama`, `Andini Lestari` |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Pesta Ulang Tahun` |
| `zona_waktu`, `kutipan`, `kutipan_sumber` | opsional: doa / kata-kata | |
| `jamuan`, `cerita`, `galeri`, `foto_keluarga` | opsional | |
| `musik` | musik bawaan (sementara `aqiqah`) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Kado untuk Si Kecil" | |

## Tab "Lamaran" — Lamaran / Tunangan (AD043–AD048)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `lamaran-bima-salsa`, `AD043 · Cincin Kencana` |
| `pria_*`, `wanita_*` | nama, panggilan, orang tua, foto, IG (sama seperti pernikahan) | `Bima Arya Nugraha`, `Salsabila Putri` |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Lamaran`, `Ramah Tamah` |
| `zona_waktu`, `kutipan`, `kutipan_sumber` | opsional | |
| `cerita`, `galeri`, `foto_sampul`, `foto_berdua` | opsional | |
| `musik` | musik pernikahan bawaan atau link sendiri | `default-wedding` |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Tanda Kasih" | |

## Tab "Wisuda" — Wisuda / Syukuran Kelulusan (AD049–AD054)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `wisuda-nadia`, `AD049 · Toga Emas` |
| `wisudawan_nama`, `wisudawan_panggilan` | nama wisudawan/wisudawati | `Nadia Putri Maharani`, `Nadia` |
| `gelar`, `jurusan`, `kampus`, `tahun_lulus` | gelar, prodi, kampus/sekolah, tahun | `S.Kom.`, `Teknik Informatika` |
| `prestasi`, `pesan` | opsional: Cum Laude / IPK, ucapan terima kasih | `Cum Laude` |
| `foto_wisudawan` | opsional: foto wisuda (kosong → ilustrasi) | |
| `ayah_nama`, `ibu_nama` | opsional: orang tua | `Budi Santoso` |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Syukuran Wisuda` |
| `zona_waktu`, `kutipan`, `jamuan`, `cerita`, `galeri`, `foto_keluarga` | opsional | |
| `musik` | musik bawaan (sementara) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Kado Wisuda" | |

## Tab "Reuni" — Reuni / Halal Bihalal (AD055–AD060)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `reuni-smaga-2007`, `AD055 · Kenangan Sekolah` |
| `penyelenggara`, `nama_singkat` | nama sekolah / angkatan / keluarga besar / kantor | `Alumni SMA Negeri 3 Semarang`, `Smaga` |
| `angkatan` | angkatan / tahun, mis. lulusan 2007 atau 1448 H | `Angkatan 2007` |
| `tema_acara` | tagline acara (opsional) | `20 Tahun Bersua Kembali` |
| `sambutan` | opsional: kata sambutan panitia | |
| `ketua_panitia`, `narahubung` | opsional: ketua & kontak panitia | `Rina · 0812-3456-7890` |
| `dress_code` | opsional | `Batik / putih abu-abu` |
| `foto_bersama` | opsional: foto angkatan / keluarga (kosong → ilustrasi) | |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Reuni Akbar` |
| `zona_waktu`, `kutipan`, `jamuan`, `cerita`, `galeri` | opsional (cerita = kenangan: tahun\|judul\|cerita) | |
| `musik` | musik bawaan (sementara) atau link sendiri | |
| `rekening` | opsional: tampil sebagai "Iuran / Donasi" | |

## Memindahkan baris lama

Baris syukuran yang dulu ditulis di tab Klien (format lama: `pria_*` = Bapak, `akad_*` = acara 1) tetap bisa dibuka.
Untuk merapikannya, jalankan fungsi `pindahkanKeTabTopik()` sekali: baris AD013–AD030 di tab Klien dipindah ke tab
topiknya dengan nama kolom yang sesuai.

## Tab "Natal" — Perayaan Natal (AD061–AD067)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `natal-simanjuntak-2027`, `AD061 · Malam Kudus` |
| `penyelenggara`, `nama_singkat` | keluarga besar / gereja / komisi / kantor | `Keluarga Besar Simanjuntak`, `Simanjuntak` |
| `tahun_natal` | tahun / tajuk | `Natal 2027` |
| `tema_natal`, `subtema` | tema & sub-tema Natal (opsional) | `Damai di Bumi` |
| `pengkhotbah` | opsional: Pelayan Firman | `Pdt. Yohanes Tambunan, M.Th.` |
| `susunan_acara` | opsional: susunan ibadah, satu baris per acara `jam\|acara` | `18.00\|Prosesi Lilin` |
| `sambutan` | opsional: kata sambutan panitia / gembala | |
| `ketua_panitia`, `narahubung` | opsional: ketua & kontak panitia | `Maria · 0812-3456-7890` |
| `dress_code` | opsional | `Merah & putih` |
| `foto_bersama` | opsional: foto keluarga / jemaat (kosong → ilustrasi) | |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Ibadah Natal`, `Ramah Tamah` |
| `ayat`, `ayat_sumber` | opsional: ayat Alkitab | `Lukas 2:14` |
| `zona_waktu`, `jamuan`, `cerita`, `galeri` | opsional | |
| `musik` | musik bawaan (sementara) atau link sendiri | |
| `rekening` | opsional: tampil sebagai "Persembahan / Donasi" | |

## Tab "Tujuh Bulanan" — Tujuh Bulanan / Baby Shower (AD068–AD073)

| Kolom | Isi | Contoh |
|---|---|---|
| `slug`, `template`, `status`, `aktif_sampai` | sama seperti pernikahan | `tujuhbulan-fajar-nisa`, `AD068 · Mitoni Kencana` |
| `ayah_*`, `ibu_*` | calon ayah & ibu (nama, panggilan, `_ortu` orang tua & foto opsional) | `Fajar Ramadhan`, `Nisa Rahmawati` |
| `usia_kandungan` | opsional | `7 bulan` |
| `perkiraan_lahir` | opsional | `Insyaallah Maret 2028` |
| `kehamilan` | opsional | `Kehamilan pertama` |
| `panggilan_bayi` | opsional: panggilan si kecil | `Dedek Bayi` |
| `harapan` | opsional: doa / harapan orang tua | |
| `foto_berdua` | opsional: foto calon ayah & ibu (kosong → ilustrasi) | |
| `dress_code`, `narahubung` | opsional | `Pastel`, `Rina · 0812-3456-7890` |
| `acara1_*`, `acara2_*` | acara utama & kedua (opsional) | `Pengajian Tujuh Bulanan`, `Siraman` |
| `kutipan`, `kutipan_sumber` | opsional: doa / ayat | `QS. Al-A'raf: 189` |
| `susunan_acara` | opsional: rangkaian acara, satu baris per acara `jam\|acara` | `09.00\|Pembacaan QS. Maryam` |
| `zona_waktu`, `jamuan`, `cerita`, `galeri` | opsional | |
| `musik` | musik bawaan (sementara) atau link sendiri | |
| `rekening`, `alamat_kado` | opsional: tampil sebagai "Kado untuk Si Kecil" | |
