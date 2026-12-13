# 66 — Wisuda Santri (Wisuda Tahfidz / Pesantren / Madrasah)

**Konsep:** wisuda islami yang khidmat & hangat untuk **wisuda tahfidz, pesantren, dan madrasah** ("Khataman & Wisuda",
"Haflah Akhirussanah"). Pusatnya **mushaf terbuka di atas rehal kayu berukir** (papan bersilang, halaman seperti sayap
melengkung, pita pembatas merah), dengan **lentera (fanous) keemasan** yang melayang pelan, **bulan sabit & bintang**,
**pita arabesk berjalin** emas, dan **medali syamsah** (roset matahari khas iluminasi mushaf) sebagai bingkai nama &
prestasi. Hitung mundur memakai bingkai segi delapan. Tanpa wajah / siluet orang, tanpa logo pesantren sungguhan.
**SKU:** AD054 · **Demo:** `/demo-wisuda-santri?to=Nama+Tamu` · contoh link klien: `/wisuda-izzah`
**Paling cocok untuk:** wisuda tahfidz (hafidz/hafidzah), haflah akhirussanah pesantren, kelulusan madrasah / MTs / MA,
juga wisuda kampus islami (gelar boleh diisi).

**Pengecualian aturan netral agama:** tema ini memang islami, jadi **selalu** menampilkan Bismillah (teks Arab + latin),
salam pembuka *Assalamu'alaikum Warahmatullahi Wabarakatuh*, penutup *Jazakumullahu khairan* (teks Arab + latin) dan
*Wassalamu'alaikum Warahmatullahi Wabarakatuh*. Bila `kutipan` kosong tampil **QS. Al-Mujadilah: 11** (potongan ayat
dalam teks Arab + terjemahan); bila `kutipan` diisi, yang tampil kutipan klien (tanpa teks Arab).

## Animasi pembuka (khas tema ini)
1. Isi sampul memudar, **rehal & mushaf bergeser ke tengah** dan membesar.
2. **Rehal terbuka:** papan kayu yang tadinya setengah terlipat merenggang menjadi silang penuh, dan **mushaf yang
   setengah terbuka terhampar** di atasnya (sedikit memantul).
3. **Tiga lembar halaman berbalik pelan** satu per satu (dari kiri ke kanan), terangkat saat berdiri tegak.
4. **Cahaya emas naik dari bawah layar** sementara belasan **lentera melayang naik** sambil bergoyang.
5. Rehal memudar; **medali syamsah emas mekar kelopak demi kelopak**, cincin tergambar, lalu di tengahnya muncul
   "Barakallah · Selamat Wisuda", **nama panggilan**, dan prestasi (atau program).
6. Cahaya gading memenuhi layar → undangan muncul.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Hijau zamrud dengan kisi lingkaran halus, pita arabesk emas atas-bawah + roset sudut, lentera kecil melayang, **Bismillah (Arab)**, "Undangan Syukuran Wisuda · *Wisuda Santri 2027*", **rehal + mushaf bercahaya**, **nama lengkap (+ gelar bila ada)**, program ✦ pesantren, hari & tanggal, kartu **Kepada Yth.** (`?to=`), tombol **Buka Undangan** |
| Pembuka | **Bismillahirrahmanirrahim** (Arab + latin), medali syamsah berisi foto (`foto_sampul`, cadangan `anak_foto`) **atau** ikon mushaf + inisial, *Assalamu'alaikum Warahmatullahi Wabarakatuh*, nama, program, pesantren, "Wisuda 2027" |
| Wisudawan | "Dengan penuh rasa syukur ke hadirat Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda buah hati kami", kartu krem berpuncak lengkung: foto bulat (`anak_foto`) atau rehal mini + inisial, nama, program, pesantren, "Wisuda 2027", "Buah hati dari Bapak … & Ibu …" (hanya bila diisi); **medali prestasi** dari `anak_keterangan` (hanya bila diisi) |
| Syukur & Harapan | Pesan wisudawan dari `anak_arti` + lentera berayun — **hanya bila diisi** |
| Ayat / Kutipan | QS. Al-Mujadilah: 11 (Arab + terjemahan) atau kutipan klien, syamsah samar di belakang |
| Keluarga Tercinta | Hanya bila `foto_berdua` diisi |
| Hitung Mundur | Tanggal besar emas, hari/jam/menit/detik dalam **bingkai segi delapan**, "Terima kasih atas doa & dukungannya…", Simpan ke Kalender |
| Rangkaian Acara | Kartu krem berpita arabesk atas-bawah, nomor dalam medali bulan sabit, judul, tanggal, jam + zona, tempat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang dengan rapi |
| Hidangan Syukuran | Daftar `jamuan` (bila diisi) |
| Perjalanan Menuntut Ilmu · Galeri | Opsional (`cerita` sebagai lini masa berpenanda lentera, mis. `2021\|Santriwati Baru\|…`; `galeri`) |
| RSVP | Kartu form berpita arabesk |
| Kado Wisuda | Kartu rekening hijau zamrud bernomor emas + tombol Salin, alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Kartu ucapan dengan inisial emas |
| Penutup | Rehal + mushaf terbuka diapit dua lentera, **جَزَاكُمُ اللَّهُ خَيْرًا · Jazakumullahu Khairan**, "Terima kasih atas doa & dukungannya", *Wassalamu'alaikum…*, Bapak & Ibu "beserta {nama}" |

