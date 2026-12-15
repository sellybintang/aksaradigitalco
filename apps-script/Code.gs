/**
 * Penghubung Google Sheets ↔ website undangan.
 * Panduan lengkap: docs/panduan-google-sheets.md
 *
 * Satu tab data per TOPIK (jenis acara), kolomnya memakai nama sesuai topik:
 *   "Klien"    : Pernikahan        (pria_* / wanita_* / akad_* / resepsi_* …)
 *   "Syukuran" : Syukuran Rumah Baru (bapak_* / ibu_* / acara1_* / acara2_* / foto_rumah …)
 *   "Aqiqah"   : Aqiqah & Kelahiran (anak_* / ayah_* / ibu_* / acara1_* / acara2_* / foto_bayi …)
 *   "Khitanan" : Khitanan / Sunatan (anak_* / ayah_* / ibu_* / acara1_* / acara2_* / foto_anak …)
 *   "Ulang Tahun" : Ulang Tahun Anak (anak_* + anak_usia / ayah_* / ibu_* / acara1_* / acara2_* …)
 *   "Lamaran"  : Lamaran / Tunangan (pria_* / wanita_* / acara1_* / acara2_* …)
 *   "Wisuda"   : Wisuda / Syukuran Kelulusan (wisudawan_* / gelar / jurusan / kampus / ayah_* / ibu_* / acara1_* …)
 *   "Reuni"    : Reuni / Halal Bihalal (penyelenggara / angkatan / tema_acara / narahubung / dress_code / acara1_* …)
 * Website tetap menerima format yang sama: tiap tab diterjemahkan lewat TOPIK[..].peta.
 * Sheet "Ucapan" : waktu | slug | nama | kehadiran | jumlah | ucapan  (diisi otomatis dari RSVP, semua topik)
 *
 * Topik baru: tambahkan satu entri di TOPIK + tema-temanya di TEMA, lalu jalankan siapkanSheet().
 * Kolom yang namanya diawali "_" (mis. _no_pesanan, _kontak) TIDAK PERNAH dikirim ke website.
 * Slug (alamat link) harus unik di SEMUA tab.
 */
const SHEET_KLIEN = 'Klien';
const SHEET_UCAPAN = 'Ucapan';
const SHEET_PILIHAN = 'Pilihan';
const MAX_UCAPAN = 150;
const ADMIN = ['_no_pesanan', '_kontak', '_paket', '_catatan'];

// Tema: kode SKU · folder · nama · topik (sama dengan config.js → sku). Website hanya membaca kodenya (AD011).
const TEMA = [
  ['AD001', '03-analog-story', 'Analog Story', 'nikah'], ['AD002', '01-boarding-pass', 'Boarding Pass', 'nikah'],
  ['AD003', '08-cinema-premiere', 'Cinema Premiere', 'nikah'], ['AD004', '13-japandi', 'Japandi', 'nikah'],
  ['AD005', '15-cafe-menu', 'Café Menu', 'nikah'], ['AD006', '18-arabesque', 'Arabesque', 'nikah'],
  ['AD007', '09-celestial', 'Celestial', 'nikah'], ['AD008', '19-nusantara', 'Nusantara', 'nikah'],
  ['AD009', '21-prambanan', 'Prambanan', 'nikah'], ['AD010', '22-taman-istana', 'Taman Istana', 'nikah'],
  ['AD011', '23-lembah-wisteria', 'Lembah Wisteria', 'nikah'], ['AD012', '24-danau-kembang-api', 'Danau Kembang Api', 'nikah'],
  ['AD013', '25-rumah-baru', 'Rumah Baru', 'syukuran'], ['AD014', '26-rumah-hangat', 'Rumah Hangat', 'syukuran'],
  ['AD015', '27-cahaya-rumah', 'Cahaya Rumah', 'syukuran'], ['AD016', '28-kunci-rumah', 'Kunci Rumah', 'syukuran'],
  ['AD017', '29-griya-anyar', 'Griya Anyar', 'syukuran'], ['AD018', '30-cetak-biru', 'Cetak Biru', 'syukuran'],
  ['AD019', '31-kebun-teh', 'Kebun Teh', 'nikah'], ['AD020', '32-pesisir-senja', 'Pesisir Senja', 'nikah'],
  ['AD021', '33-surat-kerajaan', 'Surat Kerajaan', 'nikah'], ['AD022', '34-batik-modern', 'Batik Modern', 'nikah'],
  ['AD023', '35-polaroid-scrapbook', 'Polaroid Scrapbook', 'nikah'], ['AD024', '36-minimalis-monokrom', 'Minimalis Monokrom', 'nikah'],
  ['AD025', '37-bulan-bintang', 'Bulan Bintang', 'aqiqah'], ['AD026', '38-taman-mungil', 'Taman Mungil', 'aqiqah'],
  ['AD027', '39-domba-kecil', 'Domba Kecil', 'aqiqah'], ['AD028', '40-mihrab-emas', 'Mihrab Emas', 'aqiqah'],
  ['AD029', '41-balon-udara', 'Balon Udara', 'aqiqah'], ['AD030', '42-buku-dongeng', 'Buku Dongeng', 'aqiqah'],
  ['AD031', '43-jagoan-cilik', 'Jagoan Cilik', 'khitan'], ['AD032', '44-kubah-biru', 'Kubah Biru', 'khitan'],
  ['AD033', '45-sisingaan', 'Sisingaan', 'khitan'], ['AD034', '46-petualang-cilik', 'Petualang Cilik', 'khitan'],
  ['AD035', '47-astronot-cilik', 'Astronot Cilik', 'khitan'], ['AD036', '48-kirab-kencana', 'Kirab Kencana', 'khitan'],
  ['AD037', '49-pesta-dino', 'Pesta Dino', 'ultah'], ['AD038', '50-kastil-peri', 'Kastil Peri', 'ultah'],
  ['AD039', '51-sirkus-ceria', 'Sirkus Ceria', 'ultah'], ['AD040', '52-kereta-pesta', 'Kereta Pesta', 'ultah'],
  ['AD041', '53-dunia-laut', 'Dunia Laut', 'ultah'], ['AD042', '54-es-krim-manis', 'Es Krim Manis', 'ultah'],
  ['AD043', '55-cincin-kencana', 'Cincin Kencana', 'lamaran'], ['AD044', '56-seserahan', 'Seserahan', 'lamaran'],
  ['AD045', '57-taman-mawar', 'Taman Mawar', 'lamaran'], ['AD046', '58-khitbah', 'Khitbah', 'lamaran'],
  ['AD047', '59-save-the-date', 'Save the Date', 'lamaran'], ['AD048', '60-siger-sunda', 'Siger Sunda', 'lamaran'],
  ['AD049', '61-toga-emas', 'Toga Emas', 'wisuda'], ['AD050', '62-ijazah-klasik', 'Ijazah Klasik', 'wisuda'],
  ['AD051', '63-lempar-toga', 'Lempar Toga', 'wisuda'], ['AD052', '64-wisuda-cilik', 'Wisuda Cilik', 'wisuda'],
  ['AD053', '65-langkah-baru', 'Langkah Baru', 'wisuda'], ['AD054', '66-wisuda-santri', 'Wisuda Santri', 'wisuda'],
  ['AD055', '67-kenangan-sekolah', 'Kenangan Sekolah', 'reuni'], ['AD056', '68-ketupat-syawal', 'Ketupat Syawal', 'reuni'],
  ['AD057', '69-temu-kangen', 'Temu Kangen', 'reuni'], ['AD058', '70-syawal-modern', 'Syawal Modern', 'reuni'],
  ['AD059', '71-almamater', 'Almamater', 'reuni'], ['AD060', '72-pohon-keluarga', 'Pohon Keluarga', 'reuni'],
  ['AD061', '73-malam-kudus', 'Malam Kudus', 'natal'], ['AD062', '74-pohon-natal', 'Pohon Natal', 'natal'],
  ['AD063', '75-salju-ceria', 'Salju Ceria', 'natal'], ['AD064', '76-natal-nusantara', 'Natal Nusantara', 'natal'],
  ['AD065', '77-lilin-advent', 'Lilin Advent', 'natal'], ['AD066', '78-natal-tropis', 'Natal Tropis', 'natal'],
  ['AD067', '79-segel-natal', 'Segel Natal', 'natal'],
  ['AD068', '80-mitoni-kencana', 'Mitoni Kencana', 'tujuhbulan'], ['AD069', '81-doa-bunda', 'Doa Bunda', 'tujuhbulan'],
  ['AD070', '82-oh-baby', 'Oh Baby', 'tujuhbulan'], ['AD071', '83-beruang-mungil', 'Beruang Mungil', 'tujuhbulan'],
  ['AD072', '84-boy-or-girl', 'Boy or Girl', 'tujuhbulan'], ['AD073', '85-rujak-tujuh-rupa', 'Rujak Tujuh Rupa', 'tujuhbulan'],
];
const label_ = (t) => t[0] + ' · ' + t[2];
const temaDari_ = (v) => { const s = String(v || '').trim().toLowerCase(); return TEMA.find((x) => s === x[0].toLowerCase() || s === x[1] || s.indexOf(x[0].toLowerCase() + ' ') === 0); };

