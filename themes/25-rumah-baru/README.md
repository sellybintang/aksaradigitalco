# 25 — Rumah Baru (Syukuran Rumah Baru)

**Konsep:** elegan, hangat & universal — krem lembut, bingkai emas ganda, bunga cat air di sudut, teks navy,
dan ilustrasi cat air **rumah modern minimalis** saat golden hour (tanpa ornamen etnik, cocok untuk rumah siapa saja).
**SKU:** AD013 · **Demo:** `/demo-rumah-baru?to=Nama+Tamu`
**Paling cocok untuk:** syukuran / tasyakuran rumah baru, pindahan rumah, selamatan rumah.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Syukuran Rumah Baru", "Hadirilah & Berdoalah Bersama Kami", **Kepada Yth. [nama tamu dari `?to=`]** (kosong → "Bapak/Ibu/Saudara/i"), "Keluarga Bp. … & Ibu …", tanggal + keterangan waktu, ilustrasi rumah (atau foto rumah), ikon **Konfirmasi Kehadiran** · tombol **Buka Undangan** · ikon **Denah Lokasi** (bila kolom maps diisi) |
| Buka | Tulisan & bunga memudar, kamera masuk ke rumah, lalu langsung ke halaman 1 (tidak ada halaman yang diulang) |
| 1. Doa & Makna Rumah | Latar malam berlentera, kutipan doa (mis. QS. Al-Mu'minun: 29) dalam bingkai emas ganda |
| 2. Tuan Rumah | Kalimat undangan, foto keluarga (opsional), kartu Bapak & Ibu |
| 3. Hitung mundur | Kotak navy berangka emas |
| 4. Acara, Lokasi & Jamuan | Kartu acara, alamat lengkap, tombol **Denah Lokasi** & Simpan Tanggal, ringkasan menu jamuan |
| Cerita rumah · Galeri | Opsional |
| RSVP | Konfirmasi kehadiran + kolom **Titipan Doa** |
| Doa Tamu | Daftar titipan doa |
| Penutup | Ilustrasi rumah, kotak "Jazakumullah Khairan Katsiran", nama keluarga |
| *(tanpa Amplop Digital)* | Di syukuran, tuan rumah yang menjamu tamu. Kolom `rekening` & `alamat_kado` diabaikan |

**Navigasi:** tanpa panah samping; geser/ketuk + titik emas di atas menu bawah; bingkai emas di setiap halaman.
Menu bawah: **Beranda · Acara · RSVP · Doa Tamu · Musik** (tombol min. 58×50 px). Judul tab: "Syukuran Rumah Baru · Keluarga Ahmad & Sarah";
saat memuat: "Undangan Syukuran Rumah Baru" (rute demo) / "Undangan Digital" (umum).
Keterangan waktu otomatis dari jam acara (perkiraan): 12.30–14.59 Ba'da Dzuhur · 15.30–17.29 Ba'da Ashar ·
18.30–19.29 Ba'da Maghrib · 19.30–20.59 Ba'da Isya. Di luar rentang itu tidak ditampilkan.

## Arti kolom Sheets untuk tema ini
| Kolom | Diisi |
|---|---|
| `template` | `AD013` |
| `pria_nama`, `pria_panggilan` | Nama Bapak (tanpa "Bapak"), mis. `Ahmad Fauzi` / `Ahmad` → tampil "Bp. Ahmad" |
| `wanita_nama`, `wanita_panggilan` | Nama Ibu, mis. `Sarah Amalia` / `Sarah` → tampil "Ibu Sarah" (boleh kosong) |
| `pria_foto`, `wanita_foto` | Opsional, foto bundar di kartu tuan rumah |
| `foto_sampul` | Foto rumah (kosong → ilustrasi rumah modern) |
| `foto_berdua` | Foto keluarga (opsional) |
| `akad_judul`, `akad_mulai`, `akad_tempat`, `akad_alamat` | Acara utama. Judul kosong → "Syukuran Rumah Baru". Jam selesai kosong → "– selesai" |
| `resepsi_*` | Acara kedua, opsional (judul kosong → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Al-Mu'minun: 29 |
| `cerita` | Cerita rumah: `2025|Mulai Membangun|Isi cerita` (satu momen per baris) |
| `galeri` | Foto sudut rumah |
| `jamuan` | Opsional: daftar hidangan, mis. `Nasi Tumpeng|Sate Ayam|Es Buah` → ringkasan "Jamuan yang Kami Siapkan" |

## Aset
- `assets/rumah-baru/rumah-modern.svg` — ilustrasi orisinal bergaya cat air (SVG, tajam di semua layar, ±10 KB).
  Untuk memakai ilustrasi lain (mis. cat air dari generator gambar), ganti file ini atau ubah konstanta `ART` di `theme.js`
  (rasio ±540:320; tepi gambar otomatis dipudarkan ke krem).
- `bunga-kiri-atas.webp`, `bunga-kanan-bawah.webp` — dipotong dari gambar referensi desain; garis bingkai di dalamnya pas dengan bingkai CSS sampul.
- Musik bawaan: `assets/music/rumah-baru.mp3`.

**Warna:** emas `#c19a6b`, krem `#f7f3e4`, navy `#192f5d`, sage `#9dc183`, terakota `#e2725b`
**Font:** Merriweather (teks sampul & kutipan), Great Vibes (kaligrafi), Playfair Display SC (nama & judul), Montserrat (detail)