Menu bawah: **Wisudawan · Acara · RSVP · Kado · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Syukuran Wisuda · Khadijah Nurul Izzah** (`meta.acara` + nama lengkap).

## Kolom Sheets
`template` = `AD054`
| Kolom | Isi |
|---|---|
| `anak_nama` | Nama lengkap **tanpa** gelar |
| `anak_panggilan` | Nama panggilan (di medali pembuka, teks ucapan) |
| `anak_gelar` | Boleh kosong untuk santri; diisi (mis. `S.Pd.`) → tampil setelah nama |
| `anak_jurusan` | Program, mis. `Program Tahfidz` |
| `anak_kampus` | Pesantren / madrasah, mis. `Pondok Pesantren Darul Ilmi` |
| `anak_angkatan` | Tahun wisuda (mis. `2027`) |
| `anak_keterangan` | Prestasi, mis. `Hafidzah 30 Juz · Mumtaz` → medali emas (opsional) |
| `anak_arti` | Pesan syukur / harapan wisudawan (opsional) |
| `anak_foto` / `foto_sampul` | Foto (opsional, kosong → ilustrasi mushaf, rehal & syamsah) |
| `pria_nama` / `wanita_nama` | Ayah / Ibu (opsional) |
| `akad_*` | Acara 1 — judul kosong → **"Haflah Akhirussanah & Wisuda Tahfidz"** |
| `resepsi_*` | Acara 2, opsional — judul bawaan → **"Tasyakuran Keluarga"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_berdua` | Foto keluarga (opsional) |
| `kutipan`, `kutipan_sumber` | Opsional; kosong → QS. Al-Mujadilah: 11 |
| `jamuan`, `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → **Kado Wisuda** |

## Tanpa foto
Pembuka berisi medali syamsah dengan ikon mushaf & inisial; kartu wisudawan berisi rehal mini + inisial emas. Sampul &
penutup memang selalu ilustrasi. Demo sengaja tanpa foto (ilustrasi dulu).

## Aset & gaya
Rehal (dua papan kayu bersilang dengan inlay emas & kancing engsel), mushaf (sampul kulit hijau, blok halaman, pita
pembatas), lembar halaman yang berbalik, lentera fanous (`<symbol id="ws-lamp">`), syamsah prosedural, bulan sabit &
bintang, pembatas, bingkai segi delapan dibuat orisinal dengan SVG di `theme.js`; pita arabesk & roset sudut berupa SVG
data-URI di `theme.css`. Papan rehal berputar pada engsel, sayap mushaf pada punggung buku, lembar halaman dibalik dengan
`scaleX(1 → -1)`. Teks Arab (Bismillah, potongan QS. Al-Mujadilah: 11, Jazakumullahu khairan) memakai font Amiri.
Animasi dimatikan bila `prefers-reduced-motion`. Musik bawaan sementara: `assets/music/rumah-baru.mp3`.

**Warna:** hijau zamrud `#0d3b30` / `#082a22` / teal `#12594b`, emas `#c8a14e` / `#8a6624` / `#e8cd8a` (foil gradasi), krem `#f8f1e0` / `#fffaf0`, pasir `#efe3c6`
**Font:** El Messiri (judul & angka), Amiri (nama, teks Arab), Mulish (teks & label)