const acara_ = (p) => [p + '_judul', p + '_mulai', p + '_selesai', p + '_tempat', p + '_alamat', p + '_maps'];
const MUSIK_NIKAH = ['default-wedding', 'srie-wedding', 'pasuruan-sidoarjo', 'undangan-digital', 'atenaproject', 'cipaa', 'wcc-lampung', 'rona-cinta', 'senarai-vite', 'princess-draft', 'gending-manten'];

/**
 * Daftar topik. Per topik:
 *  sheet  : nama tab   · kolom: urutan kolom di tab (kolom "_" admin ditambahkan otomatis di ujung)
 *  peta   : kolom tab → kolom yang dibaca website (boleh array). Kolom yang tidak ada di peta dikirim dengan nama yang sama.
 *  judul  : pilihan judul acara · musik: pilihan musik bawaan · catatan: keterangan judul kolom · contoh: baris contoh
 */
const TOPIK = {
  nikah: {
    sheet: SHEET_KLIEN, nama: 'Pernikahan', warna: '#f3ede3',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'pria_nama', 'pria_panggilan', 'pria_ortu', 'pria_foto', 'pria_ig',
      'wanita_nama', 'wanita_panggilan', 'wanita_ortu', 'wanita_foto', 'wanita_ig']
      .concat(acara_('akad'), acara_('resepsi'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'cerita', 'galeri', 'foto_sampul', 'foto_berdua', 'musik',
        'rekening', 'alamat_kado', 'kredit_foto', 'tanpa_foto']),
    peta: {},
    judul: ['Akad Nikah', 'Pemberkatan Nikah', 'Resepsi', 'Resepsi Pernikahan', 'Ngunduh Mantu', 'Unduh Mantu', 'Tasyakuran Pernikahan', "Walimatul 'Ursy"],
    musik: MUSIK_NIKAH,
    catatan: {
      pria_nama: 'Nama lengkap mempelai pria + gelar.', pria_ortu: 'Bapak … & Ibu … (orang tua pria).',
      wanita_nama: 'Nama lengkap mempelai wanita + gelar.', wanita_ortu: 'Bapak … & Ibu … (orang tua wanita).',
      foto_sampul: 'Foto sampul (boleh link share Google Drive).', foto_berdua: 'Foto berdua.',
      cerita: 'Satu baris per kisah: tahun|judul|cerita (Alt+Enter untuk baris baru).',
    },
    contoh: {
      slug: 'raka-nadia', template: 'AD002', status: 'aktif', aktif_sampai: '2027-05-14',
      pria_nama: 'Raka Pradipta, S.T.', pria_panggilan: 'Raka', pria_ortu: 'Bapak Hendra Wijaya & Ibu Sari Lestari', pria_ig: 'raka.contoh',
      wanita_nama: 'Nadia Kirana, S.Ds.', wanita_panggilan: 'Nadia', wanita_ortu: 'Bapak Agus Santoso & Ibu Rina Melati', wanita_ig: 'nadia.contoh',
      akad_judul: 'Akad Nikah', akad_mulai: '2027-02-14 08:00', akad_selesai: '2027-02-14 10:00', akad_tempat: 'Masjid Al-Ikhlas', akad_alamat: 'Jl. Melati No. 10, Bandung',
      resepsi_judul: 'Resepsi', resepsi_mulai: '2027-02-14 11:00', resepsi_selesai: '2027-02-14 14:00', resepsi_tempat: 'Gedung Serbaguna Cendana', resepsi_alamat: 'Jl. Cendana Raya No. 25, Bandung',
      kutipan: 'Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu merasa tenteram kepadanya.',
      kutipan_sumber: 'QS. Ar-Rum: 21',
      cerita: '2019|Pertemuan|Bertemu pertama kali saat penerbangan kami sama-sama tertunda.\n2025|Lamaran|Raka melamar Nadia di hadapan kedua keluarga.',
      rekening: 'BCA|1234567890|Raka Pradipta\nMandiri|0987654321|Nadia Kirana', alamat_kado: 'Jl. Melati No. 10, Bandung 40115',
      _no_pesanan: 'CONTOH-001', _paket: 'Premium', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  syukuran: {
    sheet: 'Syukuran', nama: 'Syukuran Rumah Baru', warna: '#e3eee0',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'bapak_nama', 'bapak_panggilan', 'bapak_foto', 'ibu_nama', 'ibu_panggilan', 'ibu_foto']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita_rumah', 'galeri', 'foto_rumah', 'foto_keluarga', 'musik', 'kredit_foto']),
    peta: {
      bapak_nama: 'pria_nama', bapak_panggilan: 'pria_panggilan', bapak_foto: 'pria_foto',
      ibu_nama: 'wanita_nama', ibu_panggilan: 'wanita_panggilan', ibu_foto: 'wanita_foto',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
      cerita_rumah: 'cerita', foto_rumah: 'foto_sampul', foto_keluarga: 'foto_berdua',
    },
    judul: ['Syukuran Rumah Baru', 'Syukuran & Doa Bersama', 'Pengajian & Doa Bersama', 'Selamatan Rumah Baru', 'Tasyakuran Rumah Baru', 'Ramah Tamah', 'Ramah Tamah & Makan Malam', 'Open House'],
    musik: ['rumah-baru', 'default-wedding', 'gending-manten'],
    catatan: {
      bapak_nama: 'Nama Bapak / tuan rumah 1 (tanpa "Bapak"), tampil "Bp. …".', bapak_panggilan: 'Panggilan Bapak.',
      ibu_nama: 'Nama Ibu / tuan rumah 2 (boleh kosong).', ibu_panggilan: 'Panggilan Ibu.',
      acara1_judul: 'Acara utama, mis. Syukuran & Doa Bersama.', acara2_judul: 'Acara kedua (opsional), mis. Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      jamuan: 'Daftar hidangan, pisahkan dengan | (mis. Nasi Tumpeng|Sate Ayam|Es Buah).',
      cerita_rumah: 'Perjalanan membangun rumah, satu baris per momen: tahun|judul|cerita.',
      foto_rumah: 'Foto rumah (opsional, kosong = ilustrasi).', foto_keluarga: 'Foto keluarga (opsional).',
    },
    contoh: {
      slug: 'keluarga-dimas', template: 'AD013', status: 'draft', aktif_sampai: '2027-12-31',
      bapak_nama: 'Dimas Prasetyo', bapak_panggilan: 'Dimas', ibu_nama: 'Laras Ayuningtyas', ibu_panggilan: 'Laras',
      acara1_judul: 'Syukuran & Doa Bersama', acara1_mulai: '2027-06-12 15:45', acara1_tempat: 'Kediaman Bp. Dimas', acara1_alamat: 'Jl. Kenanga No. 21, Bandung',
      kutipan: 'Ya Tuhanku, tempatkanlah aku pada tempat yang diberkahi, dan Engkau adalah sebaik-baik Pemberi tempat.', kutipan_sumber: "QS. Al-Mu'minun: 29",
      jamuan: 'Nasi Tumpeng|Sate Ayam|Es Buah', musik: 'rumah-baru',
      _no_pesanan: 'CONTOH-002', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  aqiqah: {
    sheet: 'Aqiqah', nama: 'Aqiqah & Kelahiran', warna: '#e4e8f5',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'anak_nama', 'anak_panggilan', 'anak_lahir', 'anak_keterangan', 'anak_arti', 'foto_bayi',
      'ayah_nama', 'ayah_panggilan', 'ayah_foto', 'ibu_nama', 'ibu_panggilan', 'ibu_foto']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita', 'galeri', 'foto_keluarga', 'musik', 'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      foto_bayi: ['foto_sampul', 'anak_foto'],
      ayah_nama: 'pria_nama', ayah_panggilan: 'pria_panggilan', ayah_foto: 'pria_foto',
      ibu_nama: 'wanita_nama', ibu_panggilan: 'wanita_panggilan', ibu_foto: 'wanita_foto',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
      foto_keluarga: 'foto_berdua',
    },
    judul: ['Tasyakuran Aqiqah', 'Aqiqah', 'Aqiqah & Cukur Rambut', 'Tasyakuran Kelahiran', 'Doa Bersama & Ramah Tamah', 'Ramah Tamah'],
    musik: ['aqiqah'],
    catatan: {
      anak_nama: 'Nama lengkap si kecil.', anak_panggilan: 'Panggilan si kecil.',
      anak_lahir: 'Tanggal & jam lahir. Format: 2027-01-10 04:30 (jam boleh dikosongkan).',
      anak_keterangan: 'Opsional, mis. Putra pertama · 3,2 kg · 49 cm (kata Putra/Putri menentukan "Putra dari"/"Putri dari").',
      anak_arti: 'Opsional: arti / doa di balik nama si kecil.', foto_bayi: 'Foto si kecil (opsional, kosong = ilustrasi).',
      ayah_nama: 'Nama Ayah.', ibu_nama: 'Nama Ibu.',
      acara1_judul: 'Acara utama, mis. Tasyakuran Aqiqah.', acara2_judul: 'Acara kedua (opsional), mis. Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      kutipan: 'Doa untuk si kecil, mis. QS. Ibrahim: 40.', jamuan: 'Daftar hidangan, pisahkan dengan | (mis. Gulai Kambing|Sate Kambing|Es Buah).',
      cerita: 'Opsional, satu baris per momen: bulan tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Kado untuk Si Kecil". Satu baris per rekening: BANK|nomor|atas nama.',
      foto_keluarga: 'Foto keluarga (opsional).',
    },
    contoh: {
      slug: 'aqiqah-arsyila', template: 'AD025', status: 'draft', aktif_sampai: '2027-12-31',
      anak_nama: 'Arsyila Naura Rahmani', anak_panggilan: 'Syila', anak_lahir: '2027-01-10 04:30', anak_keterangan: 'Putri pertama · 3,2 kg · 49 cm',
      ayah_nama: 'Fajar Ramadhan', ayah_panggilan: 'Fajar', ibu_nama: 'Nisa Rahmawati', ibu_panggilan: 'Nisa',
      acara1_judul: 'Tasyakuran Aqiqah', acara1_mulai: '2027-02-07 10:00', acara1_tempat: 'Kediaman Bp. Fajar', acara1_alamat: 'Jl. Melati No. 8, Yogyakarta',
      kutipan: 'Ya Tuhanku, jadikanlah aku dan anak cucuku orang yang tetap mendirikan salat. Ya Tuhan kami, perkenankanlah doaku.', kutipan_sumber: 'QS. Ibrahim: 40',
      musik: 'aqiqah', _no_pesanan: 'CONTOH-003', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  khitan: {
    sheet: 'Khitanan', nama: 'Khitanan', warna: '#e2eef0',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'anak_nama', 'anak_panggilan', 'anak_keterangan', 'anak_arti', 'foto_anak',
      'ayah_nama', 'ayah_panggilan', 'ayah_foto', 'ibu_nama', 'ibu_panggilan', 'ibu_foto']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita', 'galeri', 'foto_keluarga', 'musik', 'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      foto_anak: ['foto_sampul', 'anak_foto'],
      ayah_nama: 'pria_nama', ayah_panggilan: 'pria_panggilan', ayah_foto: 'pria_foto',
      ibu_nama: 'wanita_nama', ibu_panggilan: 'wanita_panggilan', ibu_foto: 'wanita_foto',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
      foto_keluarga: 'foto_berdua',
    },
    judul: ['Tasyakuran Khitanan', 'Walimatul Khitan', 'Syukuran Khitanan', 'Pengajian & Doa Bersama', 'Arak-arakan Pengantin Sunat', 'Ramah Tamah', 'Resepsi Khitanan'],
    musik: ['aqiqah'],
    catatan: {
      anak_nama: 'Nama lengkap si jagoan.', anak_panggilan: 'Panggilan si jagoan.',
      anak_keterangan: 'Opsional, mis. Putra kedua · 8 tahun · kelas 2 SD.', anak_arti: 'Opsional: arti / doa di balik nama si jagoan.',
      foto_anak: 'Foto si jagoan (opsional, kosong = ilustrasi).',
      ayah_nama: 'Nama Ayah.', ibu_nama: 'Nama Ibu.',
      acara1_judul: 'Acara utama, mis. Tasyakuran Khitanan.', acara2_judul: 'Acara kedua (opsional), mis. Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      kutipan: 'Doa / ayat, mis. QS. Al-Furqan: 74.', jamuan: 'Opsional: daftar hidangan, pisahkan dengan |.',
      cerita: 'Opsional, satu baris per momen: waktu|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Kado untuk Si Jagoan". Satu baris per rekening: BANK|nomor|atas nama.',
      foto_keluarga: 'Foto keluarga (opsional).',
    },
    contoh: {
      slug: 'khitan-raffa', template: 'AD031', status: 'draft', aktif_sampai: '2027-12-31',
      anak_nama: 'Muhammad Raffa Alfarizi', anak_panggilan: 'Raffa', anak_keterangan: 'Putra kedua · 8 tahun',
      ayah_nama: 'Hendra Saputra', ayah_panggilan: 'Hendra', ibu_nama: 'Wulan Sari', ibu_panggilan: 'Wulan',
      acara1_judul: 'Tasyakuran Khitanan', acara1_mulai: '2027-07-04 09:00', acara1_tempat: 'Kediaman Bp. Hendra', acara1_alamat: 'Jl. Anggrek No. 5, Bekasi',
      kutipan: 'Ya Tuhan kami, anugerahkanlah kepada kami pasangan dan keturunan sebagai penyenang hati kami.', kutipan_sumber: 'QS. Al-Furqan: 74',
      musik: 'aqiqah', _no_pesanan: 'CONTOH-004', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  ultah: {
    sheet: 'Ulang Tahun', nama: 'Ulang Tahun Anak', warna: '#f6e6ef',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'anak_nama', 'anak_panggilan', 'anak_usia', 'anak_keterangan', 'anak_arti', 'foto_anak',
      'ayah_nama', 'ayah_panggilan', 'ayah_foto', 'ibu_nama', 'ibu_panggilan', 'ibu_foto']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita', 'galeri', 'foto_keluarga', 'musik', 'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      foto_anak: ['foto_sampul', 'anak_foto'],
      ayah_nama: 'pria_nama', ayah_panggilan: 'pria_panggilan', ayah_foto: 'pria_foto',
      ibu_nama: 'wanita_nama', ibu_panggilan: 'wanita_panggilan', ibu_foto: 'wanita_foto',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
      foto_keluarga: 'foto_berdua',
    },
    judul: ['Pesta Ulang Tahun', 'Birthday Party', 'Syukuran Ulang Tahun', 'Tiup Lilin & Potong Kue', 'Doa Bersama', 'Main & Makan Bersama'],
    musik: ['ultah'],
    catatan: {
      anak_nama: 'Nama lengkap si kecil yang berulang tahun.', anak_panggilan: 'Panggilan si kecil.',
      anak_usia: 'Ulang tahun ke berapa, angka saja (mis. 5). Tampil besar di undangan.',
      anak_keterangan: 'Opsional, mis. Putri pertama · TK B.', anak_arti: 'Opsional: harapan / doa untuk si kecil.',
      foto_anak: 'Foto si kecil (opsional, kosong = ilustrasi).',
      ayah_nama: 'Nama Ayah.', ibu_nama: 'Nama Ibu.',
      acara1_judul: 'Acara utama, mis. Pesta Ulang Tahun.', acara2_judul: 'Acara kedua (opsional). Kosongkan acara2_mulai bila tidak ada.',
      kutipan: 'Opsional: doa / kata-kata untuk si kecil.', jamuan: 'Opsional: menu & kue, pisahkan dengan |.',
      cerita: 'Opsional, satu baris per momen: waktu|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Kado untuk Si Kecil". Satu baris per rekening: BANK|nomor|atas nama.',
      foto_keluarga: 'Foto keluarga (opsional).',
    },
    contoh: {
      slug: 'ultah-kayla', template: 'AD038', status: 'draft', aktif_sampai: '2027-12-31',
      anak_nama: 'Kayla Putri Andini', anak_panggilan: 'Kayla', anak_usia: '5', anak_keterangan: 'Putri pertama',
      ayah_nama: 'Rendi Pratama', ayah_panggilan: 'Rendi', ibu_nama: 'Andini Lestari', ibu_panggilan: 'Andini',
      acara1_judul: 'Pesta Ulang Tahun', acara1_mulai: '2027-08-15 15:00', acara1_tempat: 'Kediaman Bp. Rendi', acara1_alamat: 'Jl. Flamboyan No. 3, Depok',
      musik: 'ultah', _no_pesanan: 'CONTOH-005', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  lamaran: {
    sheet: 'Lamaran', nama: 'Lamaran / Tunangan', warna: '#f4e9e1',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'pria_nama', 'pria_panggilan', 'pria_ortu', 'pria_foto', 'pria_ig',
      'wanita_nama', 'wanita_panggilan', 'wanita_ortu', 'wanita_foto', 'wanita_ig']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'cerita', 'galeri', 'foto_sampul', 'foto_berdua', 'musik',
        'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
    },
    judul: ['Lamaran', 'Acara Lamaran', 'Tukar Cincin', 'Pertunangan', 'Khitbah', 'Seserahan', 'Silaturahmi Keluarga', 'Ramah Tamah'],
    musik: MUSIK_NIKAH,
    catatan: {
      pria_nama: 'Nama lengkap pria + gelar.', pria_ortu: 'Putra dari Bapak … & Ibu ….',
      wanita_nama: 'Nama lengkap wanita + gelar.', wanita_ortu: 'Putri dari Bapak … & Ibu ….',
      acara1_judul: 'Acara utama, mis. Lamaran / Tukar Cincin.', acara2_judul: 'Acara kedua (opsional), mis. Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      foto_sampul: 'Foto sampul (opsional, boleh link Google Drive).', foto_berdua: 'Foto berdua (opsional).',
      cerita: 'Opsional, satu baris per kisah: tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Tanda Kasih". Satu baris per rekening: BANK|nomor|atas nama.',
    },
    contoh: {
      slug: 'lamaran-bima-salsa', template: 'AD043', status: 'draft', aktif_sampai: '2027-12-31',
      pria_nama: 'Bima Arya Nugraha, S.Kom.', pria_panggilan: 'Bima', pria_ortu: 'Bapak Darmawan & Ibu Ratna',
      wanita_nama: 'Salsabila Putri, S.Psi.', wanita_panggilan: 'Salsa', wanita_ortu: 'Bapak Hasan & Ibu Fitri',
      acara1_judul: 'Lamaran', acara1_mulai: '2027-03-20 10:00', acara1_tempat: 'Kediaman Bp. Hasan', acara1_alamat: 'Jl. Teratai No. 12, Malang',
      musik: 'default-wedding', _no_pesanan: 'CONTOH-006', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  wisuda: {
    sheet: 'Wisuda', nama: 'Wisuda / Syukuran Kelulusan', warna: '#e6ebf4',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'wisudawan_nama', 'wisudawan_panggilan', 'gelar', 'jurusan', 'kampus', 'tahun_lulus', 'prestasi', 'pesan', 'foto_wisudawan',
      'ayah_nama', 'ibu_nama']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita', 'galeri', 'foto_keluarga', 'musik', 'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      wisudawan_nama: 'anak_nama', wisudawan_panggilan: 'anak_panggilan', gelar: 'anak_gelar', jurusan: 'anak_jurusan',
      kampus: 'anak_kampus', tahun_lulus: 'anak_angkatan', prestasi: 'anak_keterangan', pesan: 'anak_arti',
      foto_wisudawan: ['foto_sampul', 'anak_foto'],
      ayah_nama: 'pria_nama', ibu_nama: 'wanita_nama',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
      foto_keluarga: 'foto_berdua',
    },
    judul: ['Syukuran Wisuda', 'Syukuran Kelulusan', 'Tasyakuran Wisuda', 'Wisuda Tahfidz', 'Pelepasan Siswa', 'Prosesi Wisuda', 'Graduation Party', 'Doa Bersama', 'Makan Bersama'],
    musik: ['rumah-baru', 'undangan-digital', 'default-wedding'],
    catatan: {
      wisudawan_nama: 'Nama lengkap wisudawan/wisudawati (tanpa gelar).', wisudawan_panggilan: 'Nama panggilan.',
      gelar: 'Gelar, mis. S.Kom. / S.Pd. / A.Md. (kosongkan untuk SMA/SD).', jurusan: 'Program studi / jurusan.',
      kampus: 'Nama kampus / sekolah.', tahun_lulus: 'Tahun lulus / angkatan, mis. 2027.',
      prestasi: 'Opsional, mis. Cum Laude · IPK 3,85.', pesan: 'Opsional: ucapan terima kasih / harapan dari wisudawan.',
      foto_wisudawan: 'Foto wisuda (opsional, kosong = ilustrasi).',
      ayah_nama: 'Opsional: nama Ayah (tampil "putra/putri dari …").', ibu_nama: 'Opsional: nama Ibu.',
      acara1_judul: 'Acara utama, mis. Syukuran Wisuda.', acara2_judul: 'Acara kedua (opsional). Kosongkan acara2_mulai bila tidak ada.',
      jamuan: 'Opsional: menu, pisahkan dengan |.', cerita: 'Opsional, satu baris per momen: tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Kado Wisuda". Satu baris per rekening: BANK|nomor|atas nama.',
      foto_keluarga: 'Foto bersama keluarga (opsional).',
    },
    contoh: {
      slug: 'wisuda-nadia', template: 'AD049', status: 'draft', aktif_sampai: '2027-12-31',
      wisudawan_nama: 'Nadia Putri Maharani', wisudawan_panggilan: 'Nadia', gelar: 'S.Kom.', jurusan: 'Teknik Informatika', kampus: 'Universitas Nusantara', tahun_lulus: '2027',
      prestasi: 'Cum Laude', ayah_nama: 'Budi Santoso', ibu_nama: 'Rina Wulandari',
      acara1_judul: 'Syukuran Wisuda', acara1_mulai: '2027-09-18 16:00', acara1_tempat: 'Kediaman Bp. Budi', acara1_alamat: 'Jl. Cempaka No. 7, Semarang',
      musik: 'rumah-baru', _no_pesanan: 'CONTOH-007', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  reuni: {
    sheet: 'Reuni', nama: 'Reuni / Halal Bihalal', warna: '#f4ecdc',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'penyelenggara', 'nama_singkat', 'angkatan', 'tema_acara', 'sambutan', 'ketua_panitia', 'narahubung', 'dress_code', 'foto_bersama']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'jamuan', 'cerita', 'galeri', 'musik', 'rekening', 'kredit_foto']),
    peta: {
      penyelenggara: 'anak_nama', nama_singkat: 'anak_panggilan', angkatan: 'anak_angkatan', tema_acara: 'anak_keterangan', sambutan: 'anak_arti',
      ketua_panitia: 'pria_nama', foto_bersama: ['foto_sampul', 'anak_foto'],
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
    },
    judul: ['Reuni Akbar', 'Reuni Angkatan', 'Temu Kangen', 'Halal Bihalal', 'Syawalan', 'Silaturahmi Keluarga Besar', 'Gathering Alumni', 'Homecoming', 'Kumpul Keluarga Besar', 'Ramah Tamah', 'Makan Bersama', 'Pentas Seni'],
    musik: ['rumah-baru', 'undangan-digital', 'default-wedding'],
    catatan: {
      penyelenggara: 'Nama sekolah + angkatan / keluarga besar / kantor, mis. Alumni SMA Negeri 3 Semarang.', nama_singkat: 'Nama pendek, mis. Smaga / Bani Sastro.',
      angkatan: 'Angkatan / tahun, mis. Angkatan 2007 atau 1448 H.', tema_acara: 'Opsional: tagline, mis. 20 Tahun Bersua Kembali.',
      sambutan: 'Opsional: kata sambutan panitia.', ketua_panitia: 'Opsional: nama ketua panitia.', narahubung: 'Opsional: kontak panitia, mis. Rina · 0812-3456-7890.',
      dress_code: 'Opsional, mis. Batik / putih abu-abu.', foto_bersama: 'Foto angkatan / keluarga (opsional, kosong = ilustrasi).',
      acara1_judul: 'Acara utama, mis. Reuni Akbar / Halal Bihalal.', acara2_judul: 'Acara kedua (opsional). Kosongkan acara2_mulai bila tidak ada.',
      jamuan: 'Opsional: menu, pisahkan dengan |.', cerita: 'Opsional, satu baris per kenangan: tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Iuran / Donasi". Satu baris per rekening: BANK|nomor|atas nama.',
    },
    contoh: {
      slug: 'reuni-smaga-2007', template: 'AD055', status: 'draft', aktif_sampai: '2027-12-31',
      penyelenggara: 'Alumni SMA Negeri 3 Semarang', nama_singkat: 'Smaga', angkatan: 'Angkatan 2007', tema_acara: '20 Tahun Bersua Kembali',
      ketua_panitia: 'Arief Kurniawan', narahubung: 'Rina · 0812-3456-7890', dress_code: 'Batik',
      acara1_judul: 'Reuni Akbar', acara1_mulai: '2027-07-10 09:00', acara1_tempat: 'Aula SMA Negeri 3', acara1_alamat: 'Jl. Kenanga Raya No. 17, Semarang',
      musik: 'rumah-baru', _no_pesanan: 'CONTOH-008', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  natal: {
    sheet: 'Natal', nama: 'Perayaan Natal', warna: '#f3e3e1',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'penyelenggara', 'nama_singkat', 'tahun_natal', 'tema_natal', 'subtema', 'pengkhotbah', 'sambutan', 'ketua_panitia', 'narahubung', 'dress_code', 'foto_bersama']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'ayat', 'ayat_sumber', 'susunan_acara', 'jamuan', 'cerita', 'galeri', 'musik', 'rekening', 'kredit_foto']),
    peta: {
      penyelenggara: 'anak_nama', nama_singkat: 'anak_panggilan', tahun_natal: 'anak_angkatan', tema_natal: 'anak_keterangan', sambutan: 'anak_arti',
      ketua_panitia: 'pria_nama', foto_bersama: ['foto_sampul', 'anak_foto'], ayat: 'kutipan', ayat_sumber: 'kutipan_sumber',
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
    },
    judul: ['Ibadah Natal', 'Perayaan Natal', 'Natal Keluarga Besar', 'Natal Bersama', 'Natal Oikumene', 'Natal Sekolah Minggu', 'Natal Kantor', 'Natal Pemuda', 'Natal Oikumene Kantor', 'Pesta Natal', 'Malam Kudus', 'Kebaktian Malam Natal', 'Perayaan Natal & Tahun Baru', 'Ramah Tamah', 'Makan Bersama'],
    musik: ['natal', 'rumah-baru', 'undangan-digital', 'default-wedding'],
    catatan: {
      penyelenggara: 'Keluarga besar / gereja / komisi / kantor, mis. Keluarga Besar Simanjuntak atau Jemaat GKJ Salatiga.', nama_singkat: 'Nama pendek, mis. Simanjuntak / Pemuda GKI.',
      tahun_natal: 'Tahun / tajuk, mis. Natal 2027.', tema_natal: 'Opsional: tema Natal, mis. Damai di Bumi.',
      subtema: 'Opsional: sub-tema Natal.', pengkhotbah: 'Opsional: Pelayan Firman / pengkhotbah, mis. Pdt. Yohanes Tambunan, M.Th.',
      susunan_acara: 'Opsional: susunan ibadah/acara, satu baris per acara: jam|acara (mis. 18.00|Prosesi Lilin).',
      sambutan: 'Opsional: kata sambutan panitia / gembala.', ketua_panitia: 'Opsional: nama ketua panitia.', narahubung: 'Opsional: kontak panitia, mis. Maria · 0812-3456-7890.',
      dress_code: 'Opsional, mis. Merah / putih / batik.', foto_bersama: 'Foto keluarga / jemaat (opsional, kosong = ilustrasi).',
      acara1_judul: 'Acara utama, mis. Ibadah Natal.', acara2_judul: 'Acara kedua (opsional), mis. Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      ayat: 'Opsional: ayat Alkitab.', ayat_sumber: 'Opsional, mis. Lukas 2:14.',
      jamuan: 'Opsional: menu, pisahkan dengan |.', cerita: 'Opsional, satu baris per momen: tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Persembahan / Donasi". Satu baris per rekening: BANK|nomor|atas nama.',
    },
    contoh: {
      slug: 'natal-simanjuntak-2027', template: 'AD061', status: 'draft', aktif_sampai: '2027-12-31',
      penyelenggara: 'Keluarga Besar Simanjuntak', nama_singkat: 'Simanjuntak', tahun_natal: 'Natal 2027', tema_natal: 'Damai di Bumi', pengkhotbah: 'Pdt. Yohanes Tambunan, M.Th.',
      ketua_panitia: 'Daniel Simanjuntak', narahubung: 'Maria · 0812-3456-7890', dress_code: 'Merah & putih',
      acara1_judul: 'Ibadah Natal', acara1_mulai: '2027-12-26 17:00', acara1_tempat: 'Rumah Opung', acara1_alamat: 'Jl. Sisingamangaraja No. 21, Medan',
      ayat: 'Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi.', ayat_sumber: 'Lukas 2:14',
      musik: 'natal', _no_pesanan: 'CONTOH-009', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
  tujuhbulan: {
    sheet: 'Tujuh Bulanan', nama: 'Tujuh Bulanan / Baby Shower', warna: '#f6e6ea',
    kolom: ['slug', 'template', 'status', 'aktif_sampai',
      'ayah_nama', 'ayah_panggilan', 'ayah_ortu', 'ayah_foto', 'ibu_nama', 'ibu_panggilan', 'ibu_ortu', 'ibu_foto',
      'usia_kandungan', 'perkiraan_lahir', 'kehamilan', 'panggilan_bayi', 'harapan', 'foto_berdua', 'dress_code', 'narahubung']
      .concat(acara_('acara1'), acara_('acara2'), ['zona_waktu',
        'kutipan', 'kutipan_sumber', 'susunan_acara', 'jamuan', 'cerita', 'galeri', 'musik', 'rekening', 'alamat_kado', 'kredit_foto']),
    peta: {
      ayah_nama: 'pria_nama', ayah_panggilan: 'pria_panggilan', ayah_ortu: 'pria_ortu', ayah_foto: 'pria_foto',
      ibu_nama: 'wanita_nama', ibu_panggilan: 'wanita_panggilan', ibu_ortu: 'wanita_ortu', ibu_foto: 'wanita_foto',
      usia_kandungan: 'anak_usia', perkiraan_lahir: 'anak_keterangan', kehamilan: 'anak_angkatan', panggilan_bayi: 'anak_panggilan', harapan: 'anak_arti',
      foto_berdua: ['foto_sampul', 'foto_berdua'],
      acara1_judul: 'akad_judul', acara1_mulai: 'akad_mulai', acara1_selesai: 'akad_selesai', acara1_tempat: 'akad_tempat', acara1_alamat: 'akad_alamat', acara1_maps: 'akad_maps',
      acara2_judul: 'resepsi_judul', acara2_mulai: 'resepsi_mulai', acara2_selesai: 'resepsi_selesai', acara2_tempat: 'resepsi_tempat', acara2_alamat: 'resepsi_alamat', acara2_maps: 'resepsi_maps',
    },
    judul: ['Tasyakuran Tujuh Bulanan', 'Pengajian Tujuh Bulanan', 'Pengajian & Doa Bersama', 'Mitoni', 'Tingkeban', 'Siraman Tujuh Bulanan', 'Nujuh Bulanan', 'Baby Shower', 'Gender Reveal Party', 'Doa Bersama', 'Ramah Tamah', 'Makan Bersama'],
    musik: ['aqiqah', 'ultah', 'rumah-baru', 'undangan-digital'],
    catatan: {
      ayah_nama: 'Nama calon Ayah.', ibu_nama: 'Nama calon Ibu.', ayah_ortu: 'Opsional, mis. Putra dari Bp. … & Ibu …', ibu_ortu: 'Opsional, mis. Putri dari Bp. … & Ibu …',
      usia_kandungan: 'Opsional, mis. 7 bulan.', perkiraan_lahir: 'Opsional: perkiraan lahir, mis. Insyaallah Maret 2028.',
      kehamilan: 'Opsional, mis. Kehamilan pertama.', panggilan_bayi: 'Opsional: panggilan si kecil, mis. Dedek Bayi / Baby A.',
      harapan: 'Opsional: doa / harapan orang tua untuk si kecil.', foto_berdua: 'Foto calon ayah & ibu (opsional, kosong = ilustrasi).',
      dress_code: 'Opsional, mis. Pastel / pink & biru.', narahubung: 'Opsional: kontak keluarga, mis. Rina · 0812-3456-7890.',
      acara1_judul: 'Acara utama, mis. Pengajian Tujuh Bulanan / Baby Shower.', acara2_judul: 'Acara kedua (opsional), mis. Siraman / Ramah Tamah. Kosongkan acara2_mulai bila tidak ada.',
      kutipan: 'Opsional: doa / ayat, mis. QS. Al-A\'raf: 189.', susunan_acara: 'Opsional: rangkaian acara, satu baris per acara: jam|acara (mis. 09.00|Pembacaan QS. Maryam).',
      jamuan: 'Opsional: hidangan, pisahkan dengan | (mis. Rujak Tujuh Buah|Bubur Merah Putih).', cerita: 'Opsional, satu baris per momen: bulan tahun|judul|cerita.',
      rekening: 'Opsional, tampil sebagai "Kado untuk Si Kecil". Satu baris per rekening: BANK|nomor|atas nama.',
    },
    contoh: {
      slug: 'tujuhbulan-fajar-nisa', template: 'AD068', status: 'draft', aktif_sampai: '2027-12-31',
      ayah_nama: 'Fajar Ramadhan', ayah_panggilan: 'Fajar', ibu_nama: 'Nisa Rahmawati', ibu_panggilan: 'Nisa',
      usia_kandungan: '7 bulan', perkiraan_lahir: 'Insyaallah Maret 2028', kehamilan: 'Kehamilan pertama',
      acara1_judul: 'Pengajian Tujuh Bulanan', acara1_mulai: '2027-12-19 09:00', acara1_tempat: 'Kediaman Bp. Fajar', acara1_alamat: 'Jl. Melati No. 8, Yogyakarta',
      musik: 'aqiqah', _no_pesanan: 'CONTOH-010', _catatan: 'Baris contoh — boleh dihapus',
    },
  },
};
const CATATAN_UMUM = {
  slug: 'Alamat link: huruf kecil, tanpa spasi, pakai tanda - (mis. dimas-dian). Harus unik di semua tab.',
  aktif_sampai: 'Tanggal terakhir link bisa dibuka. Format: 2027-05-14',
  rekening: 'Satu baris per rekening: BANK|nomor|atas nama (Alt+Enter untuk baris baru).',
  galeri: 'Beberapa foto dipisah koma / baris baru. Boleh link Google Drive.',
  zona_waktu: 'WIB / WITA / WIT. Kosong = WIB.',
};
const kolomTopik_ = (t) => t.kolom.concat(ADMIN);
const isTanggal_ = (k) => k === 'aktif_sampai' || k === 'anak_lahir' || /_(mulai|selesai)$/.test(k);

