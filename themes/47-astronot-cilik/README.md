# 47 — Astronot Cilik (Khitanan)

**Konsep:** misi luar angkasa yang seru & ceria. Langit nila-ungu pekat bertabur bintang, planet oranye bercincin,
planet toska & merah muda, roket kartun gembul, dan si anak sebagai **astronot cilik orisinal**: helm bulat dengan
wajah berpeci terlihat di balik kaca, baju putih berpanel dada toska & lambang bulan sabit di bahu (tanpa logo/merek
badan antariksa mana pun). Sentuhan ruang kendali misi: label **MISI KHITANAN**, status "Siap Meluncur", kartu kru,
daftar periksa, hitung mundur **T-minus**, kartu acara berlencana misi bordir.
**SKU:** AD035 · **Demo:** `/demo-astronot-cilik?to=Nama+Tamu`
**Paling cocok untuk:** khitanan / sunatan / tasyakuran khitan anak laki-laki (5–12 tahun).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Label "Misi Khitanan", "Undangan Tasyakuran Khitanan", astronot cilik melayang di dekat planet bercincin & roket (atau foto si jagoan di kaca helm bila `foto_sampul` diisi), **nama panggilan** besar + nama lengkap, kotak **Kepada Yth. Kru Undangan** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), "Jadwal Peluncuran" (tanggal acara), tombol **Buka Undangan** |
| Buka | Hitung mundur **3 · 2 · 1** sementara roket bergetar di landasan, lalu "Meluncur!": roket melesat ke atas, asap mengepul, bintang melesat, memudar ke halaman 1 (CSS saja; dilewati bila *prefers-reduced-motion*) |
| 1. Sang Astronot | Bismillah, salam, kalimat pembuka, **Kartu Kru** berisi ilustrasi/foto (`anak_foto`), nama lengkap, panggilan, keterangan, "Putra dari Bapak … & Ibu …", **Arti Nama** dalam kotak transmisi. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi (foto keluarga + kartu Bapak & Ibu) |
| Doa | Layar transmisi berisi doa (tampil bila `kutipan` diisi) |
| Jadwal Misi | Kartu acara berlencana misi (Tahap 01/02), tanggal, jam, "Titik Pendaratan", tombol Denah Lokasi & Simpan Tanggal, panel hitung mundur **T-minus** |
| Perbekalan Kru | Checklist jamuan (bila `jamuan` diisi) |
| Log Perjalanan · Galeri | Opsional (cerita di jalur orbit berplanet & galeri bingkai bulat) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Jagoan | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Ucapan tamu sebagai pesan transmisi |
| Penutup | Planet, astronot & roket, kalimat penutup, salam, nama Bapak & Ibu "beserta Ananda …" |

Menu bawah: **Sang Astronot · Acara · RSVP · Kado · Doa · Musik**.

## Kolom Sheets
`template` = `AD035`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si jagoan |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_lahir` | **Kosongkan** untuk khitanan (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putra pertama · 7 tahun` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si jagoan di kaca helm kartu kru (opsional, kosong → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si jagoan di kaca helm sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Khitanan") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Al-Furqan: 74 |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Astronot, roket, planet, lencana misi & ikon dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar, tanpa logo/merek).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** nila-ungu `#1a1150` / `#2e1c7d` / `#0f0a33`, oranye `#ff8a3d`, toska `#2fd8c8`, merah muda `#ff5fa2`, kuning `#ffd84d`, putih `#f8f6ff`
**Font:** Fredoka (judul & nama), Orbitron (label & angka misi), Nunito (teks), Amiri (Bismillah)
