// Foto produk Shopee untuk Paket QR Usaha (1080x1080). Jalankan dulu: node tools/toko.js --foto
//   node tools/foto-paket-qr.js [nomor]   -> output/produk/paket-qr/<n>.png
const { spawn, execFile } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), HASIL = path.join(ROOT, 'output', 'produk', 'paket-qr'), PORT = 5198;
const CHROME = [process.env.BROWSER, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/usr/bin/google-chrome'].find((p) => p && fs.existsSync(p));
const foto = (n) => new Promise((ok, gagal) => {
  const profil = fs.mkdtempSync(path.join(os.tmpdir(), 'foto-'));
  execFile(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profil}`, '--window-size=1080,1080', '--virtual-time-budget=9000', `--screenshot=${path.join(HASIL, n + '.png')}`, `http://localhost:${PORT}/tools/foto-paket-qr.html?n=${n}`], { timeout: 60000 }, (e) => {
    fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    e ? gagal(e) : (console.log('✓ foto', n), ok());
  });
});
(async () => {
  fs.mkdirSync(HASIL, { recursive: true });
  const server = spawn(process.execPath, [path.join(__dirname, 'dev-server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => server.stdout.once('data', r));
  try {
    const antre = process.argv[2] ? [process.argv[2]] : [1, 2, 3, 4, 5, 6];
    await Promise.all([0, 1, 2].map(async () => { while (antre.length) await foto(antre.shift()); }));
  } finally { server.kill(); }
})().catch((e) => { console.error(e.message); process.exitCode = 1; });