// isi tab "Pilihan" — boleh kamu tambah sendiri (mis. tema baru, musik baru). Kolom dicari dari judulnya.
function daftarPilihan_() {
  const p = { status: ['aktif', 'draft'], zona_waktu: ['WIB', 'WITA', 'WIT'], ya_tidak: ['ya', 'tidak'], paket: ['Dengan Foto', 'Tanpa Foto', 'DEMO'] };
  Object.keys(TOPIK).forEach((k) => {
    p['tema_' + k] = TEMA.filter((x) => x[3] === k).map(label_);
    p['judul_' + k] = TOPIK[k].judul;
    p['musik_' + k] = TOPIK[k].musik;
  });
  return p;
}
// kolom → [daftar di tab Pilihan, wajib dari daftar?, keterangan]  ({t} = kunci topik)
const DROPDOWN = {
  template: ['tema_{t}', true, 'Pilih tema (kode SKU sama dengan produk Shopee).'],
  status: ['status', true, 'aktif = link bisa dibuka · draft = disembunyikan.'],
  zona_waktu: ['zona_waktu', true, 'Zona waktu acara. Kosong = WIB.'],
  tanpa_foto: ['ya_tidak', true, 'ya = versi tanpa foto (ilustrasi).'],
  musik: ['musik_{t}', false, 'Pilih musik bawaan, atau tempel link Google Drive (akses: siapa saja yang memiliki link).'],
  akad_judul: ['judul_{t}', false, 'Pilih atau ketik judul acara sendiri.'], resepsi_judul: ['judul_{t}', false, 'Pilih atau ketik judul acara sendiri.'],
  acara1_judul: ['judul_{t}', false, 'Pilih atau ketik judul acara sendiri.'], acara2_judul: ['judul_{t}', false, 'Pilih atau ketik judul acara sendiri.'],
  _paket: ['paket', false, 'Catatan admin (tidak tampil di undangan).'],
};

