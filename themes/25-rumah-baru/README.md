# 25 — Rumah Baru (Syukuran Rumah Baru)

**Konsep:** elegan & bertradisi — krem lembut, bingkai emas ganda, ornamen bunga garis emas di sudut,
judul kaligrafi emas, teks navy, dan ilustrasi cat air rumah **Joglo** saat golden hour.
**SKU:** AD013 · **Demo:** `/demo-rumah-baru?to=Nama+Tamu`
**Paling cocok untuk:** syukuran / tasyakuran rumah baru, pindahan rumah, selamatan rumah.

| Bagian | Bentuk di tema |
|---|---|
| Sampul = kartu undangan utuh | Persis desain referensi, muat satu layar HP: bingkai emas ganda + bunga cat air (kiri atas & kanan bawah), "UNDANGAN SYUKURAN RUMAH BARU", "Hadirilah & Berdoalah Bersama Kami", "Kepada Yth. Bapak/Ibu/Saudara/i, [Nama Tamu]:", kalimat undangan, "Keluarga Bp. … & Ibu …", tanggal + keterangan waktu, ilustrasi Joglo (atau foto rumah), "Kediaman Baru Kami", kotak penutup "Jazakumullah Khairan Katsiran", lalu ikon **Konfirmasi Kehadiran** · tombol **Buka Undangan** · ikon **Denah Lokasi** (hanya bila kolom maps diisi) |
| Buka | Tulisan & bunga memudar, kamera masuk ke rumah Joglo, lalu langsung ke halaman Doa & Keluarga (kartu tidak diulang) |
| Doa | Latar navy, "Bismillahirrahmanirrahim" + kutipan |
| Tuan rumah | "Kami mengundang Bapak/Ibu/Saudara/i, Sahabat & Kerabat…", kartu Bapak & Ibu |
| Hitung mundur | Kotak navy berangka emas |
| Acara | Kartu berbingkai emas, "Kediaman Baru Kami", tombol peta & kalender, ilustrasi Joglo di bawah |
| Cerita rumah · Galeri · RSVP · Ucapan | Gaya emas–navy yang sama (cerita & galeri opsional) |
| *(tanpa Amplop Digital)* | Sengaja tidak ada bagian hadiah/rekening: di syukuran, tuan rumah yang menjamu tamu. Kolom `rekening` & `alamat_kado` diabaikan |
| Penutup | Kotak "Merupakan suatu kebahagiaan & kehormatan…", "Jazakumullah Khairan Katsiran", nama keluarga |

## Arti kolom Sheets untuk tema ini
Kolom sama dengan undangan pernikahan, tidak perlu kolom baru.

| Kolom | Diisi |
|---|---|
| `template` | `AD013` |
| `pria_nama`, `pria_panggilan` | Nama Bapak (tanpa "Bapak"), mis. `Ahmad Fauzi` / `Ahmad` → tampil "Bp. Ahmad" |
| `wanita_nama`, `wanita_panggilan` | Nama Ibu, mis. `Sarah Amalia` / `Sarah` → tampil "Ibu Sarah" (boleh kosong) |
| `pria_foto`, `wanita_foto` | Opsional, foto bundar di kartu tuan rumah |
| `foto_sampul` | Foto rumah (kosong → ilustrasi Joglo) |
| `foto_berdua` | Foto keluarga (opsional) |
| `akad_judul`, `akad_mulai`, `akad_tempat`, `akad_alamat` | Acara utama. Judul kosong → "Syukuran Rumah Baru". Jam selesai kosong → "– selesai" |
| `resepsi_*` | Acara kedua, opsional (judul kosong → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Doa, mis. QS. Al-Mu'minun: 29 |
| `cerita` | Cerita rumah: `2025|Mulai Membangun|Isi cerita` (satu momen per baris) |
| `galeri` | Foto sudut rumah |

| `jamuan` | Opsional: daftar hidangan, mis. `Nasi Tumpeng|Sate Ayam|Es Buah` → tampil "Jamuan yang Kami Siapkan" di halaman Acara |

**Alur "masuk ke rumah baru":** Sampul berupa kartu undangan (Buka Undangan + ikon RSVP & Map) →
Doa & Keluarga (latar malam, lentera menyala) → Hitung mundur → Acara + Jamuan → Cerita rumah →
Galeri → RSVP (titipan doa) → Doa Tamu → Penutup.
**Navigasi:** tanpa panah samping; geser/ketuk + titik emas di atas menu bawah; bingkai emas di setiap halaman.
Judul tab: "Syukuran Rumah Baru · Keluarga Ahmad & Sarah". Menu bawah: **Beranda · Acara · RSVP · Doa Tamu · Musik**.
Keterangan waktu otomatis dari jam acara (perkiraan): 12.30–14.59 Ba'da Dzuhur · 15.30–17.29 Ba'da Ashar ·
18.30–19.29 Ba'da Maghrib · 19.30–20.59 Ba'da Isya. Di luar rentang itu tidak ditampilkan.

**Aset:** `assets/rumah-baru/joglo.webp`, `bunga-kiri-atas.webp`, `bunga-kanan-bawah.webp` (dipotong dari gambar referensi desain; garis bingkai di gambar bunga sudah pas dengan bingkai CSS sampul). Bila ada versi ilustrasi
tanpa teks yang lebih lengkap (rumah + taman + tamu) atau bunga cat air transparan, cukup ganti file ini.
**Warna:** emas `#c19a6b`, krem `#f7f3e4`, navy `#192f5d`, sage `#9dc183`, terakota `#e2725b`
**Font:** Cinzel Decorative (judul), Great Vibes (kaligrafi), Playfair Display SC (nama), Merriweather italic (kalimat), Montserrat (detail)
