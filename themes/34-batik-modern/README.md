# 34 — Batik Modern (Pernikahan)

**Konsep:** batik Indonesia yang ditafsir ulang secara grafis & kekinian — bukan nuansa sogan/joglo klasik.
Motif **kawung**, **parang** dan **mega mendung** digambar sebagai garis/bidang SVG yang tegas dan berskala besar,
dipadukan dengan tipografi editorial, ruang lega, dan bingkai foto lengkung. Cocok untuk pasangan muda yang bangga
pada warisan budaya.
**Demo:** `/demo-batik-modern?to=Nama+Tamu`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Dua helai kain parang (bertepi tumpal terakota) tersingkap ke tepi layar; garis "canting" menggambar medali kawung yang membingkai foto sampul, teks nama & tanggal melingkar berputar pelan; awan mega mendung; nama mempelai, tanggal, nama tamu, tombol **Buka Undangan** |
| Buka | Isi sampul memudar, kedua helai kain kembali menutup layar, lalu sampul memudar ke halaman pembuka |
| Pembuka | Foto berdua dalam bingkai lengkung, blok motif parang, stempel kawung berputar, nama bertata letak editorial, tanggal vertikal, kota |
| Kutipan | Indigo, roset kawung besar & dua awan mega mendung (bila kolom `kutipan` diisi) |
| Mempelai | Foto lengkung dengan bayangan blok terakota, orang tua, Instagram |
| Hitung Mundur | Tanggal besar, sel hitung mundur berbentuk lengkung, tombol kalender |
| Acara | Kartu akad & resepsi: penanda tanggal indigo + tepi parang, jam + zona (WIB/WITA/WIT), Lihat Peta & Kalender |
| Kisah · Galeri | Opsional; galeri mozaik (foto pertama lengkung), disembunyikan bila `tanpa_foto` = ya |
| RSVP · Amplop · Ucapan | Kartu form krem bertepi parang, kartu rekening indigo dengan chip emas & pita parang (salin nomor) + alamat kado, ucapan dengan inisial |
| Penutup | Latar terakota, Terima Kasih, nama mempelai, keluarga, kredit foto, awan mega mendung |

Setiap halaman diberi tepi kain (selvedge) bermotif parang di kiri & kanan, bernomor 01, 02, … seperti majalah.

## Tanpa foto
Foto sampul & pembuka diganti monogram inisial di atas motif kawung/parang; foto mempelai diganti huruf awal
dalam lingkaran indigo di atas motif parang.

## Aset & gaya
Semua motif dibuat dengan SVG/CSS di `theme.js` / `theme.css` (pola latar dibuat sebagai data-URI saat render).
Musik bawaan: `assets/music/default-wedding.mp3`. Animasi dimatikan bila `prefers-reduced-motion`.

**Warna:** indigo `#1a2850` / `#111b3a`, terakota `#c4623a` / `#e8946a`, krem `#faf6ee` / `#f4ede1`, emas `#c9a25c`
**Font:** Fraunces (judul & nama), Outfit (teks & label)
