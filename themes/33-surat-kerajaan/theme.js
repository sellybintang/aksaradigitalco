/* Tema 33 — Surat Kerajaan (Pernikahan)
 * Sepucuk surat kerajaan: amplop gading tersegel lilin merah marun berinisial mempelai, dibungkus pita vellum
 * bening bertuliskan nama tamu ("Kepada Yth."). "Buka Surat": segel lilin retak & terlepas, pita vellum turun,
 * tutup amplop membuka memperlihatkan lapisan dalam bermotif, lalu surat meluncur keluar.
 * Isi undangan = lembar-lembar surat: kertas gading bertepi sobek (deckle), bingkai garis emas, lambang/monogram
 * bermahkota, pita penanda marun, lapisan vellum, judul kaligrafi. Palet: biru kerajaan + emas antik + gading.
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    mail: svg('<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="M3.5 6.5l8.5 7 8.5-7"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  // acak yang konsisten (hasil sama setiap dibuka)
  function rng(seed) {
    let s = 2166136261;
    for (const c of String(seed)) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }

  // tepi kertas sobek (deckle): poligon dengan geseran beberapa piksel di keempat sisi
  function deckle(seed) {
    const R = rng(seed), pts = [], j = (m) => (R() * m).toFixed(1) + 'px';
    for (let i = 0; i <= 48; i++) pts.push(`${(i / 48 * 100).toFixed(2)}% ${j(3.2)}`);
    for (let i = 1; i <= 64; i++) pts.push(`calc(100% - ${j(3.2)}) ${(i / 64 * 100).toFixed(2)}%`);
    for (let i = 47; i >= 0; i--) pts.push(`${(i / 48 * 100).toFixed(2)}% calc(100% - ${j(3.2)})`);
    for (let i = 63; i >= 1; i--) pts.push(`${j(3.2)} ${(i / 64 * 100).toFixed(2)}%`);
    return `polygon(${pts.join(',')})`;
  }

  // gradasi emas, lilin & motif lapisan amplop (dipakai bersama oleh semua SVG)
  const DEFS = `<svg class="sk-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="sk-g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#8a6a2c"/><stop offset=".28" stop-color="#ead49b"/><stop offset=".5" stop-color="#b38d45"/>
      <stop offset=".72" stop-color="#f3e2ad"/><stop offset="1" stop-color="#94722f"/></linearGradient>
    <radialGradient id="sk-wax" cx=".38" cy=".32" r=".75">
      <stop offset="0" stop-color="#b23a4a"/><stop offset=".45" stop-color="#8c2232"/><stop offset="1" stop-color="#4f0e19"/></radialGradient>
    <radialGradient id="sk-wax2" cx=".62" cy=".7" r=".8">
      <stop offset="0" stop-color="#a02c3c"/><stop offset=".6" stop-color="#7a1a29"/><stop offset="1" stop-color="#5a1220"/></radialGradient>
    <pattern id="sk-liner" width="22" height="22" patternUnits="userSpaceOnUse">
      <rect width="22" height="22" fill="#15224a"/>
      <path d="M11 2.5l3.2 8.5L11 19.5 7.8 11z" fill="none" stroke="#c9a55a" stroke-opacity=".55" stroke-width=".7"/>
      <path d="M2.5 11H7.8M14.2 11h5.3" stroke="#c9a55a" stroke-opacity=".35" stroke-width=".6"/>
      <circle cx="0" cy="0" r="1.6" fill="#c9a55a" fill-opacity=".6"/><circle cx="22" cy="0" r="1.6" fill="#c9a55a" fill-opacity=".6"/>
      <circle cx="0" cy="22" r="1.6" fill="#c9a55a" fill-opacity=".6"/><circle cx="22" cy="22" r="1.6" fill="#c9a55a" fill-opacity=".6"/>
    </pattern>
  </defs></svg>`;

  // lambang: mahkota + karangan daun salam mengelilingi monogram
  function crest(ini, cls = '') {
    const leaves = [];
    const cx = 100, cy = 128, r = 70;
    for (const side of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const deg = side < 0 ? 104 + i * 12.5 : 76 - i * 12.5;
        const a = deg * Math.PI / 180, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
        const tan = deg + (side < 0 ? 90 : -90);
        for (const k of [-1, 1]) {
          const rot = tan + k * 38 * (side < 0 ? 1 : -1) + 180;
          leaves.push(`<path d="M0 0q7-5.2 15 0q-7 5.2-15 0z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})"/>`);
        }
      }
    }
    const stemL = `M${cx - 17} ${cy + 68}A${r} ${r} 0 0 1 ${(cx + Math.cos(226 * Math.PI / 180) * r).toFixed(1)} ${(cy + Math.sin(226 * Math.PI / 180) * r).toFixed(1)}`;
    const stemR = `M${cx + 17} ${cy + 68}A${r} ${r} 0 0 0 ${(cx + Math.cos(-46 * Math.PI / 180) * r).toFixed(1)} ${(cy + Math.sin(-46 * Math.PI / 180) * r).toFixed(1)}`;
    return `<svg class="sk-crest ${cls}" viewBox="0 0 200 212" aria-hidden="true">
      <g fill="url(#sk-g)">
        <path d="M66 54L60 22l19 15 9-25 12 21 12-21 9 25 19-15-6 32z"/>
        <circle cx="60" cy="20" r="4"/><circle cx="88" cy="10" r="4"/><circle cx="100" cy="31" r="3"/><circle cx="112" cy="10" r="4"/><circle cx="140" cy="20" r="4"/>
        <rect x="64" y="56" width="72" height="7" rx="2"/>
        ${leaves.join('')}
        <path d="M86 196q14-8 14-20q0 12 14 20q-14-5-14 3q0-8-14-3z"/>
      </g>
      <g fill="none" stroke="url(#sk-g)">
        <path d="${stemL}" stroke-width="1.6"/><path d="${stemR}" stroke-width="1.6"/>
        <circle cx="${cx}" cy="${cy}" r="52" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="46" stroke-width=".9"/>
      </g>
      <text x="${cx}" y="${cy + 15}" class="sk-crest__ini" fill="url(#sk-g)">${ini}</text>
    </svg>`;
  }

  // segel lilin: tepi lelehan tak beraturan, cakram tercetak & inisial timbul
  function seal(ini, seed) {
    const R = rng(seed + 'seal'), n = 30, pts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2, rr = 54 + (R() - .5) * 5 + (R() > .86 ? 3.5 : 0);
      pts.push([60 + Math.cos(a) * rr, 60 + Math.sin(a) * rr]);
    }
    const d = pts.map((p, i) => {
      const q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      return `${i ? '' : `M${((pts[n - 1][0] + p[0]) / 2).toFixed(1)} ${((pts[n - 1][1] + p[1]) / 2).toFixed(1)}`}Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${m[0].toFixed(1)} ${m[1].toFixed(1)}`;
    }).join('') + 'Z';
    const dots = Array.from({ length: 28 }, (_, i) => { const a = i / 28 * Math.PI * 2; return `<circle cx="${(60 + Math.cos(a) * 34).toFixed(1)}" cy="${(60 + Math.sin(a) * 34).toFixed(1)}" r=".9"/>`; }).join('');
    const body = `
      <path d="${d}" fill="url(#sk-wax)"/>
      <path d="${d}" fill="none" stroke="#3d0a13" stroke-opacity=".35" stroke-width="1.2"/>
      <circle cx="60" cy="60" r="40" fill="url(#sk-wax2)"/>
      <circle cx="60" cy="60" r="40" fill="none" stroke="#3d0a13" stroke-opacity=".45" stroke-width="1.6"/>
      <path d="M88 32a40 40 0 0 1 0 56" fill="none" stroke="#ffd3d3" stroke-opacity=".22" stroke-width="2"/>
      <circle cx="60" cy="60" r="40.5" fill="none" stroke="url(#sk-g)" stroke-opacity=".55" stroke-width=".8"/>
      <g fill="#3d0a13" fill-opacity=".35">${dots}</g>
      <text x="61" y="70" class="sk-seal__ini sk-seal__ini--hi">${ini}</text>
      <text x="60" y="69" class="sk-seal__ini">${ini}</text>
      <ellipse cx="44" cy="34" rx="13" ry="6" fill="#fff" fill-opacity=".13" transform="rotate(-30 44 34)"/>`;
    return `<div class="sk-seal" aria-hidden="true">
      <svg class="sk-seal__half sk-seal__half--l" viewBox="0 0 120 120">${body}</svg>
      <svg class="sk-seal__half sk-seal__half--r" viewBox="0 0 120 120">${body}</svg>
      <i class="sk-seal__spark"></i>
    </div>`;
  }

  const DIVIDER = svg('<path d="M8 8H80M120 8h72" stroke-width=".9"/><path d="M80 8c5-6 10-6 12 0-2 5-7 5-12 0zM120 8c-5-6-10-6-12 0 2 5 7 5 12 0z" stroke-width=".9"/><path d="M100 2.5l5.5 5.5-5.5 5.5-5.5-5.5z" fill="url(#sk-g)" stroke="none"/><circle cx="4" cy="8" r="1.6" fill="url(#sk-g)" stroke="none"/><circle cx="196" cy="8" r="1.6" fill="url(#sk-g)" stroke="none"/>', '0 0 200 16', 'sk-divider');
  const CORNER = '<path d="M3 57V22C3 11 11 3 22 3h35" stroke-width="1.4"/><path d="M9 51V24c0-8.3 6.7-15 15-15h27" stroke-width=".7"/><path d="M15 34c7 0 12-5 12-12M34 15c0 7-5 12-12 12" stroke-width=".9"/><circle cx="21" cy="21" r="2.2" fill="url(#sk-g)" stroke="none"/>';
  const corners = `<div class="sk-corners" aria-hidden="true">${['tl', 'tr', 'bl', 'br'].map((k) => svg(CORNER, '0 0 60 60', 'sk-corner sk-corner--' + k)).join('')}</div>`;
  const ribbon = '<i class="sk-ribbon" aria-hidden="true"></i>';

  // debu emas yang melayang pelan
  function dust(seed, n) {
    const R = rng(seed);
    return `<div class="sk-dust" aria-hidden="true">${Array.from({ length: n }, () =>
      `<i style="left:${(R() * 100).toFixed(1)}%;top:${(R() * 100).toFixed(1)}%;--s:${(1.5 + R() * 3).toFixed(1)}px;--t:${(9 + R() * 10).toFixed(1)}s;--d:-${(R() * 18).toFixed(1)}s;--o:${(.35 + R() * .5).toFixed(2)}"></i>`).join('')}</div>`;
  }

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.esc(h.initials(g.nick || g.name, b.nick || b.name));
      const mono = `${ini[0] || ''}<tspan class="sk-amp" dx="2" dy="-12">&amp;</tspan><tspan dx="2" dy="12">${ini.slice(1) || ''}</tspan>`;
      const sealMono = `${ini[0] || ''}<tspan class="sk-seal__amp" dy="-9">&amp;</tspan><tspan dy="9">${ini.slice(1) || ''}</tspan>`;
      const names = `${h.esc(g.nick)} <span>&amp;</span> ${h.esc(b.nick)}`;
      const dt = h.parseDate(e0.start);
      const longDate = h.date(e0.start);
      const city = (e0.address || e0.place || '').split(',').pop().trim();
      const photo = d.couplephoto || d.cover;
      const t = (s) => h.time(s).replace(':', '.');
      let no = 0;
      const head = (label, title) => `<header class="sk-head"><small>Lembar ${ROMAN[no++] || no} · ${label}</small><h2>${title}</h2>${DIVIDER}</header>`;
      const sheet = (inner, cls = '', extra = '') => `<div class="sk-sheet ${cls}">${extra}<div class="sk-sheet__paper">${corners}<div class="sk-sheet__in">${inner}</div></div></div>`;

      const person = (p, role, child) => `
        <article class="sk-person" data-reveal>
          <div class="sk-person__frame">${p.photo ? h.img(p.photo, p.name) : `<div class="sk-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}</div>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>`;

      const event = (e) => `
        <article class="sk-event" data-reveal>
          <h3>${h.esc(e.title)}</h3>
          <p class="sk-event__date">${h.esc(h.date(e.start))}</p>
          <p class="sk-event__time">Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <p class="sk-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="sk-event__btns">
            ${e.maps ? `<a class="sk-btn sk-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Petunjuk Lokasi</span></a>` : ''}
            <a class="sk-btn sk-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const dayNum = dt ? dt.getDate() : '';
      const dayName = dt ? new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(dt) : '';
      const monthYear = dt ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(dt) : '';

      return `
${DEFS}
<style>.sk-sheet__paper{clip-path:${deckle(d.slug + 'paper')}}</style>
${dust(d.slug + 'app', 22)}

<!-- Sampul: amplop gading bersegel lilin, pita vellum bertuliskan nama tamu -->
<section class="sk-cover" id="cover">
  <div class="sk-cover__bg" aria-hidden="true"></div>
  ${dust(d.slug + 'cover', 18)}
  <div class="sk-cover__in">
    <header class="sk-cover__head">
      ${crest(mono, 'sk-cover__crest')}
      <small>Surat Undangan Pernikahan</small>
      <h1 class="sk-foil">${names}</h1>
      ${longDate ? `<p class="sk-cover__date">${h.esc(longDate)}</p>` : ''}
    </header>
    <div class="sk-env">
      <div class="sk-env__back" aria-hidden="true"></div>
      <div class="sk-env__letter" aria-hidden="true">
        ${crest(mono)}
        <small>Undangan Pernikahan</small>
        <b>${names}</b>
        ${DIVIDER}
      </div>
      <svg class="sk-env__pocket" viewBox="0 0 300 246" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0L150 123L0 246z" fill="#efe4cb"/><path d="M300 0L150 123L300 246z" fill="#ebdfc3"/>
        <path d="M0 246L137 131Q150 121 163 131L300 246z" fill="#f5ecd8"/>
        <path d="M0 246L137 131Q150 121 163 131L300 246M0 0L150 123L300 0" fill="none" stroke="#b8924a" stroke-opacity=".55" stroke-width="1" vector-effect="non-scaling-stroke"/>
      </svg>
      <div class="sk-env__band">
        <small>Kepada Yth.</small>
        <b class="sk-env__to${(h.guest || '').length > 26 ? ' is-long' : ''}">${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
        <span>di Tempat</span>
      </div>
      <div class="sk-env__flap" aria-hidden="true">
        <svg class="sk-env__flap-out" viewBox="0 0 300 125" preserveAspectRatio="none">
          <path d="M0 0H300L162 116Q150 126 138 116Z" fill="#f3e9d2"/>
          <path d="M0 0L138 116Q150 126 162 116L300 0" fill="none" stroke="url(#sk-g)" stroke-width="1.6" vector-effect="non-scaling-stroke"/>
        </svg>
        <svg class="sk-env__flap-in" viewBox="0 0 300 125" preserveAspectRatio="none">
          <path d="M0 125H300L162 9Q150 -1 138 9Z" fill="url(#sk-liner)"/>
          <path d="M8 121H292L159 13Q150 6 141 13Z" fill="none" stroke="#c9a55a" stroke-opacity=".7" stroke-width="1" vector-effect="non-scaling-stroke"/>
        </svg>
      </div>
      ${seal(sealMono, d.slug)}
    </div>
    <button type="button" class="sk-btn sk-btn--gold sk-cover__btn" data-open>${I.mail}<span>Buka Surat</span></button>
    <p class="sk-cover__note">Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar</p>
  </div>
</section>

<main id="main">
  <!-- I. Pembuka: surat yang baru dibuka -->
  <section class="sk-page sk-hero" data-shot="hero">
    ${sheet(`
      ${crest(mono, 'sk-hero__crest')}
      <small class="sk-kicker">Undangan Pernikahan</small>
      <h1 class="sk-hero__names"><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
      <div class="sk-hero__art" data-reveal>
        <div class="sk-arch">${photo ? h.img(photo, `${g.nick} & ${b.nick}`) : `<div class="sk-arch__fill">${crest(mono)}</div>`}</div>
        <div class="sk-vellum sk-hero__vellum">
          <small>Menikah pada</small>
          <b>${h.esc(longDate)}</b>
          ${city ? `<span>${h.esc(city)}</span>` : ''}
        </div>
      </div>`, 'sk-sheet--hero', ribbon)}
  </section>

  ${d.quote ? `
  <!-- Ayat suci di atas vellum -->
  <section class="sk-page sk-quotepage">
    ${sheet(`
      <div class="sk-quote">
        ${crest(mono, 'sk-quote__crest')}
        <figure class="sk-vellum sk-quote__vellum" data-reveal>
          <span class="sk-quote__mark" aria-hidden="true">“</span>
          <blockquote>${h.esc(d.quote)}</blockquote>
          ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
        </figure>
      </div>`)}
  </section>` : ''}

  <!-- Mempelai -->
  <section class="sk-page" data-shot="couple">
    ${sheet(`
      ${head('Mempelai', 'Kedua Mempelai')}
      <p class="sk-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
      <div class="sk-people">
        ${person(g, 'Mempelai Pria', 'Putra')}
        <span class="sk-people__amp" aria-hidden="true">&amp;</span>
        ${person(b, 'Mempelai Wanita', 'Putri')}
      </div>`)}
  </section>

  ${e0.start ? `
  <!-- Hitung mundur -->
  <section class="sk-page" data-shot="countdown">
    ${sheet(`
      ${head('Titimangsa', 'Menuju Hari Bahagia')}
      <div class="sk-date" data-reveal>
        <span>${h.esc(dayName)}</span>
        <b>${h.esc(String(dayNum))}</b>
        <span>${h.esc(monthYear)}</span>
      </div>
      <div class="sk-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p class="sk-note" data-reveal>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
      <a class="sk-btn sk-btn--navy" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>`)}
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="sk-page" data-shot="events">
    ${sheet(`
      ${head('Waktu &amp; Tempat', 'Rangkaian Acara')}
      <div class="sk-events">${d.events.map(event).join('<i class="sk-events__sep" aria-hidden="true">✦</i>')}</div>`)}
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="sk-page" data-shot="story">
    ${sheet(`
      ${head('Riwayat', 'Kisah Cinta Kami')}
      <ol class="sk-story">${d.story.map((s, i) => `
        <li data-reveal><i aria-hidden="true">${ROMAN[i] || i + 1}</i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
      </ol>`)}
  </section>` : ''}

  ${d.gallery.length ? `
  <!-- Galeri -->
  <section class="sk-page" data-shot="gallery">
    ${sheet(`
      ${head('Lukisan Kenangan', 'Galeri Kami')}
      <div class="sk-gallery">${d.gallery.map((u, i) => `
        <button type="button" class="sk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
      </div>`)}
  </section>` : ''}

  <!-- RSVP -->
  <section class="sk-page" data-shot="rsvp">
    ${sheet(`
      ${head('Balasan Surat', 'Konfirmasi Kehadiran')}
      <form class="sk-form" data-rsvp data-reveal>
        <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
        <fieldset class="sk-choice"><legend>Kehadiran</legend>
          <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
          <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
          <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
        </fieldset>
        <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
        <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa restu untuk kedua mempelai"></textarea></label>
        <button type="submit" class="sk-btn sk-btn--navy">${I.send}<span>Kirim Balasan</span></button>
        <p class="sk-form__done" data-rsvp-done hidden>Terima kasih, balasan Anda telah kami terima.</p>
      </form>`)}
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="sk-page" data-shot="gift">
    ${sheet(`
      ${head('Tanda Kasih', 'Amplop Digital')}
      <p class="sk-lead" data-reveal>Doa restu Anda adalah karunia terindah. Bila berkenan memberi tanda kasih, dapat melalui:</p>
      <div class="sk-gifts">
        ${d.gifts.map((x) => `
        <article class="sk-card" data-reveal>
          <header><small>${h.esc(x.bank)}</small><i aria-hidden="true">${ini}</i></header>
          <b>${h.esc(x.number)}</b>
          <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="sk-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
        </article>`).join('')}
        ${d.giftAddress ? `
        <article class="sk-addr" data-reveal>
          <i aria-hidden="true">${I.gift}</i>
          <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
          <button type="button" class="sk-copy sk-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
        </article>` : ''}
      </div>`)}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="sk-page" data-shot="wishes">
    ${sheet(`
      ${head('Untaian Doa', 'Ucapan &amp; Doa')}
      <div class="sk-wishes" data-wishes></div>`)}
  </section>

  <!-- Penutup -->
  <footer class="sk-page sk-end">
    ${sheet(`
      ${crest(mono, 'sk-end__crest')}
      <small class="sk-kicker">Dengan Segala Hormat</small>
      <h2>Terima Kasih</h2>
      <p class="sk-closing" data-reveal>Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.</p>
      <small class="sk-kicker">Kami yang berbahagia</small>
      <p class="sk-end__names">${names}</p>
      ${g.parents || b.parents ? `<p class="sk-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
      <div class="sk-end__seal">${seal(sealMono, d.slug + 'end')}</div>
      ${d.photoCredit ? `<small class="sk-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="sk-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}`, 'sk-sheet--end', ribbon)}
  </footer>
</main>

<div class="sk-lightbox" hidden><button type="button" class="sk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="sk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      return `<article class="sk-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // segel retak → pita vellum turun → tutup amplop terbuka → surat meluncur keluar
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2500);
      });
    },
  };
})();
