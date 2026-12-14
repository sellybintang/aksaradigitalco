# 72 — Pohon Keluarga (Reuni / Kumpul Keluarga Besar)

**Konsep:** kumpul keluarga besar / trah yang hangat dan menyentuh. Motif utama **pohon beringin keluarga** bergaya
cat air botani: dahan menyebar, akar gantung, akar tanah, daun-daun hijau hutan/zaitun/madu/terakota, dan
**label nama kertas kraft** (Kakek, Nenek, Om, Tante, Cucu, Cicit) yang bergantung & berayun di dahan. Pendukung:
daun kering yang dipres, tali rami, label kraft, kertas perkamen, dan **sudut album foto keluarga jadul**.
Tanpa logo atau merek apa pun.
**SKU:** AD060 · **Demo:** `/demo-pohon-keluarga?to=Nama+Tamu` · contoh link klien: `/reuni-trahkarto`
**Paling cocok untuk:** reuni keluarga besar, trah, arisan keluarga, kumpul bani/marga — netral untuk semua agama
(tanpa bismillah/ayat bawaan; kutipan hanya tampil bila kolom `kutipan` diisi).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Perkamen berbingkai garis tipis + 4 sudut album, daun dipres berjatuhan pelan; "Kumpul Keluarga Besar • {generasi}", **pohon beringin cat air** dengan 6 label nama berayun, tagline tulisan tangan (`anak_keterangan`), nama singkat besar (`anak_panggilan`), nama penyelenggara miring, **label kraft bertali rami "Kepada Yth. {tamu} beserta keluarga"** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **sebutir biji jatuh** ke tanah coklat di bawah layar & masuk ke tanah → **tunas dua daun** muncul → **batang tumbuh** dari tanah sementara **akar menjalar** ke bawah → **dahan-dahan tergambar menyebar** ke kiri-kanan → akar gantung beringin turun → noda cat air kanopi mekar & **±140 daun bermunculan** satu per satu → **label nama jatuh & berayun** di dahan → teks **"Kumpul Keluarga Besar" + nama penyelenggara + tagline** muncul → pohon membesar memudar, undangan terbuka (±5,4 detik) |
| 1. Keluarga | "Salam hangat untuk seluruh keluarga", ajakan untuk Bapak/Ibu/Saudara/i, anak, cucu & cicit; **halaman album**: foto keluarga bersudut album (`foto_sampul`/`anak_foto`) atau medali pohon keluarga, nama penyelenggara, nama singkat, lencana generasi (`anak_angkatan`), tagline, Ketua Panitia & Narahubung (hanya bila diisi); **"Sepucuk surat dari panitia"** bergaris tulisan tangan (`anak_arti`) |
| Sepatah Kata | Hanya bila `kutipan` diisi |
| Acara | Tiap acara = **label kraft bersudut potong, lubang mata ayam & simpul tali rami** (Acara 1/2, tanggal besar, jam, tempat, **Lihat Lokasi** & **Simpan Tanggal**); acara 2 kosong → label hilang. Kartu **Dress Code & Narahubung** + tombol **Chat Narahubung** (WhatsApp, bila nomor terbaca). **Hitung mundur di irisan batang pohon**: cincin tahun bergelombang, kulit kayu, 4 angka dalam lingkaran |
| Hidangan Bersama | `jamuan` sebagai **kartu resep** keluarga (bila diisi) |
| Jejak Keluarga | `cerita` sebagai **silsilah sepanjang akar**: garis akar berliku, tahun di **irisan kayu**, kartu cerita dengan daun dipres (bila diisi) |
| Galeri | Opsional (`galeri`), foto bersudut album |
| RSVP | **"Daftar Hadir Keluarga"**: buku hadir bersudut album, nama keluarga (terisi otomatis dari `?to=`), Hadir/Berhalangan/Ragu, **jumlah anggota keluarga yang datang (1–10 orang)**, pesan & doa |
| Kas Keluarga | Rekening di label kraft + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan | "Ucapan Keluarga": kartu catatan dengan ikon daun, nama, status, pesan tulisan tangan |
| Penutup | Hijau hutan, pohon beringin, "Sampai jumpa di rumah keluarga", terima kasih, penyelenggara, generasi · ketua panitia |

Menu bawah: **Keluarga · Acara · RSVP · Kas · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Kumpul Keluarga Besar · Keluarga Besar Mbah Karto Wiryo**.

## Kolom Sheets (tab "Reuni")
`template` = `AD060`
| Kolom tab Reuni | Kolom data | Isi |
|---|---|---|
| `penyelenggara` | `anak_nama` | mis. `Keluarga Besar Mbah Karto Wiryo` |
| `nama_singkat` | `anak_panggilan` | mis. `Trah Karto` — tampil besar di sampul (kosong → 2 kata pertama) |
| `angkatan` | `anak_angkatan` | mis. `Generasi ke-4` (lencana & chip sampul) |
| `tema_acara` | `anak_keterangan` | tagline, mis. `Satu Akar, Seribu Cabang` (kosong → teks itu) |
| `sambutan` | `anak_arti` | Surat panitia (opsional) |
| `ketua_panitia` | `pria_nama` | Opsional |
| `narahubung` | `narahubung` | mis. `Tante Ani · 0812-7777-1919` (nomor dipakai untuk tombol Chat Narahubung) |
| `dress_code` | `dress_code` | Opsional |
| `foto_bersama` | `foto_sampul` / `anak_foto` | Opsional → ilustrasi pohon keluarga |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Kumpul Keluarga Besar") |
| `acara2_*` | `resepsi_*` | Acara 2 opsional; kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `1950\|Judul\|Cerita` per baris) |
| `rekening` | `rekening` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian Kas Keluarga |

## Aset
- Pohon beringin, daun, label kraft, tali rami, irisan kayu, daun dipres & sudut album dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (efek cat air: filter SVG turbulensi).
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** hijau hutan `#2f4a32`, lumut `#4f6b3c`, zaitun `#6b7a3a`, sage `#9aab74`, terakota `#b65a3a`, madu `#d39b3a`, perkamen `#f4ead5`, kraft `#c8a072`, kulit kayu `#5a3d26`, tinta coklat `#3b2a1e`
**Font:** DM Serif Display (judul serif hangat), Kalam (aksen tulisan tangan), Work Sans (teks)
