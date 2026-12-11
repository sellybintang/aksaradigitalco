# 59 — Save the Date (Lamaran / Tunangan)

**Konsep:** lamaran yang modern, minimalis & playful bergaya **editorial majalah** untuk pasangan muda urban.
Kertas off-white bergaris kisi, tinta hitam pekat, satu aksen **merah tomat** & abu muda; tipografi grotesk besar
yang dipadatkan (Bricolage Grotesque) dalam tata letak kisi. Motif: **lembar kalender sobek** dengan tanggal acara
**dilingkari spidol merah**, **cap karet "SAVE THE DATE"**, **tiket sobek** untuk nama tamu, **ikon cincin garis**,
**strip foto photobooth**, pita berjalan miring, kartu bergaris tebal dengan bayangan blok. Hitung mundur memakai
**angka flip besar**; kartu acara memuat **kalender bulanan mini** dengan tanggal yang dilingkari.
Beda dari AD024 Minimalis Monokrom (galeri hitam-putih, serif) dan AD002 Boarding Pass (tiket pesawat): di sini
pusatnya kalender & cap, nadanya santai-ceria dengan aksen merah.
**SKU:** AD047 · **Demo:** `/demo-save-the-date?to=Nama+Tamu` · contoh link klien: `/lamaran-fikri-zahra`
**Paling cocok untuk:** lamaran / tunangan / tukar cincin bernuansa kasual-modern. Teks tema bersifat umum (tanpa
bismillah/ayat bawaan) — kutipan ayat hanya tampil bila kolom `kutipan` diisi.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kertas kisi off-white dengan bulatan merah & blok abu; garis judul ala majalah "Undangan Lamaran · 17.04.27", judul besar **"Kami bertunangan!"**, **lembar kalender sobek** (bulan & tahun di pita merah, angka tanggal besar, hari) dengan tanggal **dilingkari spidol** + catatan tulisan tangan "catat ya!", **cap SAVE THE DATE** miring, nama panggilan berdua, **tiket sobek** "Kepada Yth." (`?to=`) dengan sobekan "Tamu Spesial", tombol **Buka Undangan** |
| Buka | Isi sampul memudar & kalender bergeser ke tengah sambil membesar → **lembar kalender membalik cepat** hari demi hari (12 lembar, makin lama makin pelan) dan **berhenti di tanggal acara** → **spidol merah melingkari** tanggalnya & "catat ya!" muncul → **cap "SAVE THE DATE" dihentakkan** (kalender ikut bergetar) → panel merah menyapu layar → undangan muncul |
| Pembuka | Garis judul "No. 01 — Kabar Bahagia", judul raksasa "Kami bertunangan!", **strip foto photobooth** 3 bingkai (`foto_sampul`, `foto_berdua`, galeri) bersebelahan dengan nama berdua, ikon cincin, kalimat pembuka & tanggal; **pita berjalan** merah miring "Save the Date ✺ Fikri & Zahra ✺ 17 · 04 · 2027" |
| Kutipan | Merah tomat, tanda kutip raksasa hitam, `foto_berdua` berbingkai polaroid miring (atau ikon cincin) — **hanya bila `kutipan` diisi** |
| Kedua Calon | "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami", kartu **Calon Pria / Calon Wanita** (foto 3:4 atau huruf awal raksasa di blok merah/hitam, nomor 01/02, nama, "Putra/Putri dari …", Instagram), "&" + ikon cincin di antaranya |
| Hitung Mundur | "Catat tanggalnya ya" — kalender sobek kecil + **angka flip** hari/jam/menit/detik (kartu hitam bergaris tengah, berputar saat angka berganti), "Mohon doa restu…", tombol Simpan ke Kalender |
| Rangkaian Acara | Kartu bergaris tebal: nomor 01/02, judul besar, **kalender bulan mini** dengan tanggal dilingkari spidol, hari & jam + zona (WIB/WITA/WIT), tempat & alamat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang dengan rapi |
| Kisah · Galeri | Opsional (`cerita` sebagai daftar "Bab 01…" dengan tahun besar merah/bergaris; `galeri` berbingkai putih bernomor, disembunyikan bila `tanpa_foto` = ya) |
| RSVP | Kartu form dengan kepala merah "RSVP" bersobekan putus-putus (nama tamu terisi otomatis) |
| Tanda Kasih | Kartu rekening hitam dengan bulatan merah & ikon cincin + tombol Salin, alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Latar hitam, kartu ucapan putih berbayangan merah |
| Penutup | Kalender sobek + cap SAVE THE DATE, "Terima kasih!", nama berdua, Keluarga Besar (orang tua kedua pihak), kredit foto |

Menu bawah: **Kedua Calon · Acara · Galeri · RSVP · Tanda Kasih · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Lamaran · Fikri & Zahra** (`meta.acara` + `meta.pasangan`).

## Kolom Sheets
`template` = `AD047`
| Kolom | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` / `pria_foto` | Calon pria (foto opsional → huruf awal raksasa di blok merah) |
| `wanita_*` | Calon wanita (sama seperti di atas; tanpa foto → blok hitam) |
| `akad_*` | Acara 1 — judul kosong → **"Acara Lamaran"** (mis. isi `Lamaran & Tukar Cincin`). Tanggalnya dipakai kalender sampul, hitung mundur & cap |
| `resepsi_*` | Acara 2, opsional — judul bawaan → **"Ramah Tamah"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_sampul`, `foto_berdua` | Bingkai 1 & 2 strip photobooth (bingkai 3 = foto galeri pertama); `foto_berdua` juga di halaman kutipan |
| `kutipan`, `kutipan_sumber` | Opsional, halaman kutipan hanya tampil bila diisi |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian **Tanda Kasih** |

## Tanpa foto
Strip photobooth berisi tiga ilustrasi: **ikon cincin** di blok merah, **inisial berdua** (mis. F&Z) di blok abu, dan
tulisan tangan **"Yes!"** bergaris spidol. Foto calon diganti huruf awal raksasa di blok merah / hitam. Sampul,
hitung mundur & penutup memang selalu ilustrasi (kalender & cap).

## Aset & gaya
Kalender sobek (pita bulan, ring penjilid, garis sobekan), lingkaran spidol (SVG `pathLength` digambar dengan
`stroke-dashoffset`), cap karet (HTML + filter SVG `#sd-ink` untuk tekstur tinta), tiket sobek, ikon cincin, strip foto
& kalender bulan mini dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`. Lembar kalender yang dibalik saat
pembukaan dibuat otomatis dari 12 hari sebelum tanggal acara. Animasi dimatikan bila `prefers-reduced-motion`.
Musik bawaan: `assets/music/default-wedding.mp3`.

**Warna:** off-white `#f4f1ea` / `#fffdf8`, tinta `#151515`, merah tomat `#e8442b` / `#c4321b`, abu muda `#e2dfd7` / `#c9c5bb`
**Font:** Bricolage Grotesque (judul, nama, angka — dipadatkan `wdth 75`), Archivo (teks & label), Caveat (catatan tulisan tangan)
