// Membuat halaman toko + stand QR siap cetak dari toko/src/<slug>.json
//   node tools/toko.js                 (semua toko, halaman saja)
//   node tools/toko.js kopi-teras      (satu toko, halaman + stand QR)
//   node tools/toko.js --stand         (semua toko, halaman + stand QR)
//   node tools/toko.js --foto          (gambar stand untuk foto produk: QR contoh, tanpa alamat web)
// Hasil: toko/<slug>/index.html  dan  output/stand-qr/<slug>.pdf / .png
// Alamat situs di QR: ubah SITUS di bawah, atau SITUS=https://domainku.com node tools/toko.js
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');
const qrcode = require('./vendor/qrcode-generator.js');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'toko', 'src');
const FOTO = process.argv.includes('--foto');
const HASIL = path.join(ROOT, 'output', 'stand-qr', FOTO ? 'foto' : '');
const SITUS = (process.env.SITUS || 'https://aksaradigitalco.pages.dev').replace(/\/+$/, '');
const HARI = ['senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu', 'minggu'];
const FONT = { blirik: 'Gabarito:wght@700;800', kotak: 'Baloo+2:wght@700;800', pangkas: 'Big+Shoulders+Display:wght@800;900' };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
const fontLink = (gaya) => `<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=${FONT[gaya]}&family=Figtree:wght@400;600;700&display=swap">`;

// Data salah lebih baik berhenti di sini daripada tercetak di stand.
function periksa(slug, t) {
  const salah = [];
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) salah.push('nama file hanya boleh huruf kecil, angka, dan tanda hubung');
  for (const k of ['nama', 'jenis', 'sapaan', 'alamat', 'zona', 'daftar', 'aksi', 'tanya', 'ajakan']) if (!t[k]) salah.push(`"${k}" kosong`);
  if (!FONT[t.gaya]) salah.push(`"gaya" harus salah satu dari: ${Object.keys(FONT).join(', ')}`);
  if (!t.contoh && !/^62\d{8,13}$/.test(t.wa || '')) salah.push('"wa" harus diawali 62 tanpa spasi atau tanda +, contoh 6281234567890');
  for (const k of ['maps', 'instagram', 'ulasan']) if (t[k] && !/^https:\/\//.test(t[k])) salah.push(`"${k}" harus link lengkap diawali https://`);
  for (const h of HARI) if (!/^((?:[01]\d|2[0-3])\.[0-5]\d-(?:[01]\d|2[0-3])\.[0-5]\d|tutup)$/.test((t.jam || {})[h] || '')) salah.push(`jam ${h} harus seperti "08.00-21.00" atau "tutup"`);
  if (!Array.isArray(t.kategori) || !t.kategori.length) salah.push('"kategori" kosong');
  for (const k of t.kategori || []) for (const b of k.isi || []) if (!b.nama || !Number.isInteger(b.harga) || b.harga < 0) salah.push(`harga "${b.nama || '?'}" harus angka bulat tanpa titik`);
  const y = t.bayar;
  if (y) {
    if (!y.tempat && !y.qris && !(y.rekening || []).length) salah.push('"bayar" harus berisi "tempat", "qris", atau "rekening"');
    if (y.qris) {
      if (!/^[\w-]+\.(png|jpe?g|webp|svg)$/i.test(y.qris.gambar || '')) salah.push('"qris.gambar" harus nama file gambar, contoh "nama-toko-qris.png"');
      else if (!fs.existsSync(path.join(SRC, y.qris.gambar))) salah.push(`gambar QRIS toko/src/${y.qris.gambar} tidak ditemukan`);
      if (!y.qris.nama) salah.push('"qris.nama" (nama penerima yang muncul saat QRIS dipindai) kosong');
    }
    for (const r of y.rekening || []) if (!r.bank || !r.nama || !/^\d{6,20}$/.test(r.nomor || '')) salah.push(`rekening "${r.bank || '?'}" harus punya bank, nama pemilik, dan nomor berupa angka tanpa spasi`);
  }
  if (salah.length) throw new Error(`${slug}.json:\n  - ` + salah.join('\n  - '));
}

