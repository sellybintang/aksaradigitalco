# 62 — Ijazah Klasik (Syukuran Wisuda)

**Konsep:** syukuran wisuda bergaya **akademik klasik / perpustakaan tua**. Sampul kulit merah marun berbingkai
**guilloche emas**, **gulungan ijazah perkamen** berpita marun dengan **segel lilin** bergambar topi toga, dikelilingi
daun salam (laurel). Data kelulusan tampil seperti **piagam** ("Dengan ini menyatakan dengan bangga bahwa …") yang diberi
label jelas **"Lembar Undangan · Bukan Dokumen Resmi"**. Acara berupa **kartu katalog perpustakaan**, hitung mundur di
**punggung buku yang berjajar di rak**, perjalanan kuliah sebagai **Bab I, II, III**, penutup dengan **tumpukan buku, topi
toga, botol tinta & pena bulu**. Tanpa nama/logo kampus sungguhan; semua ilustrasi orisinal (SVG/CSS).
**SKU:** AD050 · **Demo:** `/demo-ijazah-klasik?to=Nama+Tamu` · `/ad050`
**Paling cocok untuk:** syukuran wisuda S1/S2/S3, D3, maupun kelulusan sekolah (keluarga dari agama apa pun — tanpa bismillah/ayat bawaan).

## Animasi pembuka (khas tema ini)
1. Isi sampul memudar, tinggal gulungan tertutup (dua rol perkamen) dengan pita & segel lilin di tengah layar.
2. **Segel lilin retak**: garis retak menjalar, segel terbelah dua dan kedua kepingnya jatuh berputar; pita ikut melorot.
3. **Gulungan terbentang**: rol atas & bawah menjauh, lembar perkamen berbingkai guilloche terbuka.
4. **Pena bulu menulis nama** wisudawan dengan huruf tegak bersambung (tinta muncul mengikuti gerak pena; nama panjang otomatis dikecilkan agar muat satu baris), disusul gelar · prodi.
5. Cahaya lilin hangat memenuhi layar, undangan muncul (± 4,6 detik; dilewati bila pengguna memilih *reduce motion*).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan · **Syukuran Wisuda**" (huruf gotik), "Anno {tahun}", gulungan ijazah + segel lilin + laurel, nama panggilan besar, nama lengkap + gelar, prodi · kampus, label **Kepada Yth.** (`?to=`), tanggal, tombol **Buka Undangan** |
| 1. Wisudawan | Kalimat pembuka syukuran, **Piagam Kelulusan** berbingkai guilloche: foto oval (`anak_foto`/`foto_sampul`) atau **medali monogram** inisial berkalung laurel, nama + gelar, "yang akrab disapa …", Program Studi, kampus · tahun, pita prestasi (`anak_keterangan`), segel lilin inisial & "Buah hati dari Bapak … & Ibu …". Lalu surat **"Sepatah Kata dari {nama}"** (`anak_arti`, opsional) |
| Keluarga Tercinta | Hanya bila `foto_berdua` diisi |
| Kata Mutiara | Hanya bila `kutipan` diisi |
| Rangkaian Acara | Kartu katalog perpustakaan **No. I / II** (tanggal, jam, tempat, Denah Lokasi, Simpan Tanggal); acara 2 hilang bila `resepsi_mulai` kosong. **Rak buku hitung mundur** (hari/jam/menit/detik di punggung buku) |
| Daftar Hidangan | Kartu "Menu" (bila `jamuan` diisi) |
| Perjalanan {nama} · Galeri | Opsional (`cerita` sebagai Bab I, II, III dengan pita pembatas buku, `galeri`) |
| Konfirmasi Kehadiran | "Buku Tamu": RSVP + ucapan bergaya buku bergaris |
| Kado Wisuda | Amplop bersegel + rekening / alamat kado dengan tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu |
| Penutup | Tumpukan buku + topi toga + pena & tinta, "Terima Kasih" (gotik), "Terima kasih atas doa & dukungannya", nama orang tua "beserta {nama, gelar}" |

Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (muat di layar 390px).

## Kolom Sheets
`template` = `AD050`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap wisudawan **tanpa gelar** |
| `anak_panggilan` | Nama panggilan (kosong → kata pertama nama), tampil besar di sampul |
| `anak_gelar` | mis. `S.H.`, `S.Kom.`, `M.Pd.` (boleh kosong untuk lulusan sekolah) → "Nama, S.H." |
| `anak_jurusan` | Program studi / jurusan, mis. `Ilmu Hukum` |
| `anak_kampus` | Kampus / sekolah |
| `anak_angkatan` | Tahun lulus (kosong → tahun acara) |
| `anak_keterangan` | Prestasi, mis. `Cum Laude · IPK 3,82` (opsional, tampil sebagai pita) |
| `anak_arti` | Ucapan terima kasih / harapan wisudawan (opsional) |
| `anak_foto` / `foto_sampul` | Foto wisuda di piagam (opsional, kosong → medali monogram) |
| `pria_nama` / `wanita_nama` | Ayah / Ibu (opsional; kosong → "Keluarga Besar") |
| `foto_berdua` | Foto keluarga (opsional) |
| `akad_*` | Acara 1 (judul kosong → "Syukuran Wisuda") |
| `resepsi_*` | Acara 2, opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan`, `kutipan_sumber` | Opsional |
| `jamuan` | Daftar hidangan dipisah `\|` |
| `cerita`, `galeri` | Opsional (`Tahun\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris |

## Aset
- Gulungan ijazah, segel lilin (bisa retak), laurel, medali monogram, pena bulu, tumpukan buku, topi toga, amplop & bingkai guilloche (SVG data-URI untuk `border-image`) dibuat orisinal di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/rumah-baru.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** perkamen `#f3e6c8` / `#fbf4e2`, marun `#6b1626` / `#3e0b15`, hijau tua `#2f4a34`, emas tua `#b08d3e` / `#d9bd72`, tinta `#2b1d14`
**Font:** Cinzel (judul & nama), EB Garamond (teks), UnifrakturMaguntia (aksen gotik: judul sampul, "Piagam Kelulusan", "Menu", "Terima Kasih"), Pinyon Script (tulisan pena)