/* ---------- jalankan dari editor ---------- */

/** Membuat tab data per topik (kolom + 1 contoh), tab Ucapan & Pilihan. Aman dijalankan ulang. */
function siapkanSheet() {
  const ss = SpreadsheetApp.getActive();
  ss.setSpreadsheetTimeZone('Asia/Jakarta');
  Object.keys(TOPIK).forEach((k) => {
    const t = TOPIK[k], kol = kolomTopik_(t);
    let sh = ss.getSheetByName(t.sheet);
    if (!sh) sh = ss.insertSheet(t.sheet);
    if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, kol.length).setValues([kol]).setFontWeight('bold').setBackground(t.warna);
      sh.setFrozenRows(1); sh.setFrozenColumns(1); sh.setTabColor(t.warna);
      kol.forEach((c, i) => { if (isTanggal_(c) || c === 'slug') sh.getRange(2, i + 1, 999, 1).setNumberFormat('@'); });
      sh.getRange(2, 1, 1, kol.length).setValues([kol.map((c) => t.contoh[c] || '')]);
      sh.getRange(1, kol.indexOf('_no_pesanan') + 1, 1, ADMIN.length).setBackground('#fde2e2');
    }
  });
  sheet_(SHEET_UCAPAN, ['waktu', 'slug', 'nama', 'kehadiran', 'jumlah', 'ucapan']).setFrozenRows(1);
  const awal = ss.getSheetByName('Sheet1') || ss.getSheetByName('Lembar1');
  if (awal && awal.getLastRow() === 0 && ss.getSheets().length > 2) ss.deleteSheet(awal);
  pasangPilihan();
  Logger.log('Sheet siap: %s, Ucapan, Pilihan.', Object.keys(TOPIK).map((k) => TOPIK[k].sheet).join(', '));
}

