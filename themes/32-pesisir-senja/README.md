# 32 — Pesisir Senja (Pernikahan, pantai saat matahari terbenam)

**Konsep:** pernikahan di tepi pantai pada golden hour. Langit peach → koral → lavender petang, matahari terbenam dengan
kilau pantulan di laut, ombak berlapis yang bergerak pelan, siluet pohon kelapa, burung camar, kerang & bintang laut di pasir.
Tren 2026: bingkai foto melengkung (arch), kartu bening "vellum" (berembun, semi transparan), serif anggun + aksen tulisan tangan.
Warna halaman bergeser dari senja hangat (atas) ke petang (tengah) lalu malam berbintang (penutup).
**SKU:** AD020 · **Demo:** `/demo-pesisir-senja?to=Nama+Tamu`
**Paling cocok untuk:** pernikahan di pantai/resor (Bali, Lombok, dll.), resepsi sore/senja, pasangan penyuka laut.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Matahari perlahan turun ke cakrawala, ombak bergulung masuk, lalu "Undangan Pernikahan", nama kedua mempelai (tulisan tangan) & tanggal muncul; kartu vellum berisi **Kepada Yth. [nama tamu]** + tombol **Buka Undangan**. Gerak tetap: ombak, kilau pantulan, matahari berdenyut lembut, kelapa bergoyang |
| Buka | Matahari tenggelam ke laut & langit meredup menjadi malam, lalu halaman pertama muncul |
| 1. Pembuka | Foto sampul dalam bingkai arch (matahari kecil di puncaknya), nama, tanggal, satu kalimat pembuka |
| 2. Kutipan | Kartu vellum + ikon kerang; foto berdua dalam arch kecil (bila kolom `kutipan` diisi) |
| 3. Mempelai | Kalimat undangan, mempelai pria & wanita (foto arch atau **inisial di atas ilustrasi senja** bila tanpa foto), orang tua, Instagram |
| 4. Acara | Kartu vellum akad & resepsi: tanggal, jam + zona waktu (WIB/WITA/WIT), tempat, alamat, Lihat Lokasi & Simpan Tanggal |
| 5. Hitung mundur | Jendela arch berisi ilustrasi senja beranimasi, 4 kotak hitung mundur, tanggal |
| 6. Kisah | Linimasa dengan penanda kerang (bila kolom `cerita` diisi) |
| 7. Galeri | Mozaik bingkai arch, foto pertama besar; ketuk untuk memperbesar |
| 8. RSVP | Form kehadiran bening di langit petang |
| 9. Amplop Digital | Rekening (tombol Salin Nomor) & alamat kado (Salin Alamat); disembunyikan bila kosong |
| 10. Ucapan | Daftar ucapan tamu |
| Penutup | Malam berbintang, bulan sabit & jalur cahaya bulan di laut, siluet kelapa, "Terima Kasih", nama mempelai, kredit foto |

Menu bawah: **Mempelai · Acara · Galeri · RSVP · Hadiah · Ucapan · Musik**.

## Kolom Sheets
Kolom pernikahan standar: `pria_*`, `wanita_*`, `akad_*`, `resepsi_*`, `zona_waktu`, `kutipan`, `cerita` (tahun|judul|isi),
`galeri`, `foto_sampul` (arch pembuka), `foto_berdua` (kutipan, atau hitung mundur bila kutipan kosong), `rekening`,
`alamat_kado`, `kredit_foto`. Semua foto opsional: tanpa foto tetap tampil ilustrasi senja + inisial.

## Aset
Semua gambar (matahari, ombak, kelapa, camar, kerang, bintang laut, bulan, bintang) dibuat dengan SVG/CSS di `theme.js` / `theme.css`.
Musik bawaan: `assets/music/default-wedding.mp3`. Gerak berulang dimatikan bila perangkat meminta `prefers-reduced-motion`.

**Warna:** peach `#fbd3b6`, koral `#e9806a`, emas senja `#f4b46c`, lavender `#9a86bb`, petang `#4a4279`, malam `#1c1b3c`, tinta plum `#432a48`
**Font:** Great Vibes (nama & aksen tulisan tangan), Cormorant Garamond (judul & teks serif), Jost (label, tombol, form)
