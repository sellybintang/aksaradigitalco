# 41 — Balon Udara (Aqiqah & Kelahiran)

**Konsep:** ceria, bersih & modern untuk anak. Langit siang biru muda, awan putih menggembung, balon udara bergaris
(biru lembut, mustard, koral) dan burung kertas kecil. Nama si kecil tergantung sebagai **spanduk dari keranjang balon**.
Cenderung untuk bayi laki-laki tetapi tetap netral untuk bayi perempuan.
**SKU:** AD029 · **Demo:** `/demo-balon-udara?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran aqiqah, syukuran kelahiran, walimatul aqiqah.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Tasyakuran **Aqiqah**", awan & burung kertas, dua balon kecil, **balon utama dengan spanduk nama si kecil** (foto bayi tampil bulat di balon bila ada), kotak **Kepada Yth.** nama tamu (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal, tombol **Buka Undangan** |
| Buka | Balon utama naik menjauh membawa spanduk, awan menyingkir ke kiri-kanan, hamparan awan turun, langit terang → langsung ke halaman 1 |
| 1. Si Kecil | Bismillah, salam, "Telah Lahir Buah Hati Kami", kartu bayi: foto bulat (atau ilustrasi balon berinisial), nama, panggilan, tanggal & jam lahir, keterangan, **arti nama** |
| 2. Ayah & Ibu | "Putra/Putri dari" (dibaca dari `anak_keterangan`), foto keluarga (opsional), kartu Bapak & Ibu (inisial bila tanpa foto) |
| 3. Doa | Doa untuk si kecil dari kolom `kutipan` (tampil bila diisi), di langit biru bertepi awan |
| 4. Acara | Kartu acara dengan balon kecil, tanggal besar, jam, alamat, tombol Denah Lokasi & Simpan Tanggal, **hitung mundur berbentuk balon** |
| Jamuan | Daftar hidangan aqiqah (bila kolom `jamuan` diisi) |
| Cerita · Galeri | Opsional (cerita = jalur terbang putus-putus) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Amplop digital + alamat kado dengan tombol Salin (hanya bila `rekening` / `alamat_kado` diisi) |
| Doa Tamu | Daftar ucapan |
| Penutup | Gugus tiga balon & awan, kalimat penutup, nama Bapak & Ibu |

Menu bawah: **Si Kecil · Acara · RSVP · Hadiah · Doa · Musik** (tombol min. 58×50 px), langsung tampil di halaman pertama.

## Kolom Sheets
`template` = `AD029`

| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil (nama panjang aman, otomatis turun baris) |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama) |
| `anak_lahir` | Tanggal lahir `2027-01-10 04:30` (jam boleh kosong) |
| `anak_keterangan` | Mis. `Putra pertama · 3,2 kg · 49 cm` (kata "Putra/Putri" menentukan sebutan "Putra/Putri dari") |
| `anak_arti` | Arti nama |
| `anak_foto` / `foto_sampul` | Foto bayi (opsional; kosong → ilustrasi balon) |
| `pria_*` | Ayah (nama, panggilan, foto, ig, ortu) |
| `wanita_*` | Ibu |
| `foto_berdua` | Foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Aqiqah") |
| `resepsi_*` | Acara kedua opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa untuk si kecil, mis. QS. Al-Furqan: 74 |
| `cerita`, `galeri`, `jamuan` | Opsional |
| `rekening`, `alamat_kado` | Opsional → bagian "Kado untuk Si Kecil" |

## Aset
- Balon udara, awan, burung kertas & ilustrasi bayi dibuat langsung dengan SVG/CSS orisinal di `theme.js` / `theme.css` (tanpa gambar luar).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** biru langit `#cfe9f9` / `#eaf6fd`, biru balon `#7cbbe8`, biru tua `#3577b8`, tinta `#21426a`, mustard `#f2b63c`, koral `#f08470`
**Font:** Baloo 2 (judul & nama), Nunito (teks)
