# 56 — Seserahan (Lamaran / Tunangan)

**Konsep:** lamaran adat nusantara, condong Jawa tapi tetap umum. **Baki seserahan berselubung kain batik** (kubah kain
bermotif sido mukti dengan simpul di atas & pinggiran emas), **kotak hantaran berpita emas**, **hiasan janur kuning** yang
menjuntai di pojok, **ronce melati** di bibir baki & di atas sampul, serta motif **kawung** & **sido mukti** yang lembut
sebagai latar. Hijau sage, terakota & krem dengan sentuhan emas. Ilustrasi lebih dulu: undangan tampil utuh tanpa foto
(bingkai gapura berisi inisial di atas kain sido mukti).
**SKU:** AD044 · **Demo:** `/demo-seserahan?to=Nama+Tamu` · contoh link katalog `lamaran-bagas-laras`
**Paling cocok untuk:** acara lamaran / tunangan / nembung keluarga dari agama apa pun (tanpa bismillah/ayat bawaan).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Untaian melati melengkung + 3 juntaian, janur di kiri-kanan (bergoyang pelan), "Sugeng Rawuh" · **Undangan Lamaran**, dua baki berselubung batik (sage & terakota) meluncur masuk mengapit kotak hantaran berpita — bila `foto_sampul` diisi, kotak diganti foto dalam bingkai gapura —, nama panggilan kedua calon, hari & tanggal acara 1, kartu **Kepada Yth.** (`?to=`), tombol **Buka Undangan**, pita batik sido mukti di bawah |
| Buka | Lihat "Animasi pembuka" |
| 1. Kedua Calon | "Mohon Doa Restu", kalimat pembuka lamaran, bingkai gapura foto/inisial **Calon Pria** & **Calon Wanita**, nama lengkap, "Putra/Putri dari …", Instagram (opsional), sepasang cincin di tengah |
| Kutipan | Hanya bila `kutipan` diisi (dengan ronce melati) |
| 2. Rangkaian Acara | Kartu berbentuk gapura: label "Acara 1/2" (atau "Simpan Tanggal" bila hanya satu acara), judul, hari · tanggal besar · bulan tahun, jam, tempat, Denah Lokasi & Simpan Tanggal. Acara 2 kosong → hilang bersih. **Hitung mundur** "Menuju Hari Lamaran" berbentuk empat kotak hantaran kecil |
| 3. Baki Seserahan | **Dekoratif (tetap, bukan dari data):** 6 baki bergambar — Sirih Ayu, Cincin Pengikat, Kain Batik, Jajan Pasar, Buah-buahan, Kotak Hantaran — masing-masing dengan maknanya, catatan "isi menyesuaikan adat & kesepakatan kedua keluarga" |
| Kisah Kami · Galeri | Opsional (`cerita`; `foto_berdua` sebagai foto gapura besar + `galeri` 3 kolom) |
| RSVP | "Buku Tamu · Konfirmasi Kehadiran" (latar terakota) |
| Tanda Kasih | Kartu rekening bermotif sido mukti + alamat kado dengan tombol Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan tamu |
| Penutup | Untaian melati & janur, "Matur Nuwun · Terima Kasih", nama kedua calon, "Keluarga Besar" kedua orang tua, deretan baki cincin · kotak hantaran · baki surat undangan |

Menu bawah: **Kedua Calon · Acara · Galeri · RSVP · Tanda Kasih · Ucapan · Musik** (label lewat `meta.menu`).

## Animasi pembuka ("Buka Undangan", ±3,9 detik)
1. Isi sampul memudar ke atas; muncul tulisan *"Dengan penuh hormat"*.
2. **Dua baki besar berselubung kain batik meluncur masuk** dari kiri (kain sage) dan kanan (kain terakota), sedikit
   melewati posisi lalu kembali (efek mengayun).
3. **Kain penutup terangkat** (sedikit menggembung, lalu melayang ke atas-luar sambil berputar dan memudar), menyingkap
   **kotak cincin beludru dengan sepasang cincin berkilau** (kiri) dan **surat undangan bersegel inisial** kedua calon (kanan).
4. **Kelopak melati berguguran** dari atas, nama kedua calon muncul di bawah baki, lalu isi undangan tampil.
`prefers-reduced-motion` → langsung ke isi.

## Kolom Sheets
`template` = `AD044`
| Kolom | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_foto` / `pria_ig` | Calon pria (foto & IG opsional; tanpa foto → inisial) |
| `wanita_*` | Calon wanita (sama seperti di atas) |
| `akad_*` | Acara 1 (judul kosong / "Akad Nikah" → "Acara Lamaran") |
| `resepsi_*` | Acara 2, opsional (judul "Resepsi" → "Ramah Tamah"); kosong → disembunyikan |
| `foto_sampul` | Opsional; kosong → kotak hantaran di sampul |
| `foto_berdua`, `galeri`, `kredit_foto` | Opsional |
| `kutipan`, `kutipan_sumber` | Opsional |
| `cerita` | Opsional, `tahun\|judul\|teks` per baris |
| `rekening`, `alamat_kado` | Opsional, bagian Tanda Kasih hanya tampil bila diisi |

## Aset
- Baki, kain penutup, kotak hantaran, kotak cincin, surat bersegel, sirih ayu, jajan pasar, buah, janur, melati & motif
  kawung / sido mukti digambar orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan: `assets/music/default-wedding.mp3`.
- Demo memakai set foto `ap-` (busana adat Jawa).

**Warna:** sage `#8c9c7a` / `#56654a`, terakota `#b5603e`, krem `#f6efe1`, kertas `#fbf7ee`, emas `#c49a48`, janur `#ddd38c`, tinta `#3a2e24`
**Font:** Marcellus (judul), Cormorant Garamond italic (nama), Jost (teks)
