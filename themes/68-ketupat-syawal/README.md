# 68 — Ketupat Syawal (Halal Bihalal / Syawalan)

**Konsep:** halal bihalal Lebaran yang **cerah, hangat & siang hari** untuk keluarga besar, kantor maupun komunitas.
Latar **krem gading** berkisi belah ketupat halus, **hijau pandan muda**, **kuning janur**, **cokelat bambu anyaman** dan
sentuhan **koral**. Motif: **untaian ketupat anyaman** yang bergantungan & berayun, **kipas daun janur**, **pita anyaman bambu**
(tepi sampul, kartu, tampah hidangan), **pelita** kecil, **bedug** dan **bulan sabit**. Sengaja jauh dari tema Islami gelap
hijau-emas (Mihrab Emas, Kubah Biru, Khitbah, Wisuda Santri).
**SKU:** AD056 · **Demo:** `/demo-ketupat-syawal?to=Nama+Tamu` · contoh link klien: `/halalbihalal-banisastro`
**Salam:** Assalamu'alaikum, "Taqabbalallahu minna wa minkum", "Minal 'Aidin wal Faizin · Mohon Maaf Lahir & Batin", Wassalamu'alaikum.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Pita anyaman di tepi atas & bawah, 4 ketupat bergantung tali (berayun pelan), kipas janur di dua sudut bawah; chip "Halal Bihalal · {tahun}", **emblem** dua ketupat + kipas janur + bulan sabit (atau foto bulat berbingkai anyaman bila `foto_sampul`/`anak_foto` diisi), "عيد مبارك", "Undangan Silaturahmi", nama pendek besar (`anak_panggilan`), nama lengkap (`anak_nama`), kartu **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **ketupat besar** muncul di tengah dengan cahaya kuning → **anyamannya terurai belah demi belah** (16 belah ketupat lepas berputar dari puncak ke bawah) memperlihatkan isi nasi putih bersabit-bintang → **8 daun janur mengembang** seperti kipas + percik belah ketupat kecil → **6 ketupat kecil berayun turun** dari atas → salam **"Minal 'Aidin wal Faizin · Mohon Maaf Lahir & Batin · Taqabbalallahu minna wa minkum"** → undangan muncul (±4,4 detik) |
| 1. Keluarga | Assalamu'alaikum, "تقبل الله منا ومنكم" + transliterasi, kalimat undangan, **kartu keluarga** berpita anyaman (emblem / foto, chip "Syawal {tahun}", nama keluarga/instansi, tagline `anak_keterangan`, **Ketua Panitia** `pria_nama`), **Sambutan Panitia** (`anak_arti`) — semua opsional hilang rapi bila kosong |
| Potret Keluarga | Hanya bila `foto_berdua` diisi |
| Sambung Kasih | Kutipan (hadis/ayat silaturahmi) — hanya bila `kutipan` diisi |
| Rangkaian Acara | Latar hijau pandan berpita anyaman; kartu dengan **tanggal di dalam belah ketupat anyaman**, judul, jam + zona, tempat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang |
| Menuju Hari Bersua | Hitung mundur 4 kotak, **Dress Code** & **Narahubung** (nama + nomor + tombol **Chat** WhatsApp otomatis dari nomor), dua pelita berayun |
| Jamuan Silaturahmi | `jamuan` dalam **tampah anyaman** (bila diisi) |
| Kisah {nama} | `cerita` sebagai lini masa bertitik ketupat (bila diisi) · Galeri (bila `galeri` diisi) |
| RSVP | Form (nama tamu terisi otomatis) |
| Donasi Keluarga | Rekening kas keluarga / santunan + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | "Kartu Lebaran" berpita anyaman |
| Penutup | Untaian ketupat, **bedug**, "من العائدين والفائزين", "Minal 'Aidin wal Faizin · Mohon Maaf Lahir & Batin", Wassalamu'alaikum, nama keluarga + ketua panitia |

Menu bawah: **Keluarga · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Halal Bihalal · Keluarga Besar Bani Sastrowardoyo**.

## Kolom data
`template` = `AD056`
| Kolom data | Isi |
|---|---|
| `anak_nama` | Keluarga besar / instansi penyelenggara, mis. `Keluarga Besar Bani Sastrowardoyo`, `Keluarga Besar PT …` |
| `anak_panggilan` | Nama pendek, tampil besar di sampul (kosong → `anak_nama`) |
| `anak_angkatan` | Tahun, mis. `1448 H` (chip sampul & "Syawal 1448 H") |
| `anak_keterangan` | Tema / tagline (opsional) |
| `anak_arti` | Sambutan panitia (opsional) |
| `pria_nama` | Ketua panitia (opsional) |
| `narahubung` | `Nama · 0813-…` (opsional; nomor → tombol WhatsApp) |
| `dress_code` | Opsional |
| `foto_sampul` / `anak_foto` | Foto keluarga (opsional → ilustrasi ketupat) |
| `akad_*` | Acara 1 (judul kosong → "Halal Bihalal") |
| `resepsi_*` | Acara 2 opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri`, `foto_berdua` | Opsional (`cerita`: `1995\|Judul\|Teks` per baris) |
| `rekening`, `alamat_kado` | Opsional → bagian Donasi, `Bank\|Nomor\|Atas Nama` per baris |
Kosongkan: `anak_gelar`, `anak_jurusan`, `anak_kampus`, `anak_lahir`, `anak_usia`, `wanita_nama`.

## Aset
- Ketupat anyaman, daun janur, pita anyaman bambu, pelita, bedug & bulan sabit digambar orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3`.

**Warna:** krem `#fbf4e2` / gading `#fffaf0`, hijau pandan `#5f9e3f` (muda `#93c45e`, teks `#2f6b2e`), kuning janur `#f2c94c` / `#f8e08a`, bambu `#b07a3e` / `#7a4b22`, koral `#e4674e`, tinta `#4a3320`
**Font:** Fraunces (judul, serif ramah), Nunito (teks, sans bulat), Amiri (salam Arab singkat)
