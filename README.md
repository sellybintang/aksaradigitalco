# Undangan Digital

Satu website untuk semua klien: data di Google Sheets, tema di folder `themes/`,
di-hosting gratis di GitHub Pages (sellybintang.github.io/aksaradigitalco).

```
index.html            pemuat: baca slug → ambil data → muat tema
config.js             apiUrl Apps Script, nama toko, zona waktu
core/engine.js        mesin bersama (nama tamu ?to=, RSVP, musik, hitung mundur, salin, masa aktif)
core/base.css         gaya dasar bersama
themes/<nn-nama>/     theme.js (tampilan) + theme.css + README.md
demo-data/demo.json   data contoh untuk link demo katalog
apps-script/Code.gs   penghubung Google Sheets
docs/                 panduan kolom Sheets & SOP
tools/dev-server.js   server pratinjau lokal
```

## Daftar tema

Kolom `template` di Sheets diisi **kode SKU** (sama dengan produk Shopee); daftarnya di `config.js` → `sku`.
Link demo per produk: `/ad001` … `/ad018` (data di Google Sheets, lihat `docs/kolom-sheets.md`); demo lama `/demo-…` tetap jalan. Tema baru = kode berikutnya (AD012, dst.).
Nama folder lama (`01-boarding-pass`) tetap bisa dipakai. Versi tanpa foto: kolom `tanpa_foto` = ya.

