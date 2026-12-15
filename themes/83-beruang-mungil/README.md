# 83 — Beruang Mungil (Tasyakuran Tujuh Bulanan / Baby Shower)

**Konsep:** undangan tujuh bulanan / baby shower bernuansa **kamar bayi yang hangat & nyaman**, netral untuk semua agama.
Boneka **beruang mungil orisinal** tertidur berselimut **rajut sage bergaris biru** di atas **bulan sabit madu**, di bawah
**mainan gantung (mobile) boks bayi** berisi bintang bertali yang berputar pelan. Aksen **balok kayu B-A-B-Y**, **toples madu**
bertutup kain, **bingkai sulam**, **kancing jahit**, tekstur **rajutan** & **jejak kaki mungil**. Acara tampil sebagai **label kain
berjahit**, hitung mundur di **balok kayu mainan**, RSVP berupa **label gantung kraft** bertali rami. Desain orisinal (SVG/CSS),
tanpa karakter / merek komersial.
**SKU:** AD071 · **Demo:** `/demo-beruang-mungil?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-dimas-salsa`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar krem hangat + tepi rajutan, pil "{judul acara 1} · {usia kandungan}", **mainan gantung bintang berputar** di atas **beruang tidur di bulan sabit** (bulan bergoyang pelan, beruang bernapas, Zzz melayang), **balok kayu B-A-B-Y**, nama **calon Ayah & Bunda** (panggilan), "dengan penuh cinta menanti {panggilan bayi}", **label gantung kraft "Untuk {tamu}"** (`?to=`), tanggal acara 1, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **mainan gantung turun dari atas** (sedikit memantul) sambil **berputar pelan** (bintang mengitari simpai kayu dengan ilusi 3D) → **bintang menyala satu per satu** (dari krem pucat ke madu bercahaya) → kerlip muncul → **bulan sabit & beruang naik** → **beruang menguap** (kepala mendongak, mulut terbuka) lalu **kembali meringkuk tidur** + **Zzz** → nama calon Ayah & Bunda + "menanti {bayi}" → undangan terbuka (±6 detik) |
| Salam | "Halo, Bapak/Ibu/Saudara/i", kabar bahagia + usia kandungan; kartu linen berjahit dengan **bingkai sulam kayu**: foto (`foto_berdua`/`foto_sampul`) atau **ilustrasi beruang di bulan**, panggilan bayi, label kain **Usia kandungan / Perkiraan lahir / Kabar bahagia** (masing-masing hilang bila kosong) |
| Calon Ayah & Bunda | **Tambalan kain berjahit** dengan **balok kayu inisial** (biru & madu), nama lengkap, `*_ortu` & Instagram (opsional), dipisah **kancing jahit**; **kartu rajut "Harapan kami untukmu"** (`anak_arti`, opsional); "Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan." |
| Kutipan | Kartu linen dengan **toples madu** — hanya bila `kutipan` diisi |
| Waktu & Tempat | **Label kain berjahit** bergelung (sage/biru/madu/karamel bergantian, ujung bawah berlekuk pita): "Acara 1", judul, tanggal besar, jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. **Dress Code** (ikon baju + 4 bulatan warna) & **Narahubung** + **Chat Narahubung** (WhatsApp) — masing-masing hanya bila diisi. **Hitung mundur di 4 balok kayu** |
| Susunan Acara | `susunan_acara` di sepanjang **benang jahit** dengan **kancing ikon** otomatis: kedatangan → tangan melambai, pembukaan/sambutan → toples madu, doa → hati, tumpeng/kue → kue, makan/ramah tamah → sendok-garpu, foto → kamera, lainnya → jejak kaki — hanya bila diisi |
| Hidangan | `jamuan` (bila diisi), ikon toples madu |
| Cerita Menanti | `cerita` sebagai garis waktu berpenanda **jejak kaki** (bila diisi) |
| Galeri | Opsional (`galeri`), bingkai linen berjahit |
| RSVP | **"Ikut Mendoakan?"** pada **label gantung kraft** bertali rami + kepala beruang: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–6), doa untuk Bunda & bayi |
| Kado untuk Si Kecil | Rekening & alamat kado sebagai **kotak kado berpita** + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan dengan ikon kepala beruang |
| Penutup | Beruang tidur di bulan, **"Terima Kasih"**, doa untuk persalinan, balok B-A-B-Y, nama calon Ayah & Bunda |

Menu bawah: **Ayah & Bunda · Acara · RSVP · Kado · Ucapan · Musik** (muat di layar 390 px).
Judul tab: **Tasyakuran Tujuh Bulanan · Dimas & Salsa** (`meta.pasangan = true`).

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD071`
| Kolom data | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` | calon Ayah (panggilan dipakai di judul) |
| `wanita_nama` / `wanita_panggilan` / `wanita_ortu` / `wanita_ig` | calon Ibu |
| `anak_panggilan` | panggilan calon bayi, mis. `Dedek Bayi` (kosong → "Si Kecil"); biarkan `anak_nama` kosong |
| `anak_usia` | usia kandungan, mis. `7 bulan` (opsional) |
| `anak_keterangan` | perkiraan lahir, mis. `April 2028` (opsional) |
| `anak_angkatan` | mis. `Kehamilan pertama` (opsional) |
| `anak_arti` | harapan / doa untuk calon bayi (opsional) |
| `foto_berdua` / `foto_sampul` | opsional; tanpa foto tampil ilustrasi beruang di bulan dalam bingkai sulam |
| `akad_*` | acara 1 (judul kosong → "Tasyakuran Tujuh Bulanan") |
| `resepsi_*` | acara 2 opsional, mis. `Ramah Tamah` / `Baby Shower`; kosongkan tanggal untuk menyembunyikan |
| `dress_code`, `narahubung` | opsional (nomor di narahubung dipakai untuk tombol WhatsApp) |
| `susunan_acara` | opsional, `10.00\|Doa Bersama` per baris |
| `kutipan`, `kutipan_sumber` | opsional (doa / kata-kata hangat; tampil apa adanya) |
| `jamuan`, `cerita`, `galeri` | opsional (`cerita`: `Juli 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kado untuk Si Kecil |

## Aset
- Beruang, bulan sabit, selimut rajut, mainan gantung & bintang, balok kayu, toples madu, bingkai sulam, kancing jahit,
  label gantung & tali rami, jejak kaki, kerlip & tekstur rajut/linen dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** krem `#fbf4e8`, oat `#ead9bf`/`#d6bd97`, karamel `#b97a48`/`#d49a62`, madu `#e8b04e`/`#f6d58e`, sage `#a8bf9f`/`#6e8e68`, biru berdebu `#a9bfd3`/`#6d89a5`, cokelat tua `#5a3f2e`
**Font:** Sniglet (judul bulat & balok), Quicksand (teks), Patrick Hand (tulisan tangan)
