# 81 — Doa Bunda (Pengajian Tujuh Bulanan, islami)

**Konsep:** undangan **pengajian tujuh bulanan** (tasyakuran kehamilan) yang teduh, lembut & keibuan. Palet pastel
**hijau sage, gading hangat, merah muda pudar (blush) & emas redup** — sengaja lebih terang & lembut daripada tema
islami hijau tua/emas (Mihrab Emas, Kubah Biru, Khitbah, Wisuda Santri). Motif: **bulan sabit yang menimang sebutir
bintang**, **siluet ibu hamil berhijab dari samping** (tanpa wajah) yang memeluk perutnya, **mushaf terbuka di atas
rehal** bertuliskan **"Maryam"** & **"Yusuf"** (surah yang lazim dibaca saat tujuh bulanan), ranting bunga lembut dan
titik-titik cahaya yang berjatuhan. Semua ilustrasi orisinal SVG/CSS, tanpa logo, merek, atau karakter komersial.
**SKU:** AD069 · **Demo:** `/demo-doa-bunda?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-rizkiaisyah`
**Salam (selalu tampil):** Bismillah (Arab + latin), "Assalamu'alaikum Warahmatullahi Wabarakatuh",
"Jazakumullahu Khairan" (Arab + latin), "Wassalamu'alaikum Warahmatullahi Wabarakatuh".

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Gading dengan noda cat air blush & sage, bingkai lengkung emas tipis, ranting bunga di dua sudut bawah, titik cahaya berjatuhan; **Bismillah** Arab + latin, "Pengajian Tujuh Bulanan", **lengkung sage–blush** berisi **bulan sabit menimang bintang** (berayun pelan) & **siluet bunda berhijab**; nama **"Rizki & Aisyah"** (script), usia kandungan (`anak_usia`), kartu **"Kepada Yth. {tamu} — Mohon doa restu untuk Bunda & buah hati"** (`?to=`), tanggal, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **bulan sabit naik dari bawah** layar → **berayun pelan seperti buaian** (terus berayun) → **sebutir bintang turun berputar & berlabuh di pelukan bulan**, cahaya halo mekar → **mushaf di atas rehal** muncul, **halaman kiri lalu kanan terbuka** → tulisan **مَرْيَم Maryam · يُوسُف Yusuf** muncul di halaman → "Pengajian Tujuh Bulanan", **nama Ayah & Bunda**, "Menanti buah hati dengan doa" → undangan terbuka (±6 detik) |
| 1. Ayah & Bunda | Bismillah, **Assalamu'alaikum Warahmatullahi Wabarakatuh**, kalimat undangan + "Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan"; foto berdua (opsional, `foto_berdua`/`foto_sampul`); kartu lengkung **Calon Ayah** (foto `pria_foto` atau medali bulan sabit) & **Calon Bunda** (foto `wanita_foto` atau medali siluet bunda) + "Putra/Putri dari" (`*_ortu`, opsional); kotak **"Menanti kehadiran {anak_panggilan}"** dengan chip usia kandungan / `anak_angkatan` / `anak_keterangan` (hanya yang diisi); **"Doa & harapan kami"** (`anak_arti`) |
| Kutipan | Hanya bila `kutipan` diisi: kartu lengkung di latar sage dengan bulan sabit (demo: QS. Al-A'raf: 189) |
| Rangkaian Acara | Kartu lengkung gading bergaris emas: "Acara 1/2", judul script (kosong → "Pengajian Tujuh Bulanan" / "Ramah Tamah"), baris HARI · tanggal besar · BULAN TAHUN, jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. Kartu **Dress Code & Narahubung** + **Chat Narahubung** (WhatsApp, bila nomor terbaca) — hanya bila diisi. **Hitung mundur** 4 jendela lengkung di kartu sage |
| Rangkaian Pengajian | Hanya bila `susunan_acara` diisi: ilustrasi mushaf di rehal + daftar jam · acara, catatan makna QS. Maryam & QS. Yusuf |
| Hidangan Syukur | `jamuan` (bila diisi) |
| Kisah Penantian | `cerita` sebagai garis waktu bertitik bulan sabit (bila diisi) |
| Galeri | Opsional (`galeri`), bingkai lengkung |
| RSVP | "Konfirmasi Kehadiran": nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah tamu (1–5), doa untuk Bunda & buah hati |
| Kado untuk Si Kecil | Rekening + Salin / alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan dengan ikon hati blush |
| Penutup | Bulan sabit menimang bintang, ucapan terima kasih, **جَزَاكُمُ اللَّهُ خَيْرًا — Jazakumullahu Khairan**, **Wassalamu'alaikum Warahmatullahi Wabarakatuh**, "Kami yang berbahagia", nama Ayah & Bunda, "beserta {anak_panggilan} dalam kandungan" |

Menu bawah: **Ayah & Bunda · Acara · RSVP · Kado · Doa · Musik** (label dari `meta.json` → `menu`; Kado hanya bila diisi).
Judul tab: **Pengajian Tujuh Bulanan · Rizki & Aisyah** (`meta.pasangan = true`).

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD069`
| Kolom data | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_foto` | Calon Ayah (panggilan tampil di judul) |
| `wanita_nama` / `wanita_panggilan` / `wanita_ortu` / `wanita_foto` | Calon Bunda |
| `anak_usia` | usia kandungan, mis. `7 bulan` (opsional) |
| `anak_keterangan` | perkiraan lahir, mis. `Insyaallah lahir April 2028` (opsional) |
| `anak_angkatan` | mis. `Kehamilan pertama` (opsional) |
| `anak_panggilan` | panggilan calon buah hati, mis. `Dedek Bayi` (opsional; `anak_nama` dikosongkan) |
| `anak_arti` | doa & harapan orang tua (opsional) |
| `foto_berdua` / `foto_sampul` | opsional; tanpa foto tetap lengkap dengan ilustrasi |
| `dress_code`, `narahubung` | opsional |
| `susunan_acara` | opsional, `09.00\|Pembukaan & Tilawah` per baris → Rangkaian Pengajian |
| `akad_*` | acara 1 (judul kosong → "Pengajian Tujuh Bulanan") |
| `resepsi_*` | acara 2 opsional (judul kosong → "Ramah Tamah"); kosongkan tanggal untuk menyembunyikan |
| `kutipan`, `kutipan_sumber` | opsional (doa / ayat) |
| `jamuan`, `cerita`, `galeri` | opsional (`cerita`: `Juni 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | opsional → Kado untuk Si Kecil |

## Aset
- Bulan sabit & bintang, siluet bunda berhijab, mushaf & rehal, ranting bunga, titik cahaya, bingkai lengkung dibuat
  orisinal dengan SVG/CSS di `theme.js` / `theme.css`.
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** sage `#8fa37f`, sage tua `#5f7556` / `#46593f`, sage muda `#dfe7d6`, gading `#fbf6ec`, blush `#e9c3bd`,
blush tua `#c98e8a` / `#a9706d`, blush muda `#f6e3df`, emas redup `#c3a467`, emas muda `#e5d3a6`, teks `#4f5a4a`
**Font:** Parisienne (nama & judul script), Cormorant Infant (serif lembut), Nunito Sans (teks), Amiri (teks Arab)