const qrisFile = (t) => 'qris' + path.extname(t.bayar.qris.gambar).toLowerCase();
function bayar(t) {
  const y = t.bayar;
  if (!y) return '';
  const pilihan = [];
  if (y.tempat) pilihan.push([y.tempat, '']);
  if (y.qris) pilihan.push(['QRIS', `<img src="${qrisFile(t)}" alt="Kode QRIS ${esc(y.qris.nama)}" width="260" loading="lazy">
<p>Simpan gambar ini, lalu buka dari galeri di aplikasi bank atau e-wallet. Pastikan penerimanya <b>${esc(y.qris.nama)}</b>.</p>
<a class="simpan" href="${qrisFile(t)}" download="${esc('QRIS ' + y.qris.nama + path.extname(qrisFile(t)))}">Simpan gambar QRIS</a>`]);
  if ((y.rekening || []).length) pilihan.push(['Transfer bank', y.rekening.map((r) => `<div class="rek"><p>${esc(r.bank)}<br><b>${esc(r.nomor)}</b><br>a.n. ${esc(r.nama)}</p><button type="button" data-salin="${esc(r.nomor)}" aria-label="Salin nomor rekening ${esc(r.bank)}">Salin</button></div>`).join('')]);
  return `<fieldset class="bayar"><legend>Cara bayar</legend>
${pilihan.map(([l, isi], n) => `<label class="cara"><input type="radio" name="bayar" value="${esc(l)}"${isi && !y.catatan ? ' data-bukti' : ''}${n ? '' : ' checked'}>${esc(l)}</label>${isi ? `<div class="rinci">${isi}<p class="ket">${esc(y.catatan || 'Kirim bukti bayar di chat WhatsApp setelah pesanan terkirim.')}</p></div>` : ''}`).join('\n')}
</fieldset>
`;
}

function halaman(t) {
  let i = 0;
  const id = (n) => 'k' + n;
  const baris = (b) => {
    const teks = `<div><h3>${esc(b.nama)}</h3>${b.ket ? `<p class="ket">${esc(b.ket)}</p>` : ''}<p class="harga">${rp(b.harga)}${b.satuan ? ` <small>per ${esc(b.satuan)}</small>` : ''}</p></div>`;
    const n = i++;
    if (b.habis) return `<li class="habis">${teks}<span>Habis</span></li>`;
    return `<li data-i="${n}">${teks}<div class="atur"><button type="button" data-ubah="-1" aria-label="Kurangi ${esc(b.nama)}">−</button><output aria-live="polite"></output><button type="button" data-ubah="1" aria-label="Tambah ${esc(b.nama)}">+</button></div></li>`;
  };
  const tautan = [['maps', 'Petunjuk arah'], ['instagram', 'Instagram'], ['ulasan', 'Tulis ulasan']].filter(([k]) => t[k])
    .map(([k, l]) => `<a href="${esc(t[k])}" target="_blank" rel="noopener">${l}</a>`).join('');
  const data = JSON.stringify({ nama: t.nama, wa: t.wa, zona: t.zona, jam: t.jam, aksi: t.aksi, tanya: t.tanya, kategori: t.kategori }).replace(/</g, '\\u003c');
  return `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(t.nama)}: ${esc(t.daftar)} &amp; jam buka</title>
<meta name="description" content="${esc(t.jenis)}. ${esc(t.alamat)}">
<meta property="og:title" content="${esc(t.nama)}">
<meta property="og:description" content="${esc(t.jenis)}. ${esc(t.alamat)}">
${t.contoh ? '<meta name="robots" content="noindex">\n' : ''}${fontLink(t.gaya)}
<link rel="stylesheet" href="../gaya.css">
</head>
<body class="g-${t.gaya}">
${t.contoh ? '<p class="contoh">Halaman contoh. Toko dan harganya bukan sungguhan.</p>\n' : ''}<header class="kepala"><div class="lebar"><div class="papan">
<p class="jenis">${esc(t.jenis)}</p>
<h1>${esc(t.nama)}</h1>
<p class="sapaan">${esc(t.sapaan)}</p>
<p id="status">Lihat jam buka di bawah</p>
</div></div></header>
${tautan ? `<nav class="tautan lebar" aria-label="Tautan toko">${tautan}</nav>` : ''}
<nav class="pilah" aria-label="${esc(t.daftar)}"><div class="lebar">${t.kategori.map((k, n) => `<a href="#${id(n)}">${esc(k.nama)}</a>`).join('')}</div></nav>
<main class="isi lebar">
${t.kategori.map((k, n) => `<section id="${id(n)}"><h2>${esc(k.nama)}</h2><ul>${k.isi.map(baris).join('')}</ul></section>`).join('\n')}
</main>
<footer class="info lebar">
<h2>Jam buka</h2>
<p>${esc(t.alamat)}</p>
<table class="jam"><tbody>${HARI.map((h) => `<tr data-hari="${h}"><th scope="row">${h}</th><td>${esc(t.jam[h].replace('-', ' – '))}</td></tr>`).join('')}</tbody></table>
</footer>
<button id="bar" type="button" hidden><span id="bar-isi"></span><span>${esc(t.aksi)}</span><span id="bar-total"></span></button>
<dialog id="ringkas" aria-labelledby="ringkas-judul">
<h2 id="ringkas-judul">${esc(t.aksi)}</h2>
<ul id="ringkas-isi"></ul>
<p class="jumlah"><span>Perkiraan total</span><span id="ringkas-total"></span></p>
<form id="kirim">
<label>Nama<input name="nama" autocomplete="name" maxlength="60" required></label>
<label>${esc(t.tanya)}<input name="tanya" maxlength="160" required></label>
<label>Catatan (boleh kosong)<textarea name="catatan" rows="2" maxlength="300"></textarea></label>
${bayar(t)}<div class="tombol"><button type="button" id="batal">Kembali</button><button type="submit">Kirim lewat WhatsApp</button></div>
</form>
</dialog>
<script type="application/json" id="data-toko">${data}</script>
<script src="../toko.js"></script>
</body>
</html>
`;
}

