# 60 — Siger Sunda (Lamaran / Tunangan)

**Konsep:** lamaran adat Sunda (*neundeun omong* & *narosan*) yang anggun dan berwibawa. **Siger** (mahkota pengantin Sunda)
digambar sebagai garis emas lengkap dengan kembang goyang, permata belah ketupat, bando & **ronce melati** yang menjuntai di
kedua sisinya. **Kain songket** bermotif belah ketupat dengan **pucuk rebung** menjadi pita tepi, **mega mendung** hanya berupa
garis emas tipis (bukan blok warna seperti AD033 Sisingaan), plus **angklung** & batang **awi** (bambu). Marun tua, emas & krem
dengan sentuhan hijau tua. Tanpa senjata (tidak ada kujang/keris). Sapaan **"Wilujeng Sumping"**, penutup **"Hatur Nuhun"**,
selebihnya bahasa Indonesia. Ilustrasi lebih dulu: tanpa foto tetap utuh (medalion inisial di bawah siger, bingkai berinisial
di atas kain songket).
**SKU:** AD048 · **Demo:** `/demo-siger-sunda?to=Nama+Tamu` · contoh link katalog `lamaran-wildan-intan`
**Paling cocok untuk:** lamaran / tunangan bernuansa Sunda dari agama apa pun (tanpa bismillah/ayat bawaan).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar marun berkisi emas, pita songket + juntaian pucuk rebung di atas, pita songket hijau di bawah, mega mendung garis di pojok, sepasang angklung, "Wilujeng Sumping" · **Undangan Lamaran**, **siger emas yang tergambar sendiri** di atas medalion (berisi `foto_sampul` bila diisi, atau inisial kedua calon di atas songket), nama panggilan kedua calon (otomatis mengecil bila panjang), hari & tanggal acara 1, kartu **Kepada Yth.** (`?to=`), tombol emas **Buka Undangan** |
| Buka | Lihat "Animasi pembuka" |
| 1. Kedua Calon | "Mohon Doa Restu", kalimat pembuka lamaran, bingkai lengkung bermahkota siger kecil dengan pita songket di bawah foto (tanpa foto → inisial dalam belah ketupat), **Calon Pria** & **Calon Wanita**, nama lengkap, "Putra/Putri dari …", Instagram (opsional), ampersand dalam belah ketupat |
| Kutipan | Hanya bila `kutipan` diisi (latar hijau tua, mega mendung garis) |
| 2. Rangkaian Acara | Kartu dengan pita songket di kepala ("Acara 1/2", atau "Simpan Tanggal" bila hanya satu acara), judul, hari · **tanggal dalam belah ketupat** · bulan tahun, jam, tempat, Denah Lokasi & Simpan Tanggal. Acara 2 kosong → hilang bersih. **Hitung mundur** "Menuju Hari Lamaran" berupa empat ketupat marun di panel hijau berangklung |
| 3. Neundeun Omong | **Dekoratif (tetap, bukan dari data):** "Tata Krama Adat Sunda", 4 tahap bergaris benang emas — Neundeun Omong, Narosan, Paningset, Silaturahmi — masing-masing dengan ikon garis (mega mendung, siger, cincin, angklung) & maknanya; catatan "rangkaian adat menyesuaikan kesepakatan kedua keluarga" |
| Kisah Kami · Galeri | Opsional (`cerita`; `foto_berdua` dalam bingkai oval bermahkota siger + `galeri` 3 kolom) |
| RSVP | "Buku Tamu · Konfirmasi Kehadiran" (latar marun) |
| Tanda Kasih | Kartu rekening marun/hijau berpita songket + alamat kado, tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan dengan inisial dalam belah ketupat (latar hijau tua) |
| Penutup | Batang awi di kiri-kanan, siger emas berkilau, "Hatur Nuhun · Terima Kasih", nama kedua calon, "Keluarga Besar" kedua orang tua, deretan tiga angklung |

Menu bawah: **Kedua Calon · Acara · Galeri · RSVP · Tanda Kasih · Ucapan · Musik** (label lewat `meta.menu`).

## Animasi pembuka ("Buka Undangan", ±4,6 detik)
1. **Tirai kain songket** (belah ketupat emas, berumbai pucuk rebung) turun menutup layar.
2. Tirai **tergulung ke atas**: kain terpotong dari bawah sementara gulungan kain silindris bergerak naik lalu menghilang,
   menyingkap panggung marun berkisi emas dengan mega mendung garis.
3. "Wilujeng Sumping" muncul, lalu **siger emas tergambar sendiri garis demi garis** (garis luar mahkota, ukiran sulur,
   permata, bando, sumping, lalu tangkai & bunga kembang goyang).
4. Isian keemasan, gerigi, bandul & ronce melati muncul, siger **berkilau** (cahaya emas & bintang kilau).
5. "Lamaran" dan **nama kedua calon** naik perlahan, diiringi **kuntum melati yang melayang** ke atas, lalu isi undangan tampil.
`prefers-reduced-motion` → langsung ke isi.

## Kolom Sheets
`template` = `AD048`
| Kolom | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_foto` / `pria_ig` | Calon pria (foto & IG opsional; tanpa foto → inisial) |
| `wanita_*` | Calon wanita (sama seperti di atas) |
| `akad_*` | Acara 1 (judul kosong / "Akad Nikah" → "Acara Lamaran") |
| `resepsi_*` | Acara 2, opsional (judul "Resepsi" → "Ramah Tamah"); kosong → disembunyikan |
| `foto_sampul` | Opsional; kosong → medalion inisial di bawah siger |
| `foto_berdua`, `galeri`, `kredit_foto` | Opsional |
| `kutipan`, `kutipan_sumber` | Opsional |
| `cerita` | Opsional, `tahun\|judul\|teks` per baris |
| `rekening`, `alamat_kado` | Opsional, bagian Tanda Kasih hanya tampil bila diisi |

## Aset
- Siger, kembang goyang, ronce melati, mega mendung garis, angklung, batang awi, pita songket belah ketupat, pucuk rebung
  & kisi songket digambar orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/default-wedding.mp3` (cocok diganti degung / kacapi suling sesuai permintaan).
- Demo memakai set foto `pb-` (kebaya & beskap hijau tua, kain batik).

**Warna:** marun `#5b1325` / `#3d0b18`, emas `#c9a14a` / `#ecd08a`, krem `#f7efdf`, kertas `#fcf7ec`, hijau tua `#244a3a` / `#16302a`, tinta `#3a1a20`
**Font:** Cinzel (judul), Pinyon Script (nama & salam), Lora (teks)