/**
 * Memasang dropdown & keterangan di setiap tab topik, membuat/menambah tab "Pilihan".
 * Aman dijalankan ulang: isian tab Pilihan yang kamu tambahkan sendiri tidak dihapus.
 */
function pasangPilihan() {
  const ss = SpreadsheetApp.getActive();
  // 1) tab Pilihan: satu kolom per daftar (dicari dari judulnya); nilai bawaan yang belum ada ditambahkan di bawahnya
  let pl = ss.getSheetByName(SHEET_PILIHAN);
  if (!pl) { pl = ss.insertSheet(SHEET_PILIHAN); pl.setTabColor('#b89150'); }
  const PIL = daftarPilihan_();
  let judulPl = pl.getLastColumn() ? pl.getRange(1, 1, 1, pl.getLastColumn()).getDisplayValues()[0].map((h) => String(h).trim()) : [];
  const kol = {};
  Object.keys(PIL).forEach((n) => {
    let c = judulPl.indexOf(n) + 1;
    if (!c) { c = judulPl.length + 1; judulPl.push(n); pl.getRange(1, c).setValue(n).setFontWeight('bold').setBackground('#f3ede3'); }
    const last = Math.max(pl.getLastRow(), 1);
    const ada = last > 1 ? pl.getRange(2, c, last - 1, 1).getDisplayValues().map((x) => x[0]).filter(String) : [];
    const kurang = PIL[n].filter((v) => ada.indexOf(v) < 0);
    if (kurang.length) pl.getRange(ada.length + 2, c, kurang.length, 1).setNumberFormat('@').setValues(kurang.map((v) => [v]));
    kol[n] = c;
  });
  pl.setFrozenRows(1);

  Object.keys(TOPIK).forEach((tk) => {
    const t = TOPIK[tk];
    const sh = ss.getSheetByName(t.sheet); if (!sh) return;
    // 2) kolom yang belum ada ditambahkan di kanan
    let head = sh.getRange(1, 1, 1, Math.max(sh.getLastColumn(), 1)).getDisplayValues()[0].map((h) => String(h).trim());
    const baru = kolomTopik_(t).filter((k) => head.indexOf(k) < 0);
    if (baru.length) { sh.getRange(1, head.length + 1, 1, baru.length).setValues([baru]).setFontWeight('bold').setBackground(t.warna); head = head.concat(baru); }
    const baris = Math.max(sh.getMaxRows() - 1, 1);
    // 3) template "AD011" / "23-lembah-wisteria" → "AD011 · Lembah Wisteria"; musik "/assets/music/cipaa.mp3" → "cipaa"
    const rapikan = (nama, fn) => { const i = head.indexOf(nama); if (i < 0 || sh.getLastRow() < 2) return;
      const rg = sh.getRange(2, i + 1, sh.getLastRow() - 1, 1);
      const lama = rg.getDisplayValues(), baru = lama.map(([v]) => [fn(v)]);
      if (baru.every((x, j) => x[0] === lama[j][0])) return;
      rg.clearDataValidations();   // dropdown lama bisa menolak label baru; dipasang lagi di langkah 4
      rg.setValues(baru); };
    rapikan('template', (v) => { const x = temaDari_(v); return x ? label_(x) : v; });
    rapikan('musik', (v) => String(v).replace(/^\/assets\/music\/([\w-]+)\.mp3$/i, '$1'));
    // 4) dropdown + keterangan kolom
    Object.keys(DROPDOWN).forEach((k) => {
      const i = head.indexOf(k); if (i < 0) return;
      const [daftar, wajib, ket] = DROPDOWN[k];
      const c = kol[daftar.replace('{t}', tk)]; if (!c) return;
      const rule = SpreadsheetApp.newDataValidation().requireValueInRange(pl.getRange(2, c, pl.getMaxRows() - 1, 1), true)
        .setAllowInvalid(!wajib).setHelpText(ket).build();
      sh.getRange(2, i + 1, baris, 1).setDataValidation(rule);
      sh.getRange(1, i + 1).setNote(ket);
    });
    const cat = Object.assign({}, CATATAN_UMUM, t.catatan);
    head.forEach((h, i) => {
      if (/_mulai$|_selesai$/.test(h) && !cat[h]) cat[h] = 'Format: 2027-02-14 08:00';
      if (cat[h]) sh.getRange(1, i + 1).setNote(cat[h]);
      if (isTanggal_(h) || h === 'slug') sh.getRange(2, i + 1, baris, 1).setNumberFormat('@');   // tetap teks biasa
    });
  });
  ss.setActiveSheet(ss.getSheetByName(SHEET_KLIEN));
  Logger.log('Dropdown terpasang. Daftar pilihan bisa ditambah di tab "%s".', SHEET_PILIHAN);
}

