// Pengaturan global. Isi apiUrl dengan URL Web App Google Apps Script setelah di-deploy.
// Selama apiUrl kosong, hanya undangan demo (folder demo-data/) yang bisa dibuka.
window.UNDANGAN_CONFIG = {
  apiUrl: 'https://script.google.com/macros/s/AKfycbygb6WUZUU9MsdT9HKMSZNLtZX0U5YOu0s2VvNXQzmat8BznOeKDYksaTVckUgs0kcB-w/exec',
  brand: 'Aksara Digital Co',      // muncul kecil di footer & gambar katalog
  domain: 'aksaradigitalco.pages.dev', // contoh link di gambar katalog "nama tamu"
  timezone: 'Asia/Jakarta',     // untuk tombol "Simpan ke Kalender"
  musikDefault: '/assets/music/default-wedding.mp3',   // dipakai bila kolom musik kosong & tema tidak punya musik bawaan
  slideDetik: 3,                // mode slide otomatis: lama tiap halaman (detik); halaman panjang dapat tambahan
  defaultTheme: '01-boarding-pass',

  // Kode SKU (sama dengan produk Shopee) → folder tema. Kolom "template" di Sheets & ?theme= di link demo
  // cukup diisi kodenya (mis. AD002). Nama folder lama (01-boarding-pass) tetap bisa dipakai.
  // Tema baru: tambahkan kode berikutnya di bawah. Versi tanpa foto: kolom tanpa_foto = ya.
  sku: {
    AD001: '03-analog-story',
    AD002: '01-boarding-pass',
    AD003: '08-cinema-premiere',
    AD004: '13-japandi',
    AD005: '15-cafe-menu',
    AD006: '18-arabesque',
    AD007: '09-celestial',
    AD008: '19-nusantara',
    AD009: '21-prambanan',
    AD010: '22-taman-istana',
    AD011: '23-lembah-wisteria',
    AD012: '24-danau-kembang-api',
    AD013: '25-rumah-baru',          // Syukuran Rumah Baru (bukan pernikahan)
    AD014: '26-rumah-hangat',        // Syukuran Rumah Baru, versi modern sage & terakota
    AD015: '27-cahaya-rumah',        // Syukuran Rumah Baru, nuansa malam & lampu
    AD016: '28-kunci-rumah',         // Syukuran Rumah Baru, ceria retro & kunci
    AD017: '29-griya-anyar',         // Syukuran Rumah Baru, nuansa Jawa joglo & batik
    AD018: '30-cetak-biru',          // Syukuran Rumah Baru, gaya gambar arsitek / cetak biru
    AD019: '31-kebun-teh',           // Pernikahan, perkebunan teh berkabut
    AD020: '32-pesisir-senja',       // Pernikahan, pantai saat senja
    AD021: '33-surat-kerajaan',      // Pernikahan, amplop & segel lilin kerajaan
    AD022: '34-batik-modern',        // Pernikahan, batik kawung/parang/mega mendung gaya grafis
    AD023: '35-polaroid-scrapbook',  // Pernikahan, buku tempel polaroid & selotip washi
    AD024: '36-minimalis-monokrom',  // Pernikahan, hitam-putih ala majalah mode
    AD025: '37-bulan-bintang',       // Aqiqah & Kelahiran, malam berbintang & ayunan bulan sabit
    AD026: '38-taman-mungil',        // Aqiqah & Kelahiran, bunga cat air pastel & kupu-kupu
    AD027: '39-domba-kecil',         // Aqiqah & Kelahiran, domba lucu di bukit hijau
    AD028: '40-mihrab-emas',         // Aqiqah & Kelahiran, islami, lengkung mihrab hijau zamrud & emas
    AD029: '41-balon-udara',         // Aqiqah & Kelahiran, langit biru, awan & balon udara
    AD030: '42-buku-dongeng',        // Aqiqah & Kelahiran, buku cerita bergambar krayon
    AD031: '43-jagoan-cilik',        // Khitanan, komik pahlawan cilik (titik halftone & balon kata)
    AD032: '44-kubah-biru',          // Khitanan, islami biru & perak, kubah & ubin geometris
    AD033: '45-sisingaan',           // Khitanan, adat Sunda, arak-arakan sisingaan & mega mendung
    AD034: '46-petualang-cilik',     // Khitanan, peta harta karun & kompas petualangan
    AD035: '47-astronot-cilik',      // Khitanan, luar angkasa, roket & planet
    AD036: '48-kirab-kencana',       // Khitanan, adat Jawa, kirab pengantin sunat & batik parang
    AD037: '49-pesta-dino',          // Ulang Tahun Anak, dinosaurus lucu, hutan & gunung berapi
    AD038: '50-kastil-peri',         // Ulang Tahun Anak, kastil pastel, peri & kilau bintang
    AD039: '51-sirkus-ceria',        // Ulang Tahun Anak, tenda sirkus, balon & konfeti
    AD040: '52-kereta-pesta',        // Ulang Tahun Anak, kereta mainan membawa kue & kado
    AD041: '53-dunia-laut',          // Ulang Tahun Anak, bawah laut, ikan, gurita & gelembung
    AD042: '54-es-krim-manis',       // Ulang Tahun Anak, kedai es krim pastel & taburan warna-warni
    AD043: '55-cincin-kencana',      // Lamaran, elegan champagne & emas, kotak cincin beludru
    AD044: '56-seserahan',           // Lamaran, adat nusantara, baki seserahan, janur & batik
    AD045: '57-taman-mawar',         // Lamaran, romantis pastel, mawar cat air & buket bunga
    AD046: '58-khitbah',             // Lamaran, islami (khitbah), hijau zamrud & emas, lengkung & lentera
    AD047: '59-save-the-date',       // Lamaran, modern minimalis, tiket & kalender "Save the Date"
    AD048: '60-siger-sunda',         // Lamaran, adat Sunda (neundeun omong / seserahan), siger & kain songket
    AD049: '61-toga-emas',           // Wisuda, elegan navy & emas, topi toga, tali kuncir & daun salam (laurel)
    AD050: '62-ijazah-klasik',       // Wisuda, akademik klasik, gulungan ijazah, perkamen & segel lilin
    AD051: '63-lempar-toga',         // Wisuda, ceria modern, topi toga beterbangan, konfeti & polaroid
    AD052: '64-wisuda-cilik',        // Wisuda, TK/SD (wisuda cilik), krayon, pensil warna & bintang prestasi
    AD053: '65-langkah-baru',        // Wisuda, minimalis editorial, garis start-finish & jalan setapak menuju masa depan
    AD054: '66-wisuda-santri',       // Wisuda, islami (wisuda tahfidz / pesantren), hijau & emas, mushaf & lentera
    AD055: '67-kenangan-sekolah',    // Reuni, sekolah retro, papan tulis kapur, seragam & buku tahunan
    AD056: '68-ketupat-syawal',      // Halal Bihalal, Lebaran ceria, ketupat, janur & anyaman, krem-hijau pandan
    AD057: '69-temu-kangen',         // Reuni, nostalgia 2000-an, kaset pita, stiker & pesan singkat jadul
    AD058: '70-syawal-modern',       // Halal Bihalal kantor / komunitas, modern minimal, teal & koral, garis geometris
    AD059: '71-almamater',           // Reuni kampus / homecoming, jaket almamater, sketsa gedung kampus
    AD060: '72-pohon-keluarga',      // Reuni keluarga besar, pohon beringin & silsilah keluarga, botani hangat
    AD061: '73-malam-kudus',         // Natal, elegan malam biru & emas, bintang Betlehem & siluet kandang
    AD062: '74-pohon-natal',         // Natal keluarga, merah-hijau hangat, pohon natal, kado & lampu kelap-kelip
    AD064: '76-natal-nusantara',     // Natal adat Nusantara, tenun ikat & ulos, merah marun-emas-hitam, gereja kampung
    AD065: '77-lilin-advent',        // Natal modern minimalis (kantor / oikumene), empat lilin Advent, krem-hijau zaitun
    AD066: '78-natal-tropis',        // Natal tropis ceria (pemuda / pantai), pohon kelapa berlampu, laut & bintang
    AD067: '79-segel-natal',         // Natal mewah, amplop tartan bersegel lilin emas terbuka, kartu krem & pohon berhias merah-emas
    AD063: '75-salju-ceria',         // Natal anak / sekolah minggu / kantor, ceria, manusia salju, permen tongkat & kepingan salju
    AD068: '80-mitoni-kencana',      // Tujuh Bulanan adat Jawa (mitoni / tingkeban), kain jarik 7 motif, kendi & bunga setaman
    AD069: '81-doa-bunda',           // Tujuh Bulanan islami (pengajian 7 bulanan), sage & blush, bulan sabit & mushaf
    AD070: '82-oh-baby',             // Baby Shower modern ceria, balon pastel, awan & baju bayi di tali jemuran
    AD071: '83-beruang-mungil',      // Tujuh Bulanan / Baby Shower, boneka beruang, bulan & bintang, krem-karamel hangat
    AD072: '84-boy-or-girl',         // Gender Reveal, pink vs biru, balon tanda tanya & tim tebakan
    AD073: '85-rujak-tujuh-rupa',    // Tujuh Bulanan modern nusantara, rujak tujuh buah, cobek & bunga tropis
  },

  // Pengaturan gambar katalog Shopee (tools/render-mockups.js)
  katalog: {
    // tema yang masuk foto gabungan (produk bundel) — urutan = urutan tampil
    // produk gabungan per jenis acara (1 produk Shopee, variasi = tema/SKU): node tools/render-mockups.js bundel syukuran
    // basis = tema yang teks katalog & warnanya dipakai untuk gambar Nama Tamu / Fitur / Cara Order / Fasilitas
    bundel: {
      // Lamaran / Tunangan (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel lamaran
      // Natal (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel natal
      // Reuni / Halal Bihalal (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel reuni
      // Tujuh Bulanan / Baby Shower (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel tujuhbulan
      tujuhbulan: {
        nama: 'Undangan Tujuh Bulanan',
        themes: ['82-oh-baby', '80-mitoni-kencana', '81-doa-bunda', '83-beruang-mungil', '84-boy-or-girl', '85-rujak-tujuh-rupa'],
        basis: '85-rujak-tujuh-rupa',
        tamu: ['81-doa-bunda', '85-rujak-tujuh-rupa'],
        fitur: [['80-mitoni-kencana', 'events'], ['82-oh-baby', 'cover'], ['84-boy-or-girl', 'countdown']],
        order: '82-oh-baby',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'tujuhbulan-dimas-salsa',
        daftarFitur: ['Nama tamu otomatis di setiap link', 'Animasi pembuka khas tiap tema', 'Nama calon ayah & ibu', 'Usia kandungan & perkiraan lahir', 'Susunan acara / pengajian', 'Hitung mundur + Google Maps', 'RSVP & doa dari tamu', 'Kado untuk si kecil (opsional)'],
      },
      natal: {
        nama: 'Undangan Natal',
        themes: ['79-segel-natal', '73-malam-kudus', '74-pohon-natal', '75-salju-ceria', '76-natal-nusantara', '77-lilin-advent', '78-natal-tropis'],
        basis: '79-segel-natal',
        tamu: ['74-pohon-natal', '78-natal-tropis'],
        fitur: [['73-malam-kudus', 'events'], ['77-lilin-advent', 'cover'], ['76-natal-nusantara', 'countdown']],
        order: '74-pohon-natal',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'natal-halim',
        daftarFitur: ['Nama tamu otomatis di setiap link', 'Animasi pembuka khas tiap tema', 'Nama keluarga / jemaat / kantor', 'Tema, sub-tema & ayat Alkitab', 'Pelayan Firman & susunan ibadah', 'Hitung mundur + Google Maps', 'RSVP & ucapan Natal dari tamu', 'Persembahan / donasi (opsional)'],
      },
      reuni: {
        nama: 'Reuni & Halal Bihalal',
        themes: ['67-kenangan-sekolah', '68-ketupat-syawal', '69-temu-kangen', '70-syawal-modern', '71-almamater', '72-pohon-keluarga'],
        basis: '67-kenangan-sekolah',
        tamu: ['69-temu-kangen', '71-almamater'],
        fitur: [['70-syawal-modern', 'events'], ['68-ketupat-syawal', 'cover'], ['72-pohon-keluarga', 'countdown']],
        order: '71-almamater',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'reuni-smaga-2007',
        daftarFitur: ['Nama tamu otomatis di setiap link', 'Animasi pembuka khas tiap tema', 'Nama angkatan / keluarga / kantor', 'Hitung mundur menuju hari H', 'Rundown acara + Google Maps', 'Dress code & kontak panitia (WA)', 'RSVP & ucapan dari tamu', 'Iuran / donasi digital (opsional)'],
      },
      // Wisuda / Syukuran Kelulusan (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel wisuda
      wisuda: {
        nama: 'Wisuda',
        themes: ['61-toga-emas', '62-ijazah-klasik', '63-lempar-toga', '64-wisuda-cilik', '65-langkah-baru', '66-wisuda-santri'],
        basis: '61-toga-emas',
        tamu: ['63-lempar-toga', '66-wisuda-santri'],
        fitur: [['62-ijazah-klasik', 'events'], ['64-wisuda-cilik', 'cover'], ['65-langkah-baru', 'couple']],
        order: '62-ijazah-klasik',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'wisuda-nadia',
        daftarFitur: ['Nama tamu otomatis di setiap link', 'Animasi pembuka khas tiap tema', 'Nama, gelar, jurusan & kampus', 'Hitung mundur menuju hari syukuran', 'Acara syukuran + Google Maps', 'RSVP & ucapan selamat dari tamu', 'Kado wisuda / amplop digital (opsional)', 'Tetap cantik walau tanpa foto'],
      },
      lamaran: {
        nama: 'Lamaran',
        themes: ['55-cincin-kencana', '56-seserahan', '57-taman-mawar', '58-khitbah', '59-save-the-date', '60-siger-sunda'],
        basis: '55-cincin-kencana',
        tamu: ['57-taman-mawar', '60-siger-sunda'],
        fitur: [['58-khitbah', 'events'], ['59-save-the-date', 'cover'], ['56-seserahan', 'couple']],
        order: '58-khitbah',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'lamaran-bima-salsa',
        daftarFitur: ['Nama tamu otomatis di setiap link', 'Animasi pembuka khas tiap tema', 'Profil kedua calon & orang tua', 'Hitung mundur menuju hari lamaran', 'Acara lamaran & ramah tamah + Maps', 'RSVP & ucapan doa restu dari tamu', 'Tanda kasih / amplop digital (opsional)', 'Tetap cantik walau tanpa foto'],
      },
      // Ulang Tahun Anak (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel ultah
      ultah: {
        nama: 'Ulang Tahun Anak',
        themes: ['49-pesta-dino', '50-kastil-peri', '51-sirkus-ceria', '52-kereta-pesta', '53-dunia-laut', '54-es-krim-manis'],
        basis: '51-sirkus-ceria',
        tamu: ['50-kastil-peri', '52-kereta-pesta'],
        fitur: [['53-dunia-laut', 'events'], ['54-es-krim-manis', 'cover'], ['49-pesta-dino', 'couple']],
        order: '49-pesta-dino',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'ultah-kayla',
      },
      // Khitanan (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel khitan
      khitan: {
        nama: 'Khitanan',
        themes: ['43-jagoan-cilik', '44-kubah-biru', '45-sisingaan', '46-petualang-cilik', '47-astronot-cilik', '48-kirab-kencana'],
        basis: '43-jagoan-cilik',
        tamu: ['44-kubah-biru', '48-kirab-kencana'],
        fitur: [['47-astronot-cilik', 'events'], ['45-sisingaan', 'cover'], ['46-petualang-cilik', 'couple']],
        order: '43-jagoan-cilik',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'khitan-alif',
      },
      // Aqiqah & Kelahiran (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel aqiqah
      aqiqah: {
        nama: 'Aqiqah & Kelahiran',
        themes: ['37-bulan-bintang', '38-taman-mungil', '39-domba-kecil', '40-mihrab-emas', '41-balon-udara', '42-buku-dongeng'],
        basis: '37-bulan-bintang',
        tamu: ['40-mihrab-emas', '39-domba-kecil'],
        fitur: [['41-balon-udara', 'events'], ['42-buku-dongeng', 'cover'], ['38-taman-mungil', 'couple']],
        order: '37-bulan-bintang',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'arsyila',
      },
      syukuran: {
        nama: 'Syukuran Rumah Baru',
        themes: ['25-rumah-baru', '26-rumah-hangat', '27-cahaya-rumah', '28-kunci-rumah', '29-griya-anyar', '30-cetak-biru'],
        basis: '25-rumah-baru',
        tamu: ['29-griya-anyar', '28-kunci-rumah'],      // ponsel di gambar Nama Tamu (belakang, depan)
        fitur: [['27-cahaya-rumah', 'events'], ['30-cetak-biru', 'cover'], ['26-rumah-hangat', 'couple']],
        order: '30-cetak-biru',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'syukuran-keluarga',                        // contoh link di gambar Nama Tamu
      },
      // koleksi tema pernikahan baru (1 produk Shopee, variasi = tema): node tools/render-mockups.js bundel pernikahan
      pernikahan: {
        nama: 'Pernikahan Premium',
        themes: ['31-kebun-teh', '32-pesisir-senja', '33-surat-kerajaan', '34-batik-modern', '35-polaroid-scrapbook', '36-minimalis-monokrom'],
        basis: '31-kebun-teh',
        tamu: ['36-minimalis-monokrom', '34-batik-modern'],
        fitur: [['31-kebun-teh', 'events'], ['35-polaroid-scrapbook', 'cover'], ['32-pesisir-senja', 'couple']],
        order: '33-surat-kerajaan',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'raka-nadia',
      },
      // produk gabungan "Modern & Kreatif" (AD001–AD005, AD007): node tools/render-mockups.js bundel modern
      modern: {
        nama: 'Modern & Kreatif',
        themes: ['03-analog-story', '01-boarding-pass', '08-cinema-premiere', '13-japandi', '15-cafe-menu', '09-celestial'],
        basis: '13-japandi',
        tamu: ['15-cafe-menu', '01-boarding-pass'],
        fitur: [['08-cinema-premiere', 'events'], ['09-celestial', 'cover'], ['03-analog-story', 'couple']],
        order: '01-boarding-pass',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'raka-nadia',
      },
      // produk gabungan "Elegan, Adat & Islami" (AD006, AD008–AD012): node tools/render-mockups.js bundel adat
      adat: {
        nama: 'Elegan, Adat & Islami',
        themes: ['18-arabesque', '19-nusantara', '21-prambanan', '22-taman-istana', '23-lembah-wisteria', '24-danau-kembang-api'],
        basis: '22-taman-istana',
        tamu: ['18-arabesque', '19-nusantara'],
        fitur: [['21-prambanan', 'events'], ['24-danau-kembang-api', 'cover'], ['23-lembah-wisteria', 'couple']],
        order: '21-prambanan',
        keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['tamu', 'Nama Tamu Otomatis'], ['demo', 'Cek Demo Gratis'], ['kilat', 'Proses Cepat']],
        slug: 'raka-nadia',
      },
    },
    koleksi: ['01-boarding-pass', '03-analog-story', '08-cinema-premiere', '13-japandi', '15-cafe-menu', '18-arabesque', '09-celestial'],
    proses: '1×24 jam',   // lama pengerjaan maksimal, tampil di gambar "Cara Order"
    revisi: 'Bebas revisi',
    aktif: '1 tahun',     // masa aktif undangan
    // gambar utama: 4 keunggulan (ikon: jam|revisi|bintang|kilat|tamu|musik) & label fitur di bawah
    keunggulan: [['jam', 'Aktif 1 Tahun'], ['revisi', 'Bebas Revisi'], ['bintang', 'Gratis Foto Animasi'], ['kilat', 'Proses Cepat']],
    label: ['Unlimited Tamu', 'Nama Tamu Otomatis', 'RSVP & Ucapan', 'Amplop Digital', 'Musik & Maps'],
    // fasilitas / bonus (gambar katalog "Fasilitas" & deskripsi Shopee): [judul, keterangan]
    fasilitas: [
      ['Request Musik', 'Pakai lagu favorit kalian sendiri, tanpa biaya tambahan'],
      ['Bebas Revisi', 'Data & teks boleh direvisi sampai cocok sebelum disebar'],
      ['Maks. 1×24 Jam Jadi', 'Data lengkap hari ini, besok undangan siap dibagikan'],
      ['Nama Tamu Tanpa Batas', 'Link bernama untuk semua tamu, berapa pun jumlahnya'],
      ['Link Custom', 'Alamat undangan memakai nama kalian berdua'],
      ['Aktif 1 Tahun', 'Link tetap bisa dibuka 1 tahun sejak dikirim'],
      ['Rekap RSVP & Ucapan', 'Daftar kehadiran & ucapan tamu kami kirimkan'],
      ['Template Pesan WA', 'Teks undangan siap kirim, tinggal salin & tempel'],
    ],
  },
};
