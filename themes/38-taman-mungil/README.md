# 38 — Taman Mungil (Aqiqah & Kelahiran)

**Konsep:** manis, lembut & lapang. Taman cat air pastel (merah muda lembut, peach, hijau sage & krem) dengan bunga,
daun, sulur & kupu-kupu SVG orisinal. Sampul berupa karangan bunga melingkar berisi ilustrasi bayi terbedong
bertopi renda. Cocok untuk bayi perempuan, tetap manis untuk bayi laki-laki.
**SKU:** AD026 · **Demo:** `/demo-taman-mungil?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran aqiqah, syukuran kelahiran, selamatan bayi, akikah & cukur rambut.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan **Tasyakuran Aqiqah**", karangan bunga cat air (kelopak mekar satu per satu) berisi ilustrasi bayi atau `foto_sampul`, 3 kupu-kupu mengepak, "Putri/Putra kecil kami" + **nama si kecil**, tanggal acara, kartu **Kepada Yth.** nama tamu (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tombol **Buka Undangan** |
| Buka | Kelopak karangan bunga merekah, bunga besar mekar memenuhi layar lalu membuka ke tepi, kupu-kupu terbang menjauh, halaman 1 terlihat dari baliknya |
| 1. Si Kecil | Bismillah (Arab), salam, kalimat undangan, kartu lengkung **"Telah lahir"**: foto/ilustrasi bayi, nama lengkap, panggilan, hari-tanggal lahir + "Pukul 04.30 WIB" (bila jam diisi), keterangan (berat/panjang), **Arti Nama** |
| 2. Orang Tua | "Putri/Putra Tercinta dari" Bapak … & Ibu … (foto keluarga lengkung opsional; bagian hilang bila nama ayah & ibu kosong) |
| 3. Doa untuk Si Kecil | Kutipan doa dalam kartu lengkung bertabur bunga (tampil bila kolom `kutipan` diisi) |
| 4. Acara | Kartu acara bergaris jahitan, tanggal dalam lingkaran blush, jam, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur berbentuk kelopak |
| Jamuan | Daftar hidangan berpoin daun (bila kolom `jamuan` diisi) |
| Cerita · Galeri | Opsional ("Cerita Si Kecil" & "Momen Si Kecil", galeri berbingkai lengkung + lightbox) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila** `rekening` / `alamat_kado` diisi |
| Doa Tamu | Daftar ucapan |
| Penutup | Karangan bunga kecil bertuliskan nama panggilan, kalimat penutup, salam, "Bp. … & Ibu …" beserta si kecil |

Menu bawah: **Si Kecil · Acara · RSVP · Kado (bila ada) · Doa · Musik** (tombol min. 56×50 px).
`prefers-reduced-motion`: tanpa animasi mekar/terbang, sampul langsung hilang.

## Kolom Sheets
`template` = `AD026` (atau `38-taman-mungil`). Kolom pernikahan dipakai ulang:

| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil (nama panjang aman, otomatis turun baris) |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama) |
| `anak_lahir` | Tanggal & jam lahir, mis. `2027-01-10 04:30` (jam boleh kosong) |
| `anak_keterangan` | Mis. `Putri pertama · 3,2 kg · 49 cm` — kata "Putri"/"Putra" menentukan sapaan |
| `anak_arti` | Arti nama |
| `anak_foto` | Foto bayi (opsional; kosong → `foto_sampul` → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu (boleh kosong) |
| `foto_sampul` | Foto bayi di karangan bunga sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong/"Akad Nikah" → **Tasyakuran Aqiqah**) |
| `resepsi_*` | Acara kedua opsional (judul "Resepsi" → **Ramah Tamah**) |
| `kutipan`, `kutipan_sumber` | Doa untuk anak, mis. QS. Al-Furqan: 74 |
| `cerita`, `galeri`, `jamuan` | Opsional |
| `rekening`, `alamat_kado` | Opsional, format rekening `BANK|nomor|atas nama` per baris |

## Aset
- Semua ilustrasi (bunga lima kelopak, mawar, daun, kuncup, beri, kupu-kupu, bayi terbedong, kelopak besar pembuka)
  dibuat langsung sebagai SVG orisinal di `theme.js`, dengan gradien & filter cat air bersama (`#tm-g-*`, `#tm-wc`).
- Tanpa gambar eksternal. Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** krem `#fffaf4`, blush `#f6d4d4`, peach `#f8d7bf`, sage `#a8c0a3` / sage tua `#4f6b53`, mawar `#a9566a`, plum `#573d48`
**Font:** Fraunces SOFT (judul & nama), Dancing Script (tulisan tangan), Quicksand (teks), Amiri (Bismillah)
