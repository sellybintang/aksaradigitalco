# 54 — Es Krim Manis (Ulang Tahun Anak)

**Konsep:** pesta ulang tahun bergaya kedai es krim retro. Kanopi bergaris stroberi-putih bertepi gelombang, dinding
bergaris vanila-mint, lantai kotak-kotak merah muda, **es krim cone bertumpuk tiga rasa** (stroberi, mint, vanila) dengan
**lilin angka usia** di atas scoop teratas, sundae dalam gelas kaki, es loli bersalut cokelat, gelas kertas bergaris,
ceri, taburan meses warna-warni, tepi krim meleleh di bawah tiap bagian, tekstur cone wafel & papan menu kapur.
Nuansa manis (condong ke anak perempuan) tetapi tetap cocok untuk anak laki-laki.
**SKU:** AD042 · **Demo:** `/demo-es-krim-manis?to=Nama+Tamu`
**Paling cocok untuk:** ulang tahun anak (keluarga dari agama apa pun — tanpa bismillah/ayat bawaan).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kanopi kedai, label "Undangan Manis", papan **Pesta Ulang Tahun**, es loli · cone 3 scoop · gelas es krim cokelat, **lilin angka usia** di puncak cone (`anak_usia`, kosong → lilin disembunyikan & diganti ceri), nama panggilan besar + nama lengkap + chip "Ulang Tahun ke-N", kartu **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan**. Saat dimuat, scoop jatuh satu per satu ke cone. Bila `foto_sampul` diisi, foto tampil dalam bingkai bulat di atas cone (lilin angka tetap di atasnya) |
| Buka | Layar mint bermeses: cone kosong, scoop stroberi–mint–vanila jatuh satu per satu & memantul, lilin + ceri muncul, "Selamat Datang!", meses berjatuhan, lalu isi undangan tampil |
| 1. Si Kecil | Papan "Ayo datang ke pesta!", kalimat pembuka, kartu menu berkanopi: pita "Ulang Tahun ke-N" (kosong → "Si Bintang Pesta"), **sundae berlilin angka usia** (atau `anak_foto` + lencana usia), nama, panggilan, keterangan, "Buah hati dari Bapak … & Ibu …", **Arti Nama**. Baris tanggal lahir hanya tampil bila `anak_lahir` diisi |
| Ayah & Bunda | Hanya tampil bila `foto_berdua` diisi |
| Harapan Kami | Hanya tampil bila `kutipan` diisi |
| Menu Acara | Setiap acara berupa **kertas pesanan** bergerigi ("Pesanan #01"), tanggal besar, jam, tempat, tombol Denah Lokasi & Simpan Tanggal; hitung mundur di **papan menu kapur** berbingkai kayu |
| Daftar Menu | Kartu menu dengan dua es loli + daftar `jamuan` bertitik penuntun (bila diisi) |
| Kisah Manis · Galeri | Opsional (`cerita` sebagai "Sendok 1, 2, 3" berkrim meleleh, `galeri`) |
| Pesan Tempat | RSVP di atas latar cone wafel: "Kartu Pesanan" konfirmasi kehadiran + ucapan |
| Kado untuk Si Kecil | Rekening / alamat kado dengan tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu berpita warna rasa es krim di latar cokelat |
| Penutup | "Terima Kasih!", nama Bapak & Ibu "beserta …", etalase es loli · cone · gelas es krim di atas meja, kanopi bergaris |

Menu bawah: **Si Kecil · Acara · RSVP · Kado · Ucapan · Musik**.

## Kolom Sheets
`template` = `AD042`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_usia` | Angka ulang tahun, mis. `6` (boleh juga `ke-6` / `6 tahun`); kosong → lilin angka & chip usia disembunyikan |
| `anak_lahir` | Biasanya **kosong** (bila diisi, tampil sebagai tanggal lahir) |
| `anak_keterangan` | mis. `Putri pertama` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si kecil di kartu profil (opsional, kosong → ilustrasi sundae berlilin) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si kecil di sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong / "Akad Nikah" → "Pesta Ulang Tahun") |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Tiup Lilin & Potong Kue") |
| `kutipan`, `kutipan_sumber` | Opsional, bagian "Harapan Kami" hanya tampil bila diisi |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Cone, scoop, sundae, es loli, gelas es krim, ceri, lilin angka, kotak kado, meses & tepi krim meleleh dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/ultah.mp3` ("Default Ultah", bisa diganti lewat kolom `musik`).

**Warna:** stroberi `#f06a8f`, mint `#8edcbf` / `#2f9e7d`, vanila `#fff6e4`, cokelat `#5a3423`, wafel `#e8b46c`, aksen lemon `#ffd65c` & biru `#7cc7ef`
**Font:** Shrikhand (judul & nama, huruf retro kedai es krim), Baloo 2 (teks & label), Gochi Hand (tulisan kapur di papan hitung mundur)