| SKU | Tema | Folder | Demo |
|---|---|---|---|
| AD001 | Analog Story | `03-analog-story` | `/demo-analog-story` |
| AD002 | Boarding Pass | `01-boarding-pass` | `/demo` |
| AD003 | Cinema Premiere | `08-cinema-premiere` | `/demo-cinema-premiere` |
| AD004 | Japandi | `13-japandi` | `/demo-japandi` |
| AD005 | Café Menu | `15-cafe-menu` | `/demo-cafe-menu` |
| AD006 | Arabesque | `18-arabesque` | `/demo-arabesque` |
| AD007 | Celestial | `09-celestial` | `/demo-celestial` |
| AD008 | Nusantara (+ tanpa foto) | `19-nusantara` | `/demo-nusantara` · `/demo-nusantara-tanpa-foto` |
| AD009 | Prambanan (+ tanpa foto) | `21-prambanan` | `/demo-prambanan` · `/demo-prambanan-tanpa-foto` |
| AD010 | Taman Istana | `22-taman-istana` | `/demo-taman-istana` |
| AD011 | Lembah Wisteria | `23-lembah-wisteria` | `/demo-lembah-wisteria` |
| AD012 | Danau Kembang Api | `24-danau-kembang-api` | `/demo-danau-kembang-api` |
| AD013 | Syukuran · Rumah Baru | `25-rumah-baru` | `/demo-rumah-baru` |
| AD014 | Syukuran · Rumah Hangat | `26-rumah-hangat` | `/demo-rumah-hangat` |
| AD015 | Syukuran · Cahaya Rumah | `27-cahaya-rumah` | `/demo-cahaya-rumah` |
| AD016 | Syukuran · Kunci Rumah | `28-kunci-rumah` | `/demo-kunci-rumah` |
| AD017 | Syukuran · Griya Anyar | `29-griya-anyar` | `/demo-griya-anyar` |
| AD018 | Syukuran · Cetak Biru | `30-cetak-biru` | `/demo-cetak-biru` |
| AD019 | Kebun Teh | `31-kebun-teh` | `/demo-kebun-teh` |
| AD020 | Pesisir Senja | `32-pesisir-senja` | `/demo-pesisir-senja` |
| AD021 | Surat Kerajaan | `33-surat-kerajaan` | `/demo-surat-kerajaan` |
| AD022 | Batik Modern | `34-batik-modern` | `/demo-batik-modern` |
| AD023 | Polaroid Scrapbook | `35-polaroid-scrapbook` | `/demo-polaroid-scrapbook` |
| AD024 | Minimalis Monokrom | `36-minimalis-monokrom` | `/demo-minimalis-monokrom` |
| AD025 | Aqiqah · Bulan Bintang | `37-bulan-bintang` | `/demo-bulan-bintang` |
| AD026 | Aqiqah · Taman Mungil | `38-taman-mungil` | `/demo-taman-mungil` |
| AD027 | Aqiqah · Domba Kecil | `39-domba-kecil` | `/demo-domba-kecil` |
| AD028 | Aqiqah · Mihrab Emas | `40-mihrab-emas` | `/demo-mihrab-emas` |
| AD029 | Aqiqah · Balon Udara | `41-balon-udara` | `/demo-balon-udara` |
| AD030 | Aqiqah · Buku Dongeng | `42-buku-dongeng` | `/demo-buku-dongeng` |
| AD031 | Khitanan · Jagoan Cilik | `43-jagoan-cilik` | `/demo-jagoan-cilik` |
| AD032 | Khitanan · Kubah Biru | `44-kubah-biru` | `/demo-kubah-biru` |
| AD033 | Khitanan · Sisingaan | `45-sisingaan` | `/demo-sisingaan` |
| AD034 | Khitanan · Petualang Cilik | `46-petualang-cilik` | `/demo-petualang-cilik` |
| AD035 | Khitanan · Astronot Cilik | `47-astronot-cilik` | `/demo-astronot-cilik` |
| AD036 | Khitanan · Kirab Kencana | `48-kirab-kencana` | `/demo-kirab-kencana` |
| AD037 | Ulang Tahun Anak · Pesta Dino | `49-pesta-dino` | `/demo-pesta-dino` |
| AD038 | Ulang Tahun Anak · Kastil Peri | `50-kastil-peri` | `/demo-kastil-peri` |
| AD039 | Ulang Tahun Anak · Sirkus Ceria | `51-sirkus-ceria` | `/demo-sirkus-ceria` |
| AD040 | Ulang Tahun Anak · Kereta Pesta | `52-kereta-pesta` | `/demo-kereta-pesta` |
| AD041 | Ulang Tahun Anak · Dunia Laut | `53-dunia-laut` | `/demo-dunia-laut` |
| AD042 | Ulang Tahun Anak · Es Krim Manis | `54-es-krim-manis` | `/demo-es-krim-manis` |
| AD043 | Lamaran · Cincin Kencana | `55-cincin-kencana` | `/demo-cincin-kencana` |
| AD044 | Lamaran · Seserahan | `56-seserahan` | `/demo-seserahan` |
| AD045 | Lamaran · Taman Mawar | `57-taman-mawar` | `/demo-taman-mawar` |
| AD046 | Lamaran · Khitbah | `58-khitbah` | `/demo-khitbah` |
| AD047 | Lamaran · Save the Date | `59-save-the-date` | `/demo-save-the-date` |
| AD048 | Lamaran · Siger Sunda | `60-siger-sunda` | `/demo-siger-sunda` |
| AD049 | Wisuda · Toga Emas | `61-toga-emas` | `/demo-toga-emas` |
| AD050 | Wisuda · Ijazah Klasik | `62-ijazah-klasik` | `/demo-ijazah-klasik` |
| AD051 | Wisuda · Lempar Toga | `63-lempar-toga` | `/demo-lempar-toga` |
| AD052 | Wisuda · Wisuda Cilik | `64-wisuda-cilik` | `/demo-wisuda-cilik` |
| AD053 | Wisuda · Langkah Baru | `65-langkah-baru` | `/demo-langkah-baru` |
| AD054 | Wisuda · Wisuda Santri | `66-wisuda-santri` | `/demo-wisuda-santri` |
| AD055 | Reuni · Kenangan Sekolah | `67-kenangan-sekolah` | `/demo-kenangan-sekolah` |
| AD056 | Halal Bihalal · Ketupat Syawal | `68-ketupat-syawal` | `/demo-ketupat-syawal` |
| AD057 | Reuni · Temu Kangen | `69-temu-kangen` | `/demo-temu-kangen` |
| AD058 | Halal Bihalal · Syawal Modern | `70-syawal-modern` | `/demo-syawal-modern` |
| AD059 | Reuni · Almamater | `71-almamater` | `/demo-almamater` |
| AD060 | Reuni · Pohon Keluarga | `72-pohon-keluarga` | `/demo-pohon-keluarga` |
| AD061 | Natal · Malam Kudus | `73-malam-kudus` | `/demo-malam-kudus` |
| AD062 | Natal · Pohon Natal | `74-pohon-natal` | `/demo-pohon-natal` |
| AD063 | Natal · Salju Ceria | `75-salju-ceria` | `/demo-salju-ceria` |
| AD064 | Natal · Natal Nusantara | `76-natal-nusantara` | `/demo-natal-nusantara` |
| AD065 | Natal · Lilin Advent | `77-lilin-advent` | `/demo-lilin-advent` |
| AD066 | Natal · Natal Tropis | `78-natal-tropis` | `/demo-natal-tropis` |
| AD067 | Natal · Segel Natal | `79-segel-natal` | `/demo-segel-natal` |
| AD068 | Tujuh Bulanan · Mitoni Kencana | `80-mitoni-kencana` | `/demo-mitoni-kencana` |
| AD069 | Tujuh Bulanan · Doa Bunda | `81-doa-bunda` | `/demo-doa-bunda` |
| AD070 | Baby Shower · Oh Baby | `82-oh-baby` | `/demo-oh-baby` |
| AD071 | Tujuh Bulanan · Beruang Mungil | `83-beruang-mungil` | `/demo-beruang-mungil` |
| AD072 | Gender Reveal · Boy or Girl | `84-boy-or-girl` | `/demo-boy-or-girl` |
| AD073 | Tujuh Bulanan · Rujak Tujuh Rupa | `85-rujak-tujuh-rupa` | `/demo-rujak-tujuh-rupa` |
| – | Simpanan (belum dijual): Vinyl Record, Art Gallery, Editorial, Atlas | `04`, `06`, `12`, `20` | `/demo-vinyl-record` dll. |

