# 36 — Minimalis Monokrom (Pernikahan, katalog galeri / majalah mode hitam-putih)

**Konsep:** undangan pernikahan yang benar-benar monokrom: kertas putih tulang `#f3f2ee` & hitam pekat `#0b0b0b`,
garis rambut 1px, kisi Swiss yang tegas, banyak ruang kosong, dan tipografi besar yang percaya diri: angka tanggal
raksasa (`18.09.27`), nama mempelai besar dengan kontras huruf isi vs huruf bergaris (outline), pita teks berjalan.
Semua foto otomatis hitam-putih (CSS `grayscale`) dan baru berwarna saat diperbesar / disentuh di galeri.
**Demo:** `/demo-minimalis-monokrom?to=Nama+Tamu`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Panel hitam bermonogram tersapu ke atas → baris teks naik dari balik masker → foto tersingkap dari bawah → nama mempelai (efek *difference* di atas foto), tanggal, nama tamu, tombol **Buka Undangan** |
| Buka | Baris teks naik keluar, panel hitam menutup dari bawah membawa monogram, lalu halaman isi muncul |
| Pembuka | Gaya sampul majalah: foto berdua besar, angka tanggal raksasa, nama & kota (tanpa foto → blok hitam berkisi + inisial bergaris) |
| Kutipan | Halaman hitam, tanda kutip raksasa bergaris, ayat miring (bila kolom `kutipan` diisi) |
| Mempelai | Bismillah, kalimat pengantar, foto 3:4 bernomor (tanpa foto → inisial bergaris), orang tua, Instagram |
| Acara | Tanggal raksasa + hari, baris akad & resepsi bergaya tabel: jam besar, zona (WIB/WITA/WIT), tempat, Petunjuk Arah & Simpan Tanggal |
| Hitung Mundur | Halaman hitam, angka besar kisi 2×2, tombol kalender, pita teks berjalan |
| Kisah · Galeri | Opsional; tahun bergaris; galeri kisi Swiss bernomor (1–9 foto), disembunyikan bila `tanpa_foto` = ya |
| RSVP · Amplop · Ucapan | Form bergaris bawah & pilihan kotak, kartu rekening hitam/putih selang-seling (salin nomor) + alamat kado, buku tamu |
| Penutup | "Terima Kasih" raksasa (isi + garis), nama mempelai, pita teks berjalan, kredit foto |

## Aset
Tanpa file gambar tambahan: semua hiasan (kisi, garis, panel, pita teks) dibuat dengan CSS/SVG di `theme.js` / `theme.css`.
Musik bawaan: `assets/music/default-wedding.mp3`.

**Warna:** putih tulang `#f3f2ee`, hitam `#0b0b0b`, abu `#66655f` (teks redup) — tanpa warna lain.
**Font:** Anton (judul, angka & nama), Instrument Serif (aksen miring, nama lengkap), Space Grotesk (teks & label).
