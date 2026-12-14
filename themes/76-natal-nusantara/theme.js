/* Tema 76 — Natal Nusantara (Perayaan Natal)
 * Undangan ibadah & perayaan Natal bernuansa adat Nusantara yang anggun dan meriah: merah marun, hitam, emas hangat & krem.
 * Motif pusat: gereja kampung putih bermenara lonceng di antara bukit & sawah berundak, rumah panggung beratap pelana
 * melengkung di kejauhan, Bintang Natal emas bercincin. Pendukung: pita tenun bergaris dengan deretan belah ketupat
 * (terinspirasi umum dari tenun ikat / ulos — pola orisinal, bukan salinan motif adat tertentu), tepi kain berumbai,
 * gigi segitiga emas, sel hitung mundur berbentuk belah ketupat.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek / nama gereja apa pun).
 * "Buka Undangan": benang lungsin turun satu per satu, benang pakan menyilang kiri-kanan sampai selembar kain tenun
 * terbentuk, lalu kain terbelah ke kiri & kanan menyingkap gereja kampung di bawah bintang + "Selamat Natal".
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara · anak_panggilan = nama singkat · anak_angkatan = "Natal 2027"
 *   anak_keterangan = tema Natal (opsional) · subtema (opsional) · anak_arti = sambutan (opsional)
 *   pria_nama = ketua panitia · pengkhotbah = pelayan firman · narahubung · dress_code · foto_sampul / anak_foto (semua opsional)
 *   akad_* = acara 1 (bawaan "Ibadah Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   susunan_acara = "jam|acara" per baris (opsional) · kutipan / kutipan_sumber · jamuan · cerita · galeri · rekening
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
    book: svg('<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    star: svg('<path d="M12 1.5l2 8.5 8.5 2-8.5 2-2 8.5-2-8.5-8.5-2 8.5-2z"/>'),
    dia: svg('<path d="M12 2l10 10-10 10L2 12z"/><path d="M12 7l5 5-5 5-5-5z" opacity=".55"/>'),
    bell: svg('<path d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15z"/><path d="M10 21a2 2 0 0 0 4 0M12 3v2"/>'),
  };
  const C = { blk: '#12070a', mar: '#6e1423', marD: '#3d0a14', gold: '#d4a24c', goldL: '#f0cf86', cream: '#f6ecd8' };

  // PRNG kecil berbiji agar bintang selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const starPath = (cx, cy, L, S, inner, down = L) => {
    let p = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? inner : (i % 4 === 0 ? (i === 8 ? down : L) : S);
      p += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1);
    }
    return p + 'Z';
  };
  const TW = (() => {
    const r = rng(1225), out = [];
    while (out.length < 30) {
      const x = 8 + r() * 384, y = 6 + r() * 170;
      if (Math.hypot(x - 200, y - 70) < 58) continue;
      out.push({ x: x.toFixed(1), y: y.toFixed(1), s: (0.6 + r() * 1.1).toFixed(2), d: (r() * 4).toFixed(2), i: out.length });
    }
    return out;
  })();

  // pemandangan gereja kampung: kotak 0 0 400 340, bintang di (200,70), tanah gereja y=276
  const SCENE = ({ id = 'nns', cls = '' } = {}) => {
    const tw = TW.map((t) => `<circle class="nn-tw" style="--d:${t.d}s;--i:${t.i}" cx="${t.x}" cy="${t.y}" r="${t.s}"/>`).join('');
    const house = (x, y, s) => `<g class="nn-house" transform="translate(${x} ${y}) scale(${s})"><path d="M-11 6V20M-4 6V20M4 6V20M11 6V20" fill="none" stroke-width="2.2"/><path d="M-14-6H14V7H-14Z"/><path class="nn-house__roof" d="M-31-22C-15-8 15-8 31-22L22-5C10 1-10 1-22-5Z"/><rect class="nn-house__win" x="-3" y="-3" width="6" height="5"/></g>`;
    const tree = (x, y, s) => `<g class="nn-tree" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0V-14" fill="none" stroke-width="2.4"/><circle cy="-22" r="9"/><circle cx="-7" cy="-16" r="6.5"/><circle cx="7" cy="-16" r="6.5"/></g>`;
    const palm = (x, y, s) => `<g class="nn-tree" transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C1-14 3-26 1-40" fill="none" stroke-width="3"/><path d="M1-40C-8-44-16-42-22-36C-14-40-6-39 1-40ZM1-40C10-46 18-44 24-38C16-41 8-40 1-40ZM1-40C-4-50-12-54-18-54C-10-50-4-46 1-40ZM1-40C6-50 14-53 20-52C12-49 6-45 1-40Z"/></g>`;
    const ray = (pts, k) => `<polygon class="nn-ray" style="--k:${k}" points="${pts}" fill="url(#${id}-ray)"/>`;
    return `<svg class="nn-scene ${cls}" viewBox="0 0 400 340" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-glow" cx="200" cy="70" r="110" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".55"/><stop offset=".4" stop-color="${C.gold}" stop-opacity=".16"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}-ray" cx="200" cy="70" r="150" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff4d6"/><stop offset=".3" stop-color="${C.goldL}" stop-opacity=".8"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}-cg" cx="208" cy="250" r="95" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".38"/><stop offset="1" stop-color="${C.goldL}" stop-opacity="0"/></radialGradient>
      </defs>
      <g class="nn-tws">${tw}</g>
      <g class="nn-starg">
        <circle class="nn-glow" cx="200" cy="70" r="110" fill="url(#${id}-glow)"/>
        <g class="nn-rays">${ray('197,70 203,70 200,0', 0)}${ray('196,70 204,70 200,196', 0)}${ray('200,67 200,73 92,70', 1)}${ray('200,67 200,73 308,70', 1)}${ray('198,68 202,72 160,32', 2)}${ray('198,72 202,68 240,32', 2)}${ray('198,68 202,72 162,110', 2)}${ray('198,72 202,68 238,110', 2)}</g>
        <circle class="nn-ring" cx="200" cy="70" r="19" fill="none" stroke="${C.goldL}" stroke-width=".9" stroke-dasharray="2 3"/>
        <path d="${starPath(200, 70, 24, 10, 3.6, 32)}" fill="#fff6dc" stroke="${C.gold}" stroke-width="1"/>
        <circle cx="200" cy="70" r="3.8" fill="#fff"/>
      </g>
      <path class="nn-hill nn-hill--3" d="M0 214C60 190 120 196 170 206S290 184 400 200V340H0Z"/>
      ${house(62, 202, .9)}${house(340, 194, .78)}
      <path class="nn-hill nn-hill--2" d="M0 250C70 234 130 242 176 260H250C300 244 350 234 400 244V340H0Z"/>
      <g class="nn-terrace" fill="none"><path d="M0 266C60 254 110 258 160 272"/><path d="M0 282C50 272 100 276 140 290"/><path d="M400 260C340 252 292 256 262 268"/><path d="M400 276C350 268 300 272 270 286"/></g>
      ${tree(122, 270, 1)}${tree(290, 270, .9)}${tree(310, 266, .66)}
      <ellipse class="nn-cglow" cx="208" cy="250" rx="95" ry="60" fill="url(#${id}-cg)"/>
      <g class="nn-church">
        <rect class="nn-wall" x="150" y="192" width="28" height="86"/>
        <path class="nn-roof" d="M145 195L164 150L183 195Z"/>
        <path class="nn-cross" d="M164 132V151M158.5 138H169.5" fill="none" stroke-width="2.4" stroke-linecap="round"/>
        <path class="nn-hole" d="M157 216V207A7 7 0 0 1 171 207V216Z"/>
        <path class="nn-bell" d="M160.5 214C160.5 210 161.5 207 164 207S167.5 210 167.5 214ZM163 214.5h2v1.6h-2Z"/>
        <path class="nn-win" d="M160 252V243A4 4 0 0 1 168 243V252Z"/>
        <rect class="nn-wall" x="176" y="226" width="70" height="52"/>
        <path class="nn-wall" d="M176 228L211 202L246 228Z"/>
        <path class="nn-roof" d="M169 231L211 198L253 231L247 233L211 205L175 233Z"/>
        <circle class="nn-win" cx="211" cy="217" r="4.6"/>
        <path class="nn-win" d="M184 262V249A4.5 4.5 0 0 1 193 249V262Z"/>
        <path class="nn-win" d="M229 262V249A4.5 4.5 0 0 1 238 249V262Z"/>
        <path class="nn-door" d="M203 278V258A8 8 0 0 1 219 258V278Z"/>
      </g>
      <path class="nn-hill nn-hill--1" d="M0 298C80 282 150 274 200 278S330 290 400 282V340H0Z"/>
      <path class="nn-path" d="M204 279C200 300 180 318 146 340H262C236 318 222 300 218 279Z"/>
      ${palm(30, 306, 1)}${palm(372, 300, .9)}
    </svg>`;
  };

  // susunan pita tenun untuk animasi buka (lungsin + pakan), dipakai dua kali (belahan kiri & kanan)
  const LOOM = (() => {
    let s = '<div class="nn-loom">';
    for (let i = 0; i < 16; i++) s += `<i class="nn-warp" style="--i:${i}"></i>`;
    const kinds = ['a', 'b', 'c', 'b', 'a', 'd', 'a', 'b', 'c', 'b', 'a'];
    kinds.forEach((k, j) => { s += `<b class="nn-weft nn-weft--${k}" style="--j:${j}"></b>`; });
    return s + '<span class="nn-loom__dia"></span></div>';
  })();

  const BAND = (cls = '') => `<div class="nn-band ${cls}" aria-hidden="true"></div>`;
  const ORN = () => `<svg class="nn-orn" viewBox="0 0 180 16" aria-hidden="true"><path d="M4 8H64M116 8H176" stroke="currentColor" stroke-width="1"/><path d="M68 8l5-5 5 5-5 5zM102 8l5-5 5 5-5 5z" fill="currentColor" opacity=".6"/><path d="M90 0l8 8-8 8-8-8z" fill="currentColor"/><path d="M90 4.5l3.5 3.5L90 11.5 86.5 8z" fill="#fff6dc"/></svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim() || (h.year(e0.start) ? 'Natal ' + h.year(e0.start) : '');
      const theme = String(c.info || '').trim();
      const sub = String(d.subtheme || '').trim();
      const speaker = String(d.speaker || '').trim();
      const program = d.program || [];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="nn-head"><span class="nn-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2>${ORN()}</header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="nn-card" data-reveal>
          <div class="nn-card__strip"><span>${i ? 'Acara Kedua' : 'Acara Utama'}</span></div>
          <div class="nn-card__body">
            <h3 class="nn-card__title">${h.esc(title(e))}</h3>
            <div class="nn-card__date"><span>${h.esc(full.split(',')[0])}</span><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
            <p class="nn-card__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            ${e.place || e.address ? `<div class="nn-card__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
            ${!i && speaker ? `<p class="nn-card__speaker">${I.book}<span><small>Pelayan Firman</small>${h.esc(speaker)}</span></p>` : ''}
            <div class="nn-card__btns">
              <a class="nn-btn nn-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
              <a class="nn-btn nn-btn--sm nn-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="nn-cd__cell"><i aria-hidden="true"></i><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub2, copy) => `
        <article class="nn-gift" data-reveal>
          <div><small>${label}</small>${main}${sub2 ? `<span>${sub2}</span>` : ''}</div>
          <button type="button" class="nn-btn nn-btn--sm nn-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: gereja kampung di bawah bintang, berbingkai pita tenun -->
<section class="nn-cover" id="cover" data-shot="cover">
  ${BAND('nn-band--top')}
  <p class="nn-c-top"><span>Ibadah &amp; Perayaan Natal</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt.replace(/^natal\s*/i, ''))}</span>` : ''}</p>
  <div class="nn-c-scene">${SCENE({ id: 'nncv' })}</div>
  <div class="nn-c-name">
    <p class="nn-c-hello">Selamat Natal</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="nn-c-full">${h.esc(name)}</p>` : ''}
    ${theme ? `<p class="nn-c-theme">“${h.esc(theme)}”</p>` : ''}
  </div>
  <div class="nn-c-guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga terkasih</span>
  </div>
  ${dt0 ? `<p class="nn-c-date">${I.dia}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="nn-c-actions"><button type="button" class="nn-btn nn-btn--big" data-open>${I.star}<span>Buka Undangan</span></button></div>
  ${BAND('nn-band--bottom')}

  <!-- animasi buka: benang lungsin turun → pakan menyilang → kain tenun terbentuk → kain terbelah → gereja & Selamat Natal -->
  <div class="nn-op" aria-hidden="true">
    <div class="nn-op__stage">
      <div class="nn-op__scene">${SCENE({ id: 'nnop' })}</div>
      <div class="nn-op__txt">
        <p class="nn-op__kick">Selamat Natal</p>
        <p class="nn-op__name">${h.esc(name)}</p>
        ${theme || yearTxt ? `<p class="nn-op__tag">${h.esc(theme || yearTxt)}</p>` : ''}
      </div>
    </div>
    <div class="nn-half nn-half--l">${LOOM}</div>
    <div class="nn-half nn-half--r">${LOOM}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + penyelenggara -->
  <section class="nn-sec nn-sec--cream nn-hello-sec" data-shot="couple">
    <p class="nn-greet" data-reveal>Salam damai Natal</p>
    <p class="nn-lead" data-reveal>Dengan sukacita, kami mengundang Bapak/Ibu/Saudara/i beserta keluarga terkasih untuk bersama-sama merayakan kelahiran Tuhan Yesus Kristus dalam Ibadah &amp; Perayaan Natal:</p>
    <article class="nn-host" data-reveal>
      ${BAND('nn-band--card')}
      <div class="nn-host__in">
        <div class="nn-host__pic">
          ${photo ? `<figure class="nn-photo">${h.img(photo, 'Foto ' + name)}</figure>`
            : `<div class="nn-medal">${SCENE({ id: 'nnmd' })}</div>`}
        </div>
        <p class="nn-host__kick">Penyelenggara</p>
        <h3 class="nn-host__name">${h.esc(name)}</h3>
        ${yearTxt ? `<span class="nn-badge">${I.star}<span>${h.esc(yearTxt)}</span></span>` : ''}
        ${theme ? `<p class="nn-host__theme"><small>Tema Natal</small>“${h.esc(theme)}”${sub ? `<em>${h.esc(sub)}</em>` : ''}</p>` : ''}
        ${g.name || speaker || d.contact ? `<ul class="nn-host__facts">
          ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
          ${speaker ? `<li>${I.book}<span><small>Pelayan Firman</small>${h.esc(speaker)}</span></li>` : ''}
          ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
        </ul>` : ''}
      </div>
      <i class="nn-fringe" aria-hidden="true"></i>
    </article>
    ${c.meaning ? `<figure class="nn-letter" data-reveal>${I.bell}<small>Kata Sambutan</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="nn-sec nn-sec--black nn-verse-sec">
    ${head('', 'Firman Tuhan', 'Terang yang Bercahaya')}
    <figure class="nn-verse" data-reveal><span class="nn-verse__dia">${I.star}</span><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (kartu berkepala pita tenun) + hitung mundur belah ketupat -->
  <section class="nn-sec nn-sec--maroon nn-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="nn-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="nn-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="nn-btn nn-btn--sm nn-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="nn-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      ${BAND('nn-band--cd')}
      <p class="nn-cd__cap">Menanti Hari Natal</p>
      <div class="nn-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p class="nn-cd__foot">Imanuel, Allah beserta kita</p>
      ${BAND('nn-band--cd')}
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="nn-sec nn-sec--cream nn-prog-sec">
    ${head('program', 'Tata Ibadah', 'Susunan Acara')}
    <article class="nn-prog" data-reveal>
      ${BAND('nn-band--card')}
      <ol>${program.map((p) => `<li${p.time ? '' : ' class="is-notime"'}>${p.time ? `<b>${h.esc(p.time)}</b>` : ''}<i aria-hidden="true"></i><span>${h.esc(p.title)}</span></li>`).join('')}</ol>
    </article>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="nn-sec nn-sec--cream nn-menu${program.length ? ' nn-sec--tight' : ''}">
    ${head('', 'Kebersamaan', 'Hidangan Kasih')}
    <article class="nn-dish" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.dia}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="nn-dish__f">Disiapkan dengan sukacita untuk dinikmati bersama.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="nn-sec nn-sec--black nn-story-sec">
    ${head('story', 'Perjalanan Kasih', 'Cerita Natal Kami')}
    <ol class="nn-story">${d.story.map((s) => `
      <li data-reveal>
        <span class="nn-story__dot"><i></i></span>
        <div class="nn-story__card"><b class="nn-story__yr">${h.esc(s.date)}</b><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="nn-sec nn-sec--cream">
    ${head('gallery', 'Kenangan', 'Galeri Kebersamaan')}
    <div class="nn-gallery">${d.gallery.map((u, i) => `
      <button class="nn-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="nn-sec nn-sec--cream nn-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Hadir dalam Sukacita')}
    <form class="nn-form" data-rsvp data-reveal>
      ${BAND('nn-band--card')}
      <div class="nn-form__in">
        <p class="nn-form__h">${I.bell}<span>Daftar Hadir · ${h.esc(nick)}</span></p>
        <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Andi"></label>
        <fieldset class="nn-choice"><legend>Kehadiran</legend>
          <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
          <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
          <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
        </fieldset>
        <label>Jumlah yang hadir<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
        <label>Salam &amp; doa Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis salam Natal untuk ${h.esc(nick)}"></textarea></label>
        <button type="submit" class="nn-btn">${I.send}<span>Kirim Konfirmasi</span></button>
        <p class="nn-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda sudah kami terima. Tuhan Yesus memberkati!</p>
      </div>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="nn-sec nn-sec--maroon nn-gifts" data-shot="gift">
    ${head('', 'Persembahan / Donasi', 'Berbagi Kasih Natal')}
    <p class="nn-lead nn-lead--light" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk mendukung perayaan Natal dan pelayanan kasih, persembahan dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="nn-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="nn-sec nn-sec--cream nn-wishes-sec">
    ${head('wishes', 'Salam &amp; Doa', 'Ucapan Natal')}
    <div class="nn-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="nn-footer">
    ${BAND('nn-band--top')}
    <div class="nn-footer__scene">${SCENE({ id: 'nnft' })}</div>
    <p class="nn-footer__big">Selamat Natal</p>
    <p class="nn-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i akan menambah sukacita perayaan kelahiran Sang Juru Selamat. Kiranya terang Natal menyinari hati, keluarga, dan kampung halaman kita semua.</p>
    <small class="nn-footer__cap">Tuhan Yesus memberkati</small>
    <p class="nn-footer__host">${h.esc(name)}</p>
    ${theme ? `<p class="nn-footer__theme">“${h.esc(theme)}”${sub ? `<span>${h.esc(sub)}</span>` : ''}</p>` : ''}
    ${yearTxt || g.name ? `<p class="nn-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    ${d.photoCredit ? `<small class="nn-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="nn-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="nn-lightbox" hidden><button class="nn-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="nn-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="nn-wish"><span class="nn-wish__ico">${I.star}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.nn-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → 16 benang lungsin turun satu per satu → 11 benang pakan menyilang bergantian kiri/kanan
      // → kain tenun utuh dengan deretan belah ketupat → kain terbelah ke kiri & kanan → gereja kampung, bintang & "Selamat Natal"
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5300);
        setTimeout(() => cover.classList.add('is-reveal'), 5600);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6000);
      });
    },
  };
})();
