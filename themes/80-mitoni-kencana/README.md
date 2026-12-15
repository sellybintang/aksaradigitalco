# 80 — Mitoni Kencana (Tasyakuran Tujuh Bulanan adat Jawa)

**Konsep:** undangan **tujuh bulanan adat Jawa (mitoni / tingkeban)** yang elegan dan hangat. Motif utama **tujuh kain jarik**
bermotif batik sederhana yang digambar orisinal sebagai ubin SVG (garis miring ala parang, bulatan ala kawung, bintang ala
truntum, ceplok belah ketupat, udan liris, sisik ala sekar jagad, nitik), **kendi tanah liat** & **bokor kuningan berisi kembang
setaman** (mawar merah, melati putih, kantil, kenanga), **untaian janur** yang bergoyang pelan, dan **kelapa gading berukir emas**
bermahkota janur. Siluet calon ibu berkebaya, bersanggul dengan ronce melati & berjarik (tanpa wajah) dipakai bila tidak ada foto.
Tanpa tokoh wayang, logo, atau merek apa pun.
**SKU:** AD068 · **Demo:** `/demo-mitoni-kencana?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-bagus-laksmi`
**Salam:** "Sugeng Rawuh" (pembuka) dan "Matur Nuwun" (penutup).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Kertas gading bertekstur kawung samar, bingkai garis emas, **untaian janur** di atas, kelopak bunga berjatuhan; "Mitoni ◆ Tingkeban", **kendi – kelapa gading berukir emas – bokor kembang setaman**, *Sugeng Rawuh* (script soga), "Tasyakuran Tujuh Bulanan", **"Bagus & Laksmi"**, kartu **"Kepada Yth. {tamu} beserta keluarga"** berpita jarik (`?to=`), tanggal, tombol hijau **Buka Undangan**, dan **tumpukan tujuh jarik** di dasar layar |
| Buka | Isi sampul memudar → **tujuh kain jarik meluncur masuk bergantian dari kiri & kanan** dan menumpuk satu per satu (tiap kain berwiru, berlabel "1 · Parang" … "7 · Nitik", seperti ganti busana tujuh kali) → **tumpukan turun & mengecil menjadi alas** → **bokor kuningan** jatuh di atasnya → **kendi** muncul lalu **miring menuangkan air** → **kelopak kembang setaman** ikut tertuang & mengapung di bokor → **"Sugeng Rawuh · Tasyakuran Tujuh Bulanan · Bagus & Laksmi"** muncul → panggung membesar & memudar, undangan terbuka (±6,7 detik) |
| 1. Sugeng Rawuh | Janur, *Sugeng Rawuh*, ajakan tasyakuran + **"Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan"**; kartu berbingkai emas: **foto lengkung** (`foto_berdua` / `foto_sampul`) atau **siluet calon ibu** di lengkung bermotif ceplok, **Calon Ayah** (`pria_nama`, + `pria_ortu` bila diisi), kelapa gading kecil, **Calon Ibu** (`wanita_nama`); kotak fakta **Usia Kandungan / Perkiraan Lahir / Penantian / Panggilan Sayang** (hanya yang diisi); **"Untaian doa untuk {panggilan bayi}"** (`anak_arti`) |
| Kutipan | Latar hijau tua + kendi, bingkai emas — hanya bila `kutipan` diisi |
| Rangkaian Acara | Tiap acara = **kain jarik terlipat**: pita motif di atas, **wiru (lipatan)** di bawah, label Acara 1/2, judul, Sabtu │ 12 │ Februari 2028, jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. Dress Code & Narahubung + **Chat Narahubung** (WhatsApp). **Hitung mundur di empat swatch jarik** dengan jendela lengkung gading |
| Rangkaian Mitoni | Blok budaya statis (latar soga bermotif parang samar, ikon belah ketupat emas seperti blok adat Siger Sunda): **Siraman, Brojolan, Ganti Busana 7 Kali, Dodol Dawet & Rujak** + catatan "menyesuaikan kebiasaan keluarga" — selalu tampil |
| Susunan Acara | `susunan_acara` (jam ◆ acara) di kartu berbingkai emas — hanya bila diisi; jam kosong → nomor urut |
| Hidangan Syukuran | `jamuan` sebagai kartu menu "Kembul Bujana" berpita udan liris (bila diisi) |
| Menanti Buah Hati | `cerita` sebagai garis waktu di latar hijau tua (bila diisi) |
| Galeri | Opsional (`galeri`), bingkai emas |
| RSVP | **"Mohon Doa & Kehadiran"**: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–5), doa untuk ibu & calon buah hati |
| Kado untuk Si Kecil | Rekening + Salin / alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan dengan ikon bunga di lingkaran hijau |
| Penutup | Hijau tua, janur, kendi – kelapa gading – bokor, *Matur Nuwun*, terima kasih, "Kami yang berbahagia", **Bagus & Laksmi**, tumpukan tujuh jarik |

Menu bawah: **Ayah & Ibu · Acara · RSVP · Kado · Doa · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Tasyakuran Tujuh Bulanan · Bagus & Laksmi** (`meta.pasangan = true`).

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD068`
| Kolom tab | Kolom data | Isi |
|---|---|---|
| `ayah_*` | `pria_*` | Calon ayah, mis. `Raden Bagus Wicaksono` / panggilan `Bagus` |
| `ibu_*` | `wanita_*` | Calon ibu, mis. `Ayu Laksmi Pratiwi` / panggilan `Laksmi` |
| `usia_kandungan` | `anak_usia` | Opsional, mis. `7 bulan` |
| `perkiraan_lahir` | `anak_keterangan` | Opsional, mis. `Insyaallah April 2028` |
| `kehamilan` | `anak_angkatan` | Opsional, mis. `Kehamilan pertama` |
| `panggilan_bayi` | `anak_panggilan` | Opsional, mis. `Dedek Bayi` (biarkan `anak_nama` kosong) |
| `harapan` | `anak_arti` | Opsional: doa orang tua |
| `foto_berdua` | `foto_berdua` / `foto_sampul` | Opsional → siluet calon ibu |
| `dress_code`, `narahubung` | sama | Opsional (nomor narahubung → tombol Chat Narahubung) |
| `acara1_*` | `akad_*` | Acara 1 (judul kosong → "Tasyakuran Tujuh Bulanan"), mis. `Pengajian & Siraman Mitoni` |
| `acara2_*` | `resepsi_*` | Acara 2 opsional, mis. `Ramah Tamah`; kosongkan tanggal untuk menyembunyikan |
| `susunan_acara` | sama | Opsional, `09.00\|Pembacaan QS. Maryam` per baris |
| `kutipan`, `jamuan`, `cerita`, `galeri` | sama | Opsional (`cerita`: `Juni 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | sama | Opsional → "Kado untuk Si Kecil" |

## Aset
- Tujuh ubin jarik, janur, kendi, bokor & kembang setaman, kelapa gading berukir, siluet calon ibu, ikon tata upacara & ornamen kawung dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css` (ubin jarik disuntikkan sebagai variabel CSS `--mk-j1`…`--mk-j7`, kelas `.mk-j1`…`.mk-j7`).
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** gading `#f8f1e1` / `#efe2c4`, soga `#7a4a26`, soga tua `#4a2c17`, hijau tua `#1f4a3a` / `#143529`, emas `#c9a24a` / `#e6cb85` / `#8f6d24`, tanah liat `#a8562e`, janur `#e3d27c`
**Font:** Cormorant Garamond (judul & nama), Italianno (Sugeng Rawuh / Matur Nuwun), Cinzel (label kapital), Mulish (teks & angka)
