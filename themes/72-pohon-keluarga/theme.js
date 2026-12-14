/* Tema 72 — Pohon Keluarga (Reuni / Kumpul Keluarga Besar)
 * Kumpul keluarga besar / trah yang hangat & menyentuh. Motif pusat: pohon beringin keluarga bergaya cat air botani
 * (dahan menyebar, akar gantung, akar tanah, daun-daun & label nama kertas kraft yang bergantung di dahan),
 * daun kering yang dipres, tali rami, label kraft & sudut album foto keluarga jadul.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek apa pun).
 * Sampul: pohon beringin besar dengan label nama berayun, nama trah, label kraft "Kepada Yth." untuk tamu.
 * "Buka Undangan": sebutir biji jatuh ke tanah, tunas tumbuh menjadi batang, akar menjalar, dahan menyebar,
 * daun bermunculan & label nama berayun di dahan, lalu "Kumpul Keluarga Besar" + nama penyelenggara muncul.
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom data (tab Reuni):
 *   anak_nama = penyelenggara (mis. "Keluarga Besar Mbah Karto Wiryo") · anak_panggilan = nama singkat ("Trah Karto")
 *   anak_angkatan = generasi / tahun ("Generasi ke-4") · anak_keterangan = tagline (opsional) · anak_arti = sambutan (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Kumpul Keluarga Besar") · resepsi_* = acara 2 (opsional)
 *   kutipan · jamuan · cerita (jejak keluarga) · galeri · rekening / alamat_kado = Kas Keluarga (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    user: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    leaf: svg('<path d="M5 19C5 10 10 5 20 4c-1 10-6 15-15 15z"/><path d="M5 19l9-9"/>'),
    home: svg('<path d="M3.5 11 12 4l8.5 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>'),
  };
  const C = { forest: '#2f4a32', olive: '#6b7a3a', sage: '#9aab74', moss: '#4f6b3c', terra: '#b65a3a', honey: '#d39b3a', parch: '#f4ead5', kraft: '#c8a072', ink: '#3b2a1e', bark: '#5a3d26' };

  // PRNG kecil berbiji agar daun selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const LEAF = 'M0 0C3-5.5 10-6 15 0C10 6 3 5.5 0 0Z';
  const LEAVES = (() => {
    const r = rng(7), out = [], cols = [C.forest, C.moss, C.olive, C.olive, C.sage, C.moss, C.honey, C.forest, C.sage, C.terra];
    while (out.length < 140) {
      const x = 28 + r() * 344, y = 34 + r() * 178;
      const a = ((x - 200) / 172) ** 2 + ((y - 128) / 80) ** 2, b = ((x - 200) / 112) ** 2 + ((y - 82) / 54) ** 2;
      if (a > 1 && b > 1) continue;
      out.push({ x: x.toFixed(1), y: y.toFixed(1), rot: Math.round(r() * 360), s: (0.75 + r() * 0.6).toFixed(2), c: cols[Math.floor(r() * cols.length)] });
    }
    return out;
  })();
  const TAGS = [[62, 162, 20], [112, 183, 26], [158, 192, 40], [242, 192, 40], [288, 183, 26], [338, 162, 20]];
  const TAG_NAMES = ['Kakek', 'Nenek', 'Om', 'Tante', 'Cucu', 'Cicit'];

  // pohon beringin keluarga: kotak 0 0 400 400, permukaan tanah di y=334
  const TREE = ({ id = 'pkt', cls = '', soil = false, seed = false, tags = TAG_NAMES } = {}) => {
    const br = (d, w, k) => `<path class="pk-br" style="--k:${k}" d="${d}" pathLength="1" stroke-width="${w}"/>`;
    const branches = [
      ['M196 206C170 182 140 168 100 160', 13], ['M204 206C230 182 262 168 300 160', 13], ['M200 196C197 160 196 128 200 92', 12],
      ['M192 198C160 152 128 128 82 112', 9], ['M208 198C240 152 272 128 318 112', 9],
      ['M140 168C120 142 110 120 112 92', 5], ['M260 168C280 142 290 120 288 92', 5], ['M199 134C180 112 166 96 150 70', 5], ['M201 134C220 112 234 96 250 70', 5],
      ['M100 160C80 158 60 166 44 180', 5], ['M300 160C320 158 340 166 356 180', 5], ['M200 100C192 82 186 66 186 48', 4], ['M118 120C100 108 84 96 64 92', 4], ['M282 120C300 108 316 96 336 92', 4],
    ];
    const aerial = [88, 136, 264, 312].map((x, i) => `<path class="pk-air" style="--k:${i}" d="M${x} 158C${x + 3} 210 ${x - 3} 270 ${x + 1} 334" pathLength="1"/>`).join('');
    const roots = [
      ['M182 330C160 344 130 352 96 368', 6], ['M218 330C240 344 270 352 304 368', 6], ['M194 334C190 352 186 370 178 394', 5], ['M206 334C214 352 222 370 232 394', 5],
      ['M140 350C120 362 100 378 74 384', 3], ['M260 350C280 362 300 378 326 384', 3], ['M186 362C170 374 154 384 136 396', 2.5], ['M214 362C230 374 246 384 264 396', 2.5],
    ].map(([d, w], k) => `<path class="pk-root" style="--k:${k}" d="${d}" pathLength="1" stroke-width="${w}"/>`).join('');
    const blobs = [[200, 120, 168, 80, C.sage, .5], [118, 140, 78, 52, C.olive, .35], [284, 140, 78, 52, C.olive, .35], [200, 72, 104, 52, C.moss, .3], [200, 150, 120, 46, C.honey, .18]]
      .map(([cx, cy, rx, ry, f, o], k) => `<ellipse class="pk-blob" style="--k:${k};--o:${o}" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${f}"/>`).join('');
    const leaves = LEAVES.map((l, i) => `<g transform="translate(${l.x} ${l.y}) rotate(${l.rot}) scale(${l.s})"><path class="pk-leaf" style="--i:${i}" d="${LEAF}" fill="${l.c}"/></g>`).join('');
    const tagEls = TAGS.slice(0, tags.length).map(([x, y, len], i) => {
      const t = String(tags[i] || '');
      const fit = t.length > 6 ? ` textLength="34" lengthAdjust="spacingAndGlyphs"` : '';
      const ty = y + len;
      return `<g class="pk-htag" style="--k:${i}"><path d="M${x} ${y}V${ty}" stroke="#8a6a44" stroke-width="1.2"/>
        <path d="M${x - 21} ${ty + 7}L${x - 14} ${ty}H${x + 14}L${x + 21} ${ty + 7}V${ty + 27}H${x - 21}Z" fill="${C.kraft}" stroke="${C.bark}" stroke-width="1.2"/>
        <circle cx="${x}" cy="${ty + 5}" r="2.2" fill="${C.parch}" stroke="${C.bark}" stroke-width="1"/>
        <text x="${x}" y="${ty + 21.5}" text-anchor="middle" font-family="'Work Sans', sans-serif" font-weight="700" font-size="9.6" fill="${C.ink}"${fit}>${t}</text></g>`;
    }).join('');
    return `<svg class="pk-tree ${cls}" viewBox="0 0 400 400" aria-hidden="true">
      <defs>
        <filter id="${id}-wc" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".03" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="16"/></filter>
        <linearGradient id="${id}-tr" x1="0" x2="1"><stop offset="0" stop-color="#4a3220"/><stop offset=".45" stop-color="#7a5434"/><stop offset="1" stop-color="#4a3220"/></linearGradient>
      </defs>
      ${soil ? `<path class="pk-soil" d="M0 336C60 328 120 340 200 332S340 326 400 334V400H0Z" fill="#7a5638"/><path class="pk-soil" d="M0 336C60 328 120 340 200 332S340 326 400 334" fill="none" stroke="#5a3d26" stroke-width="3"/>
        ${[[40, 360], [96, 384], [150, 352], [262, 390], [318, 356], [366, 380], [214, 374]].map(([x, y]) => `<circle class="pk-soil" cx="${x}" cy="${y}" r="2.4" fill="#5a3d26" opacity=".6"/>`).join('')}`
        : `<ellipse cx="200" cy="350" rx="190" ry="34" fill="${C.olive}" opacity=".16" filter="url(#${id}-wc)"/>`}
      ${seed ? `<ellipse class="pk-seed" cx="200" cy="-14" rx="6" ry="8" fill="#6b4a2f" stroke="${C.ink}" stroke-width="1.4"/>
        <g class="pk-sprout"><path d="M200 334V312" stroke="${C.moss}" stroke-width="3" stroke-linecap="round"/><path d="M200 316C190 306 182 308 178 312C186 318 194 318 200 316Z" fill="${C.olive}"/><path d="M200 314C210 302 220 304 224 308C216 316 206 316 200 314Z" fill="${C.sage}"/></g>` : ''}
      <g class="pk-roots" fill="none" stroke="${C.bark}" stroke-linecap="round">${roots}</g>
      <g class="pk-canopy" filter="url(#${id}-wc)">${blobs}</g>
      <g class="pk-airs" fill="none" stroke="#7a5434" stroke-width="2" stroke-linecap="round" opacity=".75">${aerial}</g>
      <path class="pk-trunk" d="M168 336C180 302 186 262 186 222C186 204 182 192 176 182H224C218 192 214 204 214 222C214 262 220 302 232 336Z" fill="url(#${id}-tr)" stroke="${C.ink}" stroke-width="1.6"/>
      <path class="pk-trunk" d="M196 330C194 300 196 270 194 240M206 320C208 290 204 260 207 232M188 300C186 290 190 280 189 270" fill="none" stroke="#3b2a1e" stroke-width="1.4" opacity=".55" stroke-linecap="round"/>
      <g class="pk-brs" fill="none" stroke="${C.bark}" stroke-linecap="round">${branches.map(([d, w], k) => br(d, w, k)).join('')}</g>
      <g class="pk-leaves">${leaves}</g>
      <g class="pk-htags">${tagEls}</g>
    </svg>`;
  };

  // irisan batang pohon untuk hitung mundur: cincin tahun bergelombang
  const RINGS = (() => {
    const r = rng(19);
    const ring = (rad, wob, ph) => {
      let p = '';
      for (let i = 0; i <= 72; i++) {
        const a = (i / 72) * Math.PI * 2;
        const rr = rad + Math.sin(a * 3 + ph) * wob + Math.sin(a * 5 + ph * 2) * wob * 0.5;
        p += (i ? 'L' : 'M') + (150 + Math.cos(a) * rr).toFixed(1) + ' ' + (150 + Math.sin(a) * rr * 0.96).toFixed(1);
      }
      return p + 'Z';
    };
    let rings = '';
    for (let k = 0; k < 13; k++) { const rad = 14 + k * 9.4; rings += `<path d="${ring(rad, 1 + k * 0.28, r() * 6)}" fill="none" stroke="#a87545" stroke-width="${k % 3 === 0 ? 2.2 : 1.1}" opacity="${k % 2 ? .55 : .85}"/>`; }
    return `<svg class="pk-slab__art" viewBox="0 0 300 300" aria-hidden="true">
      <path d="${ring(146, 3, 1)}" fill="#5a3d26"/>
      <path d="${ring(146, 3, 1)}" fill="none" stroke="#3b2a1e" stroke-width="3" stroke-dasharray="3 7"/>
      <path d="${ring(134, 2.4, 2)}" fill="#e6c693" stroke="#8a5f38" stroke-width="2"/>
      ${rings}
      <path d="M150 150L262 108M150 150L70 238" stroke="#8a5f38" stroke-width="1" opacity=".45"/>
      <circle cx="150" cy="150" r="6" fill="#8a5f38"/>
    </svg>`;
  })();

  // daun kering yang dipres (aksen dekoratif)
  const PRESSED = (cls, c = C.olive) => `<svg class="pk-pressed ${cls}" viewBox="0 0 60 100" aria-hidden="true"><path d="M30 96C30 70 30 40 30 6" stroke="${C.bark}" stroke-width="2" fill="none"/><path d="M30 8C8 26 4 58 30 86C56 58 52 26 30 8Z" fill="${c}" opacity=".85"/><path d="M30 30L18 22M30 44L14 34M30 58L16 50M30 30L42 22M30 44L46 34M30 58L44 50M30 72L20 66M30 72L40 66" stroke="${C.parch}" stroke-width="1.4" opacity=".6"/></svg>`;
  const TWINE = `<svg class="pk-twine" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 40C26 28 34 20 30 4M30 4C22 -2 12 2 16 8C20 14 30 10 30 4ZM30 4C38 -2 48 2 44 8C40 14 30 10 30 4Z" fill="none" stroke="#a07a4c" stroke-width="2.2" stroke-linecap="round"/></svg>`;
  const CORNERS = '<i class="pk-cn pk-cn--tl"></i><i class="pk-cn pk-cn--tr"></i><i class="pk-cn pk-cn--bl"></i><i class="pk-cn pk-cn--br"></i>';

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Keluarga';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim();
      const tagline = c.info || 'Satu Akar, Seribu Cabang';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Kumpul Keluarga Besar' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="pk-head"><span class="pk-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="pk-head__vine" aria-hidden="true"></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="pk-tag ${i % 2 ? 'pk-tag--b' : ''}" data-reveal>
          ${TWINE}<i class="pk-tag__hole" aria-hidden="true"></i>
          <p class="pk-tag__no">Acara ${i + 1}</p>
          <h3 class="pk-tag__title">${h.esc(title(e))}</h3>
          <div class="pk-tag__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          <p class="pk-tag__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="pk-tag__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="pk-tag__btns">
            <a class="pk-btn pk-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="pk-btn pk-btn--sm pk-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="pk-slab__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="pk-kas" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="pk-btn pk-btn--sm pk-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: pohon beringin keluarga, label nama berayun, label kraft untuk tamu -->
<section class="pk-cover" id="cover" data-shot="cover">
  <div class="pk-c-frame" aria-hidden="true">${CORNERS}</div>
  <div class="pk-c-fall" aria-hidden="true">
    <span style="left:8%;--d:0s;--x:30px">${PRESSED('', C.honey)}</span><span style="left:78%;--d:-3s;--x:-40px">${PRESSED('', C.olive)}</span><span style="left:46%;--d:-6s;--x:24px">${PRESSED('', C.terra)}</span>
  </div>
  <p class="pk-c-top"><span>Kumpul Keluarga Besar</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt)}</span>` : ''}</p>
  <div class="pk-c-tree">${TREE({ id: 'pkcv' })}</div>
  <div class="pk-c-name">
    <p class="pk-c-tagline">${h.esc(tagline)}</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="pk-c-full">${h.esc(name)}</p>` : ''}
  </div>
  <div class="pk-c-guest">
    ${TWINE}<i class="pk-tag__hole" aria-hidden="true"></i>
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga</span>
  </div>
  ${dt0 ? `<p class="pk-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="pk-c-actions"><button type="button" class="pk-btn pk-btn--big" data-open>${I.leaf}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: biji jatuh → tunas → batang → dahan menyebar → daun & label nama -->
  <div class="pk-op" aria-hidden="true">
    <div class="pk-op__txt">
      <p class="pk-op__kick">Kumpul Keluarga Besar</p>
      <p class="pk-op__name">${h.esc(name)}</p>
      <p class="pk-op__tag">${h.esc(tagline)}</p>
    </div>
    <div class="pk-op__tree">${TREE({ id: 'pkop', soil: true, seed: true })}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + keluarga -->
  <section class="pk-sec pk-sec--parch pk-fam" data-shot="couple">
    ${PRESSED('pk-deco pk-deco--l', C.honey)}${PRESSED('pk-deco pk-deco--r', C.olive)}
    <p class="pk-hello" data-reveal>Salam hangat untuk seluruh keluarga</p>
    <p class="pk-lead" data-reveal>Dengan penuh rasa syukur dan rindu, kami mengundang Bapak/Ibu/Saudara/i, anak, cucu, dan cicit seluruh keturunan untuk pulang dan berkumpul kembali dalam satu rumah, satu meja, satu cerita:</p>
    <article class="pk-album" data-reveal>
      <div class="pk-album__pic">
        ${photo ? `<figure class="pk-photo">${CORNERS}${h.img(photo, 'Foto ' + name)}<figcaption>${h.esc(nick)}</figcaption></figure>`
          : `<div class="pk-medal">${TREE({ id: 'pkfm', tags: ['Kakek', 'Nenek', 'Anak', 'Anak', 'Cucu', 'Cicit'] })}</div>`}
      </div>
      <p class="pk-album__kick">Keluarga Besar</p>
      <h3 class="pk-album__name">${h.esc(name)}</h3>
      ${name !== nick ? `<p class="pk-album__nick">${h.esc(nick)}</p>` : ''}
      ${yearTxt ? `<span class="pk-badge">${I.leaf}<span>${h.esc(yearTxt)}</span></span>` : ''}
      <p class="pk-album__tag">“${h.esc(tagline)}”</p>
      ${g.name || d.contact ? `<ul class="pk-album__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="pk-letter" data-reveal><small>Sepucuk surat dari panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="pk-sec pk-sec--sage">
    ${head('', 'Petuah', 'Sepatah Kata')}
    <figure class="pk-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (label kraft bertali rami) + cincin tahun -->
  <section class="pk-sec pk-sec--kraft pk-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="pk-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="pk-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="pk-btn pk-btn--sm pk-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="pk-slab" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="pk-slab__cap">Menghitung hari menuju pulang</p>
      <div class="pk-slab__disc">${RINGS}
        <div class="pk-slab__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      </div>
      <p class="pk-slab__foot">Setiap lingkar, satu tahun kebersamaan</p>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="pk-sec pk-sec--parch pk-menu">
    ${head('', 'Dari Dapur Keluarga', 'Hidangan Bersama')}
    <article class="pk-recipe" data-reveal>
      <p class="pk-recipe__h">Resep warisan, dimasak bersama</p>
      <ul>${d.dishes.map((x) => `<li>${I.leaf}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="pk-recipe__f">Disiapkan dengan cinta oleh para ibu & bapak di dapur keluarga.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="pk-sec pk-sec--soil pk-story-sec">
    ${head('story', 'Silsilah', 'Jejak Keluarga')}
    <p class="pk-lead pk-lead--light" data-reveal>Dari satu pasang akar, tumbuh cabang-cabang yang kini menaungi kita semua.</p>
    <div class="pk-story-wrap">
      <svg class="pk-story__root" viewBox="0 0 40 100" preserveAspectRatio="none" aria-hidden="true"><path d="M20 0C14 20 26 35 18 55S24 85 20 100" fill="none" stroke="#c8a072" stroke-width="5" vector-effect="non-scaling-stroke" stroke-linecap="round"/></svg>
      <ol class="pk-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="pk-story__slice"><b>${h.esc(s.date)}</b></span>
        <div class="pk-story__card">${PRESSED('pk-story__leaf', [C.olive, C.honey, C.terra][i % 3])}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
      </ol>
    </div>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="pk-sec pk-sec--parch">
    ${head('gallery', 'Album Keluarga', 'Galeri Kenangan')}
    <div class="pk-gallery">${d.gallery.map((u, i) => `
      <button class="pk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${CORNERS}${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP: daftar hadir keluarga -->
  <section class="pk-sec pk-sec--sage pk-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Daftar Hadir Keluarga')}
    <form class="pk-ledger" data-rsvp data-reveal>
      ${CORNERS}
      <p class="pk-ledger__h">${I.home}<span>Buku Hadir · ${h.esc(nick)}</span></p>
      <label>Nama keluarga<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Budi"></label>
      <fieldset class="pk-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah anggota keluarga yang datang<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Pesan &amp; doa untuk keluarga<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis pesan untuk keluarga besar ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="pk-btn">${I.send}<span>Kirim Daftar Hadir</span></button>
      <p class="pk-form__done" data-rsvp-done hidden>Terima kasih, nama keluarga Anda sudah tercatat. Sampai jumpa di rumah!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="pk-sec pk-sec--parch pk-gifts">
    ${head('gift', 'Gotong Royong', 'Kas Keluarga')}
    <p class="pk-lead" data-reveal>Bagi yang berkenan, iuran sukarela untuk kas keluarga (konsumsi, dokumentasi &amp; kenang-kenangan) dapat dititipkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="pk-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan: catatan dari keluarga -->
  <section class="pk-sec pk-sec--kraft pk-wishes-sec">
    ${head('wishes', 'Dari Sanak Saudara', 'Ucapan Keluarga')}
    <div class="pk-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="pk-footer">
    <div class="pk-footer__tree">${TREE({ id: 'pkft', tags: [] })}</div>
    <p class="pk-footer__big">Sampai jumpa di rumah keluarga</p>
    <p class="pk-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i beserta keluarga adalah dahan yang membuat pohon ini tetap rindang. Terima kasih, dan mari pulang.</p>
    <small class="pk-footer__cap">Dengan hangat, kami yang menanti</small>
    <p class="pk-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="pk-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    ${d.photoCredit ? `<small class="pk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="pk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="pk-lightbox" hidden><button class="pk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="pk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="pk-wish"><span class="pk-wish__ico">${I.leaf}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.pk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → biji jatuh ke tanah → tunas → batang tumbuh & akar menjalar → dahan menyebar
      // → daun bermunculan & label nama berayun → "Kumpul Keluarga Besar" + penyelenggara → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 4700);
        setTimeout(() => cover.classList.add('is-reveal'), 5000);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5400);
      });
    },
  };
})();
