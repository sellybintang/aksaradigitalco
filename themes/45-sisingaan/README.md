# 45 — Sisingaan (Khitanan / Sunatan, adat Sunda)

**Konsep:** meriah, hangat & penuh doa seperti arak-arakan khitanan di Jawa Barat. Si jagoan berpeci & bersarung
menunggang **sisingaan** (tandu berbentuk singa yang ramah) yang dipikul dua pengusung berikat kepala merah,
diapit **umbul-umbul** tiga warna yang berkibar, awan **mega mendung** berlapis, dan tepi **tumpal** segitiga emas.
Merah marun, emas oker, krem & sedikit hijau toska.
**SKU:** AD033 · **Demo:** `/demo-sisingaan?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran khitanan / sunatan anak laki-laki (± 5–12 tahun), syukuran sunatan adat Sunda.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Tasyakuran **Khitanan**", mega mendung, dua umbul-umbul, ilustrasi arak-arakan sisingaan (bila `foto_sampul` diisi, foto si jagoan tampil di lingkaran emas di atas pelana), **nama panggilan** besar + nama lengkap, kartu **Kepada Yth.** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Tulisan memudar, umbul-umbul berkibar kencang, mega mendung tersibak, sisingaan berjalan melintas ke kanan, lalu tirai marun bertepi tumpal turun menuju halaman 1 |
| 1. Pengantin Sunat | Bismillah, "Sampurasun." + salam, kalimat pembuka, kartu lengkung marun: ilustrasi/foto (`anak_foto`), nama lengkap, panggilan, keterangan, "Putra dari Bapak … & Ibu …", **Arti Nama** (opsional). Tanggal lahir hanya tampil bila `anak_lahir` diisi |
| 2. Doa | Halaman marun dengan mega mendung, doa dalam kartu krem (bila kolom `kutipan` diisi) |
| 3. Acara | Kartu acara bertepi emas, tanggal besar, jam, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar hidangan (bila kolom `jamuan` diisi) |
| Kisah · Galeri | Opsional ("Menuju Hari Bahagia" & galeri berbingkai lengkung) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Jagoan | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Doa Tamu | Daftar ucapan |
| Penutup | Ilustrasi sisingaan, kalimat penutup, "Hatur nuhun", salam, nama Bapak & Ibu "beserta Ananda …" |

Menu bawah: **Pengantin Sunat · Acara · RSVP · Hadiah · Doa · Musik**, langsung tampil di halaman pertama.

## Kolom Sheets
`template` = `AD033`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si jagoan |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_lahir` | Tidak dipakai untuk khitanan (biarkan kosong) |
| `anak_keterangan` | mis. `Putra bungsu · 7 tahun` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si jagoan di kartu "Pengantin Sunat" (opsional, kosong → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si jagoan di sampul (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Khitanan"), mis. "Arak-arakan Sisingaan" |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Luqman: 17 |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Sisingaan, si jagoan, pengusung, umbul-umbul, mega mendung, tumpal & ikon dibuat orisinal langsung dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** marun `#5a1420`, marun tua `#380b13`, merah `#8e1b26`, emas oker `#e3ad45`, emas muda `#f5d488`, krem `#fbf1dc`, toska `#1f7a72`
**Font:** Yeseva One (judul & nama), Nunito (teks), Amiri (Bismillah)
