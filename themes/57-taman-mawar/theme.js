/* Tema 57 — Taman Mawar (Lamaran / Tunangan)
 * Taman mawar romantis gaya modern: mawar cat air (gradasi lembut SVG) dalam warna blush, dusty rose & peach
 * dengan daun sage di atas kertas putih hangat. Motif: buket mawar berpita, gapura taman, kelopak yang melayang,
 * kartu catatan tulisan tangan "Kami akan bertunangan". Acara tampil sebagai kartu catatan yang disematkan
 * dengan setangkai mawar, hitung mundur berada di dalam karangan bunga melingkar.
 * Buka undangan: kuncup mawar mekar satu per satu menjadi buket, pita terlepas, kelopak melayang melintasi layar.
 * Font: Great Vibes (huruf sambung), Cormorant Garamond (serif), Jost (label).
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M3.5 9.5L12 4l8.5 5.5V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M3.8 9.8L12 15l8.2-5.2"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  // [terang, tengah, tua] per warna mawar
  const T = {
    blush: ['#fde9e4', '#eeb3b4', '#c97582'],
    rose: ['#f8d3d3', '#dc939b', '#a8525f'],
    peach: ['#feecdf', '#f6c09f', '#d9855f'],
    cream: ['#fffaf2', '#f5e0cc', '#d6aa88'],
  };
  const pad = (n) => String(n).padStart(2, '0');
  const f1 = (n) => Number(n.toFixed(1));
  const rad = (a) => (a * Math.PI) / 180;

  /* ---------- gradasi bersama (cat air) ---------- */
  const defs = () => `<svg class="tm-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    ${Object.entries(T).map(([k, c]) => `
    <radialGradient id="tm-p-${k}" cx=".5" cy=".96" r="1.05"><stop offset="0" stop-color="${c[2]}" stop-opacity=".95"/><stop offset=".38" stop-color="${c[1]}"/><stop offset=".78" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient>
    <radialGradient id="tm-c-${k}" cx=".45" cy=".45" r=".6"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient>
    <radialGradient id="tm-w-${k}" r=".5"><stop offset="0" stop-color="${c[1]}" stop-opacity=".5"/><stop offset=".7" stop-color="${c[1]}" stop-opacity=".16"/><stop offset="1" stop-color="${c[1]}" stop-opacity="0"/></radialGradient>`).join('')}
    <linearGradient id="tm-leaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c9d6b8"/><stop offset=".55" stop-color="#9fb38f"/><stop offset="1" stop-color="#768f6c"/></linearGradient>
    <linearGradient id="tm-leaf2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#b3c4a2"/><stop offset="1" stop-color="#8aa07d"/></linearGradient>
    <linearGradient id="tm-rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#eeb3b4"/><stop offset=".5" stop-color="#d58f98"/><stop offset="1" stop-color="#b86a77"/></linearGradient>
    <linearGradient id="tm-wrap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6ef" stop-opacity=".95"/><stop offset="1" stop-color="#f6dccf"/></linearGradient>
  </defs></svg>`;

  /* ---------- mawar, kuncup, daun ---------- */
  const petal = (len, w) => `M0 0C${f1(-w * 0.9)} ${f1(-len * 0.12)} ${f1(-w * 1.15)} ${f1(-len * 0.62)} ${f1(-w * 0.62)} ${f1(-len * 0.92)}C${f1(-w * 0.3)} ${f1(-len * 1.06)} ${f1(w * 0.3)} ${f1(-len * 1.06)} ${f1(w * 0.62)} ${f1(-len * 0.92)}C${f1(w * 1.15)} ${f1(-len * 0.62)} ${f1(w * 0.9)} ${f1(-len * 0.12)} 0 0Z`;
  const ring = (n, len, w, off) => Array.from({ length: n }, (_, i) => `<path d="${petal(len, w)}" transform="rotate(${f1(off + (i * 360) / n)})"/>`).join('');
  // mawar mekar dilihat dari atas, berpusat di (0,0), jari-jari ±32
  function rose(t) {
    const c = T[t];
    return `<circle r="40" fill="url(#tm-w-${t})"/>
      <g fill="url(#tm-p-${t})" stroke="${c[2]}" stroke-opacity=".32" stroke-width=".7">${ring(5, 32, 19, 8)}${ring(5, 25, 15, 44)}${ring(4, 17, 11, 20)}</g>
      <circle r="8.5" fill="url(#tm-c-${t})"/>
      <g fill="none" stroke="${c[2]}" stroke-linecap="round"><path d="M-5 2C-6-4 2-7 5-3S2 6-2 4S-2-1 1 0" stroke-opacity=".8" stroke-width="1.1"/><path d="M-9-2C-8-9 3-12 9-6" stroke-opacity=".45" stroke-width=".9"/><path d="M8 6C4 11-5 11-9 5" stroke-opacity=".35" stroke-width=".8"/></g>`;
  }
  // kuncup (menghadap ke atas), pangkal di (0,0)
  const bud = (t) => `<path d="M0 3C-8-1-9-14 0-25C9-14 8-1 0 3Z" fill="url(#tm-p-${t})" stroke="${T[t][2]}" stroke-opacity=".4" stroke-width=".7"/>
    <path d="M0 3C-3-3-2-15 3-21C7-12 5-1 0 3Z" fill="${T[t][2]}" opacity=".32"/>
    <path d="M0 5C-6 3-11-3-10-11C-6-6-2-2 0 1C2-2 6-6 10-11C11-3 6 3 0 5Z" fill="url(#tm-leaf)"/>`;
  const budAt = (x, y, s, r, t) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})"><path d="M0 4V30" stroke="#86a07a" stroke-width="1.6" fill="none"/>${bud(t)}</g>`;
  const leafPath = (len) => `M0 0C${f1(len * 0.3)} ${f1(-len * 0.3)} ${f1(len * 0.72)} ${f1(-len * 0.27)} ${len} 0C${f1(len * 0.72)} ${f1(len * 0.27)} ${f1(len * 0.3)} ${f1(len * 0.3)} 0 0Z`;
  const leaf = (x, y, len, r, alt) => `<g class="tm-leafg" transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><path d="${leafPath(len)}" fill="url(#tm-leaf${alt ? '2' : ''})"/><path d="M${f1(len * 0.1)} 0Q${f1(len * 0.5)} ${f1(-len * 0.04)} ${f1(len * 0.86)} 0" stroke="#5f7856" stroke-opacity=".4" stroke-width=".8" fill="none"/></g>`;
  const roseAt = (x, y, s, t, r = 0, extra = '') => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${s})"><g class="tm-rz" ${extra}>${rose(t)}</g></g>`;
  const dots = (x, y) => `<g fill="#fff" stroke="#e5c9c2" stroke-width=".6">${[[0, 0], [6, -5], [-6, -4], [3, 6], [-4, 5], [9, 3]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="2"/>`).join('')}</g>`;

  // buket mawar berpita (viewBox 300×360). bloom = kuncup ikut digambar (animasi buka undangan)
  const FL = [[150, 80, 1.08, 'rose', 3], [98, 112, 0.96, 'blush', 1], [203, 110, 0.98, 'peach', 5], [58, 160, 0.8, 'peach', 6], [150, 140, 1.04, 'blush', 0], [243, 158, 0.8, 'blush', 2], [108, 184, 0.94, 'rose', 7], [192, 184, 0.94, 'blush', 4]];
  function bouquet(cls, bloom) {
    const tie = [150, 266];
    const lv = [[175, 44, 'a'], [200, 52], [228, 46, 'a'], [250, 40], [292, 40], [318, 46, 'a'], [342, 52], [8, 44, 'a'], [150, 30], [30, 34, 'a']].map(([a, len, alt]) => {
      const x = 150 + Math.cos(rad(a)) * 104, y = 145 + Math.sin(rad(a)) * 96;
      return leaf(x - Math.cos(rad(a)) * 22, y - Math.sin(rad(a)) * 22, len, a, alt);
    }).join('');
    const stems = FL.map(([x, y]) => `<path d="M${x} ${y + 12}Q${(x + tie[0]) / 2} ${(y + tie[1]) / 2 + 8} ${tie[0]} ${tie[1]}"/>`).join('');
    const flowers = FL.map(([x, y, s, t, i]) => bloom
      ? `<g class="tm-fl" style="--i:${i}" transform="translate(${x} ${y})"><g class="tm-fl__bud"><g transform="scale(${f1(s * 1.25)}) translate(0 10)">${bud(t)}</g></g><g class="tm-fl__rose"><g transform="scale(${s})">${rose(t)}</g></g></g>`
      : roseAt(x, y, s, t)).join('');
    return `<svg class="tm-bq ${cls || ''}" viewBox="0 0 300 360" aria-hidden="true">
      <path class="tm-bq__wrap" d="M44 168C70 196 104 214 150 218C196 214 230 196 256 168L162 344H138Z" fill="url(#tm-wrap)" stroke="#ecd0c4" stroke-width="1"/>
      <g fill="none" stroke="#86a07a" stroke-width="2.2" stroke-linecap="round">${stems}<path d="M150 266L136 352M150 266L146 356M150 266L156 356M150 266L166 350"/></g>
      ${lv}
      ${budAt(70, 98, 0.9, -38, 'blush')}${budAt(232, 92, 0.9, 36, 'rose')}${budAt(122, 52, 0.75, -14, 'peach')}${budAt(182, 50, 0.75, 16, 'blush')}
      ${dots(40, 196)}${dots(250, 196)}${dots(150, 36)}
      ${flowers}
      <path class="tm-bq__front" d="M86 214C110 226 130 230 150 230C170 230 190 226 214 214L166 300H134Z" fill="#fff3ec" fill-opacity=".85" stroke="#ecd0c4" stroke-width="1"/>
      <g class="tm-bq__tails" fill="url(#tm-rib)" stroke="#a95d6b" stroke-opacity=".35" stroke-width=".8">
        <path d="M147 268C140 288 128 306 116 326l12-2 4 10C142 310 149 290 152 270Z"/>
        <path d="M153 268C160 290 170 308 186 324l-12 1-2 10C162 312 152 292 149 270Z"/>
      </g>
      <g class="tm-bq__bow" fill="url(#tm-rib)" stroke="#a95d6b" stroke-opacity=".4" stroke-width=".8">
        <path d="M150 266C128 240 100 244 106 262C110 276 134 274 150 266Z"/>
        <path d="M150 266C172 240 200 244 194 262C190 276 166 274 150 266Z"/>
        <path d="M150 266C136 254 116 254 118 262" fill="none" stroke-opacity=".5"/><path d="M150 266C164 254 184 254 182 262" fill="none" stroke-opacity=".5"/>
        <ellipse cx="150" cy="266" rx="8" ry="7"/>
      </g>
    </svg>`;
  }

  // untaian mawar horizontal (viewBox 240×96)
  const spray = (cls) => `<svg class="tm-spray ${cls || ''}" viewBox="0 0 240 96" aria-hidden="true">
    <path d="M16 54C60 40 180 40 224 54" fill="none" stroke="#86a07a" stroke-width="1.6"/>
    ${leaf(64, 50, 34, 200, 1)}${leaf(60, 54, 30, 150)}${leaf(176, 50, 34, -20, 1)}${leaf(180, 54, 30, 30)}${leaf(96, 60, 26, 120)}${leaf(144, 60, 26, 60, 1)}
    ${budAt(30, 54, 0.62, -78, 'blush')}${budAt(210, 54, 0.62, 78, 'peach')}
    ${dots(46, 40)}${dots(188, 40)}
    ${roseAt(84, 52, 0.62, 'blush')}${roseAt(156, 52, 0.64, 'peach')}${roseAt(120, 48, 0.86, 'rose')}
  </svg>`;

  // setangkai mawar penyemat kartu (viewBox -40 -40 80 80)
  const pinRose = (t) => svg(`${leaf(-6, 8, 30, 150, 1)}${leaf(6, 8, 30, 30)}${roseAt(0, 0, 0.62, t)}`, '-40 -40 80 80', 'tm-pinrose');

  // pembatas: garis – mawar kecil – garis
  const DIV = svg(`<path d="M4 12H46M74 12h42" stroke="#d9a3a6" stroke-width=".9"/>${leaf(48, 12, 10, 200, 1)}${leaf(72, 12, 10, -20)}${roseAt(60, 12, 0.3, 'rose')}`, '0 0 120 24', 'tm-div');

  // gapura taman: sulur & mawar di sekeliling bingkai melengkung (viewBox 240×330, foto: x 20–220, y 20–330)
  function archVine() {
    const out = [];
    let k = 0;
    const put = (x, y, tan) => { const s = k++ % 2 ? 1 : -1; out.push(leaf(x, y, 20 + (k % 3) * 4, tan + s * 48, k % 2)); };
    for (let y = 318; y > 128; y -= 23) put(20, y, -90);
    for (let p = 180; p >= 0; p -= 15) { const x = 120 + 100 * Math.cos(rad(p)), y = 120 - 100 * Math.sin(rad(p)); put(x, y, (Math.atan2(Math.cos(rad(p)), Math.sin(rad(p))) * 180) / Math.PI); }
    for (let y = 128; y < 320; y += 26) put(220, y, 90);
    return `<svg class="tm-arch__vine" viewBox="0 0 240 330" aria-hidden="true">
      <path class="tm-arch__line" pathLength="1" d="M20 330V120A100 100 0 0 1 220 120V330" fill="none" stroke="#86a07a" stroke-width="1.6"/>
      <g class="tm-arch__leaves">${out.join('')}</g>
      ${budAt(118, 6, 0.7, 0, 'peach')}${dots(160, 26)}${dots(16, 240)}
      <g class="tm-arch__roses">
        ${roseAt(44, 52, 0.78, 'rose', 0, 'style="--i:0"')}${roseAt(22, 92, 0.6, 'peach', 20, 'style="--i:1"')}${roseAt(74, 28, 0.56, 'blush', 40, 'style="--i:2"')}
        ${roseAt(214, 70, 0.5, 'blush', 10, 'style="--i:3"')}
        ${roseAt(222, 290, 0.74, 'blush', 0, 'style="--i:4"')}${roseAt(206, 318, 0.56, 'rose', 30, 'style="--i:5"')}
      </g>
    </svg>`;
  }

  // karangan bunga melingkar (viewBox 300×300) untuk hitung mundur
  function wreath() {
    const out = [];
    for (let a = 0, k = 0; a < 360; a += 13, k++) {
      const x = 150 + Math.cos(rad(a)) * 126, y = 150 + Math.sin(rad(a)) * 126;
      out.push(leaf(x, y, 22 + (k % 3) * 3, a + 90 + (k % 2 ? 38 : -38), k % 2));
    }
    const at = (a, r = 126) => [150 + Math.cos(rad(a)) * r, 150 + Math.sin(rad(a)) * r];
    const R = (a, s, t, r) => { const [x, y] = at(a, r); return roseAt(x, y, s, t, a); };
    const B = (a, t, rot) => { const [x, y] = at(a, 132); return budAt(x, y, 0.62, rot, t); };
    return `<svg class="tm-wreath__svg" viewBox="0 0 300 300" aria-hidden="true">
      <circle cx="150" cy="150" r="126" fill="none" stroke="#86a07a" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="112" fill="none" stroke="#e7c3c1" stroke-width=".8" stroke-dasharray="2 5"/>
      ${out.join('')}
      ${B(100, 'blush', 160)}${B(160, 'peach', 200)}${B(-80, 'rose', -10)}${B(-10, 'blush', 60)}
      ${dots(at(118)[0], at(118)[1])}${dots(at(-30)[0], at(-30)[1])}
      ${R(150, 0.6, 'peach')}${R(118, 0.56, 'blush', 128)}${R(133, 0.82, 'rose')}
      ${R(-52, 0.66, 'blush')}${R(-30, 0.5, 'peach', 128)}
    </svg>`;
  }

  // kelopak melayang
  const petals = (n, cls, seed) => Array.from({ length: n }, (_, i) => {
    const r = (m) => ((Math.sin((i + 1) * 12.9898 * m + seed) * 43758.5453) % 1 + 1) % 1;
    const tone = ['#f3c1c1', '#f8d6cf', '#f6c3a6', '#e9a5ad', '#fbe2dc'][i % 5];
    return `<i style="--x:${Math.round(r(1) * 100)}%;--y:${Math.round(r(2) * 100)}%;--s:${(0.65 + r(3) * 0.7).toFixed(2)};--d:${(r(4) * 1).toFixed(2)};--r:${Math.round(r(5) * 360)}deg;--c:${tone}"></i>`;
  }).join('');

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      // judul acara bawaan mesin (untuk pernikahan) diganti nuansa lamaran
      d.events.forEach((e) => {
        if (e.key === 'akad' && /^akad( nikah)?$/i.test(e.title)) e.title = 'Acara Lamaran';
        if (e.key === 'resepsi' && /^resepsi$/i.test(e.title)) e.title = 'Ramah Tamah';
      });
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const dt = h.parseDate(e0.start);
      const fmt = (o, x = dt) => (x ? new Intl.DateTimeFormat('id-ID', o).format(x) : '');
      const longDate = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
      const dotDate = dt ? `${pad(dt.getDate())} · ${pad(dt.getMonth() + 1)} · ${dt.getFullYear()}` : '';
      const city = (e0.address || e0.place || '').split(',').pop().trim();
      const coverPhoto = d.noPhoto ? '' : d.cover || d.couplephoto;
      const heroPhoto = d.noPhoto ? '' : d.couplephoto || d.cover;
      const t = (s) => h.time(s).replace(':', '.');
      const nm = `${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}`;
      const head = (kick, title, cls = '') => `<header class="tm-head ${cls}" data-reveal><small>${kick}</small><h2>${title}</h2>${DIV}</header>`;
      const mono = (cls) => `<div class="tm-mono ${cls || ''}" role="img" aria-label="${h.esc(g.nick)} &amp; ${h.esc(b.nick)}"><span>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</span></div>`;
      const guest = h.guest || 'Tamu Undangan';

      const person = (p, role, child, tone) => `
        <article class="tm-person" data-reveal>
          <div class="tm-person__frame">
            <div class="tm-person__oval">${p.photo && !d.noPhoto ? h.img(p.photo, p.name) : `<div class="tm-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}</div>
            ${pinRose(tone)}
          </div>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        return `
        <article class="tm-card tm-event ${i % 2 ? 'is-r' : ''}" data-reveal>
          ${pinRose(i % 2 ? 'peach' : 'rose')}
          <small>${i ? 'Acara Kedua' : 'Acara Utama'}</small>
          <h3>${h.esc(e.title)}</h3>
          <div class="tm-event__date"><b>${ed ? pad(ed.getDate()) : ''}</b><span>${h.esc(fmt({ weekday: 'long' }, ed))}<br>${h.esc(fmt({ month: 'long', year: 'numeric' }, ed))}</span></div>
          <p class="tm-event__time">Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          ${e.place || e.address ? `<p class="tm-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>` : ''}
          <div class="tm-event__btns">
            ${e.maps ? `<a class="tm-btn tm-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Peta</span></a>` : ''}
            <a class="tm-btn tm-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Kalender</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><b data-cd="${k}">00</b><small>${label}</small></div>`;

      return `
${defs()}

<!-- Sampul: gapura taman mawar & kartu catatan -->
<section class="tm-cover" id="cover">
  <div class="tm-wash" aria-hidden="true"></div>
  <div class="tm-petals tm-petals--fall" aria-hidden="true">${petals(9, '', 3)}</div>
  <div class="tm-cover__in">
    <small class="tm-cover__kicker">Undangan Lamaran</small>
    <div class="tm-arch">
      <div class="tm-arch__photo">${coverPhoto ? h.img(coverPhoto, `${g.nick} & ${b.nick}`) : mono('tm-mono--arch')}</div>
      ${archVine()}
      <div class="tm-note"><i aria-hidden="true"></i><span>Kami akan<br>bertunangan</span></div>
    </div>
    <h1 class="tm-cover__names">${nm}</h1>
    ${longDate ? `<p class="tm-cover__date">${h.esc(longDate)}</p>` : ''}
    <div class="tm-cover__to">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b class="${guest.length > 24 ? 'is-long' : ''}">${h.esc(guest)}</b>
    </div>
    <button type="button" class="tm-btn tm-btn--rose tm-cover__btn" data-open>${I.open}<span>Buka Undangan</span></button>
  </div>
  <!-- animasi buka: kuncup mekar menjadi buket, pita terlepas, kelopak melayang -->
  <div class="tm-open" aria-hidden="true">
    <div class="tm-open__bq">${bouquet('tm-bq--open', true)}</div>
    <p class="tm-open__txt">${nm}</p>
    <div class="tm-petals tm-petals--drift">${petals(18, '', 7)}</div>
  </div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="tm-sec tm-hero" data-shot="hero">
    <div class="tm-wash" aria-hidden="true"></div>
    <div class="tm-petals tm-petals--fall" aria-hidden="true">${petals(6, '', 11)}</div>
    <small class="tm-kicker" data-reveal>Dengan penuh sukacita</small>
    <div class="tm-hero__art ${heroPhoto ? '' : 'is-ill'}" data-reveal>
      ${heroPhoto ? `<div class="tm-hero__photo">${h.img(heroPhoto, `${g.nick} & ${b.nick}`)}</div>${spray('tm-hero__spray')}` : bouquet('tm-hero__bq')}
    </div>
    <p class="tm-hero__pre" data-reveal>Acara Lamaran</p>
    <h1 class="tm-hero__names" data-reveal>${nm}</h1>
    ${dotDate ? `<p class="tm-hero__date" data-reveal>${h.esc(dotDate)}</p>` : ''}
    ${city ? `<p class="tm-hero__city" data-reveal>${h.esc(city)}</p>` : ''}
  </section>

  ${d.quote ? `
  <!-- Kutipan -->
  <section class="tm-sec tm-quote">
    <div class="tm-wash tm-wash--b" aria-hidden="true"></div>
    ${spray('tm-quote__spray')}
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${spray('tm-quote__spray tm-quote__spray--b')}
  </section>` : ''}

  <!-- Kedua calon -->
  <section class="tm-sec tm-couple" data-shot="couple">
    ${head('Dua Hati, Satu Niat', 'Kedua Calon')}
    <p class="tm-lead" data-reveal>Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami:</p>
    <div class="tm-people">
      ${person(g, 'Calon Pria', 'Putra', 'rose')}
      <span class="tm-people__amp" aria-hidden="true">&amp;</span>
      ${person(b, 'Calon Wanita', 'Putri', 'peach')}
    </div>
  </section>

  ${dt ? `
  <!-- Hitung mundur di dalam karangan bunga -->
  <section class="tm-sec tm-count-sec" data-shot="countdown">
    <div class="tm-wash" aria-hidden="true"></div>
    ${head('Simpan Tanggal', 'Menuju Hari Lamaran')}
    <div class="tm-wreath" data-reveal>
      ${wreath()}
      <div class="tm-wreath__in">
        <small>${h.esc(fmt({ weekday: 'long' }))}</small>
        <p class="tm-wreath__date">${h.esc(fmt({ day: 'numeric', month: 'long' }))}<span>${dt.getFullYear()}</span></p>
        <div class="tm-count" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      </div>
    </div>
    <p class="tm-lead" data-reveal>Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    <a class="tm-btn tm-btn--rose" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara: kartu catatan disemat mawar -->
  <section class="tm-sec tm-events-sec" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Acara Lamaran')}
    <div class="tm-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="tm-sec tm-story-sec" data-shot="story">
    <div class="tm-wash tm-wash--b" aria-hidden="true"></div>
    ${head('Cerita Kami', 'Kisah Kami')}
    <ol class="tm-story">${d.story.map((s, i) => `
      <li data-reveal><i aria-hidden="true">${svg(roseAt(0, 0, 0.34, ['rose', 'peach', 'blush'][i % 3]), '-12 -12 24 24')}</i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="tm-sec tm-gallery-sec" data-shot="gallery">
    ${head('Momen Kami', 'Galeri')}
    <div class="tm-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="tm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="tm-sec tm-rsvp-sec" data-shot="rsvp">
    <div class="tm-wash" aria-hidden="true"></div>
    ${head('Buku Tamu', 'Konfirmasi Kehadiran')}
    <form class="tm-card tm-form" data-rsvp data-reveal>
      ${pinRose('blush')}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="tm-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa &amp; harapan untuk kedua calon"></textarea></label>
      <button type="submit" class="tm-btn tm-btn--rose">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="tm-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="tm-sec tm-gift-sec" data-shot="gift">
    ${head('Doa &amp; Restu', 'Tanda Kasih')}
    <p class="tm-lead" data-reveal>Doa restu Anda sudah lebih dari cukup bagi kami. Namun bila berkenan memberi tanda kasih, dapat melalui:</p>
    <div class="tm-gifts">
      ${d.gifts.map((x) => `
      <article class="tm-gcard" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${pinRose('peach')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="tm-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="tm-gcard tm-gcard--addr" data-reveal>
        <header><small>Kirim Kado</small><i aria-hidden="true">${I.gift}</i></header>
        <p>${h.esc(d.giftAddress)}</p>
        <footer><span></span><button type="button" class="tm-copy" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button></footer>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="tm-sec tm-wishes-sec" data-shot="wishes">
    ${head('Untaian Doa', 'Ucapan &amp; Doa')}
    <div class="tm-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="tm-sec tm-end">
    <div class="tm-wash" aria-hidden="true"></div>
    <div class="tm-petals tm-petals--fall" aria-hidden="true">${petals(6, '', 17)}</div>
    ${bouquet('tm-end__bq')}
    <h2 data-reveal>Terima Kasih</h2>
    <p class="tm-closing" data-reveal>Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih. Mohon doakan agar niat baik kami dilancarkan hingga hari bahagia.</p>
    <small class="tm-kicker">Kami yang berbahagia</small>
    <p class="tm-end__names">${nm}</p>
    ${g.parents || b.parents ? `<p class="tm-end__fam">Beserta keluarga besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    ${d.photoCredit ? `<small class="tm-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="tm-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="tm-lightbox" hidden><button type="button" class="tm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="tm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="tm-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.tm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → kuncup mekar satu per satu menjadi buket → pita terlepas → kelopak melayang → isi undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 3300);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 3700);
      });
    },
  };
})();
