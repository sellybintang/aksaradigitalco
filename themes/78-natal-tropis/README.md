# 78 — Natal Tropis (Natal Pemuda / Persekutuan / daerah pesisir)

**Konsep:** Natal yang ceria di tepi pantai Indonesia. **Laut malam toska**, langit senja yang berganti malam berbintang,
**coral senja**, **pohon kelapa berlilit lampu kelap-kelip**, **bintang besar di atas laut dengan pantulannya di air**,
perahu kecil bercadik berlentera, pulau kecil di cakrawala, **api unggun di pasir**, bunga sepatu & kamboja. Kartu-kartu
berbentuk **kartu pos** dengan bingkai garis airmail coral/toska, perangko & cap pos. Font judul modern & riang.
Tanpa karakter komersial, logo, atau merek apa pun.
**SKU:** AD066 · **Demo:** `/demo-natal-tropis?to=Nama+Tamu` · contoh link klien: `/natal-pemudabukitmoria`
**Paling cocok untuk:** Natal Pemuda / Persekutuan Pemuda, komisi remaja, jemaat di daerah pesisir (Manado, Kupang, Ambon, Papua), Natal di pantai / outdoor.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | **Pemandangan laut malam**: langit berbintang berkelip, **bintang besar** bersinar dengan sinar & pantulan berkilau di laut, ombak bergerak, perahu berlentera terayun, pulau kecil, **dua pohon kelapa berlampu** (lampu berkelip) membingkai bintang; chip "Perayaan Natal • {Natal 2027}", "Selamat Natal" (huruf sambung), nama singkat besar (`anak_panggilan`), nama penyelenggara, pita coral tema (`anak_keterangan`), subtema (`subtema`, bila diisi), tanggal, **kartu pos "Kepada Yth. {tamu} beserta keluarga & teman-teman"** berperangko (`?to=`), tombol **Buka Undangan** berpendar, pasir dengan bunga sepatu & kamboja |
| Buka | Isi sampul memudar → **matahari senja tenggelam ke laut** (langit jingga-merah muda, pantulan jingga di air) → **langit berganti malam**, bintang-bintang kecil muncul → **lampu-lampu merambat naik satu per satu** di batang dua pohon kelapa lalu menyala di untaian bawah tajuk → **bintang besar muncul berputar di atas laut** dan **pantulannya memanjang di air** → **"Selamat Natal" + nama penyelenggara + tema** muncul (api unggun berkobar & perahu terayun sepanjang animasi) → undangan terbuka (±6 detik) |
| 1. Panitia | "Salam damai Natal!", ajakan untuk Bapak/Ibu/Saudara/i, keluarga terkasih & teman-teman pemuda; **kartu pos penyelenggara**: foto bulat (`foto_sampul`/`anak_foto`) atau medali pantai malam (kelapa berlampu & bintang), nama, lencana (`anak_angkatan`), tema, subtema, Ketua Panitia & Narahubung (hanya bila diisi); **"Sepatah kata dari panitia"** di kertas bergaris (`anak_arti`) |
| Terang bagi Dunia | Ayat Alkitab di panel kaca berbingkai emas + bintang bersinar, latar senja — **hanya bila `kutipan` diisi** |
| Acara | Tiap acara = **kartu pos** miring (perangko + cap pos "NATAL 2027"), tanggal di kotak toska/coral, jam, tempat, **Pelayan Firman** (`pengkhotbah`, di acara 1, hanya bila diisi), **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → kartu hilang. Kartu **Dress Code & Narahubung** + **Chat Narahubung** (WhatsApp, bila nomor terbaca). **Hitung mundur di 4 bohlam menyala** yang tergantung & berayun pada seutas kabel lampu |
| Susunan Ibadah | `susunan_acara` sebagai daftar tata ibadah dengan **titik lampu berwarna**, jam & acara (bila diisi; jam boleh kosong) |
| Hidangan Natal | `jamuan` di kartu pos dengan ikon bunga sepatu / kamboja (bila diisi) |
| Menuju Malam Natal | `cerita` sebagai lini masa **kabel lampu** dengan **bohlam** berisi bulan/tahun dan kartu pos kecil (bila diisi) |
| Galeri | Opsional (`galeri`), foto gaya polaroid miring |
| RSVP | "Ikut Merayakan?": kartu pos, nama (terisi otomatis dari `?to=`), Hadir / Berhalangan / Ragu (toska / coral / emas), jumlah 1–10 orang, ucapan Natal |
| Kasih & Donasi | Rekening di kartu pos + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan Natal | Kartu pos kecil bingkai airmail, ikon bintang |
| Penutup | "Selamat Natal" (huruf sambung emas), terima kasih + "Tuhan Yesus memberkati. Imanuel!", penyelenggara, Natal 2027 · ketua panitia, **pantai malam dengan api unggun**, kelapa berlampu, bintang & perahu |

Menu bawah: **Panitia · Acara · RSVP · Donasi · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Perayaan Natal · Persekutuan Pemuda Jemaat Bukit Moria Manado**.

## Kolom Sheets (tab "Natal")
`template` = `AD066`
| Kolom tab Natal | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Persekutuan Pemuda Jemaat Bukit Moria Manado` |
| `nama_singkat` | `anak_panggilan` | mis. `Pemuda Bukit Moria` — tampil besar di sampul (kosong → 2 kata pertama) |
| `tahun_natal` | `anak_angkatan` | mis. `Natal 2027` (chip sampul, lencana, cap pos) |
| `tema_natal` | `anak_keterangan` | mis. `Bersinarlah Bagi Sesama` (kosong → "Sukacita Natal") |
| `subtema` | `subtema` | Opsional, tampil di bawah tema (sampul & kartu penyelenggara) |
| `pengkhotbah` | `pengkhotbah` | Opsional, mis. `Pdt. Frangky Rumengan, M.Th.` → "Pelayan Firman" di kartu acara 1 |
| `sambutan` | `anak_arti` | Kata sambutan panitia / gembala (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Sdri. Grace Sumampouw · 0812-4410-2527` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → medali pantai malam |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Ibadah & Perayaan Natal") |
| `acara2_*` | `resepsi_*` | Acara 2 opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `susunan_acara` | `susunan_acara` | Opsional, `jam\|acara` per baris (mis. `18.40\|Khotbah Natal`) → bagian Susunan Ibadah |
| `kutipan`, `kutipan_sumber` | sama | Ayat Alkitab (TB), mis. Matius 5:14 — hanya tampil bila diisi |
| `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `Okt\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian Kasih & Donasi |

Kolom `anak_gelar`, `anak_jurusan`, `anak_kampus`, `anak_lahir`, `anak_usia`, `wanita_nama` tidak dipakai (biarkan kosong).

## Aset
- Pohon kelapa berlampu (batang, pelepah & lampu dihitung dari kurva Bézier), bintang, pantulan air, ombak, perahu bercadik, pulau, api unggun, bunga sepatu, kamboja, perangko & cap pos dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/natal.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** malam `#0b1d3f`, laut `#0e4a63`, toska `#1fb8b0`, toska muda `#7fe3d8`, coral senja `#ff7a59`, bunga sepatu `#ff4f7b`, lampu emas `#ffd36b`, krem kartu pos `#fff6e6`, pasir `#f6e2bd`
**Font:** Baloo 2 (judul modern & riang), Pacifico (sapaan "Selamat Natal"), Plus Jakarta Sans (teks)
