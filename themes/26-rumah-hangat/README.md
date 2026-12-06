# 26 — Rumah Hangat (Syukuran Rumah Baru)

**Konsep:** modern, segar & ramah. Dinding pasir, pintu lengkung hijau sage dengan kusen terakota, tanaman pot,
dan ilustrasi garis rumah modern. Berbeda dari tema 25 (krem-emas-navy, cat air), tema ini lebih santai & kekinian.
**SKU:** AD014 · **Demo:** `/demo-rumah-hangat?to=Nama+Tamu`
**Paling cocok untuk:** syukuran / tasyakuran rumah baru, pindahan rumah, selamatan rumah, open house.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Tasyakuran **Rumah Baru**", pintu lengkung dengan papan "Selamat Datang" & dua tanaman pot, **keset bertuliskan nama tamu** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), "Keluarga Bp. … & Ibu …", tanggal, tombol **Buka Pintu** |
| Buka | Daun pintu berayun ke dalam, cahaya lampu hangat dari dalam rumah, kamera masuk lewat pintu, lalu langsung ke halaman 1 |
| 1. Sambutan | "Selamat Datang di Rumah Kami", kalimat undangan, foto keluarga lengkung (opsional), kartu Bapak & Ibu (inisial bila tanpa foto) |
| 2. Doa untuk Rumah | Kutipan doa dalam jendela lengkung bercahaya (tampil bila kolom `kutipan` diisi) |
| 3. Acara | Kartu acara **berbentuk rumah**, tanggal besar, alamat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar hidangan bergaris titik (bila kolom `jamuan` diisi) |
| Cerita rumah · Galeri | Opsional (galeri berbingkai jendela lengkung) |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Doa Tamu | Daftar ucapan |
| Penutup | Ilustrasi rumah, kalimat penutup, nama keluarga |
| *(tanpa Amplop Digital)* | Kolom `rekening` & `alamat_kado` diabaikan |

Menu bawah: **Beranda · Acara · RSVP · Doa Tamu · Musik** (tombol min. 58×50 px), langsung tampil di halaman pertama.

## Kolom Sheets
Sama dengan tema 25 Rumah Baru (lihat `themes/25-rumah-baru/README.md`): `template` = `AD014`,
`pria_*` = Bapak, `wanita_*` = Ibu, `foto_sampul` = foto rumah (tampil samar di balik pintu saat dibuka),
`akad_*` / `resepsi_*` = acara, `kutipan`, `cerita`, `galeri`, `jamuan`.

## Aset
- `assets/rumah-hangat/rumah-garis.svg` — ilustrasi orisinal gaya garis + blok warna (SVG).
- Pintu, tanaman pot & lampu dibuat langsung dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/rumah-baru.mp3` (sama dengan tema 25; bisa diganti di `meta.json`).

**Warna:** pasir `#f4ebde`, sage `#7f9c86`, hijau tua `#2f4a3c`, terakota `#c8664a`, kuning hangat `#f0c58a`
**Font:** Fraunces (judul & nama), DM Sans (teks)
