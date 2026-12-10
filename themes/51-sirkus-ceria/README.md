# 51 — Sirkus Ceria (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun bergaya karnaval sirkus vintage. Tenda besar bergaris merah-krem, untaian lampu, bendera
segitiga, balon, konfeti, popcorn, dan **parade hewan sirkus orisinal** (gajah bertopi pesta, singa ramah, anjing laut
menyangga bola di atas tambur). Label berbentuk tiket ("TIKET MASUK", "ADMIT 01") & huruf papan marquee. Unisex.
**SKU:** AD039 · **Demo:** `/demo-sirkus-ceria?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak (keluarga dari agama apa pun — tanpa bismillah/ayat bawaan).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Panggung malam navy, tepi tenda berenda, lampu untai, balon, "Tiket Masuk · **Pesta Ulang Tahun**", tenda sirkus diapit gajah & anjing laut, **lencana marquee berlampu berisi angka usia** (`anak_usia`, kosong → lencana disembunyikan), nama panggilan besar + nama lengkap, tiket **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan**. Bila `foto_sampul` diisi, foto tampil dalam bingkai bulat di depan tenda |
| Buka | Tirai tenda bergaris menutup, lalu terayun terbuka sambil konfeti meledak, dan isi undangan tampak dari baliknya |
| 1. Si Kecil | Papan "Ayo datang ke pesta!", kalimat pembuka, poster berlampu: pita "Ulang Tahun ke-N", ilustrasi singa & balon (atau `anak_foto`), lencana usia, nama, panggilan, keterangan, "Buah hati dari Bapak … & Ibu …", **Arti Nama**. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi |
| Harapan Kami | Hanya tampil bila `kutipan` diisi |
| Acara | Setiap acara berupa tiket (sobekan bertanggal besar), tombol Denah Lokasi & Simpan Tanggal, hitung mundur papan lampu "Pertunjukan dimulai dalam" |
| Hidangan Pesta | Kotak popcorn + daftar `jamuan` (bila diisi) |
| Atraksi Istimewa · Galeri | Opsional (`cerita` sebagai "Atraksi 1, 2, 3", `galeri`) |
| RSVP | "Loket Tiket": konfirmasi kehadiran + ucapan |
| Kado untuk Si Kecil | Rekening / alamat kado berbentuk tiket dengan tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu |
| Penutup | Bendera segitiga, "Terima Kasih!", nama Bapak & Ibu "beserta …", parade gajah-singa-anjing laut |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD039`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_usia` | Angka ulang tahun, mis. `6` (boleh juga `ke-6` / `6 tahun`); kosong → angka disembunyikan |
| `anak_lahir` | Biasanya **kosong** (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putri pertama` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si kecil di poster (opsional, kosong → ilustrasi singa & balon) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Pesta Ulang Tahun") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Tiup Lilin & Potong Kue") |
| `kutipan`, `kutipan_sumber` | Opsional, bagian "Harapan Kami" hanya tampil bila diisi |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Tenda, hewan, balon, lampu, bendera, popcorn, kotak kado & konfeti dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).

**Warna:** merah sirkus `#d7263d`, krem `#fff4dc`, mustard `#f2b134`, teal `#1f9e94`, navy `#1c2a4a`
**Font:** Rye (judul & nama, huruf poster sirkus), Bungee (papan marquee, angka & label tiket), Fredoka (teks)
