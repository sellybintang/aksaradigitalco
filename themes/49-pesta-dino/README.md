# 49 — Pesta Dino (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun bertema dinosaurus kartun yang ceria. Hijau hutan, oranye, kuning cerah & biru toska,
daun palem, gunung api mungil berasap, jejak kaki dino, telur dino berbintik, bendera segitiga & kue berlilin.
Si anak ditemani **dino kecil orisinal** bertopi pesta (digambar dengan SVG, tanpa tokoh berlisensi).
Netral untuk semua agama: tanpa Bismillah/salam/ayat bawaan, sapaan "Hai, Teman-teman!".
**SKU:** AD037 · **Demo:** `/demo-pesta-dino?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak (laki-laki maupun perempuan), usia balita–SD.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Langit toska, bendera pesta, daun palem di pojok, konfeti, "Hai! Kamu diundang ke **Pesta Ulang Tahun**", si dino bertopi pesta di depan gunung api berasap + balon & telur (atau foto si kecil dalam bingkai telur bila `foto_sampul` diisi), **stiker usia** besar ("ke 4 tahun"), **nama panggilan** besar + nama lengkap, kotak **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Telur dino muncul & bergoyang, cangkang atas terlempar, dino kecil bertopi pesta meloncat keluar diiringi konfeti & "Yeay! Ayo Berpesta!", lalu membesar & memudar ke halaman 1 |
| 1. Si Kecil | "Hai, Teman-teman!", kalimat undangan, kartu profil: pita **Ulang Tahun ke-N**, ilustrasi dino/foto (`anak_foto`) dalam bingkai telur + stiker usia, nama lengkap, panggilan, keterangan, "Buah hati dari Bapak … & Ibu …", **Arti Nama**. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi |
| Harapan | Kutipan dalam kartu (hanya tampil bila `kutipan` diisi) |
| Jadwal Pesta | Kartu acara berpita oranye/toska, tanggal besar, jam, tempat, Denah Lokasi & Simpan Tanggal, hitung mundur berbentuk **4 telur dino** |
| Jamuan | Kue ulang tahun (jumlah lilin = usia 1–9) + daftar menu (bila `jamuan` diisi) |
| Petualangan · Galeri | Opsional (cerita bernomor telur dengan jejak kaki & galeri) |
| RSVP | Konfirmasi kehadiran + Ucapan & Doa |
| Kado untuk Si Kecil | Rekening & alamat kado dengan tombol Salin — hanya tampil bila `rekening` / `alamat_kado` diisi |
| Ucapan & Doa | Ucapan tamu |
| Penutup | Dino + kue berlilin, "Sampai jumpa di pesta!", nama Bapak & Ibu "beserta … yang berulang tahun ke-N" |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD037`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_usia` | **Usia yang dirayakan**, angka saja, mis. `4` → "Ulang Tahun ke-4" & 4 lilin. Kosong → angka & stiker disembunyikan |
| `anak_lahir` | Opsional (kosong → baris tanggal lahir disembunyikan) |
| `anak_keterangan` | mis. `Putra pertama` / `Putri kedua` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si kecil di kartu profil (opsional, kosong → ilustrasi dino) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Pesta Ulang Tahun") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Tiup Lilin & Potong Kue") |
| `kutipan`, `kutipan_sumber` | Harapan orang tua (opsional), mis. sumber `Ayah & Bunda` |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Dino, telur, gunung api, daun, balon, bendera, kue & ikon dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).

**Warna:** hijau hutan `#2f9e44` / `#5cc35a`, oranye `#ff8a1f`, kuning `#ffd43b`, toska `#2ec4b6` / `#c4f2ec`, krem `#fff8e4`, tinta hijau tua `#1f3d2b`
**Font:** Fredoka (judul, nama & angka), Baloo 2 (teks)
