// Halaman toko: status buka/tutup, pilihan pesanan, dan pengiriman lewat WhatsApp.
(function () {
  const T = JSON.parse(document.getElementById('data-toko').textContent);
  const $ = (s) => document.querySelector(s);
  const rp = (n) => 'Rp' + n.toLocaleString('id-ID');
  const HARI = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];

  // ---- Buka atau tutup, dihitung di zona waktu toko (bukan zona HP pengunjung) ----
  const rentang = (teks) => {
    const m = /^(\d\d)\.(\d\d)-(\d\d)\.(\d\d)$/.exec(teks || '');
    if (!m) return null;
    const buka = +m[1] * 60 + +m[2];
    let tutup = +m[3] * 60 + +m[4];
    if (tutup <= buka) tutup += 1440; // lewat tengah malam
    return { buka, tutup, teks };
  };
  function status(kini) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: T.zona, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(kini).map((x) => [x.type, x.value]));
    const h = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
    const menit = +p.hour * 60 + +p.minute;
    const kemarin = rentang(T.jam[HARI[(h + 6) % 7]]);
    if (kemarin && menit + 1440 < kemarin.tutup) return { h, buka: true, teks: 'Buka sampai ' + kemarin.teks.slice(6) };
    const ini = rentang(T.jam[HARI[h]]);
    if (ini && menit >= ini.buka && menit < ini.tutup) return { h, buka: true, teks: 'Buka sampai ' + ini.teks.slice(6) };
    if (ini && menit < ini.buka) return { h, buka: false, teks: 'Tutup, buka pukul ' + ini.teks.slice(0, 5) };
    for (let i = 1; i <= 7; i++) {
      const r = rentang(T.jam[HARI[(h + i) % 7]]);
      if (r) return { h, buka: false, teks: 'Tutup, buka ' + (i === 1 ? 'besok' : HARI[(h + i) % 7]) + ' pukul ' + r.teks.slice(0, 5) };
    }
    return { h, buka: false, teks: 'Tutup sementara' };
  }
  function perbaruiStatus() {
    const s = status(new Date());
    const el = $('#status');
    el.textContent = s.teks;
    el.dataset.buka = s.buka;
    document.querySelectorAll('.jam tr').forEach((tr) => tr.classList.toggle('kini', tr.dataset.hari === HARI[s.h]));
  }
  perbaruiStatus();
  setInterval(perbaruiStatus, 60000);

  // ---- Pilihan ----
  const barang = T.kategori.flatMap((k) => k.isi);
  const jumlah = barang.map(() => 0);
  const bar = $('#bar'), dialog = $('#ringkas');
  const terpilih = () => barang.map((b, i) => ({ b, n: jumlah[i] })).filter((x) => x.n);
  const total = () => terpilih().reduce((a, x) => a + x.b.harga * x.n, 0);

  function gambar() {
    document.querySelectorAll('.isi li[data-i]').forEach((li) => {
      const n = jumlah[li.dataset.i];
      li.classList.toggle('ada', n > 0);
      li.querySelector('output').textContent = n || '';
    });
    const n = jumlah.reduce((a, b) => a + b, 0);
    bar.hidden = !n;
    document.body.classList.toggle('ada-bar', n > 0);
    $('#bar-isi').textContent = n + ' pilihan';
    $('#bar-total').textContent = rp(total());
  }
  document.querySelector('.isi').addEventListener('click', (e) => {
    const b = e.target.closest('button[data-ubah]');
    if (!b) return;
    const li = b.closest('li'), i = li.dataset.i;
    jumlah[i] = Math.max(0, Math.min(99, jumlah[i] + Number(b.dataset.ubah)));
    gambar();
    if (!jumlah[i] && b.dataset.ubah === '-1') li.querySelector('[data-ubah="1"]').focus();
  });

  bar.addEventListener('click', () => {
    $('#ringkas-isi').replaceChildren(...terpilih().map(({ b, n }) => {
      const li = document.createElement('li');
      const a = document.createElement('span'), c = document.createElement('span');
      a.textContent = n + (b.satuan ? ' ' + b.satuan : '×') + ' ' + b.nama;
      c.textContent = rp(b.harga * n);
      li.append(a, c);
      return li;
    }));
    $('#ringkas-total').textContent = rp(total());
    dialog.showModal();
  });
  $('#batal').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });

  $('#kirim').addEventListener('click', async (e) => {
    const b = e.target.closest('[data-salin]');
    if (!b) return;
    try {
      await navigator.clipboard.writeText(b.dataset.salin);
      b.textContent = 'Tersalin';
    } catch { // peramban menolak: pilih nomornya supaya bisa disalin manual
      getSelection().selectAllChildren(b.closest('.rek').querySelector('b'));
      b.textContent = 'Tekan lama nomor';
    }
    setTimeout(() => { b.textContent = 'Salin'; }, 2500);
  });

  $('#kirim').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const baris = [
      'Halo ' + T.nama + ', saya mau ' + T.aksi.toLowerCase() + ':', '',
      ...terpilih().map(({ b, n }) => '- ' + n + (b.satuan ? ' ' + b.satuan : 'x') + ' ' + b.nama + ' (' + rp(b.harga * n) + ')'),
      '', 'Perkiraan total: ' + rp(total()), '',
      'Nama: ' + f.get('nama').trim(), T.tanya + ': ' + f.get('tanya').trim(),
    ];
    if (f.get('bayar')) baris.push('Cara bayar: ' + f.get('bayar') + (e.target.querySelector('[data-bukti]:checked') ? ' (bukti saya kirim di chat ini)' : ''));
    if (f.get('catatan').trim()) baris.push('Catatan: ' + f.get('catatan').trim());
    // Tanpa nomor (halaman contoh), WhatsApp meminta pengunjung memilih kontak sendiri.
    location.href = 'https://wa.me/' + T.wa + '?text=' + encodeURIComponent(baris.join('\n'));
  });
})();
