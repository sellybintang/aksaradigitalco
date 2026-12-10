# 44 — Kubah Biru (Khitanan / Sunatan)

**Konsep:** islami yang anggun & gagah untuk khitanan putra. Biru tua (navy) & biru kerajaan, putih perak, sentuhan emas lembut;
**siluet kubah bawang & menara masjid**, bulan sabit, **roset ubin girih bintang delapan** (geometri orisinal), lentera gantung berkubah.
Berbeda dari 40 Mihrab Emas (zamrud-emas, lengkung mihrab): di sini biru-perak, langit kubah, dan pola ubin.
**SKU:** AD032 · **Demo:** `/demo-kubah-biru?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran khitanan, walimatul khitan, syukuran sunatan.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Tasyakuran **Khitanan**", roset ubin dengan bulan sabit (foto si jagoan di tengah bila `foto_sampul` diisi), empat lentera, nama si jagoan, **kartu Kepada Yth.** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal, tombol **Buka Undangan**, siluet kubah & menara di bawah |
| Pembukaan sampul | Keping ubin tersusun satu per satu, siluet kubah naik dari bawah |
| Buka | Keping ubin terbang melebar sambil roset berputar, kubah naik & membesar, bulan sabit bercahaya, layar memutih lembut → halaman 1 |
| 1. Putra Kami | Bismillah (Arab), salam, kalimat pengantar, kartu berbingkai kubah: foto (atau ilustrasi anak berpeci & baju koko), nama, panggilan, keterangan, "Putra dari Bapak … & Ibu …", arti nama. Tanggal lahir hanya tampil bila `anak_lahir` diisi |
| 2. Doa untuk Ananda | Kutipan doa (mis. QS. Al-Furqan: 74), foto keluarga berbingkai kubah (opsional). Tidak tampil bila `kutipan` & `foto_berdua` kosong |
| 3. Acara | Kartu putih berlencana bintang, tanggal besar, jam + keterangan waktu salat (mis. **Ba'da Dzuhur**), alamat, tombol Lihat Lokasi & Simpan Tanggal, hitung mundur segi delapan |
| Jamuan · Kisah · Galeri | Opsional (`jamuan`, `cerita` → "Perjalanan …", `galeri` berbingkai kubah + lightbox) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Jagoan | Rekening/alamat kado dengan tombol Salin — **hanya tampil** bila `rekening` atau `alamat_kado` diisi |
| Doa & Ucapan | Daftar doa tamu |
| Penutup | Lentera, kalimat penutup, "Jazakumullah khairan katsiran", salam, nama keluarga, siluet kubah |

Menu bawah: **Putra Kami · Acara · RSVP · Hadiah · Doa · Musik**.

## Kolom Sheets
| Kolom | Isi |
|---|---|
| `template` | `AD032` |
| `anak_nama` / `anak_panggilan` | Nama lengkap & panggilan si jagoan |
| `anak_keterangan` | Mis. `Putra pertama · 10 tahun` |
| `anak_lahir` | Tidak dipakai untuk khitanan (kosongkan) |
| `anak_arti`, `anak_foto`, `foto_sampul`, `foto_berdua` | Opsional (tanpa foto → ilustrasi) |
| `pria_*` / `wanita_*` | Ayah / Ibu |
| `akad_*` | Acara utama (judul kosong → "Walimatul Khitan") |
| `resepsi_*` | Acara kedua opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `cerita`, `galeri`, `jamuan`, `rekening`, `alamat_kado` | Opsional |

## Aset
- Roset ubin, siluet kubah & menara, lentera, ilustrasi anak berpeci & pola latar: SVG/CSS orisinal di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** navy `#0d1f4a`, navy gelap `#07122b`, biru kerajaan `#1d3f8f`, es `#eef3fb`, perak `#c3cee3`, emas lembut `#d6b56a`
**Font:** Marcellus (judul & nama), Nunito (teks & angka), Amiri (Bismillah)