/**
 * Memindahkan baris Syukuran/Aqiqah yang masih ada di tab "Klien" (format lama: pria_* = Bapak/Ayah, akad_* = acara 1)
 * ke tab topiknya dengan nama kolom yang sesuai. Jalankan sekali setelah memperbarui skrip. Aman dijalankan ulang.
 */
function pindahkanKeTabTopik() {
  const sh = sheet_(SHEET_KLIEN);
  if (sh.getLastRow() < 2) return;
  const data = sh.getDataRange().getDisplayValues();
  const head = data[0].map((h) => String(h).trim());
  const pindah = {}, hapus = [];
  for (let r = 1; r < data.length; r++) {
    const o = {}; head.forEach((h, i) => { if (h) o[h] = data[r][i]; });
    const x = temaDari_(o.template); if (!x || x[3] === 'nikah') continue;
    (pindah[x[3]] = pindah[x[3]] || []).push(o); hapus.push(r + 1);
  }
  Object.keys(pindah).forEach((tk) => tulisBaris_(tk, pindah[tk]));
  hapus.reverse().forEach((r) => sh.deleteRow(r));
  pasangPilihan();
  Logger.log('Dipindahkan: %s', Object.keys(pindah).map((k) => k + ' ' + pindah[k].length).join(', ') || 'tidak ada');
}

