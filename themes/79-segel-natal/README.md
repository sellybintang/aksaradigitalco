# 79 — Segel Natal (Perayaan Natal)

**Konsep:** undangan **pesta Natal yang mewah** bergaya kartu undangan premium. Sampul berupa **amplop tartan hijau tua–merah**
yang memenuhi layar, ditutup **segel lilin emas timbul** berlambang pohon Natal kecil, dihiasi **ranting pinus, daun holly &
untaian buah beri merah**. Isi undangan berupa **kartu gading/krem** dengan watermark kepingan salju samar, ilustrasi **pohon
Natal rimbun** (ujung dahan bersalju, bola merah & emas, pita beludru merah, untaian manik emas, lampu kecil berkelip, bintang
emas di puncak, kado berpita di bawahnya & **lentera emas** di samping). Tipografi: **script merah besar** + huruf kapital serif
emas/cokelat, aksen hijau tua. Desain orisinal (tanpa menyalin template mana pun), tanpa logo, merek, atau nama gereja asli.
**SKU:** AD067 · **Demo:** `/demo-segel-natal?to=Nama+Tamu` · contoh link klien: `/natal-keluargahalim`
**Salam:** "Selamat Natal", "Salam damai Natal", "Imanuel, Allah beserta kita", "Tuhan Yesus memberkati".

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Amplop tartan penuh layar dengan garis tepi tutup amplop emas: "Undangan Perayaan Natal", **"Selamat Natal"** script emas, pita nama penyelenggara (`anak_nama`), tahun (`anak_angkatan`); **segel lilin emas** di ujung tutup amplop dengan ranting pinus, holly & beri; **kartu alamat krem "Kepada Yth. {tamu} beserta keluarga terkasih"** (`?to=`) + baris tanggal **SABTU \| 25 DES \| 18.00**; tombol emas **Buka Undangan** |
| Buka | Teks sampul memudar → segel sedikit terangkat, **garis retak** menjalar lalu **dua belahan segel jatuh** berputar, ranting & holly memudar → amplop **mengecil ke tengah** (latar beludru hijau berbintik emas) → **tutup amplop membuka** ke atas (3D, lapisan dalam merah-emas) → **kartu krem meluncur keluar** (pohon Natal, "Dengan sukacita mengundang", *Selamat Natal*, "Diadakan oleh", nama penyelenggara, baris tanggal) → **kamera memperbesar ke kartu**, amplop menghilang → isi undangan (±6,3 detik) |
| Kartu utama | Bingkai emas ganda di kertas gading: **pohon Natal** besar, "Dengan sukacita mengundang Bapak/Ibu/Saudara/i dalam", *Perayaan Natal* (script merah), **tema** (`anak_keterangan`, hijau miring) + **sub-tema** (`subtema`), "Diadakan oleh", penyelenggara (script), tahun, baris tanggal & tempat acara 1 |
| Kata Sambutan | Ornamen bola emas tergantung pita, foto (`foto_sampul`/`anak_foto`, opsional), sambutan (`anak_arti`), tanda tangan Ketua Panitia (`pria_nama`) — seluruh bagian hilang bila ketiganya kosong |
| Kabar Sukacita | Ayat Alkitab di latar beludru hijau berbingkai emas — hanya bila `kutipan` diisi |
| Rangkaian Acara | Kartu acara berbingkai emas: label "Acara 1", judul script merah, baris tanggal, tanggal lengkap & jam, tempat + alamat, **Pelayan Firman** (`pengkhotbah`, hanya acara 1 & bila diisi), **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. Dress Code & Narahubung + **Chat Narahubung** (WhatsApp). **Hitung mundur 4 bola Natal** merah-emas yang bergoyang |
| Susunan Acara | Kicker "Tata Ibadah": `susunan_acara` sebagai kartu program (jam merah · belah ketupat emas · acara) — hanya bila diisi; jam kosong → nomor urut |
| Hidangan Kasih | `jamuan` sebagai kartu menu (bila diisi) |
| Cerita Natal Kami | `cerita` sebagai garis waktu dengan penanda bola merah/emas (bila diisi) |
| Galeri | Opsional (`galeri`), foto pertama lebar |
| RSVP | **"Mohon Konfirmasi"** + **"RSVP"** serif emas besar: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–10), salam & doa Natal |
| Kasih / Donasi | Rekening + Salin di latar beludru merah berbingkai emas — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | Kartu ucapan dengan ikon bintang emas di lingkaran merah |
| Penutup | Ranting pinus & holly, *Terima kasih*, "Sampai jumpa di bawah gemerlap lampu Natal!", **bingkai emas berpita** berisi nama penyelenggara & tahun, tema + sub-tema, "Tuhan Yesus memberkati", ketua panitia |

Menu bawah: **Keluarga · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Keluarga Besar Halim**.

## Kolom Sheets (tab "Natal")
`template` = `AD067`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Keluarga Besar Halim` |
| `nama_singkat` | `anak_panggilan` | dipakai di placeholder ucapan (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (kosong → "Natal {tahun acara 1}") |
| `tema_natal` | `anak_keterangan` | opsional, mis. `Sukacita Natal Bersama Keluarga` |
| `subtema` | `subtema` | opsional, tampil di bawah tema |
| `sambutan` | `anak_arti` | kata sambutan keluarga / panitia (opsional) |
| `ketua_panitia` | `pria_nama` | opsional |
| `pengkhotbah` | `pengkhotbah` | opsional, tampil sebagai "Pelayan Firman" di acara 1 |
| `narahubung` | `narahubung` | mis. `Ibu Vivian Halim · 0813-3172-0458` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | opsional → tampil di bagian Kata Sambutan |
| `acara1_*` | `akad_*` | acara utama (judul kosong → "Ibadah Natal") |
| `acara2_*` | `resepsi_*` | opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `susunan_acara` | `susunan_acara` | opsional, `18.00\|Acara` per baris |
| `ayat`, `ayat_sumber` | `kutipan`, `kutipan_sumber` | opsional, mis. Lukas 2:10–11 (TB) |
| `jamuan`, `cerita`, `galeri` | sama | opsional (`cerita`: `1978\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kasih / Donasi |

## Aset
- Kain tartan (gradien CSS), amplop & tutup amplop 3D, segel lilin emas (dua belahan + garis retak), ranting pinus, daun holly,
  buah beri, pohon Natal berhias, kado, lentera, bola gantung, bola hitung mundur, pita & watermark kepingan salju dibuat
  orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** gading `#fbf6ec`, krem `#f3e9d6`, merah crimson `#9e1b2b`, merah tua `#6a0f1c`, hijau tua `#1f3b2c`, emas `#c9a050`, emas muda `#e6c983`, cokelat teks `#4a3426`
**Font:** Pinyon Script (judul script), Marcellus (label kapital serif), Lora (teks)
