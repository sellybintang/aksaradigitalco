# 85 — Rujak Tujuh Rupa (Syukuran Tujuh Bulanan modern Nusantara)

**Konsep:** undangan **syukuran tujuh bulanan modern Nusantara** yang cerah, segar & ceria-elegan. Cocok untuk **tingkeban
Sunda**, **nujuh bulanan Betawi**, maupun syukuran tujuh bulanan umum. Gaya **ilustrasi datar ala lukisan guas** (bukan batik
gelap seperti Mitoni Kencana): **tujuh buah tropis** (mangga, nanas, jambu air, bengkoang, pepaya, kedondong, jeruk bali)
mengelilingi **cobek batu & ulekan** berisi rujak di atas **daun pisang** dan **tampah anyaman bambu**, ditaburi **kelopak
kembang tujuh rupa**. Siluet calon ibu bersanggul & berkain (menyamping, tangan di perut, tanpa wajah) dipakai bila tidak ada
foto. Desain orisinal (SVG/CSS), tanpa karakter / merek komersial.
**SKU:** AD073 · **Demo:** `/demo-rujak-tujuh-rupa?to=Nama+Tamu` · contoh link klien: `/tujuhbulan-asep-rini`

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Latar gading hangat dengan bulatan guas kuning mangga / pink jambu / hijau daun / terakota, **daun pisang** di keempat sudut, kelopak bertaburan; pil "Undangan Syukuran · {usia kandungan}", **tampah anyaman + cobek di atas daun pisang dikelilingi tujuh buah** (buah bergoyang pelan), **"Tujuh Bulanan"** (Fraunces italic terakota + hijau), nama **calon Ayah & Ibu** (panggilan), "dengan penuh syukur menanti {panggilan bayi}", kartu lengkung berbingkai daun **"Kepada Yth. {tamu} beserta keluarga"** (`?to=`), tanggal acara 1, tombol **Buka Undangan** |
| Buka | Isi sampul memudar → **tampah anyaman memantul muncul**, daun pisang & cobek tampil → **tujuh buah jatuh satu per satu ke dalam cobek** (mangga, nanas, jambu air, bengkoang, pepaya, kedondong, jeruk bali — masing-masing memipih saat mendarat lalu **memantul kecil**) → **ulekan mengulek** (tiga putaran) → **kelopak kembang tujuh rupa memercik** ke segala arah → "Syukuran", **"Tujuh Bulanan"** huruf demi huruf, nama calon Ayah & Ibu → panggung membesar & memudar, undangan terbuka (±6,6 detik) |
| Kabar Bahagia | Kabar bahagia + usia kandungan; kartu **calon bayi**: foto bulat berbingkai tampah (`foto_berdua`/`foto_sampul`) atau **siluet calon ibu** di atas tampah & daun pisang, panggilan bayi, kotak **Usia kandungan / Perkiraan lahir / Penantian** (masing-masing hilang bila kosong) |
| Calon Ayah & Ibu | Kartu dengan **lencana tampah berisi buah** (mangga = Ayah, jambu air = Ibu), nama lengkap, `*_ortu` & Instagram (opsional); catatan **"Harapan kami untukmu"** (`anak_arti`, opsional); "Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan." |
| Kutipan | Latar hijau daun + jeruk bali berputar pelan — hanya bila `kutipan` diisi |
| Makna Tujuh Bulanan | Blok budaya singkat & netral (selalu tampil, latar terakota anyaman): deret **tujuh buah bernama**, lalu **Rujak Tujuh Rupa**, **Siraman**, **Doa Bersama** + catatan "Tata caranya menyesuaikan kebiasaan keluarga masing-masing." |
| Waktu & Tempat | Tiap acara = **tampah anyaman bulat** (Acara 1/2, tanggal besar, bulan & tahun) di atas **dua daun pisang**, menumpang di kartu berbingkai garis putus hijau: judul, hari & tanggal, jam, tempat + alamat, **Lihat Lokasi** & **Simpan Tanggal**; acara 2 kosong → hilang. **Dress Code** & **Narahubung** + **Chat Narahubung** (WhatsApp) — masing-masing hanya bila diisi. **Hitung mundur dalam empat irisan buah** (jeruk bali, mangga, jambu, kedondong) |
| Susunan Acara | `susunan_acara` sebagai kartu (jam · judul) dengan ikon otomatis: rujak → cobek, siraman → tetes air, doa / pengajian / tausiyah → tangan & hati, makan / ramah tamah → mangkuk, pembukaan → daun, foto → kamera — hanya bila diisi |
| Jamuan | `jamuan` sebagai pil di atas **alas daun pisang** (berikon buah) — hanya bila diisi |
| Cerita Menanti | `cerita` sebagai garis waktu berpenanda buah (bila diisi) |
| Galeri | Opsional (`galeri`), bingkai lengkung |
| RSVP | **"Berkenan Hadir?"** + nanas: nama (terisi dari `?to=`), Hadir/Berhalangan/Ragu, jumlah (1–6), doa untuk Ibu & bayi |
| Kado untuk Si Kecil | Rekening & alamat kado berikon buah + Salin — **hanya bila `rekening` / `alamat_kado` diisi** |
| Doa & Ucapan | Kartu ucapan berikon buah bergantian |
| Penutup | Tampah, cobek & tujuh buah, **"Terima Kasih"**, doa untuk persalinan, nama calon Ayah & Ibu |