/**
 * Mengisi baris demo katalog per SKU (ad001, ad002, ...) + ucapan contoh dari repo GitHub, ke tab topiknya masing-masing.
 * Hanya MENAMBAH slug yang belum ada di tab mana pun — baris demo yang sudah kamu ubah di Sheets tidak ditimpa.
 * Sumber: demo-data/sheet-demo.json (dibuat dengan node tools/sheet-demo.js).
 */
const SUMBER_DEMO = 'https://raw.githubusercontent.com/sellybintang/aksaradigitalco/main/demo-data/sheet-demo.json';
function imporDemo() {
  const src = JSON.parse(UrlFetchApp.fetch(SUMBER_DEMO).getContentText());
  const ada = semuaSlug_();
  const per = {};
  src.rows.filter((r) => ada.indexOf(String(r.slug).toLowerCase()) < 0).forEach((r) => {
    const x = temaDari_(r.template); const tk = x ? x[3] : 'nikah';
    (per[tk] = per[tk] || []).push(r);
  });
  let n = 0; Object.keys(per).forEach((tk) => { tulisBaris_(tk, per[tk]); n += per[tk].length; });
  // ucapan contoh: hanya untuk slug yang belum punya ucapan sama sekali
  const uc = sheet_(SHEET_UCAPAN, ['waktu', 'slug', 'nama', 'kehadiran', 'jumlah', 'ucapan']);
  const punya = uc.getLastRow() > 1 ? uc.getRange(2, 2, uc.getLastRow() - 1, 1).getValues().map((x) => String(x[0]).toLowerCase()) : [];
  const ucapan = src.wishes.filter((w) => punya.indexOf(w.slug) < 0).reverse()
    .map((w) => [new Date(), w.slug, w.nama, w.kehadiran, w.jumlah, w.ucapan]);
  if (ucapan.length) uc.getRange(uc.getLastRow() + 1, 1, ucapan.length, 6).setValues(ucapan);
  pasangPilihan();
  Logger.log('Demo: %s baris ditambahkan, %s sudah ada. Ucapan contoh: %s.', n, src.rows.length - n, ucapan.length);
}