// Stand A6 (105x148 mm) + bleed 3 mm tiap sisi = 111x154 mm.
function stand(t, alamat) {
  const qr = qrcode(0, 'Q'); // koreksi galat 25%: tetap terbaca walau tergores
  qr.addData(FOTO ? 'Contoh stand QR. Ini bukan QR toko sungguhan.' : alamat); qr.make();
  const n = qr.getModuleCount();
  let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  const svg = `<svg viewBox="0 0 ${n + 8} ${n + 8}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path d="${d}"/></svg>`;
  const ukuran = t.nama.length > 16 ? 8.5 : t.nama.length > 11 ? 10.5 : 13;
  return `<!doctype html><html lang="id"><head><meta charset="utf-8">${fontLink(t.gaya)}<link rel="stylesheet" href="${pathToFileURL(path.join(ROOT, 'toko', 'gaya.css'))}"><style>
@page { size: 111mm 154mm; margin: 0; }
html, body { width: 111mm; height: 154mm; overflow: hidden; }
body { print-color-adjust: exact; -webkit-print-color-adjust: exact; }
.kepala { width: 111mm; height: 154mm; padding: 13mm 11mm 10mm; border: 0 !important; display: flex; flex-direction: column; align-items: center; text-align: center; }
.g-pangkas .kepala { padding-top: 17mm; } .g-pangkas .kepala::before { height: 11mm; }
.kepala .papan { margin: 0; width: 100%; padding: 3.5mm; border-radius: 4mm; } .g-pangkas .papan { padding-block: 1mm; }
h1, .g-pangkas h1 { font-size: ${ukuran}mm; line-height: 1; margin: 0; } .g-pangkas h1 { font-size: ${ukuran * 1.35}mm; }
.qr { flex: 1; min-height: 0; display: flex; align-items: center; } .qr svg { display: block; width: 72mm; height: 72mm; border-radius: 3mm; }
.ajak { font: 700 5.4mm/1.2 'Figtree', sans-serif; text-wrap: balance; } .url { font: 400 2.9mm/1.3 'Figtree', sans-serif; margin-top: 1.6mm; overflow-wrap: anywhere; }
</style></head><body class="g-${t.gaya}"><div class="kepala"><div class="papan"><h1>${esc(t.nama)}</h1></div><div class="qr">${svg}</div><div class="papan"><p class="ajak">${esc(t.ajakan)}</p>${FOTO ? '' : `<p class="url">${esc(alamat.replace(/^https:\/\//, ''))}</p>`}</div></div></body></html>`;
}

const CHROME = [process.env.BROWSER, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => p && fs.existsSync(p));
function cetak(slug, html) {
  if (!CHROME) throw new Error('Chrome/Edge tidak ditemukan, stand QR tidak bisa dibuat.');
  fs.mkdirSync(HASIL, { recursive: true });
  const kerja = fs.mkdtempSync(path.join(os.tmpdir(), 'stand-'));
  const file = path.join(kerja, 'stand.html');
  fs.writeFileSync(file, html);
  const jalan = (...a) => execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${path.join(kerja, 'profil')}`, '--virtual-time-budget=8000', ...a, pathToFileURL(file).href], { stdio: 'ignore', timeout: 60000 });
  try {
    jalan('--no-pdf-header-footer', `--print-to-pdf=${path.join(HASIL, slug + '.pdf')}`);
    // 420x582 px CSS x 3.125 = 300 dpi
    jalan('--window-size=420,582', '--force-device-scale-factor=3.125', `--screenshot=${path.join(HASIL, slug + '.png')}`);
  } finally { fs.rmSync(kerja, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); }
}

const minta = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const buatStand = minta.length > 0 || process.argv.includes('--stand') || FOTO;
const semua = fs.readdirSync(SRC).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
let gagal = 0;
for (const slug of minta.length ? minta : semua) {
  try {
    const t = JSON.parse(fs.readFileSync(path.join(SRC, slug + '.json'), 'utf8'));
    periksa(slug, t);
    const alamat = `${SITUS}/toko/${slug}/`;
    fs.mkdirSync(path.join(ROOT, 'toko', slug), { recursive: true });
    fs.writeFileSync(path.join(ROOT, 'toko', slug, 'index.html'), halaman(t));
    if (t.bayar && t.bayar.qris) fs.copyFileSync(path.join(SRC, t.bayar.qris.gambar), path.join(ROOT, 'toko', slug, qrisFile(t)));
    if (buatStand) cetak(slug, stand(t, alamat));
    console.log(`✓ ${slug}  ${alamat}${buatStand ? '  + stand QR' : ''}`);
  } catch (e) { gagal++; console.error('✗ ' + e.message); }
}
process.exit(gagal ? 1 : 0);
