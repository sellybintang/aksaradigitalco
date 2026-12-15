# 84 — Boy or Girl? (Gender Reveal Party / Baby Shower)

**Konsep:** undangan **gender reveal party** yang modern, jenaka & netral untuk semua agama (cocok juga untuk baby shower /
tujuh bulanan). Desain **terbelah tegas**: separuh **pink lembut** vs separuh **biru bedak** dengan **pita krem bergelombang**
di tengah dan aksen **emas**. Motif: satu **balon raksasa hitam bertanda "?"** krem, balon kecil pink & biru, **pita rambut
(bow) vs dasi kupu-kupu (bow-tie)**, pasangan **lencana "Team Pink / Team Biru"**, konfeti. Jenis kelamin tidak pernah
dibocorkan. Desain orisinal (SVG/CSS), tanpa karakter / merek komersial.
**SKU:** AD072 · **Demo:** `/demo-boy-or-girl?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-rafael-natasha`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar terbelah pink · krem · biru, pil hitam "{judul acara 1} ? {usia kandungan}", **balon "?" raksasa** bergoyang diapit balon pink (kiri) & biru (kanan), pita & dasi kupu-kupu, **lencana Team Pink & Team Biru**, **"Boy or Girl?"** (Boy biru, *or* script emas, Girl pink), nama **calon Ayah & Bunda**, "Ikut tebak bersama kami: {bayi} itu pink atau biru?", **tiket tamu "Untuk {tamu}"** separuh pink/separuh biru (`?to=`), tanggal acara 1, tombol **Buka Undangan** |
| Buka | Isi sampul mengecil & memudar → **balon "?" naik & bergoyang** → **jarum pentul emas meluncur dari kanan** → **POP!** (balon menggelembung lalu lenyap, dua cincin emas/putih memancar, tulisan "POP!") → **konfeti pink & biru menyembur sama banyak** (+ sedikit emas, tanpa membocorkan jawaban) → **"Boy or Girl?" memantul masuk kata demi kata** → "Ikut tebak bersama kami!" → nama calon Ayah & Bunda di pil hitam → undangan terbuka (±5,7 detik) |
| Salam | "Halo, Bapak/Ibu/Saudara/i!", kabar bahagia + usia kandungan + ajakan menebak; kartu **calon bayi**: foto (`foto_berdua`/`foto_sampul`, bingkai lengkung) atau **siluet calon Bunda** memegang balon "?" di lingkaran pink/biru, panggilan bayi (huruf separuh pink/biru), **Team Pink vs Team Biru**, chip **Usia kandungan / Perkiraan lahir / Kabar bahagia** (masing-masing hilang bila kosong) |
| Calon Ayah & Bunda | Kartu biru (ikon **dasi kupu-kupu**) & pink (ikon **pita**), nama lengkap, `*_ortu` & Instagram (opsional); catatan **"Harapan kami untukmu"** (`anak_arti`, opsional); "Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan." |
| Kutipan | Panel hitam dengan balon "?" bergoyang — hanya bila `kutipan` diisi |
| Waktu & Tempat | **Kartu acara berpita pink/biru** dengan simpul dasi emas: "Acara 1", judul, tanggal (angka besar pink/biru + hari & bulan), jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. **Dress Code** (ikon pita | dasi) & **Narahubung** + **Chat Narahubung** (WhatsApp) — masing-masing hanya bila diisi. **Hitung mundur di 4 ubin pink/biru** bertanda "?" |
| Rangkaian Acara | `susunan_acara` sebagai kartu (jam · judul) bergantian pink/biru, ikon otomatis: games/voting → tanda tanya, doa → hati, gender reveal → balon, kue → kue, foto → kamera, makan → sendok-garpu, welcome → bintang — hanya bila diisi |
| Camilan & Hidangan | `jamuan` (bila diisi) |
| Cerita Menanti | `cerita` sebagai garis waktu bernomor balon pink/biru (bila diisi) |
| Galeri | Opsional (`galeri`) |
| RSVP | **"Ikut Merayakan?"**: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–6), **"Tebakanmu?" — dua tombol Team Pink / Team Biru**, doa untuk Bunda & bayi |
| Kado untuk Si Kecil | Rekening & alamat kado sebagai kartu berpita + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan; ucapan bertebakan tampil dengan bingkai & lencana **"Tebakan: Team Pink/Biru"** |
| Penutup | Latar terbelah + balon "?", **"Sampai jumpa di pesta tebakan!"**, doa untuk persalinan, nama calon Ayah & Bunda |

Menu bawah: **Ayah & Bunda · Acara · RSVP · Kado · Ucapan · Musik** (muat di layar 375–390 px).
Judul tab: **Gender Reveal · Rafael & Natasha** (`meta.pasangan = true`).

### Tebakan tamu (tanpa kolom baru)
Pilihan "Tebakanmu?" adalah radio `tebakan` yang **tidak dibaca mesin**. Saat form dikirim, `theme.js` (listener `submit`
fase *capture*, berjalan sebelum mesin membaca form) menempelkan tebakan di depan isi ucapan:
`Tebakan: Pink — Semoga sehat selalu` (tanpa ucapan → `Tebakan: Pink`). Jadi tebakan tersimpan di kolom **ucapan** Sheets
yang sudah ada; awalan lama dibuang dulu sehingga tidak pernah dobel. `renderWish` mengenali awalan itu dan menampilkannya
sebagai lencana tim. Tidak memilih tim → ucapan dikirim apa adanya.

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD072`
| Kolom data | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` | calon Ayah (panggilan dipakai di judul) |
| `wanita_nama` / `wanita_panggilan` / `wanita_ortu` / `wanita_ig` | calon Ibu |
| `anak_panggilan` | panggilan calon bayi, mis. `Baby G` (kosong → "Si Kecil"); biarkan `anak_nama` kosong |
| `anak_usia` | usia kandungan, mis. `7 bulan` (opsional) |
| `anak_keterangan` | perkiraan lahir, mis. `April 2028` (opsional) |
| `anak_angkatan` | mis. `Kehamilan pertama` (opsional) |
| `anak_arti` | harapan / doa untuk calon bayi (opsional) |
| `foto_berdua` / `foto_sampul` | opsional; tanpa foto tampil siluet calon Bunda |
| `akad_*` | acara 1 (judul kosong → "Gender Reveal Party") |
| `resepsi_*` | acara 2 opsional, mis. `Ramah Tamah`; kosongkan tanggal untuk menyembunyikan |
| `dress_code`, `narahubung` | opsional (nomor di narahubung dipakai untuk tombol WhatsApp) |
| `susunan_acara` | opsional, `16.30\|Voting Tim: Pink atau Biru?` per baris |
| `kutipan`, `kutipan_sumber` | opsional |
| `jamuan`, `cerita`, `galeri` | opsional (`cerita`: `Juli 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kado untuk Si Kecil |

## Aset
- Balon "?" raksasa, balon pink & biru, pita rambut, dasi kupu-kupu, lencana tim, jarum pentul, pita acara, siluet calon
  Bunda, latar terbelah bergelombang & konfeti dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** pink `#f7c3d2`/`#e2759a`, biru bedak `#c2dcf3`/`#5b95cd`, krem `#fff7ea`, emas `#d6a846`/`#b08530`, tinta `#2a2530`
**Font:** Bagel Fat One (judul & "Boy or Girl?"), Outfit (teks), Pacifico (aksen script "or" & kicker)
