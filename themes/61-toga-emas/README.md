# 61 — Toga Emas (Wisuda / Syukuran Kelulusan)

**Konsep:** syukuran wisuda yang elegan & bergengsi. Pusatnya **topi toga (mortarboard) biru tengah malam** bergaris
emas dengan **tali kuncir emas** yang tergantung di sisi kanan dan berayun pelan. Motif pendukung: **karangan daun salam
(laurel) emas**, ornamen sudut & garis emas tipis, partikel bintang yang berkelip, dan **segel prestasi** (roset emas +
pita biru malam) untuk predikat seperti "Cum Laude · IPK 3,85". Hitung mundur memakai **angka emas di dalam laurel**.
Tanpa nama/logo/lambang kampus sungguhan — semua motif akademik umum dan digambar orisinal.
**SKU:** AD049 · **Demo:** `/demo-toga-emas?to=Nama+Tamu` · contoh link klien: `/wisuda-alya`
**Paling cocok untuk:** syukuran wisuda S1/S2/D3 maupun kelulusan sekolah (gelar boleh kosong). Teks netral agama
(tanpa bismillah/ayat bawaan) — kutipan hanya tampil bila kolom `kutipan` diisi.

## Animasi pembuka (khas tema ini)
1. Isi sampul memudar, **topi toga bergeser ke tengah** layar.
2. **Ritual pindah kuncir:** tali kuncir emas berpindah dari **kanan ke kiri** melintasi papan topi, lalu berayun
   seperti pendulum dan perlahan diam.
3. **Karangan laurel emas tumbuh** melingkari nama panggilan: tangkai tergambar dari bawah ke atas, daun muncul
   berpasangan satu per satu, pita kecil di bawah; tulisan "Selamat Wisuda · {nama} · {gelar}" naik di tengahnya.
4. **Kilau emas berjatuhan** (serpih, bintang & pita kecil berputar) di seluruh layar.
5. Cahaya emas hangat memenuhi layar → undangan muncul.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Biru tengah malam bergaris halus, bingkai garis emas ganda + ornamen sudut, bintang berkelip; "Undangan Syukuran Wisuda · *Wisuda 2027*", **topi toga** dengan kuncir emas berayun, **nama lengkap + gelar** (gelar emas miring), prodi · kampus, hari & tanggal, kartu **Kepada Yth.** (`?to=`), tombol **Buka Undangan** |
| Pembuka | Biru malam: foto (`foto_sampul`, cadangan `anak_foto`) dalam bingkai lengkung emas + topi toga kecil, **atau** (tanpa foto) lencana laurel emas berisi topi toga & inisial; "Selamat & Sukses", nama + gelar, prodi, kampus, tanggal |
| Wisudawan | "Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda buah hati kami", kartu ivory berbingkai emas: foto oval (`anak_foto`) atau topi toga + inisial emas, nama + gelar, prodi, kampus, "Wisuda 2027", "Buah hati dari Bapak … & Ibu …" (hanya bila diisi); **segel emas prestasi** dari `anak_keterangan` (hanya bila diisi) |
| Terima Kasih & Harapan | Biru malam, pesan wisudawan dari `anak_arti` + topi toga berkuncir di kiri — **hanya bila diisi** |
| Kutipan | Hanya bila `kutipan` diisi (laurel samar di belakang) |
| Keluarga Tercinta | Hanya bila `foto_berdua` diisi |
| Hitung Mundur | Tanggal besar emas, **hari/jam/menit/detik dalam empat laurel emas kecil**, "Terima kasih atas doa & dukungannya…", Simpan ke Kalender |
| Rangkaian Acara | Kartu ivory berbingkai emas ganda, nomor I/II dalam medali biru malam, judul, tanggal, jam + zona, tempat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang dengan rapi |
| Hidangan Syukuran | Daftar `jamuan` (bila diisi) |
| Perjalanan Studi · Galeri | Opsional (`cerita` sebagai lini masa bintang emas, mis. `2023\|Mahasiswa Baru\|…`; `galeri`) |
| RSVP | Kartu form berbingkai emas |
| Kado Wisuda | Kartu rekening biru malam bernomor emas + tombol Salin, alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan selamat dengan inisial emas |
| Penutup | Laurel emas + **topi toga dengan kuncir sudah di kiri** (tanda lulus), "Terima Kasih · atas doa & dukungannya", Bapak & Ibu "beserta {nama, gelar}" |

Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Syukuran Wisuda · Alya Kirana Salsabila** (`meta.acara` + nama lengkap).

## Kolom Sheets
`template` = `AD049`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap **tanpa** gelar |
| `anak_panggilan` | Nama panggilan (di laurel pembuka, teks ucapan) |
| `anak_gelar` | mis. `S.Kom.`; kosong untuk lulusan sekolah → nama tampil tanpa gelar |
| `anak_jurusan` | Program studi / jurusan |
| `anak_kampus` | Kampus / sekolah |
| `anak_angkatan` | Tahun wisuda (mis. `2027`) |
| `anak_keterangan` | Prestasi, mis. `Cum Laude · IPK 3,85` → segel emas (opsional) |
| `anak_arti` | Pesan terima kasih / harapan wisudawan (opsional) |
| `anak_foto` / `foto_sampul` | Foto wisuda (opsional, kosong → ilustrasi topi toga & laurel) |
| `pria_nama` / `wanita_nama` | Ayah / Ibu (opsional) |
| `akad_*` | Acara 1 — judul kosong → **"Syukuran Wisuda"** |
| `resepsi_*` | Acara 2, opsional — judul bawaan → **"Ramah Tamah"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_berdua` | Foto keluarga (opsional) |
| `kutipan`, `kutipan_sumber`, `jamuan`, `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → **Kado Wisuda** |

## Tanpa foto
Pembuka berisi lencana laurel emas dengan topi toga & inisial nama di atas medali biru malam; kartu wisudawan berisi
topi toga + inisial emas. Sampul & penutup memang selalu ilustrasi. Demo sengaja tanpa foto (ilustrasi dulu).

## Aset & gaya
Topi toga (papan, sisi, kopiah, kancing, tali & rumbai kuncir), laurel (dibuat prosedural), segel roset, ornamen sudut,
pembatas & partikel dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`; gradasi emas didefinisikan sekali
(`#tg-gold`, `#tg-gold-v`, `#tg-board`, …). Kuncir dibalik dengan `scaleX(-1)` pada titik kancing topi (ritual pindah
kuncir), rumbai berayun dengan `rotate` pada simpul. Animasi dimatikan bila `prefers-reduced-motion`.
Musik bawaan sementara: `assets/music/rumah-baru.mp3`.

**Warna:** biru tengah malam `#0f1d3d` / `#0a1429` / `#1d3363`, emas `#c9a24a` / `#8f6d2a` / `#e8cd8a` (foil gradasi), ivory `#f8f3e7` / `#fffcf4`, sampanye `#efe5cf`
**Font:** Playfair Display (judul, nama, angka), Cormorant Garamond (aksen miring), Montserrat (teks & label)
