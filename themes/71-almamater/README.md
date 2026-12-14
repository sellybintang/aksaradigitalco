# 71 — Almamater (Reuni Alumni Kampus / Homecoming)

**Konsep:** reuni akbar alumni perguruan tinggi yang anggun & membanggakan, nuansa "pulang ke almamater". Motif utama
**sketsa tinta gedung kampus** bertiang dengan **menara jam**, **jaket almamater generik** di gantungan dengan **emblem
perisai fiktif** (buku terbuka + bintang), **panji/pennant kampus** (untaian bunting & panji felt bertuliskan nama
singkat), **Kartu Alumni** bertali untuk nama tamu, **anak tangga** & **catatan pinggir buku kuliah** (tulisan tangan
merah). Tanpa nama, warna resmi, atau lambang kampus sungguhan.
**SKU:** AD059 · **Demo:** `/demo-almamater?to=Nama+Tamu` · contoh link klien: `/reuni-sipilucn`
**Paling cocok untuk:** reuni akbar / homecoming alumni kampus, ikatan alumni fakultas/jurusan, temu alumni angkatan
(juga bisa untuk SMA). Netral semua agama (tanpa bismillah/ayat bawaan; kutipan hanya tampil bila kolom `kutipan` diisi).

## Animasi pembuka (khas tema ini)
1. Isi sampul memudar, layar berganti menjadi **kertas gambar berkisi** dengan bingkai marun dan kop "Gambar No. {tahun} · Gedung Almamater".
2. **Gedung kampus tergambar garis demi garis** seperti sketsa arsitek (±50 garis bergiliran: tanah, anak tangga, tiang, pediment, sayap gedung, jendela, menara, atap runcing, semak).
3. Bidang gedung & muka jam terisi, lalu **jarum menara jam berputar** (2 putaran jam / 4 putaran menit) dan berhenti tepat di **jam acara 1** (demo: 09.00).
4. **Panji-panji berkibar membuka** satu per satu (kiri marun, kanan dongker, puncak menara oker).
5. **"Welcome Home"** muncul (huruf merapat dari kabur) + nama penyelenggara + "Angkatan {tahun} · {n} Tahun".
6. Lapisan memudar naik → undangan terbuka (±5,6 detik). Mode hemat gerak: langsung terbuka.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kertas berkisi + bingkai garis ganda marun/kuningan, **untaian panji** berayun di atas, emblem + "Reuni Akbar Alumni · {angkatan}", **sketsa gedung kampus** (panji berkibar pelan, jarum jam menunjuk jam acara), "Welcome Home", nama singkat besar, nama penyelenggara, tagline. **Kartu Alumni** bertali: Nama = tamu (`?to=`, kosong → Bapak/Ibu/Saudara/i), Angkatan, No. Anggota (dibuat otomatis dari nama tamu), barcode, "Tamu Undangan". Tanggal & tombol **Buka Undangan** |
| 1. Alumni | "Rekan Alumni · Selamat Datang Kembali", ajakan untuk Bapak/Ibu/Saudara/i; kartu berbingkai: **jaket almamater di gantungan + panji felt `{nama singkat}`** (atau foto bersama bila `foto_sampul`/`anak_foto` diisi), penyelenggara, nama singkat, stempel angkatan, tagline, Ketua Panitia & Narahubung (bila diisi). **Sambutan Panitia** di kertas bergaris bermargin merah + tanda tangan ketua panitia + catatan pinggir "sampai jumpa di kampus!" (hanya bila `anak_arti` diisi) |
| Sepatah Kata | Hanya bila `kutipan` diisi |
| Acara | Kartu **Homecoming Agenda**: kop emblem + rentang tahun (angkatan–acara), tiap acara = **Sesi I / Sesi II** dengan kolom jam besar, judul, tanggal, tempat & alamat, **Lihat Lokasi** & **Simpan Tanggal**; catatan tulisan tangan. Acara 2 kosong → sesi hilang. Kotak **Dress Code & Narahubung** + tombol **Chat Panitia** (WhatsApp, bila nomor terbaca). **Hitung mundur di muka menara jam** (atap menara + panji, cincin kuningan, garis menit, jarum detik menyapu, kaki menara bertiang) |
| Hidangan Reuni | `jamuan` sebagai **kartu menu jamuan** berbingkai kuningan (bila diisi) |
| Semester Demi Semester | `cerita` sebagai **timeline semester**: tahun ditulis tangan di margin merah, kartu "Semester I/II/III" bergaris buku tulis yang naik bertingkat seperti **anak tangga**, ditutup ikon tangga "…dan langkah itu membawa kita kembali ke sini." (bila diisi) |
| Galeri Kenangan | Opsional (`galeri`) |
| RSVP | **Formulir Registrasi Alumni** (kop marun, No. anggota, stempel "ALUMNI"): nama (terisi otomatis), Hadir/Berhalangan/Ragu, jumlah orang, pesan, tombol **Daftar Hadir** |
| Iuran | "Dana Abadi · Iuran Alumni": rekening sebagai **slip setoran** + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | **Buku Tamu**: inisial dalam medali marun, nama, status kehadiran, pesan |
| Penutup | Panji, sketsa gedung bergaris kuningan di atas marun gelap, "Welcome Home", terima kasih, "Salam hangat dari panitia", penyelenggara, angkatan · ketua panitia, emblem |

Menu bawah: **Alumni · Acara · RSVP · Iuran · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Reuni Akbar Alumni · {penyelenggara}**.

## Kolom Sheets (tab "Reuni")
`template` = `AD059`
| Kolom tab Reuni | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Ikatan Alumni Teknik Sipil Universitas Cendekia Nusantara` |
| `nama_singkat` | `anak_panggilan` | mis. `Sipil UCN` — tampil besar & di panji (kosong → kata pertama) |
| `angkatan` | `anak_angkatan` | mis. `Angkatan 2002` — angka tahunnya dipakai untuk "{n} Tahun", Kartu Alumni & kop agenda |
| `tema_acara` | `anak_keterangan` | tagline, mis. `25 Tahun Membangun Negeri` (kosong → "{n} Tahun Kembali ke Kampus") |
| `sambutan` | `anak_arti` | Sambutan panitia (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional (juga jadi tanda tangan sambutan) |
| `narahubung` | `narahubung` | mis. `Hendra · 0811-2020-2002` (nomor dipakai untuk tombol Chat Panitia) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → tanpa foto tampil jaket almamater & panji |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Reuni Akbar"); jamnya dipakai jarum menara jam |
| `acara2_*` | `resepsi_*` | Acara 2 opsional; kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `1998\|Ospek & Mabim\|…` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → Iuran Alumni |

## Aset
- Gedung kampus, menara jam, jaket almamater, emblem perisai, panji, Kartu Alumni, anak tangga & barcode dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** merah marun `#6b1d2a` / `#4a1220` / `#8a2f3e` (dominan), biru dongker `#1e2b47` / `#141d33` (aksen), kuningan `#b5863a`, oker `#d6a548`, putih gading `#f7f0e3` / `#efe3cc`, tinta `#3a2226`, tinta merah catatan `#a8322f`
**Font:** Libre Caslon Display (judul serif klasik), Libre Caslon Text (teks & miring), Barlow Condensed (label huruf kapital rapat), Kalam (catatan pinggir tulisan tangan)
