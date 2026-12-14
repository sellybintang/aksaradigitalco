# 69 — Temu Kangen (Reuni)

**Konsep:** reuni nostalgia era 2000-an yang ceria untuk alumni SMP/SMA/kampus maupun geng pertemanan. Motif utama
**kaset pita / mixtape** berlabel tulisan tangan (gulungan berputar), simbol **rewind**, **ikon piksel** (hati, bintang,
smiley, not musik, petir, amplop), **gelembung pesan singkat ala ponsel jadul** ("Pesan Baru: Kapan kumpul lagi?"),
stiker, selotip & kertas binder bergaris. Tanpa nama sekolah sungguhan, logo, atau merek ponsel apa pun.
**SKU:** AD057 · **Demo:** `/demo-temu-kangen?to=Nama+Tamu` · contoh link klien: `/reuni-spensa07`
**Paling cocok untuk:** reuni angkatan / temu kangen / gathering alumni, semua agama (tanpa bismillah/ayat bawaan;
kutipan hanya tampil bila kolom `kutipan` diisi).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kertas binder bergaris krem dengan ikon piksel melayang; chip "Temu Kangen · {angkatan}", **kaset mixtape** teal berlabel `{nama singkat}` tulisan tangan + "SIDE A" (gulungan berputar pelan, stiker "Kangen Berat!", selotip), "⏪ Rewind {n} Tahun", nama singkat besar, nama penyelenggara, **kartu SMS "Pesan Baru"** berisi "Kapan kumpul lagi?" + **Untuk: {tamu}** (`?to=`), tanggal, tombol **▶ Buka Undangan** |
| Buka | Isi sampul memudar ke layar gelap → **kaset merah meluncur masuk** dari kiri → gulungan berputar kencang ke belakang sementara pita tergulung (gulungan kiri membesar, kanan mengecil) → label **"REWIND {n} TAHUN"** berkedip & **penghitung LCD mundur dari tahun acara ke tahun angkatan** (demo: 2027 → 2007) → kaset meredup & **tombol ▶ PLAY memantul** + "Selamat datang kembali di 2007" → tombol membesar memudar, undangan muncul (±4,2 detik). Tahun angkatan diambil dari angka 4 digit di `anak_angkatan`; kosong → mundur 10 tahun dengan label "REWIND" |
| 1. Geng | Gelembung "Halo, Kawan-kawan!", ajakan untuk Bapak/Ibu/Saudara/i, **halaman binder** (lubang ring): foto bersama berselotip (`foto_sampul`/`anak_foto`) atau ilustrasi kaset kuning + stiker piksel, nama penyelenggara, "a.k.a. {nama singkat}", stiker angkatan, tagline piksel (`anak_keterangan`), Ketua Panitia & Narahubung (hanya bila diisi), **catatan diary "Kata Panitia"** (`anak_arti`) |
| Sepatah Kata | Hanya bila `kutipan` diisi |
| Acara | "Side A & Side B · Rangkaian Acara": kartu ala sampul kaset (pita samping SIDE A/B + TRACK 01/02, tanggal di layar LCD, jam, tempat, **Lihat Lokasi** & **Simpan Tanggal**); acara 2 kosong → kartu hilang. Kartu **Dress Code & Narahubung** (+ tombol **Chat Panitia** ke WhatsApp bila nomor terbaca; hanya bila diisi). **Hitung mundur ala tape deck**: lampu REC berkedip, angka LCD hijau, tombol ⏪ ▶ ■ |
| Menu Kumpul | `jamuan` sebagai **struk kantin** bergerigi dengan butir piksel (bila diisi) |
| Putar Ulang Masa Itu | `cerita` sebagai **tracklist kenangan**: TRACK 01/02/03 + tahun + judul + cerita (bila diisi) |
| Galeri Kenangan | Opsional (`galeri`), polaroid miring |
| RSVP | **Ponsel jadul** kuning: layar hijau "BALAS PESAN" (sinyal & baterai piksel), nama tamu terisi otomatis, Hadir/Tidak/Ragu, jumlah, pesan, tombol Kirim, papan tombol dekoratif |
| Iuran | "Kas Temu Kangen": rekening dengan nomor bergaya LCD + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | **Kotak Masuk SMS**: tiap ucapan = amplop piksel, nama, status kehadiran, pesan berhuruf piksel |
| Penutup | Kaset SIDE B, "Sampai Ketemu, Kawan!", terima kasih, "Salam hangat dari panitia", penyelenggara, angkatan · ketua panitia, layar "■ STOP · SIDE B SELESAI" |

Menu bawah: **Geng · Acara · RSVP · Iuran · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Temu Kangen · Alumni SMP Negeri 1 Yogyakarta**.

## Kolom Sheets (tab "Reuni")
`template` = `AD057`
| Kolom tab Reuni | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Alumni SMP Negeri 1 Yogyakarta` (judul tab & binder) |
| `nama_singkat` | `anak_panggilan` | mis. `Spensa 07` — tampil besar & di label kaset (kosong → kata pertama) |
| `angkatan` | `anak_angkatan` | mis. `Angkatan 2007` — angka tahunnya dipakai untuk animasi rewind |
| `tema_acara` | `anak_keterangan` | tagline, mis. `Rewind ke Masa Putih Biru` (kosong → "Putar ulang ke tahun …") |
| `sambutan` | `anak_arti` | Kata panitia (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Dewi · 0857-1111-2233` (nomor dipakai untuk tombol Chat Panitia) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi kaset & stiker piksel |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Temu Kangen") |
| `acara2_*` | `resepsi_*` | Acara 2 opsional; kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `2004\|Masa Orientasi\|…` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian Iuran |

## Aset
- Kaset, ikon piksel, ponsel jadul, stiker, selotip, struk & tape deck dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** kuning mentega `#ffd977`, teal `#2a9d8f` / `#1f7a70`, merah tomat `#e8553d`, krem `#fff6e2`, merah muda `#f6a8a0`, hijau layar `#c9e7b8`, LCD `#9df3c4` di `#11161a`, tinta `#2b2340`
**Font:** Lilita One (judul tebal membulat retro), VT323 (aksen piksel/LCD), Nunito (teks), Caveat (tulisan tangan di label kaset & diary)
