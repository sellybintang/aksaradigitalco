# 58 — Khitbah (Lamaran islami)

**Konsep:** khitbah yang tenang & bermartabat. Sampul berupa **jendela lengkung runcing** (pointed arch) berwarna gading
yang dibingkai **dinding ubin geometris bintang delapan** hijau zamrud-teal bergaris emas, dengan **tiga lentera gantung**
berpendar dari puncak lengkung, bintang kunci di puncak, bulan sabit, dan pita **sulur arabesk** emas. Tema ini
sengaja islami: "Bismillahirrahmanirrahim" kecil di sampul, salam pembuka, dan penutup "Jazakumullahu khairan"
(tanpa teks Arab tiruan, seluruhnya transliterasi Latin).
**SKU:** AD046 · **Demo:** `/demo-khitbah?to=Nama+Tamu` · contoh link klien: `/lamaran-faiz-hana`
**Paling cocok untuk:** khitbah / lamaran / tukar cincin keluarga muslim.
**Beda dari AD028 Mihrab Emas & AD032 Kubah Biru:** sampul terang (jendela gading memenuhi layar, ubin hanya di dinding
sekeliling) — bukan pintu kecil di latar gelap atau kubah; acara memakai kartu berkepala ubin + pita sulur (bukan kartu
lengkung); hitung mundur dalam medali bintang delapan.

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Dinding ubin bintang delapan teal; jendela lengkung runcing gading bergaris emas ganda + bintang kunci; 3 lentera berayun pelan; "Bismillahirrahmanirrahim", "Walimatul Khitbah", nama berdua (Amiri), bulan sabit, hari & tanggal, kartu **Kepada Yth.** (`?to=`), tombol **Buka Undangan** |
| Buka | Isi sampul memudar & **dua daun pintu lengkung** berkisi bintang (gagang cincin emas) menutup jendela → **lentera turun** & **menyala satu per satu** (kiri, tengah, kanan) → **pintu terbuka** ke dua sisi (3D), di baliknya cahaya gading-emas bersinar dengan **nama berdua** bercahaya → cahaya memenuhi layar → undangan (±4,3 dtk) |
| Pembuka | Pita sulur; foto (`foto_sampul`, cadangan `foto_berdua`) dalam bingkai lengkung runcing bergaris emas + medali bintang delapan bulan sabit, nama berdua, "Mengikat niat baik dalam ridha-Nya", tanggal |
| Kutipan | Teal berubin; `foto_berdua` dalam bingkai bulat emas (atau bulan sabit) + kutipan — **hanya bila `kutipan` diisi** |
| Kedua Calon | "Bismillahirrahmanirrahim", salam, "Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan acara khitbah (lamaran) putra-putri kami", **Calon Pria / Calon Wanita** dalam bingkai lengkung runcing (foto atau inisial emas di atas ubin teal), medali "&" bintang delapan |
| Hitung Mundur | Teal: dua lentera gantung, tanggal besar, hari/jam/menit/detik dalam **medali bintang delapan**, "Mohon doa restu…", Simpan ke Kalender |
| Rangkaian Acara | Kartu gading dengan kepala ubin teal (nomor I/II dalam bintang delapan) + pita sulur, tanggal, jam + zona, tempat & alamat, **Lihat Lokasi** & **Simpan Tanggal**. Acara 2 kosong → kartunya hilang dengan rapi |
| Kisah · Galeri | Opsional (`cerita` dengan penanda bintang delapan; `galeri` dengan foto pertama berbingkai lengkung runcing, disembunyikan bila `tanpa_foto` = ya) |
| RSVP | Kartu form berkepala pita sulur (nama tamu terisi otomatis) |
| Tanda Kasih | Kartu rekening teal berubin + bulan sabit + tombol Salin, alamat kado — **hanya bila `rekening` / `alamat_kado` diisi** |
| Ucapan & Doa | Teal, inisial dalam bintang delapan emas |
| Penutup | Tiga lentera gantung, **"Jazakumullahu Khairan"**, salam penutup, nama berdua, Keluarga Besar, kredit foto |

Menu bawah: **Kedua Calon · Acara · Galeri · RSVP · Tanda Kasih · Ucapan · Musik** (label dari `meta.json` → `menu`).
Judul tab: **Lamaran · Faiz & Hana** (`meta.acara` + `meta.pasangan`).

## Kolom Sheets
`template` = `AD046`
| Kolom | Isi |
|---|---|
| `pria_nama` / `pria_panggilan` / `pria_ortu` / `pria_ig` / `pria_foto` | Calon pria (foto opsional → inisial emas) |
| `wanita_*` | Calon wanita (sama seperti di atas) |
| `akad_*` | Acara 1 — judul kosong → **"Khitbah"** (mis. isi `Khitbah & Tukar Cincin`) |
| `resepsi_*` | Acara 2, opsional — judul bawaan → **"Ramah Tamah"**; kosongkan `resepsi_mulai` untuk menyembunyikan |
| `foto_sampul` | Foto halaman pembuka (opsional; sampul selalu ilustrasi jendela lengkung) |
| `foto_berdua` | Foto di halaman kutipan (opsional) |
| `kutipan`, `kutipan_sumber` | Opsional, halaman kutipan hanya tampil bila diisi |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional, `Bank\|Nomor\|Atas Nama` per baris → bagian **Tanda Kasih** |

## Tanpa foto
Bingkai lengkung pembuka berisi **monogram inisial berdua** (mis. F & H) dengan bulan sabit di atas ubin bintang delapan
teal bertuliskan "Khitbah"; foto calon diganti huruf awal emas di bingkai lengkung berubin. Sampul & penutup memang selalu ilustrasi.

## Aset & gaya
Lengkung runcing (dua busur r=60 di kotak 100×64), lentera, bulan sabit, bintang delapan (`star8()`), pintu, ubin & sulur
dibuat orisinal dengan SVG/CSS di `theme.js` / `theme.css`. Bentuk lengkung dipakai sebagai CSS `mask` (variabel
`--kh-arch`, `--kh-arch-l`, `--kh-arch-r`) dengan satuan `cqw`, jadi induknya memakai `container-type: inline-size`.
Ubin bintang delapan = data-URI SVG (`--kh-tile-gold`, `--kh-tile-dim`, `--kh-tile-teal`), sulur = `--kh-vine`.
Animasi dimatikan bila `prefers-reduced-motion`. Musik bawaan: `assets/music/default-wedding.mp3`.

**Warna:** teal zamrud `#0f4f4b` / `#0a3936` / `#062624`, gading `#faf6ec` / `#fffdf7`, sage `#ecf1eb`, emas lembut `#c4a25c` / `#8f6f32` / `#e6d29c`
**Font:** Amiri (judul, nama, angka), Manrope (teks & label)
