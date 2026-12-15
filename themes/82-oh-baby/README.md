# 82 — Oh Baby! (Baby Shower / Tasyakuran Tujuh Bulanan)

**Konsep:** undangan **baby shower modern yang ceria** dan netral untuk semua agama. Langit pastel berawan dengan **dua ikat
balon** (kuning mentega, mint, pink bayi, biru bedak) yang memegang **tali jemuran baju bayi mungil**: kaus kaki, bodysuit,
topi kupluk & slaber yang dijepit jepitan kayu dan bergoyang pelan. Tulisan bulat besar warna-warni **"Oh Baby!"**, aksen
**botol susu, kereta bayi, bebek karet** & **siluet calon Bunda** (menyamping, tangan di perut, tanpa wajah). Acara tampil
sebagai **label kado pastel**, hitung mundur **di dalam balon**. Desain orisinal (SVG/CSS), tanpa karakter / merek komersial.
**SKU:** AD070 · **Demo:** `/demo-oh-baby?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-babyk`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Langit pastel + awan melayang, pil "{judul acara 1} · {usia kandungan}", ilustrasi balon & jemuran baju bayi, **"Oh Baby!"**, nama **calon Ayah & Bunda** (panggilan), "sedang menanti kehadiran {panggilan bayi}", **label kado "Untuk {tamu}"** (`?to=`), tanggal acara 1, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **ikatan balon pastel melayang naik dari bawah layar** membawa tali jemuran (sedikit memantul) → **tali terbentang** (garis tergambar) → **baju bayi muncul satu per satu** di tali (pop + goyang) → **"Oh Baby!" memantul masuk huruf demi huruf** → **hujan konfeti** pastel → nama calon Ayah & Bunda + "menanti {bayi}" → balon terbang ke atas, undangan terbuka (±5,7 detik) |
| Salam | "Halo, Bapak/Ibu/Saudara/i!", kabar bahagia + usia kandungan; kartu **calon bayi**: foto (`foto_berdua`/`foto_sampul`, polaroid berjepit) atau **siluet calon Bunda**, panggilan bayi, chip **Usia kandungan / Perkiraan lahir / Kabar bahagia** (masing-masing hilang bila kosong) |
| Calon Ayah & Bunda | Kartu dengan **balon inisial** biru & pink, nama lengkap, `*_ortu` & Instagram (opsional); catatan **"Harapan kami untukmu"** (`anak_arti`, opsional); "Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan." |
| Kutipan | Gelembung kata dengan bebek karet — hanya bila `kutipan` diisi |
| Waktu & Tempat | **Label kado pastel** bertali (pink/mint/biru/kuning bergantian): "Acara 1", judul, tanggal besar, jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. **Catatan Dress Code** (ikon bodysuit + 4 bulatan warna pastel) & **Narahubung** + **Chat Narahubung** (WhatsApp) — masing-masing hanya bila diisi. **Hitung mundur di 4 balon** yang melayang |
| Rangkaian Acara | `susunan_acara` sebagai kartu (jam · judul) dengan ikon otomatis: games → bebek, doa → hati, kue → kue, foto → kamera, gender reveal → balon, makan → sendok-garpu, welcome → bintang — hanya bila diisi |
| Camilan & Hidangan | `jamuan` (bila diisi) |
| Cerita Menanti | `cerita` sebagai garis waktu berpenanda **jejak kaki bayi** (bila diisi) |
| Galeri | Opsional (`galeri`), polaroid berjepit |
| RSVP | **"Ikut Merayakan?"** + kereta bayi: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–6), doa untuk Bunda & bayi |
| Kado untuk Si Kecil | Rekening & alamat kado sebagai **label wishlist** berpita + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan dengan ikon balon |
| Penutup | Balon & jemuran baju bayi, **"Sampai jumpa, ya!"**, doa untuk persalinan, nama calon Ayah & Bunda |

Menu bawah: **Ayah & Bunda · Acara · RSVP · Kado · Ucapan · Musik** (muat di layar 390 px).
Judul tab: **Baby Shower · Kevin & Clarissa** (`meta.pasangan = true`).

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD070`
| Kolom data | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` | calon Ayah (panggilan dipakai di judul) |
| `wanita_nama` / `wanita_panggilan` / `wanita_ortu` / `wanita_ig` | calon Ibu |
| `anak_panggilan` | panggilan calon bayi, mis. `Baby K` (kosong → "Si Kecil"); biarkan `anak_nama` kosong |
| `anak_usia` | usia kandungan, mis. `7 bulan` (opsional) |
| `anak_keterangan` | perkiraan lahir, mis. `April 2028` (opsional) |
| `anak_angkatan` | mis. `Kehamilan pertama` (opsional) |
| `anak_arti` | harapan / doa untuk calon bayi (opsional) |
| `foto_berdua` / `foto_sampul` | opsional; tanpa foto tampil siluet calon Bunda |
| `akad_*` | acara 1 (judul kosong → "Baby Shower") |
| `resepsi_*` | acara 2 opsional, mis. `Gender Reveal` / `Ramah Tamah`; kosongkan tanggal untuk menyembunyikan |
| `dress_code`, `narahubung` | opsional (nomor di narahubung dipakai untuk tombol WhatsApp) |
| `susunan_acara` | opsional, `10.30\|Games Seru` per baris |
| `kutipan`, `kutipan_sumber` | opsional (kata-kata hangat; tampil apa adanya) |
| `jamuan`, `cerita`, `galeri` | opsional (`cerita`: `Agustus 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kado untuk Si Kecil |

## Aset
- Balon, ikatan balon, tali jemuran, bodysuit, kaus kaki, topi kupluk, slaber, jepitan kayu, awan, botol susu, kereta bayi,
  bebek karet, siluet calon Bunda, jejak kaki bayi & konfeti dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** krem `#fff8ec`, kuning mentega `#ffe08a`/`#f0bd3c`, mint `#b6e6d2`/`#62bf98`, pink bayi `#f6b8c8`/`#e8869f`, biru bedak `#bcd8f2`/`#79abdc`, arang hangat `#3d3633`
**Font:** Fredoka (judul & "Oh Baby!" bulat), Nunito (teks), Caveat (tulisan tangan)
