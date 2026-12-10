# 50 — Kastil Peri (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun negeri dongeng yang manis & pastel. Langit lavender–merah muda bertabur bintang, pelangi,
awan, kupu-kupu & kilau bintang. Kastil merah muda **orisinal** bermenara lavender dengan bendera kecil, dan si kecil tampil
sebagai **peri kecil orisinal**: gaun merah muda, sayap transparan, mahkota mungil & tongkat bintang (bukan tokoh/putri
yang sudah ada). Kue ulang tahun tiga tingkat dengan lilin angka usia.
**SKU:** AD038 · **Demo:** `/demo-kastil-peri?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak perempuan (usia balita s/d SD). Netral untuk semua agama: tanpa bismillah, salam,
atau ayat bawaan.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Kamu diundang ke **Pesta Ulang Tahun**", kastil & peri kecil di atas awan (atau foto si kecil dalam bingkai bulat bila `foto_sampul` diisi), **medali emas angka usia** ("ke 5 Tahun", hilang bila `anak_usia` kosong), **nama panggilan** besar + nama lengkap, kotak **Kepada Yth.** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Dua daun gerbang kastil menutup, kilau tongkat peri berputar menggambar lingkaran emas, bintang emas muncul & kilau warna-warni meletup, lalu gerbang terbuka ke halaman 1 |
| 1. Si Kecil | "Hai, teman-teman! Kamu diundang ke pesta ulang tahun!", kalimat pembuka, kartu profil berisi ilustrasi/foto (`anak_foto`), **Ulang Tahun ke-5** (angka emas besar), nama lengkap, panggilan, keterangan, "Buah hati tercinta Bapak … & Ibu …", **Arti Nama & Harapan**. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi (foto keluarga + kartu Bapak & Ibu) |
| Sepenggal Harapan | Kutipan / doa — **hanya tampil bila `kutipan` diisi** |
| Acara | Kartu acara berikon tongkat peri / kue, tanggal besar emas, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur 4 lingkaran pastel |
| Jamuan | Kue ulang tahun bertingkat (lilin angka usia) + daftar hidangan (bila `jamuan` diisi) |
| Kisah · Galeri | Opsional ("Dongeng {panggilan}" berupa linimasa bintang bernomor & galeri berbingkai putih) |
| RSVP | Konfirmasi kehadiran + Ucapan & Doa |
| Kado untuk Si Kecil | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Ucapan tamu |
| Penutup | Kastil & peri kecil, "Sampai jumpa di pesta!", kalimat penutup, nama Bapak & Ibu "beserta {panggilan}" |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD038` (tab "Ulang Tahun")
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_usia` | Ulang tahun ke berapa, angka saja (mis. `5`). Kosong → angka disembunyikan |
| `anak_lahir` | Biasanya **dikosongkan** (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putri pertama · TK B` |
| `anak_arti` | Arti nama / harapan (opsional) |
| `anak_foto` | Foto si kecil di kartu profil (opsional, kosong → ilustrasi peri kecil) |
| `ayah_*` / `ibu_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `acara1_*` | Acara utama (judul kosong → "Pesta Ulang Tahun") |
| `acara2_*` | Acara kedua, opsional (mis. "Tiup Lilin & Potong Kue") |
| `kutipan`, `kutipan_sumber` | Opsional, kata-kata / doa (tidak ada teks bawaan) |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Kastil, peri kecil, pelangi, awan, kupu-kupu, kue & gerbang dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar, tanpa tokoh berlisensi).
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).
- `katalog.badda` = `false` (keterangan waktu "Ba'da …" tidak relevan untuk pesta ulang tahun).

**Warna:** blush `#f7c6d9`, lavender `#ddd1f8` / `#9b84dc`, mint `#d9f3e8`, krem `#fff8f1`, emas `#e2ad4a`, teks plum `#55407c`
**Font:** Playball (judul & nama), Fredoka (label, angka & subjudul), Nunito (teks)
