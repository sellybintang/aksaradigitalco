# 52 — Kereta Pesta (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun bertema kereta mainan kayu. **Lokomotif uap orisinal** (kabin merah, ketel biru, cerobong
berasap) menarik gerbong kue berlilin, gerbong kado & balon, dan gerbong angka usia, melaju di atas rel yang berkelok di
antara bukit hijau, stasiun kecil, lampu sinyal, awan & bendera segitiga. Acara tampil sebagai **karcis kereta per
stasiun** ("Stasiun 1", "Stasiun 2"), hitung mundur berupa **papan keberangkatan** dengan angka model split-flap.
Warna mainan primer (merah, biru, kuning, hijau) di atas langit biru muda & krem. Unisex (sedikit condong anak laki-laki).
**SKU:** AD040 · **Demo:** `/demo-kereta-pesta?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak (keluarga dari agama apa pun — tanpa bismillah/ayat bawaan).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Langit cerah, matahari & awan, bendera segitiga, "Karcis Undangan · **Pesta Ulang Tahun**", pemandangan bukit dengan rel berkelok, stasiun kecil & lampu sinyal, **papan stasiun bundar berisi angka usia** (`anak_usia`, kosong → papan disembunyikan), kereta (gerbong kado + gerbong kue) yang masuk dari kiri lalu berhenti dengan gelembung **"Tuut tuut!"**, nama panggilan besar + nama lengkap, karcis **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan**. Bila `foto_sampul` diisi, foto tampil dalam bingkai bulat dan papan usia mengecil di sampingnya |
| Buka | Isi sampul memudar, kereta besar (gerbong angka usia + gerbong kue) melaju masuk sambil berasap, berhenti ("Tuut tuut!"), lalu berangkat lagi ke kanan dan isi undangan muncul |
| 1. Si Kecil | Gelembung "Halo, Teman-teman!", kalimat pembuka, **kartu penumpang istimewa**: kepala "Ulang Tahun ke-N", ilustrasi lokomotif + gerbong angka usia di atas rel (atau `anak_foto` + papan usia), nama, panggilan, keterangan, "Buah hati dari Bapak … & Ibu …", **Arti Nama**. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi |
| Harapan Kami | Hanya tampil bila `kutipan` diisi |
| Acara | "Jadwal Keberangkatan": tiap acara berupa karcis **Stasiun 1 / 2** (tanggal besar, jam, tempat), disambung potongan rel, tombol Denah Lokasi & Simpan Tanggal; **papan keberangkatan** (Kereta: Pesta {nama} · Tujuan: tempat acara · Berangkat dalam hari/jam/menit/detik) |
| Hidangan Pesta | Gerbong makan + daftar `jamuan` (bila diisi) |
| Perjalanan {nama} · Galeri | Opsional (`cerita` sebagai pemberhentian bernomor di sepanjang rel, `galeri`) |
| RSVP | "Loket Karcis": konfirmasi kehadiran + ucapan |
| Kado untuk Si Kecil | Gerbong kado + rekening / alamat kado berbentuk karcis dengan tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu |
| Penutup | Bendera segitiga, "Terima Kasih!", nama Bapak & Ibu "beserta …", rangkaian kereta lengkap di atas rel |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD040`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_usia` | Angka ulang tahun, mis. `3` (boleh juga `ke-3` / `3 tahun`); kosong → angka disembunyikan. Jumlah lilin di kue mengikuti usia (1–6, selebihnya 3 lilin) |
| `anak_lahir` | Biasanya **kosong** (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putra kedua` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si kecil di kartu penumpang (opsional, kosong → ilustrasi kereta) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Pesta Ulang Tahun") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Tiup Lilin & Potong Kue") |
| `kutipan`, `kutipan_sumber` | Opsional, bagian "Harapan Kami" hanya tampil bila diisi |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Lokomotif, gerbong, rel, bukit, stasiun, lampu sinyal, awan, balon, bendera & papan usia dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).

**Warna:** merah `#e8433a`, biru `#2c5fd4`, kuning `#ffc83d`, hijau `#3fae49`, langit `#bfe8fb`, krem `#fff7e6`, garis tinta `#2a2f4f`
**Font:** Titan One (judul, nama, angka — huruf bulat tebal), Nunito (teks)
