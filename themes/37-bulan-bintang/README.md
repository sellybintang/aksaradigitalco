# 37 — Bulan Bintang (Aqiqah)

**Konsep:** tenang, lembut & penuh doa seperti lagu nina bobo. Langit malam biru nila pekat dengan emas lembut dan
lavender pucat; si kecil terlelap berselimut di **ayunan bulan sabit** yang digantung pada bintang, bintang-bintang kecil
menjuntai di bawahnya, awan lembut & bintang berkelip. Netral untuk bayi laki-laki maupun perempuan.
**SKU:** AD025 · **Demo:** `/demo-bulan-bintang?to=Nama+Tamu`
**Paling cocok untuk:** aqiqah, tasyakuran kelahiran, syukuran bayi / selapanan.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Tasyakuran **Aqiqah**", ilustrasi ayunan bulan sabit (atau foto si kecil dalam lingkaran bulan purnama bila `foto_sampul` diisi), **nama panggilan si kecil** besar + nama lengkap, kartu **Kepada Yth.** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Ayunan bulan berayun, bintang di langit menyala satu per satu, awan tersibak ke kiri-kanan, lalu naik ke langit menuju halaman 1 |
| 1. Telah Lahir | Bismillah, salam, kalimat pembuka ("putri/putra kami" otomatis dari `anak_keterangan`), kartu lengkung berisi ilustrasi/foto, nama lengkap, panggilan, tanggal & jam lahir ("Pukul 04.30 WIB", jam boleh kosong), keterangan, **Arti Nama** |
| 2. Ayah & Bunda | "Putri dari / Putra dari / Buah Hati dari", foto keluarga lengkung (opsional), kartu Bapak & Ibu (inisial bila tanpa foto). Tidak tampil bila nama orang tua kosong |
| 3. Doa untuk Si Kecil | Halaman terang lavender, doa dalam kartu (tampil bila kolom `kutipan` diisi) |
| 4. Acara | Kartu acara, tanggal besar, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar hidangan berbintang (bila kolom `jamuan` diisi) |
| Kisah · Galeri | Opsional ("Kisah Menantimu" & galeri berbingkai lengkung) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Doa Tamu | Daftar ucapan |
| Penutup | Ilustrasi ayunan bulan, kalimat penutup, salam, nama Bapak & Ibu "beserta Ananda …" |

Menu bawah: **Si Kecil · Acara · RSVP · Hadiah · Doa · Musik** (tombol min. 58×50 px), langsung tampil di halaman pertama.

## Kolom Sheets
`template` = `AD025`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_lahir` | Tanggal & jam lahir, mis. `2027-01-10 04:30` (jam boleh kosong) |
| `anak_keterangan` | mis. `Putri pertama · 3,2 kg · 49 cm` (kata "Putri"/"Putra" dipakai untuk kalimat pembuka) |
| `anak_arti` | Arti nama |
| `anak_foto` | Foto si kecil di kartu "Telah Lahir" (opsional, kosong → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu (boleh kosong) |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Aqiqah") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa untuk si kecil, mis. QS. Ibrahim: 40 |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Ayunan bulan sabit, bayi berselimut, bintang, awan & ikon dibuat orisinal langsung dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** nila malam `#121942`, biru tua `#0b1030`, indigo `#1d2558`, emas lembut `#f2d08a`, lavender pucat `#ebe7fb`, krem `#fdf8ec`
**Font:** Cormorant Garamond (judul & nama), Quicksand (teks), Amiri (Bismillah)