/** Cek data yang akan diterima website untuk satu slug (lihat hasilnya di Log eksekusi). */
function tesKlien() {
  Logger.log(JSON.stringify(getKlien_('raka-nadia'), null, 2));
}

/* ---------- web app ---------- */

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'get') return json_(getKlien_(String(p.slug || '').toLowerCase().trim()));
  return json_({ ok: false, error: 'unknown_action' });
}

function doPost(e) {
  let body;
  try { body = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_json' }); }
  if (body.action !== 'rsvp') return json_({ ok: false, error: 'unknown_action' });

  const slug = String(body.slug || '').toLowerCase().trim();
  const klien = findKlien_(slug);
  if (!klien || isExpired_(klien) || klien.status === 'draft') return json_({ ok: false, error: 'notfound' });

  const clean = (s, n) => String(s || '').replace(/[\r\n]+/g, ' ').trim().slice(0, n);
  const nama = clean(body.nama, 60);
  if (!nama) return json_({ ok: false, error: 'nama_kosong' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sheet_(SHEET_UCAPAN, ['waktu', 'slug', 'nama', 'kehadiran', 'jumlah', 'ucapan'])
      .appendRow([new Date(), slug, nama, clean(body.kehadiran, 20), clean(body.jumlah, 3), clean(body.ucapan, 500)]);
  } finally { lock.releaseLock(); }
  return json_({ ok: true });
}

/* ---------- internal ---------- */
function getKlien_(slug) {
  const k = findKlien_(slug);
  if (!k || k.status === 'draft') return { ok: false, error: 'notfound' };
  if (isExpired_(k)) return { ok: false, error: 'expired' };
  // Hanya data milik slug ini yang dikirim, tanpa kolom "_" — data klien lain & catatan admin tidak terbuka.
  const data = {};
  Object.keys(k).forEach((key) => { if (key && key.charAt(0) !== '_') data[key] = k[key]; });
  return { ok: true, data: data, wishes: getUcapan_(slug) };
}

/** Cari slug di semua tab topik; hasilnya sudah diterjemahkan ke nama kolom yang dibaca website. */
function findKlien_(slug) {
  if (!slug) return null;
  const ss = SpreadsheetApp.getActive();
  const tz = ss.getSpreadsheetTimeZone();
  const keys = Object.keys(TOPIK);
  for (let n = 0; n < keys.length; n++) {
    const t = TOPIK[keys[n]], sh = ss.getSheetByName(t.sheet);
    if (!sh || sh.getLastRow() < 2) continue;
    const range = sh.getDataRange();
    const raw = range.getValues();
    const shown = range.getDisplayValues();
    const head = shown[0].map((h) => String(h).trim());
    const iSlug = head.indexOf('slug');
    if (iSlug < 0) continue;
    for (let r = 1; r < raw.length; r++) {
      if (String(shown[r][iSlug]).toLowerCase().trim() !== slug) continue;
      const o = {};
      head.forEach((h, i) => {
        if (!h) return;
        const v = raw[r][i];
        // Tanggal yang sudah diubah Sheets menjadi format tanggal → kembalikan ke pola 2027-02-14 08:00
        let isi = shown[r][i];
        if (v instanceof Date) isi = Utilities.formatDate(v, tz, (v.getHours() || v.getMinutes()) ? 'yyyy-MM-dd HH:mm' : 'yyyy-MM-dd');
        [].concat(t.peta[h] || h).forEach((tujuan) => { if (!o[tujuan] || isi) o[tujuan] = isi; });
      });
      o.status = String(o.status || 'aktif').toLowerCase().trim();
      return o;
    }
  }
  return null;
}

/** Menulis baris berformat website (pria_*, akad_* …) ke tab topik, nama kolom diterjemahkan lewat peta. */
function tulisBaris_(tk, rows) {
  if (!rows.length) return;
  const t = TOPIK[tk], sh = sheet_(t.sheet);
  let head = sh.getLastColumn() ? sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0].map((h) => String(h).trim()) : [];
  const baru = kolomTopik_(t).filter((k) => head.indexOf(k) < 0);
  if (baru.length) { sh.getRange(1, head.length + 1, 1, baru.length).setValues([baru]).setFontWeight('bold').setBackground(t.warna); head = head.concat(baru); }
  const balik = {};   // kolom website → kolom tab (yang pertama di peta)
  Object.keys(t.peta).forEach((k) => [].concat(t.peta[k]).forEach((w) => { if (!balik[w]) balik[w] = k; }));
  const isi = (r, h) => {
    const sumber = Object.keys(balik).filter((w) => balik[w] === h);
    let v = sumber.length ? sumber.map((w) => r[w]).find((x) => x != null && x !== '') : r[h];
    v = v == null ? '' : String(v);
    if (h === 'template') { const x = temaDari_(v); return x ? label_(x) : v; }   // "AD025" → "AD025 · Bulan Bintang"
    if (h === 'musik') return v.replace(/^\/assets\/music\/([\w-]+)\.mp3$/i, '$1');
    return v;
  };
  const rg = sh.getRange(sh.getLastRow() + 1, 1, rows.length, head.length);
  rg.setNumberFormat('@');   // semua teks biasa: tanggal, nomor rekening, dll. tidak diubah otomatis
  rg.clearDataValidations();  // dropdown wajib dipasang lagi oleh pasangPilihan()
  rg.setValues(rows.map((r) => head.map((h) => isi(r, h))));
}

function semuaSlug_() {
  const ss = SpreadsheetApp.getActive(), out = [];
  Object.keys(TOPIK).forEach((k) => {
    const sh = ss.getSheetByName(TOPIK[k].sheet); if (!sh || sh.getLastRow() < 2) return;
    const head = sh.getRange(1, 1, 1, sh.getLastColumn()).getDisplayValues()[0].map((h) => String(h).trim());
    const i = head.indexOf('slug'); if (i < 0) return;
    sh.getRange(2, i + 1, sh.getLastRow() - 1, 1).getDisplayValues().forEach((x) => out.push(String(x[0]).toLowerCase().trim()));
  });
  return out;
}

function isExpired_(k) {
  if (!k.aktif_sampai) return false;
  const d = new Date(String(k.aktif_sampai).replace(' ', 'T'));
  return !isNaN(d) && Date.now() > d.getTime() + 86400000;
}

function getUcapan_(slug) {
  const sh = SpreadsheetApp.getActive().getSheetByName(SHEET_UCAPAN);
  if (!sh || sh.getLastRow() < 2) return [];
  const rows = sh.getRange(2, 1, sh.getLastRow() - 1, 6).getValues();
  const out = [];
  for (let i = rows.length - 1; i >= 0 && out.length < MAX_UCAPAN; i--) {
    const r = rows[i];
    if (String(r[1]).toLowerCase() === slug && r[5]) out.push({ nama: r[2], kehadiran: r[3], ucapan: r[5] });
  }
  return out; // jumlah tamu tidak dikirim ke publik
}

function sheet_(name, header) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); if (header) sh.appendRow(header); }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
