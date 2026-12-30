# Panduan Paket QR Usaha

Satu stand akrilik A6 dengan QR. Pelanggan memindai, melihat daftar harga, memilih, lalu mengirim pesanan ke WhatsApp toko.

## Yang didapat pembeli

- Halaman toko: daftar harga, status buka/tutup otomatis, petunjuk arah, Instagram, dan link ulasan
- Pesanan masuk rapi ke WhatsApp toko, lengkap dengan perkiraan total
- Stand akrilik A6 siap pajang
- Perubahan harga dan menu tanpa mencetak ulang QR

Belum termasuk: pembayaran online, QRIS, foto menu, dan stok otomatis. QRIS tetap dipajang terpisah oleh toko.

## Membuat toko baru

1. Minta data pembeli dengan formulir di bawah.
2. Salin `toko/src/kopi-teras.json` menjadi `toko/src/<nama-toko>.json`. Nama file menjadi alamat halaman dan **tidak boleh diganti setelah QR dicetak**.
3. Ubah isinya, lalu **hapus baris `"contoh": true`**.
   - `gaya`: `blirik` (hijau enamel), `kotak` (biru kain), atau `pangkas` (hitam barbershop)
   - `wa`: diawali 62, contoh `6281234567890`
   - `harga`: angka tanpa titik, contoh `18000`
   - barang kosong: tambahkan `"habis": true`
4. Jalankan `node tools/toko.js <nama-toko>`. Data yang salah akan ditolak dengan penjelasannya.
5. Push ke `main`, lalu buka alamat halamannya di HP.
6. Kirim `output/stand-qr/<nama-toko>.pdf` ke percetakan.
7. Sebelum dikirim ke pembeli, **pindai stand yang sudah jadi** dan coba kirim satu pesanan.

Untuk mengubah harga: edit file JSON, ulangi langkah 4 dan 5. QR tidak berubah.

## Pesan untuk percetakan

```
Halo kak, mau tanya harga stand akrilik A6 (10,5 x 14,8 cm), model L atau T, akrilik bening 2 mm dengan cetak stiker full color 1 sisi.
Mohon harga untuk 1 pcs, 5 pcs, dan 10 pcs, serta lama pengerjaannya.
File PDF sudah siap, ukuran 11,1 x 15,4 cm termasuk bleed 3 mm.
```

## Harga

| | |
|---|---|
| Harga jual uji | Rp89.000, termasuk halaman 1 tahun |
| Perpanjangan | Rp49.000/tahun |
| Modal stand maksimal | Rp35.000 |

Kalau modal stand di atas Rp35.000, naikkan harga jual. Sampaikan biaya perpanjangan **sebelum** pembeli membayar.

## Formulir data pembeli

```
Terima kasih kak 🙏 Mohon isi data berikut:

Nama usaha:
Jenis usaha:
Nomor WhatsApp penerima pesanan:
Alamat:
Link Google Maps:
Instagram (kalau ada):
Jam buka tiap hari:
Daftar menu/layanan dan harga (boleh foto):
Pilihan gaya: hijau / biru / hitam
```

## Teks penawaran

**Datang langsung** (bawa stand contoh):
```
Permisi kak, saya bikin stand QR untuk toko. Boleh coba scan sebentar?
Pelanggan bisa lihat menu, pilih, lalu pesanannya masuk ke WhatsApp kakak.
Kalau harga berubah, QR-nya tidak perlu dicetak lagi.
```

**Lewat WhatsApp:**
```
Halo kak, saya [NAMA] dari Aksara Digital. Saya membuat stand QR untuk toko: pelanggan scan, lihat daftar harga, lalu pesan lewat WhatsApp kakak.

Ini contohnya: [LINK CONTOH]

Rp89.000 sudah termasuk stand akrilik dan halaman toko selama 1 tahun. Perpanjangan Rp49.000 per tahun, boleh tidak diperpanjang. Kalau kakak tertarik, saya buatkan contoh dengan nama toko kakak dulu.
```

Tawarkan ke 10 usaha. Lanjut ke Shopee hanya kalau minimal 2 membayar.

## Sebelum menjual ke pembeli pertama

- **Pakai domain sendiri.** QR yang sudah dicetak berhenti berfungsi kalau alamat situs berubah. Alamat `aksaradigitalco.pages.dev` menumpang layanan gratis. Setelah punya domain, ubah `SITUS` di `tools/toko.js`, lalu buat ulang semua stand.
- **Ulasan Google:** jangan menawarkan hadiah untuk ulasan dan jangan memakai logo Google.
- **Isi halaman bersifat publik.** Jangan memasukkan data pribadi selain yang memang ingin dipajang toko.
