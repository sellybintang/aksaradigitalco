# 63 — Lempar Toga (Wisuda / Syukuran Kelulusan)

**Konsep:** pesta kelulusan yang ceria, modern & kekinian (Gen-Z), cocok untuk wisuda kampus maupun kelulusan SMA.
Langit **biru kobalt** penuh **topi toga yang beterbangan**, konfeti, bintang kilau, **polaroid berselotip**
(foto atau ilustrasi monogram inisial + toga), **stiker** "Akhirnya Lulus!" (bergerigi, koral) & "Class of 2027",
serta **panah coretan tangan**. Kartu & tombol bergaya stiker dengan garis tinta tebal dan bayangan miring.
Tanpa logo / lambang kampus mana pun — semua motif akademik umum (toga, kuncir, buku, bintang).
**SKU:** AD051 · **Demo:** `/demo-lempar-toga?to=Nama+Tamu` · contoh link klien: `/wisuda-kirana`
**Paling cocok untuk:** syukuran wisuda / kelulusan, keluarga dari agama apa pun (tanpa bismillah/ayat bawaan;
kutipan hanya tampil bila kolom `kutipan` diisi).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar biru kobalt berbintik, konfeti & 6 topi toga yang melayang-berputar pelan, bintang kilau; chip "Syukuran Wisuda", **polaroid** miring berselotip (`foto_sampul` → cadangan `anak_foto` → ilustrasi inisial + toga) dengan tulisan tangan `#NamaLulus`, stiker **"Akhirnya Lulus!"** (berputar pelan) & **"Class of {tahun}"**, "Yeay, akhirnya" + nama panggilan besar, nama lengkap bergelar, panah coretan yang tergambar menuju kartu **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul mengecil & topi toga di langit melesat pergi → **18 topi toga dilempar dari bawah layar**, berputar sambil terbang ke atas dengan arah acak → **ledakan konfeti** + cincin kejut dari tengah → **stiker raksasa "Akhirnya Lulus!"** memantul masuk lalu membesar-memudar → undangan muncul (±3,7 detik) |
| 1. Wisudawan | Gelembung "Halo, semuanya!", "Dengan penuh rasa syukur, kami mengundang …", **kartu wisudawan**: polaroid (foto / ilustrasi) + stiker Class of, nama + gelar, "Panggil saja …", jurusan & kampus, prestasi (`anak_keterangan`), "Buah hati dari Bapak … & Ibu …" (hanya bila diisi), **memo kuning berselotip** "Pesan dari {nama}" (`anak_arti`) |
| Keluarga Tercinta | Polaroid foto keluarga — hanya bila `foto_berdua` diisi |
| Pegangan Kami | Hanya bila `kutipan` diisi |
| Acara | "Save the Date · Rangkaian Acara": kartu bernomor (tanggal besar di stiker kuning, judul, jam + zona, tempat, **Lihat Lokasi** & **Simpan Tanggal**); acara 2 kosong → kartunya hilang. **Hitung mundur** 4 kotak warna-warni ("Menuju hari bahagia") |
| Menu Syukuran | Daftar `jamuan` (bila diisi) |
| Perjalanan {nama} · Galeri | Opsional: `cerita` sebagai lini masa bertitik toga ("Throwback"), `galeri` bergaya polaroid ("Photo Dump") |
| RSVP | Kartu form (nama tamu terisi otomatis) |
| Kado Wisuda | Rekening / alamat kado + tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Ucapan tamu berbentuk kertas tempel miring |
| Penutup | Langit toga & konfeti, stiker "Terima Kasih!", "Terima kasih atas doa & dukungannya …", nama orang tua "beserta {nama, gelar}", stiker Class of |

Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Syukuran Wisuda · Kirana Ayu Lestari**.

## Kolom Sheets (tab "Wisuda")
`template` = `AD051`
| Kolom tab Wisuda | Kolom data | Isi |
|---|---|---|
| `wisudawan_nama` | `anak_nama` | Nama lengkap tanpa gelar |
| `wisudawan_panggilan` | `anak_panggilan` | Nama panggilan (kosong → kata pertama), tampil besar di sampul |
| `gelar` | `anak_gelar` | mis. `S.Kom.` — kosong untuk lulusan sekolah (nama tampil tanpa koma) |
| `jurusan`, `kampus` | `anak_jurusan`, `anak_kampus` | Program studi & kampus/sekolah (kosong → barisnya hilang) |
| `tahun_lulus` | `anak_angkatan` | Tahun untuk stiker "Class of …" (kosong → tahun acara 1) |
| `prestasi` | `anak_keterangan` | mis. `Cum Laude · IPK 3,85` (opsional) |
| `pesan` | `anak_arti` | Pesan terima kasih / harapan (opsional) |
| `foto_wisudawan` | `anak_foto` / `foto_sampul` | Foto wisuda (opsional → ilustrasi inisial + toga) |
| `ayah_nama`, `ibu_nama` | `pria_nama`, `wanita_nama` | Opsional |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Syukuran Wisuda") |
| `acara2_*` | `resepsi_*` | Acara 2, opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `foto_keluarga` | `foto_berdua` | Opsional |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `2023\|Mahasiswa Baru\|…` per baris) |
| `rekening`, `alamat_kado` | sama | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Topi toga, konfeti, bintang, stiker bergerigi, polaroid, selotip & panah coretan dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** biru kobalt `#2547e6` / `#1631b0`, kuning `#ffd23f`, koral `#ff6b57`, mint `#35d0a0`, putih, kertas `#fbfaf6`, tinta `#141c48`
**Font:** Outfit (judul & teks, 400–900, sans bulat tebal), Caveat (aksen tulisan tangan di stiker, polaroid & label)
