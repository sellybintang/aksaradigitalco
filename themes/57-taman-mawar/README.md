# 57 — Taman Mawar (Lamaran / Tunangan)

**Konsep:** lamaran romantis di taman mawar bergaya modern. **Mawar cat air** orisinal (kelopak berlapis dengan gradasi
lembut SVG) dalam warna blush, dusty rose & peach, daun sage, dan baby's breath putih di atas kertas putih hangat dengan
sapuan cat air. Motif utama: **buket mawar berpita**, **gapura taman** berhias sulur & mawar yang membingkai foto,
**kelopak yang melayang**, dan **kartu catatan tulisan tangan "Kami akan bertunangan"** yang ditempel selotip washi.
Acara tampil sebagai **kartu catatan bergaris yang disematkan setangkai mawar**, hitung mundur berada **di dalam karangan
bunga melingkar**.
**SKU:** AD045 · **Demo:** `/demo-taman-mawar?to=Nama+Tamu` · contoh link klien: `lamaran-arsyad-kirana`
**Paling cocok untuk:** acara lamaran / tunangan / tukar cincin (teks tema netral agama; ayat hanya tampil bila kolom `kutipan` diisi).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | "Undangan Lamaran", **gapura taman** (foto `foto_sampul` dalam bingkai melengkung, garis sulur tergambar, daun & mawar mekar di sudut), kartu catatan **"Kami akan bertunangan"**, nama panggilan huruf sambung, tanggal, **Kepada Yth.** (`?to=`), tombol **Buka Undangan**. Kelopak berjatuhan pelan di latar |
| Buka | Isi sampul memudar → **buket mawar berpita** muncul dengan 8 kuncup yang **mekar satu per satu** menjadi mawar → **pita terlepas** (simpul berputar hilang, ujung pita jatuh) → nama muncul & **kelopak melayang melintasi layar** → isi undangan (±3,7 detik) |
| Pembuka | "Dengan penuh sukacita", foto `foto_berdua` dalam bingkai oval dengan untaian mawar di bawahnya (tanpa foto → buket mawar), "Acara Lamaran", nama, tanggal & kota |
| Kutipan | Hanya bila `kutipan` diisi, diapit untaian mawar |
| Kedua Calon | "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami", **Calon Pria / Calon Wanita** dalam bingkai oval dengan mawar penyemat, "Putra/Putri dari …", Instagram. Tanpa `pria_foto`/`wanita_foto` → inisial huruf sambung di atas cat air |
| Menuju Hari Lamaran | **Karangan bunga melingkar** berisi hari, tanggal, tahun & hitung mundur (hari/jam/menit/detik), tombol Simpan ke Kalender |
| Acara Lamaran | Kartu catatan miring disemat mawar: "Acara Utama" (`akad_*`) & "Acara Kedua" (`resepsi_*`, **hilang bila kosong**), tanggal besar, jam + zona, tempat, alamat, Lihat Peta & Kalender |
| Kisah Kami · Galeri | Opsional (`cerita` sebagai lini masa bermawar, `galeri` dengan foto lebar berbentuk gapura) |
| RSVP | Kartu catatan: nama, kehadiran, jumlah tamu, ucapan |
| Tanda Kasih | Kartu rekening cat air dengan tombol Salin & alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu |
| Penutup | Buket berpita, "Terima Kasih", ajakan mendoakan kelancaran sampai hari bahagia, nama kedua calon & keluarga |

Menu bawah: **Kedua Calon · Acara · RSVP · Tanda Kasih · Ucapan · Musik**. Judul tab: `Lamaran · Arsyad & Kirana`.

## Kolom Sheets
`template` = `AD045`
| Kolom | Isi |
|---|---|
| `pria_*` / `wanita_*` | Calon pria / calon wanita (`_nama`, `_panggilan`, `_ortu`, `_ig`, `_foto` opsional) |
| `akad_*` | Acara 1 — judul kosong / "Akad Nikah" → **"Acara Lamaran"** (contoh: `Lamaran & Tukar Cincin`) |
| `resepsi_*` | Acara 2, opsional — judul kosong / "Resepsi" → **"Ramah Tamah"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_sampul` | Foto di gapura sampul (opsional) · `foto_berdua` = foto di halaman pembuka (opsional) |
| `kutipan`, `kutipan_sumber` | Opsional |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional (`Bank\|Nomor\|Atas Nama` per baris) → bagian Tanda Kasih |
| `tanpa_foto` = `ya` | Versi ilustrasi: semua foto diganti inisial & buket mawar |

## Aset
- Mawar, kuncup, daun, baby's breath, buket berpita, gapura, karangan bunga & kelopak dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (tanpa gambar luar).
- Musik bawaan: `assets/music/default-wedding.mp3` (bisa diganti lewat kolom `musik`).
- Foto demo: set `ar-` (studio bunga putih, cahaya lembut).

**Warna:** blush `#f6dcd8`, dusty rose `#c97582` / `#a8525f`, mawar tua `#7a3f4c`, peach `#f6c09f`, sage `#9fb38f` / `#6f8a68`, kertas `#fdf8f3`, teks `#5b3a41`
**Font:** Great Vibes (huruf sambung: nama & judul), Cormorant Garamond (teks), Jost (label kecil)
