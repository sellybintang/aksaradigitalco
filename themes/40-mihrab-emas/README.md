# 40 — Mihrab Emas (Aqiqah & Kelahiran)

**Konsep:** islami yang anggun & netral (cocok untuk putra maupun putri). Hijau zamrud, krem gading & mint lembut,
garis emas tipis, **lengkung mihrab runcing** sebagai motif utama, pola geometri bintang delapan (orisinal),
dan lentera gantung yang berpendar lembut. Berbeda dari tema 18 Arabesque (pernikahan Maroko hijau-emas yang padat):
tema ini lebih lapang, banyak ruang putih gading, dan berpusat pada lengkung mihrab.
**SKU:** AD028 · **Demo:** `/demo-mihrab-emas?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran aqiqah, syukuran kelahiran, walimatul aqiqah.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan **Tasyakuran Aqiqah**", mihrab dengan dua daun pintu berpola bintang & bingkai emas berlapis, empat lentera gantung, nama si kecil, **kartu nama tamu** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Daun pintu terbuka keluar, cahaya lembut memancar dari dalam mihrab, lentera berayun, kamera masuk lewat lengkung, lalu langsung ke halaman 1 |
| 1. Si Kecil | Bismillah (Arab), salam, kalimat pengantar, kartu "Telah lahir dengan selamat": foto berbingkai mihrab (atau ilustrasi bayi di ayunan bulan sabit), nama, tanggal & jam lahir, keterangan (berat/panjang), arti nama |
| 2. Orang Tua & Doa | "Putra/Putri dari" Bapak … & Ibu … (foto keluarga opsional), doa untuk si kecil (bila kolom `kutipan` diisi) |
| 3. Acara | Kartu gading berpuncak lengkung, tanggal besar, jam + keterangan waktu salat (mis. **Ba'da Ashar**), alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar hidangan (bila kolom `jamuan` diisi) |
| Cerita · Galeri | Opsional (galeri berbingkai jendela lengkung + lightbox) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Amplop digital dengan tombol Salin — **hanya tampil** bila kolom `rekening` atau `alamat_kado` diisi |
| Doa & Ucapan | Daftar doa tamu |
| Penutup | Mihrab kecil dengan lentera, kalimat penutup, "Jazakumullah khairan katsiran", salam, nama keluarga |

Menu bawah: **Si Kecil · Acara · RSVP · Hadiah · Doa · Musik** (tombol min. 58×50 px), langsung tampil di halaman pertama.
Putra/putri dibaca otomatis dari `anak_keterangan` (mengandung "Putra"/"Putri"); bila tidak ada → "buah hati".

## Kolom Sheets
| Kolom | Isi |
|---|---|
| `template` | `AD028` |
| `anak_nama` / `anak_panggilan` | Nama lengkap & panggilan si kecil |
| `anak_lahir` | Tanggal (& jam) lahir, mis. `2027-01-10 04:30` (jam boleh kosong) |
| `anak_keterangan` | Mis. `Putra pertama · 3,2 kg · 49 cm` |
| `anak_arti` | Arti nama |
| `anak_foto` / `foto_sampul` | Foto bayi (opsional; kosong → ilustrasi). `foto_sampul` juga tampil samar di dalam mihrab sampul |
| `foto_berdua` | Foto keluarga (opsional) |
| `pria_*` / `wanita_*` | Ayah / Ibu (boleh kosong) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Aqiqah") |
| `resepsi_*` | Acara kedua opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan` / `kutipan_sumber` | Doa untuk si kecil, mis. QS. Al-Furqan: 74 |
| `cerita`, `galeri`, `jamuan` | Opsional |
| `rekening` (`Bank\|Nomor\|Nama`), `alamat_kado` | Opsional, untuk bagian Kado untuk Si Kecil |

## Aset
- Semua gambar (mihrab, pintu berpola bintang, lentera, ilustrasi bayi, pola latar) adalah SVG/CSS orisinal di `theme.js` / `theme.css`; tanpa file gambar luar.
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** zamrud `#0e4537`, zamrud muda `#1f6b55`, gading `#fbf7ec`, mint `#e4f2eb`, emas `#c9a24f`, emas muda `#e8d08f`
**Font:** Cormorant Garamond (judul & nama), Karla (teks), Amiri (Bismillah)