Foto demo ada di `demo-data/img-private/` dan ikut di-commit (dipakai demo online).

## Pratinjau di komputer
```
node tools/dev-server.js
```
Buka `http://localhost:5173/demo?to=Budi`. Ganti tema demo dengan `&theme=01-boarding-pass`.

## Alamat undangan
- Klien: `domainanda.com/<slug>?to=Nama+Tamu`
- Demo katalog: `domainanda.com/demo?theme=<tema>&to=Nama+Tamu`

## Alur order
1. Pembeli mengisi Google Form → masuk ke sheet "Klien" (lihat `docs/kolom-sheets.md`).
2. Isi `slug`, `template`, `aktif_sampai`, set `status` = `draft`, lalu cek.
3. Ubah `status` jadi `aktif` → kirim link ke pembeli. Tanpa perlu upload ulang website.

## Deploy ke GitHub Pages (dipakai sekarang)
1. Repo public: github.com/sellybintang/aksaradigitalco. Settings → Pages → Source: **GitHub Actions** (sekali saja).
2. Setiap `git push` ke `main` menjalankan `.github/workflows/pages.yml`: `node tools/deploy.js --cek --base aksaradigitalco`
   (alamat file disesuaikan ke subfolder, `404.html` = `index.html` untuk alamat `/<slug>`).
3. Link: `https://sellybintang.github.io/aksaradigitalco/<slug>?to=Nama+Tamu` · demo: `.../aksaradigitalco/demo`.

## Deploy ke Netlify (alternatif)
1. Repo: github.com/sellybintang/aksaradigitalco (private).
2. Netlify → Add new site → Import from GitHub → pilih repo. Pengaturan build dibaca otomatis dari `netlify.toml`
   (build: `node tools/deploy.js --cek`, publish: `.dist`, semua alamat diarahkan ke `index.html`).
3. Setiap `git push` ke `main` otomatis ter-deploy. Link: `aksaradigitalco.netlify.app/<slug>`.

