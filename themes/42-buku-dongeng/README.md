# 42 — Buku Dongeng (Aqiqah & Kelahiran)

**Konsep:** buku cerita bergambar anak-anak. Kertas krem bertekstur, coretan krayon & pensil warna (bintang, bulan,
rumah mungil, pohon, bayi tidur di buaian bulan sabit), palet krem, terakota, mustard & toska pudar. Kalimatnya seperti
buku bergambar ("Pada suatu hari yang penuh berkah, telah lahir…"), setiap bagian terasa seperti satu halaman lengkap
dengan nomor halaman. Netral gender, hangat & penuh nostalgia.
**SKU:** AD030 · **Demo:** `/demo-buku-dongeng?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran aqiqah, syukuran kelahiran, walimatul aqiqah, selapanan.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan **Tasyakuran Aqiqah**", buku bersampul keras terakota dengan **nama si kecil sebagai judul buku**, ilustrasi bayi di buaian bulan (atau foto bila `foto_sampul`/`anak_foto` diisi), "Kepada Yth." + nama tamu (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal, tombol **Buka Buku** |
| Buka | Buku bergeser, sampul berayun terbuka (rotateY 3D) memperlihatkan halaman pertama "Pada suatu hari…", lalu kamera masuk ke halaman |
| 1. Kabar Gembira | Bismillah, "Pada suatu hari yang penuh berkah, telah lahir…", kartu si kecil: ilustrasi/foto, nama, panggilan, tanggal & jam lahir, keterangan, **arti nama** |
| 2. Ayah & Bunda | "Putri/Putra dari" (dibaca dari `anak_keterangan`, selain itu "Buah hati dari"), foto keluarga (opsional), kartu Ayah & Bunda (inisial bila tanpa foto) |
| 3. Doa untuk Si Kecil | Halaman malam berbintang dengan kutipan doa (tampil bila kolom `kutipan` diisi) |
| 4. Acara | Untaian bendera, kartu acara berselotip, tanggal besar, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar hidangan aqiqah (bila kolom `jamuan` diisi) |
| Kisah · Galeri | Opsional: "Menanti Si Kecil" per bab (Bab I, II, III…), galeri foto berselotip |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Rekening & alamat kado dengan tombol Salin (hanya bila `rekening` / `alamat_kado` diisi) |
| Doa & Ucapan | Daftar doa tamu bergaya kertas bergaris |
| Penutup | "Tamat… dan kisahnya baru dimulai", nama orang tua, pemandangan bukit krayon |

Menu bawah: **Si Kecil · Acara · (Galeri) · RSVP · (Hadiah) · Doa · Musik** (tombol min. 52×50 px), langsung tampil di halaman pertama.

## Kolom Sheets
| Kolom | Isi |
|---|---|
| `template` | `AD030` |
| `anak_nama` / `anak_panggilan` | nama lengkap & panggilan si kecil (judul buku di sampul) |
| `anak_lahir` | tanggal lahir, mis. `2027-01-10 04:30` (jam boleh kosong → baris "Pukul …" tidak tampil) |
| `anak_keterangan` | mis. `Putri pertama · 3,2 kg · 49 cm` (kata "Putri"/"Putra" mengatur sapaan) |
| `anak_arti` | arti nama |
| `anak_foto` / `foto_sampul` | foto si kecil (opsional; kosong → ilustrasi bayi di buaian bulan) |
| `foto_berdua` | foto keluarga (opsional) |
| `pria_*` / `wanita_*` | Ayah / Ibu (nama, panggilan, foto, ig; boleh kosong) |
| `akad_*` | acara utama (judul kosong / "Akad Nikah" → "Tasyakuran Aqiqah") |
| `resepsi_*` | acara kedua opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan` / `kutipan_sumber` | doa untuk si kecil, mis. QS. Al-Furqan: 74 |
| `cerita` | kisah menanti: satu baris per bab `bulan\|judul\|isi` |
| `galeri`, `jamuan` | opsional |
| `rekening` / `alamat_kado` | opsional: `Bank\|Nomor\|Atas Nama` per baris; kosong → bagian kado tidak tampil |

## Aset
- Semua ilustrasi (bayi di buaian bulan, bintang, bulan, rumah mungil, pohon, bendera, kado, pemandangan bukit) digambar orisinal
  sebagai SVG di `theme.js`; efek krayon dari filter SVG `#bd-crayon`, tekstur kertas dari noise SVG di `theme.css`. Tanpa gambar luar.
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** krem `#f4e8cf`, kertas `#fbf5e6`, terakota `#c4643f`, mustard `#e3a83c`, toska pudar `#5f8f8a`, tinta cokelat `#4a3426`
**Font:** Lora (judul & nama), Patrick Hand (tulisan tangan), Nunito (teks), Amiri (Bismillah)
