# 67 — Kenangan Sekolah (Reuni Akbar / Reuni Angkatan)

**Konsep:** reuni sekolah (SMA/SMP) bernuansa nostalgia retro. Pusatnya **papan tulis hijau berbingkai kayu** dengan
tulisan **kapur**, baki kapur & penghapus, coretan rumus samar, **lonceng tangan sekolah** dan **pesawat kertas**.
Motif pendukung: **meja kayu**, **kertas buku tulis** bergaris biru + margin merah, **seragam putih abu-abu**
(kerah putih, dasi abu-abu & lencana perisai generik), halaman **Buku Kenangan**, **polaroid berselotip** (foto atau
ilustrasi gedung sekolah), **Jadwal Pelajaran**, **Tata Tertib**, **Menu Kantin** & **Daftar Hadir**.
Tanpa nama/logo/lambang sekolah sungguhan — semua motif digambar orisinal (SVG/CSS).
**SKU:** AD055 · **Demo:** `/demo-kenangan-sekolah?to=Nama+Tamu` · contoh link klien: `/reuni-smaga-2007`
**Paling cocok untuk:** reuni akbar / reuni angkatan sekolah, temu alumni. Netral agama (tanpa bismillah/ayat bawaan;
kutipan hanya tampil bila kolom `kutipan` diisi). Sapaan "Bapak/Ibu/Saudara/i" & "kawan-kawan".

## Animasi pembuka (khas tema ini)
1. **Lonceng sekolah berdentang:** lonceng membesar & bergoyang kencang dengan **garis gelombang bunyi** di kiri-kanan
   (plus dentang "kriiing" pelan lewat Web Audio).
2. **Penghapus papan menyapu papan tulis** zig-zag dari atas ke bawah; tulisan sampul memudar & kabur seperti terhapus,
   meninggalkan jejak kapur samar.
3. **Tulisan kapur huruf demi huruf:** judul acara 1 ("Reuni Akbar") lalu nama penyelenggara digoreskan kapur
   (garis tepi tergambar, lalu terisi), disusul angkatan berwarna kuning dengan garis bawah kapur.
4. **Debu kapur berjatuhan** dari tulisan.
5. Papan memudar → undangan terbuka (±4,5 detik).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Papan tulis berbingkai kayu + baki kapur & penghapus, coretan samar, pesawat kertas; lonceng berayun; "{acara} · {angkatan}" dalam kotak putus-putus; **nama singkat** besar (kapur sketsa), nama penyelenggara, tagline kuning bergaris kapur, tanggal, kertas buku tulis berselotip **Kepada Yth.** (`?to=`), tombol **pensil** "Buka Undangan". Foto bersama (bila diisi) tampil sebagai polaroid kecil |
| 1. Angkatan | Kertas bergaris: "Halo, kawan-kawan!", undangan untuk Bapak/Ibu/Saudara/i, kartu **Buku Kenangan**: polaroid (foto / ilustrasi gedung sekolah) "Smaga ’07", nama penyelenggara, stempel angkatan, tagline, ilustrasi kerah seragam + dasi abu-abu + lencana tahun; memo kuning **Sambutan Panitia** (`anak_arti`) bertanda tangan Ketua Panitia (hanya bila diisi) |
| Pesan di Papan | Hanya bila `kutipan` diisi |
| Jadwal Pelajaran | Meja kayu: lembar jadwal "Kelas Reuni · Angkatan" — tiap acara = **Jam ke-1 / ke-2** (hari & tanggal, judul, jam + zona, tempat, Lihat Lokasi, Simpan Tanggal); acara 2 kosong → barisnya hilang. **Hitung mundur** di papan tulis kecil "Bel masuk berbunyi dalam" |
| Tata Tertib Reuni | Papan: 1. Seragam hari ini (`dress_code`), 2. Tanya panitia (`narahubung` + tombol WhatsApp bila ada nomor), 3. Wajib dibawa: cerita & tawa — **hanya bila dress code / narahubung diisi** |
| Menu Kantin | Papan menu berbingkai kayu dari `jamuan` (bila diisi) |
| Buku Kenangan | `cerita` sebagai halaman buku tahunan berjilid: tahun besar, judul, cerita + polaroid ilustrasi (papan nama MOS, bus study tour, toga & ijazah, buku) |
| Mading Kelas | `galeri` bergaya polaroid di papan gabus (bila diisi) |
| Absen Hadir | Lembar "Daftar Hadir" (nama tamu terisi otomatis): Hadir / Izin / Ragu, jumlah orang, kesan & pesan |
| Iuran Reuni | Rekening + tombol Salin — **hanya bila `rekening` diisi** |
| Kesan & Pesan | Ucapan tamu sebagai surat kertas buku di meja kayu, cap "✓ Hadir / Izin / Ragu" |
| Penutup | Papan tulis: lonceng, "Sampai jumpa di Reuni Akbar!", "Panitia Reuni Akbar", penyelenggara · angkatan, ketua panitia, pesawat kertas |

Menu bawah: **Angkatan · Acara · Absen · Iuran · Kesan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Reuni Akbar · Alumni SMA Negeri 3 Semarang**.

## Kolom Sheets (tab "Reuni")
`template` = `AD055`
| Kolom tab Reuni | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | Judul utama, mis. `Alumni SMA Negeri 3 Semarang` |
| `nama_singkat` | `anak_panggilan` | Tampil besar di sampul, mis. `Smaga` (kosong → kata pertama) |
| `angkatan` | `anak_angkatan` | mis. `Angkatan 2007` (tahun 4 digit dipakai di lencana & polaroid) |
| `tema_acara` | `anak_keterangan` | Tagline, mis. `20 Tahun Bersua Kembali` (opsional) |
| `sambutan` | `anak_arti` | Sambutan panitia (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung`, `dress_code` | sama | Opsional (bagian Tata Tertib hilang bila keduanya kosong) |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi gedung sekolah |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Reuni Akbar") |
| `acara2_*` | `resepsi_*` | Acara 2, opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `2004\|Masa Orientasi Siswa\|…` per baris) |
| `rekening` | sama | Opsional, `Bank\|Nomor\|Atas Nama` per baris → "Iuran Reuni" |

## Aset
- Papan tulis, kapur, penghapus, lonceng, pesawat kertas, seragam & lencana, gedung sekolah, ilustrasi kenangan,
  polaroid, selotip & tombol pensil dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** hijau papan `#2f4a3a` / `#22372b` / `#3d5d4a`, kapur `#f4f1e8`, kayu `#8a5a34` / `#5e3b20`, kraft `#d9bf94`,
kuning pensil `#f2c230`, abu-abu seragam `#8d9399`, merah margin `#d2604f`, kertas `#fbf7ec`, tinta `#2b2a26`
**Font:** Cabin Sketch (judul bergaya kapur), Schoolbell (tulisan tangan/kapur), Nunito (teks)
