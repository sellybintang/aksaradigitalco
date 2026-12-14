# 74 — Pohon Natal (Perayaan Natal Keluarga Besar)

**Konsep:** Natal keluarga besar yang **hangat & akrab**, seperti berkumpul di ruang keluarga rumah Opung. Motif utama
**pohon Natal cemara** bertingkat dengan bola-bola hias, **untaian lampu kelap-kelip** yang melingkar, **bintang emas**
di puncak dan **kado-kado berpita** di bawahnya, berdiri di depan **jendela lengkung malam bersalju**. Pendukung:
**tartan merah-hijau-emas**, pita **rajutan** bermotif V, ranting holly, **label kado** bertali merah, bola hias.
Tanpa logo gereja, merek, atau tokoh komersial.
**SKU:** AD062 · **Demo:** `/demo-pohon-natal?to=Nama+Tamu` · contoh link klien: `/natal-simanjuntak`
**Paling cocok untuk:** Natal keluarga besar / marga, Natal arisan keluarga, Natal persekutuan kecil yang ingin nuansa hangat.
**Salam:** "Salam damai Natal", "Selamat Natal", "Imanuel, Allah beserta kita", "Tuhan Yesus memberkati".

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar **tartan merah** + pita rajutan di atas, cahaya hangat; "Perayaan Natal ✦ {tahun}", **jendela lengkung** (bingkai krem bertepi emas, kusen silang, langit malam & salju turun) dengan **pohon Natal menyala** (lampu berkelip, bintang berpendar, kado), *"Selamat Natal"* tulisan tangan emas, nama singkat besar (`anak_panggilan`), nama penyelenggara miring, tema Natal (`anak_keterangan`, bila diisi), **label kado bertali "Kepada Yth. {tamu} beserta keluarga terkasih"** (`?to=`), tanggal, tombol emas **Buka Undangan** |
| Buka | Isi sampul memudar → ruangan gelap, hanya **siluet pohon Natal** → kabel lampu tergambar dan **±35 lampu menyala satu per satu melingkar naik** dari bawah ke puncak (kilat putih lalu warnanya) → **bintang di puncak menyala** dengan semburan cahaya & sinar → ruangan menghangat merah-keemasan, **pohon hidup** jadi hijau, **bola-bola hias muncul** → **kado-kado melompat muncul** satu per satu di bawah pohon → "Selamat Natal · {tahun}", **nama penyelenggara** & tema muncul → pohon membesar memudar, undangan terbuka (±5,7 detik) |
| 1. Keluarga | "Salam damai Natal", ajakan untuk Bapak/Ibu/Saudara/i & keluarga terkasih; **kartu Natal** berpita rajutan: foto keluarga (`foto_sampul`/`anak_foto`) atau **pohon Natal dalam karangan cemara**, nama penyelenggara, nama singkat, lencana tahun (`anak_angkatan`), tema Natal, Ketua Panitia & Narahubung (hanya bila diisi); **"Sepatah kata dari panitia"** bergaris (`anak_arti`) |
| Firman Natal | Ayat dengan medali bintang — hanya bila `kutipan` diisi |
| Acara | Latar merah; tiap acara = **label kado** bersudut potong, lubang bercincin emas, **tali kado merah melingkar**, ranting holly & pita merah di sisi (Acara 1/2, tanggal besar, hari tulisan tangan, jam, tempat, **Lihat Lokasi** & **Simpan Tanggal**); acara 2 kosong → label hilang. Kartu **Dress Code & Narahubung** + tombol **Chat Narahubung** (WhatsApp, bila nomor terbaca). **Hitung mundur di 4 bola hias** (merah, emas, hijau, krem) yang **bergantung & berayun** dari untaian cemara |
| Susunan Ibadah | `susunan_acara` (`16.00|Judul` per baris, jam boleh kosong) sebagai kartu tata ibadah berpita rajutan, bola hias kecil di garis putus-putus + Pelayan Firman (bila diisi) |
| Hidangan Natal | `jamuan` sebagai kartu menu berpita tartan (bila diisi) |
| Kisah Keluarga | `cerita` di sepanjang **pita merah berjahit emas**, tahun di dalam **bola hias** (bila diisi) |
| Galeri | Opsional (`galeri`), foto berbingkai putih |
| RSVP | Latar tartan; **kartu Natal** berpita rajutan: nama (terisi otomatis dari `?to=`), Hadir/Berhalangan/Ragu, **jumlah yang datang (1–10 orang)**, ucapan Natal |
| Kasih & Donasi | Rekening + Salin dengan ikon kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | "Ucapan Natal": kartu dengan ikon bola hias (merah/hijau/emas bergantian), nama, status, pesan |
| Penutup | Hijau cemara gelap bersalju, pohon Natal menyala, *"Selamat Natal"*, tahun, terima kasih & "Tuhan Yesus memberkati", penyelenggara, ketua panitia |

Menu bawah: **Keluarga · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Keluarga Besar Simanjuntak**.

## Kolom Sheets (tab "Natal")
`template` = `AD062`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Keluarga Besar Simanjuntak` |
| `nama_singkat` | `anak_panggilan` | mis. `Simanjuntak` — tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (chip sampul, lencana, penutup; kosong → "Natal {tahun acara}") |
| `tema_natal` | `anak_keterangan` | Opsional, mis. `Kasih yang Menyatukan` |
| `sambutan` | `anak_arti` | Opsional: kata sambutan panitia / gembala |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Maria · 0812-6543-2127` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi pohon Natal dalam karangan cemara |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Ibadah & Perayaan Natal") |
| `acara2_*` | `resepsi_*` | Acara 2 opsional (judul kosong → "Makan Bersama"); kosongkan tanggal untuk menyembunyikan |
| `pengkhotbah` | `pengkhotbah` | Opsional → "Pelayan Firman" di label Acara 1 & Susunan Ibadah |
| `subtema` | `subtema` | Opsional → di bawah tema Natal (sampul & kartu keluarga) |
| `susunan_acara` | `susunan_acara` | Opsional, `jam|acara` per baris → bagian Susunan Ibadah |
| `ayat`, `ayat_sumber` | `kutipan`, `kutipan_sumber` | Opsional (gunakan teks TB), mis. Yesaya 9:5 |
| `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `1978\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian Kasih & Donasi |

## Aset
- Pohon Natal (tingkat cemara berlekuk, untaian lampu dihitung dari kurva siluet, bola hias, bintang, kado), jendela,
  holly, label kado, tali, bola hitung mundur, tartan & rajutan dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** merah tua `#9b1d26`, merah beri `#c2323a`, hijau cemara `#1f4a35`, cemara muda `#2f6b4a`, emas `#d9a441`, emas muda `#f2d27e`, krem `#f8f0df`, coklat tinta `#3a2418`
**Font:** Fraunces (serif ramah untuk judul), Dancing Script (aksen tulisan tangan), Nunito (teks)
