# 73 — Malam Kudus (Perayaan Natal)

**Konsep:** undangan ibadah & perayaan Natal yang **anggun dan khidmat** untuk gereja, komisi, maupun ibadah keluarga.
Langit **biru tengah malam** dengan bintang-bintang kecil berkelip, **Bintang Betlehem** delapan sudut yang bersinar
dengan **berkas cahaya panjang** (satu berkas jatuh tepat ke kandang), bukit-bukit yang tenang, pohon palem & domba,
serta **siluet kandang** berisi Maria, Yusuf & palungan bayi berhalo yang diterangi cahaya hangat. Pendukung:
garis ornamen emas tipis dengan bintang di tengah, sudut kartu berbentuk bintang kecil, font serif klasik.
Tanpa logo, merek, atau nama gereja asli.
**SKU:** AD061 · **Demo:** `/demo-malam-kudus?to=Nama+Tamu` · contoh link klien: `/natal-bukitpengharapan`
**Salam:** "Selamat Natal", "Salam damai Natal", "Imanuel, Allah beserta kita", "Tuhan Yesus memberkati".

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Bingkai garis emas ganda dengan bintang di puncak; "Ibadah & Perayaan Natal • {tahun}", **pemandangan malam kudus** (Bintang Betlehem + berkas cahaya + bukit + kandang), "*Selamat Natal*", nama singkat besar (`anak_panggilan`), nama penyelenggara huruf kapital (`anak_nama`), tema Natal (`anak_keterangan`) + sub-tema (`subtema`, opsional), **kartu emas "Kepada Yth. {tamu} beserta keluarga terkasih"** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **langit gelap**, ±46 bintang kecil menyala satu per satu → **Bintang Betlehem naik dari balik bukit** sambil membesar → **berkas cahayanya tergambar memancar** (vertikal, horizontal, lalu diagonal) → sorot cahaya turun ke bukit, **bukit-bukit yang tadinya hitam berangsur terang**, cahaya menyapu tanah → **interior kandang menyala keemasan & siluet Maria, Yusuf, palungan** tersingkap → **"Selamat Natal" + nama penyelenggara + tema** muncul → pemandangan membesar memudar, undangan terbuka (±5,5 detik) |
| 1. Panitia | "Salam damai Natal", ajakan untuk Bapak/Ibu/Saudara/i beserta keluarga terkasih; **kartu biru berbingkai emas**: foto jemaat berbingkai lengkung (`foto_sampul`/`anak_foto`) atau medali lengkung berisi pemandangan malam kudus, penyelenggara, lencana "Natal 2027" (`anak_angkatan`), tema Natal, Ketua Panitia & Narahubung (hanya bila diisi); **Kata Sambutan** dengan ikon lilin (`anak_arti`) |
| Kabar Sukacita | Ayat Alkitab dalam bingkai emas dengan bintang bersinar — hanya bila `kutipan` diisi |
| Acara | Tiap acara = **kartu berbingkai emas ganda dengan sudut bintang** (Acara Utama / Acara Kedua, tanggal besar emas, jam, **Pelayan Firman** di kartu acara 1 bila `pengkhotbah` diisi, tempat, **Lihat Lokasi** & **Simpan Tanggal**); acara 2 kosong → kartu hilang. Kartu **Dress Code & Narahubung** + **Chat Narahubung** (WhatsApp). **Hitung mundur di bawah bintang**: bintang bersinar berdenyut, berkas cahaya turun ke 4 sel berbentuk lengkung, "Menanti Malam Kudus" |
| Susunan Ibadah | `susunan_acara` (`jam|acara` per baris, jam boleh kosong) sebagai tata ibadah di kartu gading: jam emas, garis waktu tipis dengan penanda belah ketupat emas, tema di atas & Pelayan Firman di bawah — hanya bila diisi |
| Hidangan Kasih | `jamuan` dalam kartu gading berbingkai emas (bila diisi) |
| Cerita Natal Kami | `cerita` sebagai garis waktu emas dengan bintang (bila diisi) |
| Galeri | Opsional (`galeri`), bingkai emas tipis, foto pertama melengkung |
| RSVP | **"Hadir dalam Sukacita"**: Daftar Hadir, nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah yang hadir (1–10), salam & doa Natal |
| Persembahan / Donasi | Rekening + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | "Ucapan Natal": kartu gading dengan ikon bintang, nama, status, pesan |
| Penutup | Pemandangan malam kudus, "Selamat Natal", ajakan penutup, "Tuhan Yesus memberkati", penyelenggara, tahun · ketua panitia |

Menu bawah: **Panitia · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Jemaat Gereja Bukit Pengharapan Salatiga**.

## Kolom Sheets (tab "Natal")
`template` = `AD061`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Jemaat Gereja Bukit Pengharapan Salatiga`, `Keluarga Besar Simanjuntak` |
| `nama_singkat` | `anak_panggilan` | tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (kosong → "Natal {tahun acara 1}") |
| `tema_natal` | `anak_keterangan` | opsional, mis. `Damai di Bumi` |
| `subtema` | `subtema` | Opsional, tampil di bawah tema (sampul & kartu panitia) |
| `pengkhotbah` | `pengkhotbah` | Opsional, "Pelayan Firman" di kartu acara 1 & susunan ibadah |
| `susunan_acara` | `susunan_acara` | Opsional, `18.00\|Prosesi Lilin` per baris → bagian Susunan Ibadah |
| `sambutan` | `anak_arti` | Kata sambutan panitia / gembala (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Ibu Ruth · 0813-2900-2512` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi malam kudus |
| `acara1_*` | `akad_*` | Acara utama (judul kosong → "Ibadah Natal") |
| `acara2_*` | `resepsi_*` | Opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `ayat`, `ayat_sumber` | `kutipan`, `kutipan_sumber` | Opsional, mis. Lukas 2:14 (TB) |
| `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `1962\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → Persembahan / Donasi |

## Aset
- Bintang Betlehem, berkas cahaya, bukit, palem, domba, kandang & siluet keluarga kudus, bintang berkelip dan ornamen emas dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** biru tengah malam `#0b1533`, malam pekat `#070d22`, biru laut `#13204a`, emas `#d6b25e`, emas muda `#f1d999`, emas tua `#a8853a`, gading `#f8f2e4`, tinta biru `#1a2246`
**Font:** Cormorant Garamond (judul serif klasik), Cinzel (label kapital), Jost (teks)
