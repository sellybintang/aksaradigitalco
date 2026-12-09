/* Tema 38 — Taman Mungil (Aqiqah & Kelahiran)
 * Taman cat air pastel: merah muda lembut, peach, hijau sage & krem; bunga, daun & kupu-kupu SVG orisinal.
 * Sampul = karangan bunga melingkar berisi ilustrasi bayi (atau foto_sampul), nama si kecil & nama tamu.
 * "Buka Undangan": kelopak karangan bunga mekar, kelopak besar merekah memenuhi layar, kupu-kupu terbang
 * menjauh, lalu halaman sambutan terlihat dari baliknya.
 *
 * Kolom Sheets (lihat README): anak_* = data si kecil · pria_* = Ayah · wanita_* = Ibu (boleh kosong)
 *   foto_sampul = foto bayi (opsional, bawaan ilustrasi) · foto_berdua = foto keluarga (opsional)
 *   akad_* = acara utama (bawaan "Tasyakuran Aqiqah") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa untuk anak · cerita · galeri · jamuan · rekening / alamat_kado = kado untuk si kecil (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    flower: svg('<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6C10 6.5 10.6 3.5 12 3c1.4.5 2 3.5 0 6.6zM14.3 11.3c2.9-2 5.9-1.6 6.4-.2-.3 1.5-3.4 2.4-6.4.2zM13.4 14.2c1.4 3.3.3 6.1-1.2 6.4-1.3-.7-1.4-3.9 1.2-6.4zM10.6 14.2c-2.6 2.5-2.5 5.7-1.2 6.4 1.5-.3 2.6-3.1 1.2-6.4zM9.7 11.3c-3 2.2-6.1 1.3-6.4-.2.5-1.4 3.5-1.8 6.4.2z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  /* ---------- ilustrasi cat air (SVG orisinal) ---------- */
  // gradien & filter dipakai bersama oleh semua bunga di halaman
  const DEFS = `<svg class="tm-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <radialGradient id="tm-g-pink" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#fff4f2"/><stop offset=".6" stop-color="#f6c6cb"/><stop offset="1" stop-color="#e595a1"/></radialGradient>
    <radialGradient id="tm-g-rose" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#fbe2e2"/><stop offset=".6" stop-color="#eda9b2"/><stop offset="1" stop-color="#d27c8c"/></radialGradient>
    <radialGradient id="tm-g-peach" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#fff6ec"/><stop offset=".6" stop-color="#f8d1b4"/><stop offset="1" stop-color="#eba584"/></radialGradient>
    <radialGradient id="tm-g-cream" cx="50%" cy="62%" r="70%"><stop offset="0" stop-color="#fffdf9"/><stop offset=".65" stop-color="#f8ead9"/><stop offset="1" stop-color="#e8cdb2"/></radialGradient>
    <linearGradient id="tm-g-leaf" x1="0" y1="1" x2=".3" y2="0"><stop offset="0" stop-color="#86a688"/><stop offset="1" stop-color="#c9dbc1"/></linearGradient>
    <linearGradient id="tm-g-leaf2" x1="0" y1="1" x2=".3" y2="0"><stop offset="0" stop-color="#a5bf9f"/><stop offset="1" stop-color="#e2ecd9"/></linearGradient>
    <radialGradient id="tm-g-skin" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#fff1e8"/><stop offset="1" stop-color="#f6d3c0"/></radialGradient>
    <radialGradient id="tm-g-disk" cx="50%" cy="45%" r="55%"><stop offset="0" stop-color="#fffdfa"/><stop offset=".75" stop-color="#fdf1ea"/><stop offset="1" stop-color="#f8e2dc"/></radialGradient>
    <filter id="tm-wc" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="7"/><feDisplacementMap in="SourceGraphic" scale="3.2"/></filter>
  </defs></svg>`;

  const STROKE = { pink: '#d98794', rose: '#bf6578', peach: '#d98f6d', cream: '#cdb08f' };
  const PETAL = 'M0 0C-11-6-14-24-6-31C-3-34 3-34 6-31C14-24 11-6 0 0Z';
  const RPETAL = 'M0 0C-17-4-21-27-9-37C-3-41 3-41 9-37C21-27 17-4 0 0Z';
  const LEAF = 'M0 0C9-9 10-26 0-38C-10-26-9-9 0 0Z';
  const tf = (x, y, s, r) => `translate(${x} ${y}) rotate(${r || 0}) scale(${s})`;

  // bunga lima kelopak (kelopak = <path class="tm-pt">, mekar dari pangkal di titik 0,0)
  const blossom = (x, y, s, r, tone, k) => `<g class="tm-fl" transform="${tf(x, y, s, r)}" style="--k:${k || 0}">
    ${[0, 72, 144, 216, 288].map((a, i) => `<g transform="rotate(${a})"><path class="tm-pt" style="--i:${i}" d="${PETAL}" fill="url(#tm-g-${tone})" stroke="${STROKE[tone]}"/></g>`).join('')}
    <circle r="6.5" fill="#f7dfa6"/><g fill="#c98a6a">${[0, 60, 120, 180, 240, 300].map((a) => `<circle r="1.1" cx="${(4.4 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(4.4 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g>
  </g>`;
  // mawar/ranunculus: kelopak luar + kuncup berpusar
  const rose = (x, y, s, r, tone, k) => `<g class="tm-fl" transform="${tf(x, y, s, r)}" style="--k:${k || 0}">
    ${[0, 60, 120, 180, 240, 300].map((a, i) => `<g transform="rotate(${a + 30})"><path class="tm-pt" style="--i:${i}" d="${RPETAL}" fill="url(#tm-g-${tone})" stroke="${STROKE[tone]}"/></g>`).join('')}
    <circle r="17" fill="url(#tm-g-${tone})" stroke="${STROKE[tone]}" stroke-opacity=".5" stroke-width=".8"/>
    <path d="M-10 3C-12-8 0-14 8-8C13-3 7 7-1 5C-6 4-5-3 1-3M-14 8C-9 15 9 15 14 5" fill="none" stroke="${STROKE[tone]}" stroke-width="1.4" stroke-linecap="round" opacity=".75"/>
  </g>`;
  const leaf = (x, y, s, r, two) => `<g class="tm-lf" transform="${tf(x, y, s, r)}"><path d="${LEAF}" fill="url(#tm-g-${two ? 'leaf2' : 'leaf'})"/><path d="M0-3C1-14 1-24 0-33" fill="none" stroke="#7d9b80" stroke-width="1" opacity=".55"/></g>`;
  const bud = (x, y, s, r, tone) => `<g class="tm-lf" transform="${tf(x, y, s, r)}"><path d="M0 0V-14" stroke="#86a688" stroke-width="1.4"/><path d="M0-12C-6-16-6-26 0-30C6-26 6-16 0-12Z" fill="url(#tm-g-${tone})" stroke="${STROKE[tone]}" stroke-width=".8"/><path d="M0-12C-4-14-5-18-4-20M0-12C4-14 5-18 4-20" fill="none" stroke="#86a688" stroke-width="1.2"/></g>`;
  const berries = (x, y, s) => `<g class="tm-lf" transform="${tf(x, y, s, 0)}" fill="#e7a3a9">${[[0, 0, 3.2], [6, -5, 2.6], [-5, -6, 2.4], [2, -11, 2.2]].map(([a, b, rr]) => `<circle cx="${a}" cy="${b}" r="${rr}"/>`).join('')}</g>`;

  // karangan bunga melingkar (asimetris: kumpulan bunga kiri-atas & kanan-bawah)
  const WREATH = (() => {
    const R = 100, out = [];
    const at = (deg, rr) => [+(rr * Math.cos(deg * Math.PI / 180)).toFixed(1), +(rr * Math.sin(deg * Math.PI / 180)).toFixed(1)];
    // sulur tipis melingkar (terputus di celah)
    out.push(`<g class="tm-lf" fill="none" stroke="#a9c2a3" stroke-width="1.3" stroke-linecap="round" opacity=".8"><path d="M${at(160, R).join(' ')}A${R} ${R} 0 0 1 ${at(285, R).join(' ')}"/><path d="M${at(335, R).join(' ')}A${R} ${R} 0 0 1 ${at(118, R).join(' ')}"/><path d="M${at(170, R - 2).join(' ')}A${R - 2} ${R - 2} 0 0 1 ${at(240, R + 3).join(' ')}" opacity=".6"/></g>`);
    for (let a = 0, n = 0; a < 360; a += 10, n++) {
      if ((a > 285 && a < 335) || (a > 118 && a < 160)) continue;   // celah agar terasa ringan
      const odd = n % 2;
      const [x, y] = at(a, R + (odd ? 7 : -5));
      out.push(leaf(x, y, odd ? .62 : .72, a + 180 + (odd ? 38 : -30), odd));
    }
    // ranting kecil di celah
    [[300, 1], [318, 0], [135, 1], [148, 0]].forEach(([a, o]) => { const [x, y] = at(a, R); out.push(leaf(x, y, .42, a + 180 + (o ? 50 : -45), o)); });
    [[312, 'pink'], [142, 'peach']].forEach(([a, t]) => { const [x, y] = at(a, R + 2); out.push(bud(x, y, .7, a + 90, t)); });
    [[262, 112], [78, 110], [8, 96]].forEach(([a, rr]) => { const [x, y] = at(a, rr); out.push(berries(x, y, .9)); });
    // bunga
    const F = [
      ['rose', 226, R, 1.02, 'rose', 0], ['blossom', 196, R + 4, .82, 'peach', 1], ['blossom', 252, R + 2, .66, 'pink', 2],
      ['blossom', 211, R + 22, .45, 'cream', 3], ['rose', 44, R, .9, 'peach', 1], ['blossom', 18, R + 3, .72, 'pink', 2],
      ['blossom', 70, R + 2, .6, 'cream', 3], ['blossom', 32, R + 24, .4, 'rose', 4], ['blossom', 355, R - 4, .42, 'peach', 4],
      ['blossom', 175, R - 3, .4, 'pink', 4],
    ];
    F.forEach(([kind, a, rr, s, t, k]) => { const [x, y] = at(a, rr); out.push((kind === 'rose' ? rose : blossom)(x, y, s, a, t, k)); });
    return out.join('');
  })();

  // kupu-kupu (sayap mengepak lewat CSS .tm-bf__w)
  const BUTTERFLY = (cls, tone) => `<svg class="tm-bf ${cls}" viewBox="-30 -28 60 56" aria-hidden="true">
    ${['', 'scale(-1 1)'].map((m) => `<g transform="${m}"><g class="tm-bf__w">
      <path d="M0-2C-5-20-25-26-27-12C-28-2-15 2 0 1Z" fill="url(#tm-g-${tone})" stroke="${STROKE[tone]}" stroke-width=".8"/>
      <path d="M0 1C-14 3-22 13-16 20C-10 25-2 15 0 3Z" fill="url(#tm-g-${tone === 'peach' ? 'pink' : 'peach'})" stroke="${STROKE[tone]}" stroke-width=".8"/>
      <circle cx="-15" cy="-12" r="2.4" fill="#fff" opacity=".7"/></g></g>`).join('')}
    <ellipse rx="1.7" ry="10" cy="2" fill="#7b5a63"/><path d="M-.5-7C-3-13-5-16-8-17M.5-7C3-13 5-16 8-17" fill="none" stroke="#7b5a63" stroke-width=".9" stroke-linecap="round"/>
  </svg>`;

  // ilustrasi bayi terbedong dengan topi berenda (cadangan bila tanpa foto)
  const BABY = `<svg class="tm-baby" viewBox="0 0 200 200" role="img" aria-label="Ilustrasi bayi mungil terbedong">
    <ellipse cx="100" cy="186" rx="52" ry="7" fill="#f1d6cf" opacity=".6"/>
    <path d="M58 116C52 152 76 186 100 187C124 186 148 152 142 116C136 96 64 96 58 116Z" fill="#fdf3ea" stroke="#e6b9b0" stroke-width="1.6"/>
    <g fill="#f4c6cb" opacity=".8">${[[78, 140], [118, 132], [96, 162], [126, 160], [76, 168], [106, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/><circle cx="${x + 4}" cy="${y - 3}" r="2" fill="#bcd2b6"/>`).join('')}</g>
    <path d="M60 120C82 124 112 140 132 172" fill="none" stroke="#e6b9b0" stroke-width="1.6"/>
    <path d="M140 118C122 120 100 128 84 150" fill="none" stroke="#e6b9b0" stroke-width="1.6" opacity=".8"/>
    <g fill="#f6cbd0" stroke="#e2a3ad" stroke-width="1.2">${Array.from({ length: 13 }, (_, i) => { const a = (200 + i * 11.7) * Math.PI / 180; return `<circle cx="${(100 + 41 * Math.cos(a)).toFixed(1)}" cy="${(86 + 41 * Math.sin(a)).toFixed(1)}" r="7"/>`; }).join('')}</g>
    <path d="M60 98C56 62 76 44 100 44C124 44 144 62 140 98C132 110 68 110 60 98Z" fill="#f8d3d6" stroke="#e2a3ad" stroke-width="1.4"/>
    <circle cx="100" cy="88" r="28" fill="url(#tm-g-skin)"/>
    <path d="M73 78C78 62 94 56 108 60C96 62 86 70 82 80Z" fill="#f8d3d6"/>
    <path d="M86 88q5 4 10 0M104 88q5 4 10 0" fill="none" stroke="#7b5a63" stroke-width="2" stroke-linecap="round"/>
    <circle cx="84" cy="98" r="5" fill="#f4a9b0" opacity=".55"/><circle cx="116" cy="98" r="5" fill="#f4a9b0" opacity=".55"/>
    <path d="M96 103q4 3 8 0" fill="none" stroke="#c9707f" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M62 100C72 114 128 114 138 100C140 112 128 122 100 122C72 122 60 112 62 100Z" fill="#fdf3ea" stroke="#e6b9b0" stroke-width="1.4"/>
    <g transform="translate(134 62) rotate(20)"><path d="M0 0C-9-8-15-2-10 4C-6 8 0 3 0 0ZM0 0C9-8 15-2 10 4C6 8 0 3 0 0Z" fill="#eda9b2" stroke="#d27c8c" stroke-width="1"/><circle r="3" fill="#d27c8c"/></g>
    <g transform="translate(152 128) scale(.42)">${blossom(0, 0, 1, 10, 'peach')}</g>
  </svg>`;

  // rangkaian sudut (hiasan bagian isi)
  const SPRIG = (cls) => `<svg class="tm-sprig ${cls}" viewBox="-70 -70 140 140" aria-hidden="true">
    ${leaf(-6, 4, .9, -120)}${leaf(4, 6, .8, 150, 1)}${leaf(-2, -2, .7, -40, 1)}${leaf(8, -4, .75, 60)}${leaf(0, 8, .6, -170, 1)}
    ${bud(-14, -10, .8, -70, 'pink')}${berries(26, 14, .8)}
    ${rose(0, 0, .62, 15, 'pink')}${blossom(30, -18, .48, 30, 'peach')}${blossom(-26, 26, .4, -20, 'cream')}
  </svg>`;

  // kelopak besar untuk animasi "mekar" saat undangan dibuka
  const BLOOM = `<svg class="tm-bloom" viewBox="-100 -100 200 200" aria-hidden="true">
    ${[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => `<g transform="rotate(${a})"><path class="tm-bloom__p" style="--i:${i % 4}" d="M0 0C-26-8-34-52-14-74C-6-82 6-82 14-74C34-52 26-8 0 0Z" fill="url(#tm-g-${['pink', 'peach', 'rose', 'cream'][i % 4]})"/></g>`).join('')}
    ${[22, 67, 112, 157, 202, 247, 292, 337].map((a, i) => `<g transform="rotate(${a})"><path class="tm-bloom__p tm-bloom__p--in" style="--i:${i % 4}" d="M0 0C-16-6-22-34-9-48C-4-53 4-53 9-48C22-34 16-6 0 0Z" fill="url(#tm-g-${['peach', 'pink', 'cream', 'pink'][i % 4]})"/></g>`).join('')}
    <g class="tm-bloom__c"><circle r="7" fill="#f7dfa6"/><g fill="#c98a6a">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<circle r=".9" cx="${(4.6 * Math.cos(a * Math.PI / 180)).toFixed(1)}" cy="${(4.6 * Math.sin(a * Math.PI / 180)).toFixed(1)}"/>`).join('')}</g></g>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child || {}, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const sex = /putri|perempuan/i.test(c.info) ? 'Putri' : /putra|laki/i.test(c.info) ? 'Putra' : '';
      const kid = sex ? sex.toLowerCase() : 'buah hati';
      const childName = c.name || c.nick || 'Si Kecil';
      const born = h.parseDate(c.born);
      const bornTime = born && /\d{1,2}[:.]\d{2}/.test(c.born) ? `Pukul ${t(c.born)} ${d.tz || 'WIB'}` : '';
      const nickPair = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const dt0 = h.parseDate(e0.start);
      const babyPic = c.photo || d.cover;
      const head = (shot, label, text) => `<header class="tm-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `<div class="tm-parent"><small>${role}</small><b>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</b></div>` : '';

      const event = (e) => {
        const dd = h.parseDate(e.start);
        return `
        <article class="tm-event" data-reveal>
          <span class="tm-event__fl" aria-hidden="true">${I.flower}</span>
          <h3>${h.esc(title(e))}</h3>
          <div class="tm-event__date">
            <span>${h.esc(h.date(e.start).split(',')[0])}</span>
            <b>${dd ? dd.getDate() : ''}</b>
            <span>${h.esc(dd ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(dd) : '')}</span>
          </div>
          <p class="tm-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="tm-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="tm-event__btns">
            ${e.maps ? `<a class="tm-btn tm-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="tm-btn tm-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `${DEFS}
<!-- Sampul: karangan bunga cat air berisi ilustrasi bayi, nama si kecil, nama tamu & tombol buka -->
<section class="tm-cover" id="cover">
  <div class="tm-c-top"><small>Undangan</small><p class="tm-script">Tasyakuran Aqiqah</p></div>
  <div class="tm-wreath">
    <div class="tm-wreath__disk">${babyPic ? `<div class="tm-wreath__photo">${h.img(babyPic, 'Foto ' + childName)}</div>` : BABY}</div>
    <svg class="tm-wreath__ring" viewBox="-150 -150 300 300" aria-hidden="true">${WREATH}</svg>
    ${BUTTERFLY('tm-bf--1', 'pink')}${BUTTERFLY('tm-bf--2', 'peach')}${BUTTERFLY('tm-bf--3', 'rose')}
  </div>
  <div class="tm-c-name"><small>${sex ? sex + ' kecil kami' : 'Buah hati kami'}</small><h1>${h.esc(childName)}</h1></div>
  ${dt0 ? `<p class="tm-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="tm-c-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  <div class="tm-c-actions"><button type="button" class="tm-btn tm-btn--solid" data-open>${I.flower}<span>Buka Undangan</span></button></div>
  ${BLOOM}
</section>

<main id="main">
  <!-- 1. Salam + kabar kelahiran si kecil -->
  <section class="tm-sec tm-hello" data-shot="couple">
    ${SPRIG('tm-sprig--tl')}${SPRIG('tm-sprig--br')}
    <p class="tm-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="tm-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <p class="tm-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bersyukur atas karunia kelahiran ${kid} kami. Izinkan kami mengundang Bapak/Ibu/Saudara/i dalam tasyakuran aqiqah:</p>
    <article class="tm-born" data-reveal>
      <div class="tm-born__arch">${babyPic ? h.img(babyPic, 'Foto ' + childName) : BABY}</div>
      <p class="tm-script tm-born__lbl">Telah lahir</p>
      <h2 class="tm-born__name">${h.esc(childName)}</h2>
      ${c.nick && c.nick !== childName ? `<p class="tm-born__nick">Panggilan sayang: <b>${h.esc(c.nick)}</b></p>` : ''}
      ${born || c.born ? `<p class="tm-born__date">${born ? h.esc(h.date(c.born)) : h.esc(c.born)}${bornTime ? `<span>${h.esc(bornTime)}</span>` : ''}</p>` : ''}
      ${c.info ? `<p class="tm-born__info">${h.esc(c.info)}</p>` : ''}
      ${c.meaning ? `<div class="tm-born__mean"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <!-- 2. Orang tua -->
  <section class="tm-sec tm-family">
    ${SPRIG('tm-sprig--tr')}${SPRIG('tm-sprig--bl')}
    ${head('', 'Dengan Penuh Syukur', `${sex || 'Buah Hati'} Tercinta dari`)}
    ${d.couplephoto ? `<div class="tm-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="tm-parents" data-reveal>
      ${SPRIG('tm-sprig--q')}${parent(g, 'Ayah')}${g.name && b.name ? '<span class="tm-parents__amp" aria-hidden="true">&amp;</span>' : ''}${parent(b, 'Ibu')}
    </div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa untuk si kecil -->
  <section class="tm-sec tm-pray">
    ${SPRIG('tm-sprig--bl')}
    ${head('', 'Doa untuk Si Kecil', 'Semoga Menjadi Penyejuk Hati')}
    <figure class="tm-quote" data-reveal>
      ${SPRIG('tm-sprig--q')}
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="tm-sec tm-events">
    ${SPRIG('tm-sprig--tr')}
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="tm-count" data-shot="countdown" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="tm-sec tm-menu">
    ${SPRIG('tm-sprig--tl')}
    ${head('', 'Jamuan', 'Hidangan Aqiqah')}
    <article class="tm-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama sebagai wujud syukur atas kelahiran si kecil.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="tm-sec tm-storysec">
    ${head('story', 'Kabar Bahagia', 'Cerita Si Kecil')}
    <ol class="tm-story">${d.story.map((s) => `
      <li data-reveal><span class="tm-story__dot" aria-hidden="true"></span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="tm-sec">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="tm-gallery">${d.gallery.map((u, i) => `
      <button class="tm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="tm-sec tm-rsvpsec" id="tm-rsvp">
    ${SPRIG('tm-sprig--br')}
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="tm-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="tm-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa terbaik untuk si kecil"></textarea></label>
      <button type="submit" class="tm-btn tm-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="tm-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk si kecil.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="tm-sec tm-giftsec">
    ${SPRIG('tm-sprig--tl')}
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="tm-lead" data-reveal>Doa tulus Anda adalah hadiah terindah bagi si kecil. Bila ingin berbagi tanda kasih, dapat melalui:</p>
    <div class="tm-gifts">
      ${d.gifts.map((x) => `
      <article class="tm-gift" data-reveal>
        <span class="tm-gift__ic" aria-hidden="true">${I.gift}</span>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="tm-btn tm-btn--line" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="tm-gift" data-reveal>
        <span class="tm-gift__ic" aria-hidden="true">${I.pin}</span>
        <div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div>
        <button type="button" class="tm-btn tm-btn--line" data-copy="${h.esc(d.giftAddress)}">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <section class="tm-sec tm-wishsec">
    ${SPRIG('tm-sprig--tr')}
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="tm-wishes" data-wishes></div>
  </section>

  <footer class="tm-footer">
    <div class="tm-footer__art" aria-hidden="true"><svg viewBox="-150 -150 300 300">${WREATH}</svg><span class="tm-script">${h.esc(c.nick || childName)}</span>${BUTTERFLY('tm-bf--f', 'pink')}</div>
    <p class="tm-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa terbaik untuk ${kid} kami.</p>
    <p class="tm-footer__wa">Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    ${nickPair ? `<p class="tm-footer__host">${nickPair}</p>` : ''}
    <p class="tm-footer__kid">beserta si kecil ${h.esc(c.nick || childName)}</p>
    ${d.photoCredit ? `<small class="tm-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="tm-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="tm-lightbox" hidden><button class="tm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="tm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="tm-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.tm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // kelopak karangan bunga merekah + kelopak besar mekar memenuhi layar + kupu-kupu terbang → halaman terlihat
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-revealing'), 1050);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2000);
      });
    },
  };
})();
