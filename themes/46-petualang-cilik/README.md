# 46 — Petualang Cilik (Khitanan)

**Konsep:** seru & penuh petualangan seperti peta harta karun. Kertas perkamen & kraft yang menua, garis kisi peta,
jalur putus-putus, mawar kompas, tanda X, pulau, gunung & pohon kelapa yang digambar tangan, dan papan penunjuk jalan dari kayu.
Si anak tampil sebagai **penjelajah cilik orisinal**: berpeci, kemeja safari, ransel oranye, teropong di dada & gulungan peta
di tangan (tanpa tokoh berlisensi).
**SKU:** AD034 · **Demo:** `/demo-petualang-cilik?to=Nama+Tamu`
**Paling cocok untuk:** khitanan / sunatan / tasyakuran khitan anak laki-laki (5–12 tahun).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Peta perkamen berbingkai kraft, kompas berayun, "Undangan Tasyakuran **Khitanan**", si penjelajah melambai di samping papan penunjuk "Khitanan / Ayo Hadir!" (atau foto si jagoan dalam bingkai bulat bila `foto_sampul` diisi), **nama panggilan** besar + nama lengkap, **label koper** "Kepada Yth." (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Gulungan peta terbuka dari tengah, jalur putus-putus tergambar sendiri menuju tanda **X**, X tercap & tulisan "Petualangan dimulai!", lalu halaman 1 (gerak dimatikan bila `prefers-reduced-motion`) |
| 1. Sang Petualang | Bismillah, salam, kalimat pembuka, **Kartu Penjelajah** berselotip berisi ilustrasi/foto (`anak_foto`), nama lengkap, panggilan, keterangan, "Putra dari Bapak … & Ibu …", **Arti Nama** di kertas catatan. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Doa | Gulungan perkamen di halaman toska laut (tampil bila `kutipan` diisi) |
| Acara | Acara sebagai **titik singgah** bernomor yang disambung jalur putus-putus, tanggal di **perangko** bergerigi, jam, alamat, tombol Denah Lokasi & Simpan Tanggal; hitung mundur berupa **4 kompas kecil** |
| Jamuan | "Bekal Petualang" (bila `jamuan` diisi) |
| Kisah · Galeri | Opsional ("Jejak Petualangan" berbendera, berakhir tanda X · galeri foto polaroid) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan di lembar perkamen (halaman hijau hutan) |
| Kado untuk Si Jagoan | Peti harta karun: rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Doa Tamu | Ucapan sebagai kartu pos |
| Penutup | Si penjelajah & papan penunjuk, kalimat penutup, salam, nama Bapak & Ibu "beserta Ananda …" |

Menu bawah: **Sang Petualang · Acara · RSVP · Kado · Doa · Musik**.

## Kolom Sheets
`template` = `AD034`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si jagoan |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_lahir` | **Kosongkan** untuk khitanan (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putra pertama · 9 tahun` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si jagoan di Kartu Penjelajah (opsional, kosong → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si jagoan di sampul (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Khitanan") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Al-Furqan: 74 |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Si penjelajah, papan penunjuk, kompas, peta, pulau, kelapa & ikon dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar, tanpa tokoh berlisensi).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** perkamen `#f6ead0`, kraft `#b88a56` / `#7a5230`, hijau hutan `#2c5a45`, toska laut `#1f7d84`, oranye `#f08a3c`, tinta `#3a2614`
**Font:** Caveat Brush (judul & nama), Nunito (teks), Amiri (Bismillah)
