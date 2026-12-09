# 39 — Domba Kecil (Aqiqah & Kelahiran)

**Konsep:** ceria & menggemaskan ala buku cerita pedesaan. Domba-domba kecil berbulu awan di bukit hijau,
pagar & gerbang kayu, matahari tersenyum dan awan putih. Palet hijau daun, kuning mentega, krem & cokelat hangat,
huruf bulat yang ramah. Semua ilustrasi orisinal (SVG/CSS), tanpa gambar luar.
**SKU:** AD027 · **Demo:** `/demo-domba-kecil?to=Nama+Tamu`
**Paling cocok untuk:** tasyakuran aqiqah, syukuran kelahiran, selamatan bayi (putra maupun putri).

## Alur
| Halaman | Isi |
|---|---|
| Sampul | Label "Undangan Tasyakuran Aqiqah", **nama si kecil** besar, "Putra/Putri dari Bapak … & Ibu …", padang rumput dengan matahari (berisi `foto_sampul` bila ada), gerbang pagar kayu "Ahlan wa Sahlan", dua domba di bukit, **papan kayu bertuliskan nama tamu** (`?to=`, kosong → "Bapak/Ibu/Saudara/i"), tanggal acara, tombol **Buka Undangan** |
| Buka | Seekor domba kecil melompat-lompat dari kiri menuju gerbang, gerbang kayu berayun terbuka, domba masuk, lalu kamera menembus gerbang ke halaman 1 |
| 1. Si Kecil | Bismillah, salam, kalimat undangan, kartu **"Alhamdulillah, telah lahir"**: foto (`anak_foto` / `foto_sampul`, tanpa foto → ilustrasi domba), nama, panggilan, tanggal & jam lahir, keterangan (chip), arti nama |
| 2. Ayah & Bunda | "Putra/Putri dari" + kartu Ayah & Ibu (inisial bila tanpa foto), foto keluarga opsional |
| 3. Doa | Doa untuk si kecil dalam kartu awan (tampil bila kolom `kutipan` diisi) |
| 4. Acara | Kartu dengan papan kayu, tanggal dalam lingkaran kuning, jam, tempat, tombol Denah Lokasi & Simpan Tanggal, hitung mundur |
| Jamuan | Daftar sajian di atas taplak piknik kotak-kotak (bila kolom `jamuan` diisi) |
| Cerita · Galeri | Opsional |
| RSVP | Konfirmasi kehadiran + Doa & Ucapan |
| Kado untuk Si Kecil | Rekening (tombol Salin) & alamat kirim kado — hanya tampil bila `rekening` / `alamat_kado` diisi |
| Doa Tamu | Daftar ucapan |
| Penutup | Bukit, pagar & domba, kalimat penutup, salam, nama orang tua & si kecil |

Menu bawah: **Si Kecil · Acara · RSVP · Hadiah · Doa · Musik** (tombol min. 56×50 px), langsung tampil di halaman pertama.

## Kolom Sheets
| Kolom | Isi |
|---|---|
| `template` | `AD027` |
| `anak_nama` | Nama lengkap si kecil |
| `anak_panggilan` | Nama panggilan (dipakai di kalender & penutup) |
| `anak_lahir` | Tanggal lahir, mis. `2027-01-10 04:30` (jam boleh dikosongkan) |
| `anak_keterangan` | Mis. `Putra pertama · 3,2 kg · 49 cm` (kata "Putra/Putri" menentukan "Putra dari / Putri dari") |
| `anak_arti` | Arti nama |
| `anak_foto` | Foto bayi (opsional; kosong → `foto_sampul` → ilustrasi domba) |
| `pria_*` / `wanita_*` | Ayah / Ibu (boleh kosong) |
| `foto_sampul` | Foto bayi di matahari sampul (opsional) · `foto_berdua` = foto keluarga (opsional) |
| `akad_*` | Acara utama (judul kosong → "Tasyakuran Aqiqah") |
| `resepsi_*` | Acara kedua opsional (judul "Resepsi" → "Ramah Tamah") |
| `kutipan` / `kutipan_sumber` | Doa untuk anak, mis. QS. Al-Furqan: 74 |
| `jamuan` | Daftar hidangan, dipisah garis tegak |
| `cerita`, `galeri` | Opsional |
| `rekening`, `alamat_kado` | Opsional → bagian "Kado untuk Si Kecil" |

## Aset
- Domba, awan, bunga, matahari, bukit, pagar & gerbang kayu digambar langsung dengan SVG/CSS di `theme.js` / `theme.css`
  (simbol `#dk-lamb`, `#dk-cloud`, `#dk-flower` dipakai ulang lewat `<use>`). Tidak ada file gambar tambahan.
- Musik bawaan: `assets/music/aqiqah.mp3` (bisa diganti di `meta.json`).

**Warna:** krem `#fffaf0`, hijau daun `#6db34f` / `#4f9a3a`, hijau tua `#2f6a22`, padang `#7cc25e`, kuning mentega `#f9d65c`, kayu `#c98d55`, cokelat `#7a5232`
**Font:** Fredoka (judul & nama), Nunito (teks), Amiri (Bismillah)
