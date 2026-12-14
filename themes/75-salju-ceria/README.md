# 75 — Salju Ceria (Perayaan Natal anak / Sekolah Minggu / kantor)

**Konsep:** Natal yang ceria, terang & penuh tawa untuk anak-anak. Langit **biru es**, salju putih, **merah permen** &
**hijau mint**. Motif: **manusia salju ramah yang melambai** (topi rajut, syal bergaris, sarung tangan rajut), **rusa kutub
lucu**, **permen tongkat**, **kue jahe berbentuk orang** (generik), kado, pohon cemara bersalju, kepingan salju & ornamen
gantung. Font bulat menggelembung. Tanpa karakter komersial, logo, atau merek apa pun (tanpa sosok Sinterklas).
**SKU:** AD063 · **Demo:** `/demo-salju-ceria?to=Nama+Tamu` · contoh link klien: `/natal-sekolahminggu`
**Paling cocok untuk:** Natal Sekolah Minggu, Natal anak sekolah / TK, komunitas, pesta Natal kantor / keluarga yang santai.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Langit biru es dengan **salju turun**, ornamen & kepingan salju bergantung berayun; chip "Perayaan Natal • {Natal 2027}", **pemandangan salju**: manusia salju melambai, rusa kutub melompat kecil, pohon cemara, kado & permen tongkat; **pita merah** tema Natal (`anak_keterangan`), nama singkat besar (`anak_panggilan`), **sub-tema** (`subtema`, bila diisi), nama penyelenggara, **kartu es bertopi salju "Kepada Yth. {tamu} beserta keluarga & adik-adik"** (`?to=`), tanggal, tombol **Buka Undangan** (berdenyut seperti jeli) |
| Buka | Isi sampul memudar → **bola salju kaca jatuh** dari atas & memantul → **bola diguncang** ke kiri-kanan, timbunan salju di dalamnya terangkat & **butir salju berputar-putar** → **kaca "meletus"** (membesar & menghilang) menjadi **hujan kepingan salju & konfeti** merah/mint/kuning, alasnya jatuh → **manusia salju membesar & melambai** cepat → **"Selamat Natal!" + nama penyelenggara + tema** muncul → undangan terbuka (±5,4 detik) |
| 1. Panitia | "Salam damai Natal!", ajakan untuk Bapak/Ibu/Saudara/i, keluarga terkasih & adik-adik; **kartu es penyelenggara**: foto bulat (`foto_sampul`/`anak_foto`) atau medali manusia salju, nama, lencana kuning (`anak_angkatan`), tema, Ketua Panitia & Narahubung (hanya bila diisi); **"Sepatah kata dari panitia"** di kertas bergaris dengan kue jahe (`anak_arti`) |
| Kabar Sukacita | Ayat Alkitab dalam kartu es + bintang kuning — **hanya bila `kutipan` diisi** |
| Acara | Tiap acara = **kartu es bertopi salju** dengan ikon kue jahe / kado melayang, tanggal di **bola ornamen** merah/mint, **Pelayan Firman** (`pengkhotbah`, hanya di acara 1 & bila diisi), jam, tempat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → kartu hilang. Kartu **Dress Code & Narahubung** + **Chat Narahubung** (WhatsApp, bila nomor terbaca). **Hitung mundur di 4 bola salju** yang memantul di atas gundukan salju dengan permen tongkat & kue jahe |
| Susunan Acara | `susunan_acara` (`jam\|acara` per baris, jam boleh kosong) sebagai rundown ceria: bola ornamen bernomor, pil jam & judul acara — hanya bila diisi |
| Hidangan Natal | `jamuan` dalam kartu es berikon kue jahe (bila diisi) |
| Persiapan Natal Kami | `cerita` sebagai lini masa **tiang permen tongkat** dengan **bola ornamen** berisi bulan/tahun (bila diisi) |
| Galeri | Opsional (`galeri`), foto bersudut bulat berbingkai putih |
| RSVP | "Ikut Merayakan?": kartu es, nama (terisi otomatis dari `?to=`), Hadir / Berhalangan / Ragu (mint / merah / kuning), **jumlah yang datang (dewasa & anak) 1–10 orang**, ucapan Natal |
| Persembahan Kasih | Rekening di kartu es + Salin — **hanya bila `rekening` / `alamat_kado` diisi** (untuk kado anak & kegiatan Natal) |
| Ucapan Natal | Kartu ucapan putih bergaris atas merah/mint/kuning dengan ikon kepingan salju |
| Penutup | "Selamat Natal!", terima kasih + "Tuhan Yesus memberkati", penyelenggara, Natal 2027 · ketua panitia, pemandangan salju dengan manusia salju & rusa |

Menu bawah: **Panitia · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Sekolah Minggu Gereja Taman Kencana**.

## Kolom Sheets (tab "Natal")
`template` = `AD063`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Sekolah Minggu Gereja Taman Kencana` / `Keluarga Besar PT Sinar Abadi` |
| `nama_singkat` | `anak_panggilan` | mis. `Sekolah Minggu` — tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (chip sampul & lencana) |
| `tema_natal` | `anak_keterangan` | mis. `Sukacita bagi Semua` (kosong → "Sukacita Natal untuk Semua") |
| `subtema` | `subtema` | Opsional, tampil di bawah tema (sampul & kartu penyelenggara) |
| `pengkhotbah` | `pengkhotbah` | Opsional, "Pelayan Firman" di kartu acara 1 |
| `susunan_acara` | `susunan_acara` | Opsional, `09.00\|Pujian Anak` per baris → bagian Susunan Acara |
| `sambutan` | `anak_arti` | Kata sambutan panitia / gembala (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Kak Yohana · 0813-2468-1225` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → medali manusia salju |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Perayaan Natal") |
| `acara2_*` | `resepsi_*` | Acara 2 opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `kutipan_sumber` | sama | Ayat Alkitab (TB), mis. Yohanes 3:16 — hanya tampil bila diisi |
| `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `Okt\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian Persembahan Kasih |

Kolom `anak_gelar`, `anak_jurusan`, `anak_kampus`, `anak_lahir`, `anak_usia`, `wanita_nama` tidak dipakai (biarkan kosong).

## Aset
- Manusia salju, rusa kutub, kue jahe, permen tongkat, kado, pohon cemara, kepingan salju, topi salju kartu & bola salju kaca dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`; salju turun = lapisan titik CSS bergerak.
- Musik bawaan sementara: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** biru es `#bfe6f7`, es muda `#eaf7fd`, putih salju `#ffffff`, merah permen `#e8424f`, hijau mint `#3fbf9f`, kuning bintang `#ffc94a`, kue jahe `#c97f45`, biru tua `#1f4e79`
**Font:** Fredoka (judul bulat menggelembung), Nunito (teks)
