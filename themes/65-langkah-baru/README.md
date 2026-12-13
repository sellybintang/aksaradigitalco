# 65 — Langkah Baru (Wisuda / Syukuran Kelulusan)

**Konsep:** minimalis modern bergaya **majalah (editorial)** untuk wisudawan dewasa (S1/S2), dengan gagasan
"bab baru / langkah berikutnya". Kertas **putih gading & pasir hangat**, tinta **arang**, satu aksen **terakota**,
tipografi besar, garis rambut tipis, ruang kosong lega dan **bagian bernomor** (01, 02, 03 …).
**Satu garis line-art yang tidak terputus** menuruni halaman: di atas setiap bagian garis berbelok dan pindah sisi
(kiri ↔ kanan) dengan titik terakota di tengah belokan, lalu turun di talang sebagai "rel" dengan simpul di samping nomor bagian.
Alurnya: **titik START** (sampul) → **garis finis** (hitung mundur) → **jalan di depan** (penutup).
Tanpa logo / lambang kampus mana pun: motif hanya topi toga line-art kecil, pita finis & jalan.
**SKU:** AD053 · **Demo:** `/demo-langkah-baru?to=Nama+Tamu` · contoh link klien: `/wisuda-rania`
**Paling cocok untuk:** syukuran wisuda S1/S2 / profesional, keluarga dari agama apa pun (tanpa bismillah/ayat bawaan;
kutipan hanya tampil bila kolom `kutipan` diisi).

## Animasi pembuka (khusus tema ini)
Tombol **Buka Undangan** → isi sampul memudar ke atas → titik **START** terakota muncul berdenyut, tiang **FINISH** dan
pita terakota tampak di tengah layar → **garis menggambar dirinya** dari START berkelok menuju pita → saat garis
menyentuh, **pita sobek terbelah dua** (potongan atas & bawah berayun lepas dari tiangnya lalu hilang) → garis terus
melaju berkelok **keluar layar di kanan** sementara **nama panggilan diketik huruf demi huruf** dalam huruf serif besar
dengan kursor terakota berkedip, disusul nama lengkap bergelar → muncul **"Langkah berikutnya →"** → undangan terbuka
(±4,6 detik). Halaman pertama menyambung garis yang tadi keluar di kanan layar.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Baris kepala "SYUKURAN WISUDA ——— No. {tahun}", garis berkelok dari titik **START** (berdenyut) melewati **topi toga line-art** (atau `foto_sampul` → `anak_foto` dalam bingkai tipis 3:4), "langkah berikutnya →", "*Bab baru,* langkah baru", **nama panggilan sangat besar** + titik terakota, nama lengkap bergelar, prodi · kampus, lembar spesifikasi **Kepada Yth.** (`?to=`) │ **Tanggal**, tombol **Buka Undangan →** |
| 01 Wisudawan | "Satu bab *selesai*, bab baru dimulai", "Dengan penuh rasa syukur, kami mengundang …", **figur** berbingkai garis ganda (foto / ilustrasi topi toga + monogram inisial + "Class of {tahun}") dengan keterangan "Fig. 01", nama + gelar, **lembar spesifikasi** Program Studi / Kampus / Tahun Lulus / Predikat (baris kosong hilang), "Buah hati dari Bapak … & Ibu …" (hanya bila diisi), **kutipan tarik** "Catatan {nama}" (`anak_arti`) |
| Keluarga | Foto keluarga — hanya bila `foto_berdua` diisi |
| Sepatah Kata | Hanya bila `kutipan` diisi |
| Rangkaian Acara | Latar pasir. Per acara: "Acara 01 · {hari}", judul, **tanggal besar angka tipis** + bulan & tahun, spesifikasi Waktu / Tempat / Alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. **Garis finis** (pita line-art) + "Menuju garis finis · {tanggal}" + **hitung mundur angka tipis besar** dipisah garis rambut |
| Menu Syukuran | Daftar `jamuan` bernomor ala menu restoran (bila diisi) |
| Jejak Langkah {nama} | `cerita` sebagai **tonggak di atas garis**: tahun besar angka tipis, judul miring terakota, cerita |
| Galeri | Opsional, grid majalah (satu lebar penuh, dua berdampingan) bernomor |
| RSVP | Form bergaris bawah (nama tamu terisi otomatis), pilihan kehadiran berbentuk pil |
| Kado Wisuda | Rekening / alamat kado + tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Daftar ucapan bergaris rambut |
| Penutup | Garis berbelok ke tengah dan bertemu **cakrawala + matahari terbit terakota**, lalu menjadi **jalan di depan** (perspektif, marka putus-putus terakota) → "Langkah berikutnya →", "Terima kasih atas doa & dukungannya …", nama orang tua "beserta {nama, gelar}", "Fin. ——— {tahun}" |

Nomor bagian dihitung otomatis dari bagian yang tampil (bagian opsional yang kosong tidak membuat nomor melompat),
dan sisi garis (kiri/kanan) ikut berselang otomatis.
Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Syukuran Wisuda · Rania Larasati Wibowo**.

## Kolom Sheets (tab "Wisuda")
`template` = `AD053`
| Kolom tab Wisuda | Kolom data | Isi |
|---|---|---|
| `wisudawan_nama` | `anak_nama` | Nama lengkap tanpa gelar |
| `wisudawan_panggilan` | `anak_panggilan` | Nama panggilan (kosong → kata pertama), tampil sangat besar di sampul & diketik saat dibuka |
| `gelar` | `anak_gelar` | mis. `M.Ds.` / `S.Kom.` — kosong untuk lulusan sekolah (nama tampil tanpa koma) |
| `jurusan`, `kampus` | `anak_jurusan`, `anak_kampus` | Program studi & kampus (kosong → barisnya hilang) |
| `tahun_lulus` | `anak_angkatan` | Untuk "No. {tahun}", "Class of …" & "Fin." (kosong → tahun acara 1) |
| `prestasi` | `anak_keterangan` | mis. `Lulusan Terbaik · IPK 3,92` → baris "Predikat" (opsional) |
| `pesan` | `anak_arti` | Pesan terima kasih / harapan → kutipan tarik (opsional) |
| `foto_wisudawan` | `anak_foto` / `foto_sampul` | Foto wisuda (opsional → ilustrasi topi toga line-art + inisial) |
| `ayah_nama`, `ibu_nama` | `pria_nama`, `wanita_nama` | Opsional |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Syukuran Wisuda") |
| `acara2_*` | `resepsi_*` | Acara 2, opsional (judul bawaan → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `foto_keluarga` | `foto_berdua` | Opsional |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `2025\|Kembali ke Bangku Kuliah\|…` per baris) |
| `rekening`, `alamat_kado` | sama | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Garis berkelok, titik START, pita finis, topi toga line-art, cakrawala & jalan dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** kertas gading `#f6f2eb`, pasir `#ece3d4` / `#ddd0bb`, tinta arang `#22201d` / `#5d5750`, terakota `#c0582f` / `#9c4320`
**Font:** Fraunces (judul, nama & angka tipis besar; 200–600 + miring), Manrope (teks & label huruf kapital berjarak)