## Deploy ke Cloudflare Pages (alternatif)
1. Push repository ini ke GitHub (private).
2. Cloudflare → Workers & Pages → Create → Pages → hubungkan repo.
   Build command: *(kosong)* · Output directory: `/`
3. Jangan tambahkan file `404.html` di root: tanpa file itu Cloudflare Pages otomatis
   mengarahkan alamat seperti `/raka-nadia` ke `index.html`.
4. Pasang domain sendiri di menu Custom domains.

## Gambar katalog Shopee (otomatis)
```
node tools/render-mockups.js pilihan           # tema yang dijual + foto gabungan (paling sering dipakai)
node tools/render-mockups.js                   # semua tema + foto gabungan
node tools/render-mockups.js 03-analog-story   # satu tema
node tools/render-mockups.js koleksi           # foto gabungan saja
```
Per tema (1 produk Shopee = 1 tema), di `output/katalog/<tema>/`:
`1-utama` (foto utama) · `2-nama-tamu` · `3-fitur` · `4-tampilan` · `5-cara-order`

Foto gabungan untuk produk bundel, di `output/katalog/_koleksi/`:
`1-kipas` · `2-grid` · `3-deret` (3 variasi foto utama)

Daftar tema yang dijual/digabung, lama proses, revisi, dan masa aktif diatur di `config.js` → `katalog`.

Video pembuka (MP4 vertikal 1080×1920, ±30 detik, untuk video produk Shopee / Reels / TikTok):
```
node tools/render-video.js                 # semua tema di config.js → katalog.koleksi
node tools/render-video.js 19-nusantara    # satu tema
```
Hasil di `output/video/<tema>.mp4`. Butuh ffmpeg (`winget install Gyan.FFmpeg`).

Siapkan folder produk Shopee per tema:
- 7 tema premium: `D:\undangan digital\premium\1` … `7` (video `1.mp4` di folder yang sama)
- tema baru: `D:\undangan digital\<kategori>\<warna>\df` (dengan foto) & `tf` (tanpa foto), video `1.mp4` / `2.mp4` di folder warna
```
node tools/export-produk.js            # semua
node tools/export-produk.js premium    # hanya premium
node tools/export-produk.js jawa/biru  # hanya satu kategori/warna
```
Mengisi `1.png`–`6.png` (urutan upload) + `deskripsi.txt` (judul & deskripsi siap tempel) + video bila sudah dirender.
Foto lama yang berbeda diarsipkan ke `lama/<tanggal-jam>/`.
Pemetaan folder → tema ada di bagian atas `tools/export-produk.js`.
Gambar diambil dari undangan demo asli, jadi selalu sama dengan tampilan terbaru.
Warna, font, dan bagian yang ditampilkan diatur di `themes/<tema>/meta.json`.
Nama toko & domain contoh diambil dari `config.js`. Butuh Chrome atau Edge terpasang.
Pratinjau satu layout di browser: `/tools/mockup.html?theme=<tema>&layout=utama|nama-tamu|fitur`.

## Menambah tema baru
Checklist agar pengisian data di Sheets tetap jelas:
1. Folder tema + `demo-data/demo-<nama>.json`, daftarkan kode SKU berikutnya di `config.js` → `sku`.
2. Tambahkan baris `['ADxxx', '<folder>', '<Nama>']` di `apps-script/Code.gs` → `TEMA` (dropdown Sheets).
3. `node tools/sheet-demo.js` → baris demo `/adxxx` untuk Sheets.
4. Tabel SKU di README & `docs/kolom-sheets.md`.
5. Setelah push: tempel ulang `Code.gs` di editor Apps Script, jalankan `imporDemo` (lihat `docs/panduan-google-sheets.md` → *Memperbarui*).

Salin folder tema yang ada, ganti nama `nn-nama-tema`, ubah `theme.js` dan `theme.css`.
Atribut perilaku (`data-open`, `data-rsvp`, `data-countdown`, dll.) dijelaskan di kepala `core/engine.js`.
