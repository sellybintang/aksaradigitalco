# 53 — Dunia Laut (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun di bawah laut yang segar & ceria. Air toska yang makin dalam menjadi biru samudra,
berkas cahaya matahari dari permukaan, gelembung yang naik, karang merah muda, rumput laut & pasir kuning.
Si anak ditemani **teman-teman laut orisinal** (digambar dengan SVG, tanpa tokoh berlisensi): paus kecil bertopi pesta
yang menyemburkan air, gurita bertopi pesta, ikan oranye bergaris putih, penyu, kepiting & bintang laut,
plus **peti harta karun berisi kado** dan **kue berlilin di atas piring kerang**.
Netral untuk semua agama: tanpa Bismillah/salam/ayat bawaan, sapaan "Hai, Teman-teman!". Cocok untuk anak laki-laki maupun perempuan.
**SKU:** AD041 · **Demo:** `/demo-dunia-laut?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak usia balita–SD.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Laut toska → biru dengan berkas cahaya, gelembung, rumput laut & karang, "Hai! Kamu diundang ke **Pesta Ulang Tahun**", paus kecil bertopi pesta di atas gundukan pasir bersama peti harta, gurita, kepiting, ikan & penyu (atau foto si kecil dalam jendela bulat berbingkai emas bila `foto_sampul` diisi), **bintang laut usia** besar ("ke 7 tahun"), **nama panggilan** besar + nama lengkap, kotak **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul tenggelam, gelembung naik, gelombang air menyapu dari bawah menutupi layar, paus kecil & "Ayo Menyelam!" muncul, lalu gelombang terus naik membuka halaman 1 |
| 1. Si Kecil | "Hai, Teman-teman!", kalimat undangan, kartu profil: pita **Ulang Tahun ke-N**, gurita/foto (`anak_foto`) dalam **jendela kapal selam** berbingkai emas + bintang laut usia, nama lengkap, panggilan, keterangan, "Buah hati dari Bapak … & Ibu …", **Arti Nama** (ikon kerang). Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi |
| Harapan | Kutipan dalam kartu (hanya tampil bila `kutipan` diisi) |
| Jadwal Pesta | Laut dalam: kartu acara berkepala koral/toska bertepi gelombang, tanggal besar, jam (+ zona WIB/WITA/WIT), tempat, Denah Lokasi & Simpan Tanggal, hitung mundur berbentuk **4 gelembung** |
| Jamuan | Kue ulang tahun di atas piring kerang (jumlah lilin = usia 1–9) + daftar menu berikon ikan (bila `jamuan` diisi) |
| Petualangan · Galeri | Opsional (cerita bernomor gelembung dengan jejak gelembung & galeri) |
| RSVP | Konfirmasi kehadiran + Ucapan & Doa |
| Kado untuk Si Kecil | Peti harta + rekening & alamat kado dengan tombol Salin — hanya tampil bila `rekening` / `alamat_kado` diisi |
| Ucapan & Doa | Ucapan tamu |
| Penutup | Dasar laut: paus, peti harta, kue berlilin & gurita, "Sampai jumpa di pesta!", nama Bapak & Ibu "beserta … yang berulang tahun ke-N" |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD041`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul (nama panjang otomatis dikecilkan) |
| `anak_usia` | **Usia yang dirayakan**, angka saja, mis. `7` → "Ulang Tahun ke-7" & 7 lilin. Kosong → bintang laut usia & pita disembunyikan |
| `anak_lahir` | Opsional (kosong → baris tanggal lahir disembunyikan) |
| `anak_keterangan` | mis. `Putri pertama` / `Putra kedua` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si kecil di kartu profil (opsional, kosong → ilustrasi gurita) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong / "Akad Nikah" → "Pesta Ulang Tahun") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Tiup Lilin & Potong Kue") |
| `zona_waktu` | `WIB` / `WITA` / `WIT` (kosong = WIB) |
| `kutipan`, `kutipan_sumber` | Harapan orang tua (opsional), mis. sumber `Ayah & Bunda` |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Paus, gurita, ikan, penyu, kepiting, bintang laut, peti harta, kue, karang, rumput laut & ikon dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).

**Warna:** aqua `#8ff0ea` / `#d8fbf7`, toska `#22c3cf`, biru samudra `#1679c0` / `#0b4f8c`, merah muda koral `#ff6f7d`, kuning pasir `#ffd27a` / `#fff3d6`, tinta biru tua `#0d3b66`
**Font:** Sniglet (judul, nama & angka), Quicksand (teks)
