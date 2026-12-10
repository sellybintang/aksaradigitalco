# 48 — Kirab Kencana (Khitanan / Sunatan, adat Jawa)

**Konsep:** anggun & khidmat seperti kirab pengantin sunat di Solo–Yogyakarta. Si jagoan berbeskap hitam, blangkon
sogan, jarik batik & ronce melati menunggang **kuda putih berhias** (pelana batik parang, kalung emas, jambul),
dipayungi **payung agung keemasan** yang dibawa abdi dalem berlurik. Di belakangnya **gunungan (kayon)**, hiasan
**janur kuning** di sudut, pita **batik parang** di tepi halaman, tekstur **kawung**, dan ikon **gong gamelan**.
Cokelat sogan, cokelat tua, krem, emas antik & sedikit hijau tua. Versi Jawa yang lebih kalem dari 45 Sisingaan (Sunda, meriah).
**SKU:** AD036 · **Demo:** `/demo-kirab-kencana?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran khitanan / sunatan anak laki-laki (± 5–12 tahun), sunatan adat Jawa dengan kirab.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Pita parang atas-bawah, janur kuning berayun di dua sudut, gunungan samar, "Sugeng Rawuh · Undangan Tasyakuran **Khitanan**", ilustrasi kirab (bila `foto_sampul` diisi, foto si jagoan tampil di lingkaran emas menggantikan si jagoan), **nama panggilan** besar + nama lengkap, kartu **Kepada Yth.** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Tulisan memudar, kirab melintas ke kanan sambil payung berputar, gunungan membesar; dua panel batik kawung menutup dari kiri-kanan membawa separuh gunungan sampai bertemu di tengah (kayon bergoyang), lalu terbelah lagi seperti kelir wayang dibuka menuju halaman 1. `prefers-reduced-motion` → sampul langsung hilang |
| 1. Pengantin Sunat | Bismillah, "Sugeng Rawuh" + salam, kalimat pembuka, kartu lengkung sogan: ilustrasi/foto (`anak_foto`), nama lengkap, panggilan, keterangan, "Putra dari Bapak … & Ibu …", **Arti Nama** (opsional). Tanggal lahir hanya tampil bila `anak_lahir` diisi |
| 2. Pitutur & Doa | Halaman cokelat dengan gunungan samar, doa dalam kartu krem berbingkai ganda (bila kolom `kutipan` diisi) |
| 3. Acara | Kartu bersudut emas, ikon gong, hari · tanggal besar · bulan, jam, alamat, tombol Petunjuk Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | "Hidangan Kenduri" (bila kolom `jamuan` diisi) |
| Kisah · Galeri | Opsional ("Lampah Si Jagoan" dengan ikon payung & galeri berbingkai lengkung) |
| RSVP | Halaman hijau tua: konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Jagoan | Rekening & alamat kado dengan tombol Salin — **hanya tampil bila `rekening` / `alamat_kado` diisi** |
| Doa Tamu | Daftar ucapan ("Pangestu Tamu") |
| Penutup | Kirab di depan gunungan, kalimat penutup, "Matur Nuwun", salam, nama Bapak & Ibu "beserta Ananda …" |

Menu bawah: **Pengantin Sunat · Acara · RSVP · Kado · Doa · Musik**, langsung tampil di halaman pertama.

## Kolom Sheets
`template` = `AD036`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap si jagoan |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama lengkap), tampil besar di sampul |
| `anak_lahir` | Tidak dipakai untuk khitanan (biarkan kosong) |
| `anak_keterangan` | mis. `Putra sulung · 9 tahun` |
| `anak_arti` | Arti nama (opsional) |
| `anak_foto` | Foto si jagoan di kartu "Pengantin Sunat" (opsional, kosong → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `foto_sampul` | Foto si jagoan di sampul (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Khitanan"), mis. "Kirab Pengantin Sunat" |
| `resepsi_*` | Acara kedua, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Luqman: 13 |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Kuda, si jagoan, abdi dalem, payung agung, gunungan, janur, pola parang & kawung, serta ikon gong dibuat orisinal langsung dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar).
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** cokelat tua `#2c1a0e`, sogan `#6b3f1f`, sogan tua `#4a2a14`, emas antik `#c9a24f`, emas muda `#e8d08e`, krem `#f5ead4`, hijau tua `#2d4630`
**Font:** Cinzel (judul), Cormorant Garamond (nama & kutipan), Lato (teks), Amiri (Bismillah)
