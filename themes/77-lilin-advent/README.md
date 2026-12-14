# 77 — Lilin Advent (Perayaan Natal)

**Konsep:** undangan Natal **modern minimalis yang tenang**, cocok untuk **Natal kantor, oikumene & korporat** maupun persekutuan.
Latar **krem linen** bertekstur halus, **hijau zaitun**, **terakota redup** & **emas lembut**. Motif pusat: **empat lilin Advent**
(zaitun, sage, terakota, emas) dan **lilin Kristus** putih di tengah, berdiri di atas **karangan daun hijau** (bentuk datar lembut +
urat daun & ranting pinus line-art, buah beri terakota). Tata letak editorial: banyak ruang kosong, garis tipis, **bagian bernomor
01, 02, 03…**, acara bergaya **rundown/program**. Tanpa logo, merek, atau nama gereja asli.
**SKU:** AD065 · **Demo:** `/demo-lilin-advent?to=Nama+Tamu` · contoh link klien: `/natal-samudraniaga`
**Salam:** "Selamat Natal", "Salam damai Natal", "Imanuel, Allah beserta kita", "Tuhan Yesus memberkati".

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Bilah atas bergaris "Ibadah & Perayaan Natal · No. {tahun}", **karangan lilin Advent menyala** (api berkedip, cahaya berdenyut), "*Selamat Natal*", nama singkat besar (`anak_panggilan`), nama penyelenggara kapital (`anak_nama`), tema (`anak_keterangan`) + sub-tema (`subtema`), blok bergaris **"Kepada Yth. {tamu} beserta keluarga terkasih"** (`?to=`), tanggal · tempat acara 1, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **ruangan meredup** (latar zaitun gelap) → **lilin 1–4 menyala satu per satu** (api berkedip masuk dari kecil, memanjang lalu stabil; lingkar cahaya membesar) dengan label bernomor bergaris putus-putus **01 Pengharapan · 02 Damai · 03 Sukacita · 04 Kasih** → **lilin Kristus di tengah menyala**, halo cahaya besar mengembang & karangan daun ikut terang → "Terang Kristus telah datang", **"Selamat Natal"**, penyelenggara & tema muncul → memudar, undangan terbuka (±6 detik) |
| 01 Salam | Judul bernomor, ajakan untuk Bapak/Ibu/Saudara/i; blok penyelenggara bergaris: foto (`foto_sampul`/`anak_foto`, bingkai lengkung) atau **medali karangan kecil** dengan nyala lilin & tahun, nama, lencana "Natal 2027", **Tema Natal + sub-tema**, Ketua Panitia & Narahubung (bila diisi); **Kata Sambutan** dengan garis terakota (`anak_arti`) |
| Kabar Sukacita | Ayat Alkitab besar di latar zaitun dengan tanda kutip raksasa — hanya bila `kutipan` diisi |
| Rangkaian Acara | Kartu **rundown**: "Acara 01 · tanggal", tanggal besar terakota, judul, baris Waktu / Tempat / **Pelayan Firman** (`pengkhotbah`, hanya di acara 1 & bila diisi), **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. Dress Code & Narahubung + **Chat Narahubung** (WhatsApp). **Hitung mundur empat lilin**: angka di badan lilin berwarna, api CSS berkedip |
| Susunan Ibadah | `susunan_acara` sebagai daftar program bergaris (jam terakota · titik · acara) — hanya bila diisi; jam kosong → nomor urut |
| Jamuan Kasih | `jamuan` sebagai menu bernomor (bila diisi) |
| Cerita Natal Kami | `cerita` sebagai garis waktu tahun–judul–cerita (bila diisi) |
| Galeri | Opsional (`galeri`), foto pertama lebar |
| RSVP | **"Hadir dalam Sukacita"**: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–10), salam & doa Natal |
| Kasih / Donasi | Rekening + Salin di latar zaitun — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | Daftar ucapan bergaris dengan ikon nyala lilin |
| Penutup | Karangan lilin, "Selamat Natal", tema & sub-tema, ajakan penutup, "Tuhan Yesus memberkati", penyelenggara, tahun · ketua panitia |

Nomor bagian dihitung otomatis: bagian opsional yang kosong tidak memakan nomor.
Menu bawah: **Panitia · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Persekutuan Oikumene PT Samudra Niaga Persada**.

## Kolom Sheets (tab "Natal")
`template` = `AD065`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Persekutuan Oikumene PT Samudra Niaga Persada` |
| `nama_singkat` | `anak_panggilan` | tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (kosong → "Natal {tahun acara 1}") |
| `tema_natal` | `anak_keterangan` | opsional, mis. `Hadirlah Damai` |
| `subtema` | `subtema` | opsional, tampil di bawah tema |
| `sambutan` | `anak_arti` | kata sambutan panitia / pimpinan (opsional) |
| `ketua_panitia` | `pria_nama` | opsional |
| `pengkhotbah` | `pengkhotbah` | opsional, tampil sebagai "Pelayan Firman" di acara 1 |
| `narahubung` | `narahubung` | mis. `Ibu Grace Wenas · 0812-8840-1725` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | opsional → medali karangan lilin |
| `acara1_*` | `akad_*` | acara utama (judul kosong → "Ibadah Natal") |
| `acara2_*` | `resepsi_*` | opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `susunan_acara` | `susunan_acara` | opsional, `17.00\|Acara` per baris |
| `ayat`, `ayat_sumber` | `kutipan`, `kutipan_sumber` | opsional, mis. Yohanes 1:14 (TB) |
| `jamuan`, `cerita`, `galeri` | sama | opsional (`cerita`: `2009\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kasih / Donasi |

## Aset
- Lilin Advent, api & cahaya, karangan daun, ranting pinus, buah beri, medali karangan dan lilin hitung mundur dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** krem `#fbf7ee`, linen `#f3ece0`, kertas `#fffdf8`, hijau zaitun `#5d6a3a`, zaitun tua `#3c4627`, sage `#8f9a6a`, terakota `#b86a4b`, emas lembut `#c6a15b`, emas muda `#ead39f`, tinta `#2f2b22`
**Font:** Fraunces (judul serif editorial), Manrope (label & teks)