Menu bawah: **Ayah & Ibu · Acara · RSVP · Kado · Doa · Musik** (muat di layar 390 px).
Judul tab: **Syukuran Tujuh Bulanan · Asep & Rini** (`meta.pasangan = true`).

## Kolom Sheets (tab "Tujuh Bulanan")
`template` = `AD073`
| Kolom data | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` | calon Ayah (panggilan dipakai di judul) |
| `wanita_nama` / `wanita_panggilan` / `wanita_ortu` / `wanita_ig` | calon Ibu |
| `anak_panggilan` | panggilan calon bayi, mis. `Dedek Bayi` (kosong → "Si Kecil"); biarkan `anak_nama` kosong |
| `anak_usia` | usia kandungan, mis. `7 bulan` (opsional) |
| `anak_keterangan` | perkiraan lahir, mis. `Insyaallah April 2028` (opsional) |
| `anak_angkatan` | mis. `Kehamilan pertama` (opsional) |
| `anak_arti` | harapan / doa untuk calon bayi (opsional) |
| `foto_berdua` / `foto_sampul` | opsional; tanpa foto tampil siluet calon ibu |
| `akad_*` | acara 1 (judul kosong → "Syukuran Tujuh Bulanan") |
| `resepsi_*` | acara 2 opsional, mis. `Siraman & Rujakan` / `Ramah Tamah`; kosongkan tanggal untuk menyembunyikan |
| `dress_code`, `narahubung` | opsional (nomor di narahubung dipakai untuk tombol WhatsApp) |
| `susunan_acara` | opsional, `09.00\|Pembukaan` per baris |
| `kutipan`, `kutipan_sumber` | opsional (doa / ayat / kata-kata hangat; tampil apa adanya) |
| `jamuan`, `cerita`, `galeri` | opsional (`jamuan`: dipisah `\|`; `cerita`: `Agustus 2027\|Judul\|Cerita` per baris) |
| `rekening`, `alamat_kado` | opsional, `Bank\|Nomor\|Atas Nama` per baris → Kado untuk Si Kecil |

## Aset
- Tujuh buah (mangga, nanas, jambu air, bengkoang, pepaya, kedondong, jeruk bali), cobek batu & ulekan, daun pisang,
  kelopak kembang tujuh rupa, siluet calon ibu & ikon dibuat orisinal dengan SVG di `theme.js`; tampah anyaman bambu &
  irisan buah hitung mundur dengan CSS gradient di `theme.css`.
- Musik bawaan sementara: `assets/music/aqiqah.mp3` (bisa diganti lewat kolom `musik`).

**Warna:** gading hangat `#fff7ec`, terakota `#c8553d`/`#9e3b28`, kuning mangga `#f4b42c`/`#dc8f16`, pink jambu `#ec6f8e`/`#c94a6b`, hijau daun `#4f9d5f`/`#2f6e40`, cokelat tua `#3b2a22`
**Font:** Fraunces (judul & "Tujuh Bulanan"), Plus Jakarta Sans (teks), Kalam (tulisan tangan)
