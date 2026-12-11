# 55 — Cincin Kencana (Lamaran / Tunangan)

**Konsep:** lamaran yang elegan & mewah. Pusatnya **kotak cincin beludru merah anggur** bermonogram inisial berdua
berlapis emas foil; di dalamnya **cincin berlian** di atas bantalan beludru dan tutup berlapis satin sampanye.
Motif pendukung: **dua cincin bertaut**, kilau berlian, ornamen sudut garis emas tipis, pembatas berlian, dan
partikel emas yang berkelip pelan. Acara tampil sebagai **kartu berbingkai emas** (bernomor I / II dalam berlian
merah anggur), hitung mundur memakai **angka emas tipis** bergaya serif.
**SKU:** AD043 · **Demo:** `/demo-cincin-kencana?to=Nama+Tamu` · contoh link klien: `/lamaran-arya-kinanti`
**Paling cocok untuk:** acara lamaran / tunangan / tukar cincin. Teks tema bersifat umum (tanpa bismillah/ayat
bawaan) — kutipan ayat hanya tampil bila kolom `kutipan` diisi.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar sampanye bergaris halus, bingkai garis emas ganda dengan ornamen sudut, partikel berkilau; "Undangan Lamaran · *Tukar Cincin*", **kotak cincin tertutup** dengan monogram inisial (mis. A&K) emas di tutupnya & kilap beludru yang menyapu pelan, nama panggilan berdua, hari & tanggal, kartu **Kepada Yth.** (`?to=`), tombol **Buka Undangan** |
| Buka | Isi sampul memudar & kotak bergeser ke tengah layar sambil membesar → **tutup beludru terangkat** ke belakang, sisi dalam satin bermonogram berdiri → **cincin berlian naik** dari bantalan → **ledakan kilau** (sinar emas berputar + bintang kilau) dan cahaya sampanye memenuhi layar → undangan muncul |
| Pembuka | Foto (`foto_sampul`, cadangan `foto_berdua`) dalam bingkai lengkung bergaris emas ganda + medali dua cincin, nama berdua, "Dua hati, satu janji untuk melangkah bersama", tanggal |
| Kutipan | Merah anggur; `foto_berdua` dalam bingkai oval emas (atau ilustrasi dua cincin) + kutipan — **hanya bila `kutipan` diisi** |
| Kedua Calon | "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami", **Calon Pria / Calon Wanita** dalam bingkai oval emas (foto atau inisial emas di atas beludru), nama, "Putra/Putri dari …", Instagram; medali dua cincin di tengah |
| Hitung Mundur | Merah anggur: tanggal besar emas foil, hari/jam/menit/detik angka emas tipis bergaris, "Mohon doa restu…", tombol Simpan ke Kalender |
| Rangkaian Acara | Kartu ivory berbingkai emas ganda + ornamen sudut, nomor I/II, judul acara, tanggal, jam + zona (WIB/WITA/WIT), tempat & alamat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang dengan rapi |
| Kisah · Galeri | Opsional (`cerita` sebagai lini masa berlian emas; `galeri` dengan foto pertama berbingkai lengkung, disembunyikan bila `tanpa_foto` = ya) |
| RSVP | Kartu form berbingkai emas (nama tamu terisi otomatis) |
| Tanda Kasih | Kartu rekening beludru merah anggur bernomor emas + tombol Salin, alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Merah anggur, kartu ucapan dengan inisial berlapis emas |
| Penutup | **Kotak cincin terbuka** (cincin berkilau, sinar berputar pelan), "Terima Kasih", nama berdua, Keluarga Besar (orang tua kedua pihak), kredit foto |

Menu bawah: **Kedua Calon · Acara · Galeri · RSVP · Tanda Kasih · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Lamaran · Arya & Kinanti** (`meta.acara` + `meta.pasangan`).

## Kolom Sheets
`template` = `AD043`
| Kolom | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` / `pria_foto` | Calon pria (foto opsional → inisial emas) |
| `wanita_*` | Calon wanita (sama seperti di atas) |
| `akad_*` | Acara 1 — judul kosong → **"Acara Lamaran"** (mis. isi `Lamaran & Tukar Cincin`) |
| `resepsi_*` | Acara 2, opsional — judul bawaan → **"Ramah Tamah"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_sampul` | Foto halaman pembuka (opsional; sampul selalu memakai ilustrasi kotak cincin) |
| `foto_berdua` | Foto di halaman kutipan (opsional) |
| `kutipan`, `kutipan_sumber` | Opsional, halaman kutipan hanya tampil bila diisi |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian **Tanda Kasih** |

## Tanpa foto
Bingkai lengkung pembuka berisi **monogram inisial berdua** dengan ilustrasi dua cincin emas di atas latar sampanye
bergaris; foto calon diganti huruf awal emas foil di atas beludru merah anggur. Sampul & penutup memang selalu ilustrasi.

## Aset & gaya
Kotak cincin (tutup, sisi dalam satin, cincin berlian, alas beludru), dua cincin, kilau, ornamen sudut & pembatas
dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`; gradasi emas/beludru/satin didefinisikan sekali (`#ck-gold`,
`#ck-velvet`, …). Tutup kotak diangkat dengan transform 3D CSS. Animasi dimatikan bila `prefers-reduced-motion`.
Musik bawaan: `assets/music/default-wedding.mp3`.

**Warna:** ivory `#fbf7ef`, sampanye `#f1e5d1` / `#e4d1b1`, emas `#b8914a` / `#8d6b2e` / `#e2c88d` (foil gradasi), merah anggur `#5c1527` / `#3a0b17`
**Font:** Cormorant Garamond (judul, nama, angka), Jost (teks & label)
