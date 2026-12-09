/* Tema 34 — Batik Modern (Pernikahan)
 * Batik Indonesia yang ditafsir ulang secara grafis & kekinian: motif kawung, parang dan mega mendung digambar
 * sebagai garis/bidang SVG yang tegas dan berskala besar, dengan tipografi editorial & ruang lega.
 * Sampul: dua helai kain parang tersingkap ke tepi layar, lalu garis canting menelusuri medali kawung
 * yang membingkai foto, teks melingkar berputar pelan. "Buka Undangan": kain kembali menutup, lalu memudar.
 * Palet: indigo batik tulis + terakota + krem + sentuhan emas. Font: Fraunces (judul) & Outfit (teks).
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
  const C = { indigo: '#1a2850', indigoD: '#111b3a', ink: '#14203f', tc: '#c4623a', tcL: '#e08a5f', cream: '#f4ede1', gold: '#c9a25c' };
  const uri = (s) => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const pad = (n) => String(n).padStart(2, '0');
  let uid = 0;

  /* ---------- motif batik ---------- */
  // Kawung: empat buah kolang-kaling yang bertemu di satu titik, berulang dalam kisi
  function kawungTile(c, o, sw = 0.9) {
    const e = (x, y, r) => `<ellipse cx='${x}' cy='${y}' rx='14.4' ry='6.4' transform='rotate(${r} ${x} ${y})'/><ellipse cx='${x}' cy='${y}' rx='7.6' ry='2.2' transform='rotate(${r} ${x} ${y})'/>`;
    return `<svg xmlns='http://www.w3.org/2000/svg' width='44' height='44'><g fill='none' stroke='${c}' stroke-opacity='${o}' stroke-width='${sw}'>${e(11, 11, 45)}${e(33, 11, -45)}${e(11, 33, -45)}${e(33, 33, 45)}</g>`
      + `<g fill='${c}' fill-opacity='${o}'><circle cx='22' cy='22' r='2.2'/><circle r='2.2'/><circle cx='44' r='2.2'/><circle cy='44' r='2.2'/><circle cx='44' cy='44' r='2.2'/></g></svg>`;
  }
  // Parang: pita diagonal berisi "mata parang" melengkung, dipisah garis & belah ketupat (mlinjon)
  function parangTile(bg, fill, line, S = 56) {
    const P = S / Math.SQRT2, L = S * Math.SQRT2, step = L / 3;
    let blades = '', seps = '';
    for (let k = -3; k <= 3; k++) {
      const v = k * P;
      seps += `<path d='M-140 ${(v + P / 2 - 2.2).toFixed(2)}H140M-140 ${(v + P / 2 + 2.2).toFixed(2)}H140'/>`;
      for (let j = -8; j <= 8; j++) {
        const u = k * P + j * step;
        blades += `<g transform='translate(${u.toFixed(2)} ${v.toFixed(2)})'><path class='b' d='M-12.5 12C-14 -3 -5 -12.5 12.5 -12.5C1.5 -7 -1.5 1 0.5 12Z'/><path class='l' d='M-7 8.5C-7.6 -1 -1.5 -7.5 6.5 -8.6'/></g>`;
        seps += `<path class='d' d='M${(u + step / 2).toFixed(2)} ${(v + P / 2 - 3.6).toFixed(2)}l3.6 3.6-3.6 3.6-3.6-3.6z'/>`;
      }
    }
    return `<svg xmlns='http://www.w3.org/2000/svg' width='${S}' height='${S}'><style>.b{fill:${fill}}.l{fill:none;stroke:${line};stroke-width:1.1;stroke-linecap:round}.s{fill:none;stroke:${line};stroke-width:.8}.d{fill:${line};stroke:none}</style>`
      + `<rect width='${S}' height='${S}' fill='${bg}'/><g transform='translate(${S / 2} ${S / 2}) rotate(-45)'><g class='s'>${seps}</g>${blades}</g></svg>`;
  }
  // Tumpal: deret segitiga di tepi kain
  const tumpalTile = (a, b) => `<svg xmlns='http://www.w3.org/2000/svg' width='14' height='18'><path d='M0 0L13 9 0 18z' fill='${a}'/><path d='M0 4.5L6.5 9 0 13.5' fill='none' stroke='${b}' stroke-width='1'/></svg>`;

  // Mega mendung: awan berlapis gradasi biru dari tepi ke tengah (garis dalam dipotong ke bentuk awan)
  const CLOUD = 'M30 106C6 106 2 78 26 72C18 48 46 36 62 52C64 28 96 18 112 38C120 14 162 14 168 44C182 30 210 38 204 62C226 60 232 102 204 106Z';
  function mega(cls, cols) {
    const id = 'bm-cl' + (++uid);
    const bands = cols.slice(0, 5), core = cols[5], line = cols[6];
    // pita gradasi dari tepi ke tengah, tiap pita dibatasi garis tipis (khas mega mendung Cirebon)
    const layers = bands.map((c, i) => { const w = (i + 1) * 9; return `<path d="${CLOUD}" stroke="${line}" stroke-opacity=".5" stroke-width="${w + 1.6}"/><path d="${CLOUD}" stroke="${c}" stroke-width="${w}"/>`; }).reverse();
    return `<svg class="bm-mega ${cls}" viewBox="0 0 234 112" aria-hidden="true">
      <defs><clipPath id="${id}"><path d="${CLOUD}"/></clipPath></defs>
      <path d="${CLOUD}" fill="${core}"/>
      <g clip-path="url(#${id})" fill="none" stroke-linejoin="round">${layers.join('')}</g>
      <g fill="none" stroke="${line}" stroke-width="1.4" stroke-linecap="round">
        <path d="${CLOUD}"/>
        <path d="M62 52c1 13 19 16 22 5c2-8-8-11-10-5c-1 3 2 5 4 3"/>
        <path d="M168 44c-2 12 14 17 19 8c3-6-4-10-8-6"/>
        <path d="M112 38c4 9 17 8 17-1c0-5-7-6-8-2"/>
      </g>
    </svg>`;
  }

  // Bunga kawung kecil (pembatas & stempel)
  const kawungFlower = (r = 6, ry = 2.6) => [45, 135, 225, 315].map((a) => {
    const x = (Math.cos(a * Math.PI / 180) * r * 0.72).toFixed(2), y = (Math.sin(a * Math.PI / 180) * r * 0.72).toFixed(2);
    return `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${ry}" transform="rotate(${a} ${x} ${y})"/>`;
  }).join('');
  const DIV = svg(`<path d="M2 8H44M76 8h42" stroke-width=".9"/><g transform="translate(60 8)" stroke-width="1">${kawungFlower(6.2, 2.6)}</g><circle cx="60" cy="8" r="1.4" class="f"/>`, '0 0 120 16', 'bm-div');

  // Medali kawung di sampul: lingkaran bunga kawung + teks melingkar, digambar ulang seperti goresan canting
  function medallion(ring) {
    const petals = [], dots = [];
    const n = 24, R = 110;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360, rad = a * Math.PI / 180;
      const x = (150 + Math.cos(rad) * R).toFixed(1), y = (150 + Math.sin(rad) * R).toFixed(1);
      petals.push(`<ellipse class="bm-trace" pathLength="1" style="--i:${i}" cx="${x}" cy="${y}" rx="11" ry="4.6" transform="rotate(${a.toFixed(1)} ${x} ${y})"/>`);
      const b = ((i + 0.5) / n) * Math.PI * 2;
      dots.push(`<circle cx="${(150 + Math.cos(b) * R).toFixed(1)}" cy="${(150 + Math.sin(b) * R).toFixed(1)}" r="1.9"/>`);
    }
    return `<svg class="bm-medal__svg" viewBox="0 0 300 300" aria-hidden="true">
      <defs><path id="bm-ring" d="M150 150m-136 0a136 136 0 1 1 272 0a136 136 0 1 1 -272 0"/></defs>
      <g class="bm-medal__spin"><text class="bm-medal__text"><textPath href="#bm-ring" textLength="850" lengthAdjust="spacing">${ring}</textPath></text></g>
      <g fill="none" stroke-linecap="round">
        <circle class="bm-trace bm-trace--o" pathLength="1" cx="150" cy="150" r="148"/>
        <circle class="bm-trace bm-trace--o" pathLength="1" cx="150" cy="150" r="124"/>
        <g class="bm-medal__petals">${petals.join('')}</g>
        <circle class="bm-trace bm-trace--i" pathLength="1" cx="150" cy="150" r="97"/>
      </g>
      <g class="bm-medal__dots">${dots.join('')}</g>
      <g class="bm-medal__nib"><circle cx="150" cy="2" r="4"/></g>
    </svg>`;
  }

  // Roset kawung besar (latar kutipan)
  function rosette(cls) {
    const p = [];
    for (let i = 0; i < 16; i++) {
      const a = i * 22.5, r = a * Math.PI / 180, x = (110 + Math.cos(r) * 80).toFixed(1), y = (110 + Math.sin(r) * 80).toFixed(1);
      p.push(`<ellipse cx="${x}" cy="${y}" rx="15" ry="6.4" transform="rotate(${a} ${x} ${y})"/>`);
    }
    return svg(`<circle cx="110" cy="110" r="106"/><circle cx="110" cy="110" r="99" stroke-dasharray="2 5"/>${p.join('')}<circle cx="110" cy="110" r="60"/><g transform="translate(110 110)">${kawungFlower(30, 12)}</g>`, '0 0 220 220', 'bm-rosette ' + cls);
  }

  // Stempel bunga kawung (dekor pojok foto)
  const stamp = (cls) => svg(`<circle cx="50" cy="50" r="47" class="o"/><circle cx="50" cy="50" r="41" class="o"/>
    <g transform="translate(50 50)">${kawungFlower(19, 8.4)}</g><g transform="translate(50 50) scale(.48)">${kawungFlower(19, 4)}</g><circle cx="50" cy="50" r="3.4" class="f"/>
    ${[0, 90, 180, 270].map((a) => `<circle cx="${(50 + Math.cos((a + 45) * Math.PI / 180) * 34).toFixed(1)}" cy="${(50 + Math.sin((a + 45) * Math.PI / 180) * 34).toFixed(1)}" r="2.2" class="f"/>`).join('')}`, '0 0 100 100', 'bm-stamp ' + cls);

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const dt = h.parseDate(e0.start);
      const fmt = (o) => (dt ? new Intl.DateTimeFormat('id-ID', o).format(dt) : '');
      const dotDate = dt ? `${pad(dt.getDate())}.${pad(dt.getMonth() + 1)}.${dt.getFullYear()}` : '';
      const dayName = fmt({ weekday: 'long' }), monthName = fmt({ month: 'long' }), year = dt ? dt.getFullYear() : '';
      const city = (e0.address || e0.place || '').split(',').pop().trim();
      const photo = d.couplephoto || d.cover, coverPhoto = d.cover || d.couplephoto;
      const t = (s) => h.time(s).replace(':', '.');
      const nm = `${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}`;
      const ringTxt = h.esc(`${g.nick} & ${b.nick} · ${dotDate || 'Undangan Pernikahan'} · `.toUpperCase().repeat(2));
      let no = 0;
      const head = (label, title) => `<header class="bm-head" data-reveal><small><b>${pad(++no)}</b>${label}</small><h2>${title}</h2>${DIV}</header>`;
      const monoBox = (cls) => `<div class="bm-mono ${cls || ''}" role="img" aria-label="${h.esc(g.nick)} &amp; ${h.esc(b.nick)}"><span>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</span></div>`;

      const person = (p, role, child) => `
        <article class="bm-person" data-reveal>
          <div class="bm-person__frame">${p.photo ? h.img(p.photo, p.name) : `<div class="bm-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}</div>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e) => {
        const ed = h.parseDate(e.start);
        return `
        <article class="bm-event" data-reveal>
          <div class="bm-event__side" aria-hidden="true"><b>${ed ? pad(ed.getDate()) : ''}</b><span>${ed ? h.esc(new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(ed)) : ''}</span><em>${ed ? ed.getFullYear() : ''}</em></div>
          <div class="bm-event__body">
            <h3>${h.esc(e.title)}</h3>
            <p class="bm-event__when">${h.esc(h.date(e.start))}<br><b>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</b></p>
            <p class="bm-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="bm-event__btns">
              ${e.maps ? `<a class="bm-btn bm-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Peta</span></a>` : ''}
              <a class="bm-btn bm-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Kalender</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      const patterns = `<style>
        :root{--bm-kawung-dk:${uri(kawungTile(C.indigo, 0.075))};--bm-kawung-lt:${uri(kawungTile(C.cream, 0.07))};
        --bm-parang:${uri(parangTile(C.indigo, C.tc, C.cream))};--bm-parang-dk:${uri(parangTile(C.indigoD, '#2b3d70', '#4a5d93'))};
        --bm-parang-tc:${uri(parangTile(C.tc, C.indigo, C.cream))};--bm-tumpal:${uri(tumpalTile(C.tc, C.cream))};--bm-tumpal-r:${uri(tumpalTile(C.tc, C.cream).replace("<path d='M0 0L13 9 0 18z'", "<path d='M14 0L1 9 14 18z'").replace("M0 4.5L6.5 9 0 13.5", "M14 4.5L7.5 9 14 13.5"))};}
      </style>`;
      const selvedge = '<i class="bm-selv bm-selv--l" aria-hidden="true"></i><i class="bm-selv bm-selv--r" aria-hidden="true"></i>';
      // [5 pita dari tepi ke tengah, inti, garis]
      const MEGA_DK = ['#22335f', '#2a3e72', '#334a85', '#3e5797', '#4b66a8', '#5c77b8', '#9fb3df'];
      const MEGA_LT = ['#16224a', '#22336a', '#30467f', '#425b96', '#5c74ab', '#f4ede1', '#f4ede1'];

      return `
${patterns}

<!-- Sampul: dua helai kain parang tersingkap, medali kawung digambar canting -->
<section class="bm-cover" id="cover">
  <div class="bm-cover__bg" aria-hidden="true"></div>
  ${mega('bm-cover__cloud bm-cover__cloud--l', MEGA_DK)}
  ${mega('bm-cover__cloud bm-cover__cloud--r', MEGA_DK)}
  <div class="bm-cover__in">
    <small class="bm-cover__kicker">Undangan Pernikahan</small>
    <div class="bm-medal">
      ${medallion(ringTxt)}
      <div class="bm-medal__photo">${coverPhoto ? h.img(coverPhoto, `${g.nick} & ${b.nick}`) : monoBox()}</div>
    </div>
    <h1 class="bm-cover__names">${nm}</h1>
    ${dotDate ? `<p class="bm-cover__date"><span>${h.esc(dayName)}</span><b>${h.esc(dotDate)}</b></p>` : ''}
    <div class="bm-cover__to">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
    </div>
    <button type="button" class="bm-btn bm-btn--tc bm-cover__btn" data-open>${I.open}<span>Buka Undangan</span></button>
  </div>
  <div class="bm-panel bm-panel--l" aria-hidden="true"><i></i></div>
  <div class="bm-panel bm-panel--r" aria-hidden="true"><i></i></div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="bm-sec bm-light bm-hero" data-shot="hero">
    ${selvedge}
    <div class="bm-hero__top" data-reveal><small>Undangan Pernikahan</small><i></i><small>${h.esc(dotDate)}</small></div>
    <div class="bm-hero__art" data-reveal>
      <div class="bm-hero__block" aria-hidden="true"></div>
      <div class="bm-hero__photo">${photo ? h.img(photo, `${g.nick} & ${b.nick}`) : monoBox('bm-mono--hero')}</div>
      ${stamp('bm-hero__stamp')}
      ${dayName ? `<p class="bm-hero__side">${h.esc(dayName)} · ${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</p>` : ''}
    </div>
    <h1 class="bm-hero__names" data-reveal><span>${h.esc(g.nick)}</span><span><i>&amp;</i>${h.esc(b.nick)}</span></h1>
    ${city ? `<p class="bm-hero__city" data-reveal>${h.esc(city)}</p>` : ''}
  </section>

  ${d.quote ? `
  <!-- Kutipan -->
  <section class="bm-sec bm-dark bm-quote">
    ${selvedge}
    ${rosette('bm-quote__rosette')}
    ${mega('bm-quote__cloud bm-quote__cloud--t', MEGA_DK)}
    <figure data-reveal>
      ${svg(kawungFlower(13, 5.6), '-24 -24 48 48', 'bm-quote__flower')}
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${mega('bm-quote__cloud bm-quote__cloud--b', MEGA_DK)}
  </section>` : ''}

  <!-- Mempelai -->
  <section class="bm-sec bm-light" data-shot="couple">
    ${selvedge}
    ${head('Mempelai', 'Kedua <em>Mempelai</em>')}
    <p class="bm-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
    <div class="bm-people">
      ${person(g, 'Mempelai Pria', 'Putra')}
      <span class="bm-people__amp" aria-hidden="true">&amp;</span>
      ${person(b, 'Mempelai Wanita', 'Putri')}
    </div>
  </section>

  ${e0.start ? `
  <!-- Hitung mundur -->
  <section class="bm-sec bm-dark bm-count-sec" data-shot="countdown">
    ${selvedge}
    ${head('Simpan Tanggal', 'Menuju <em>Hari Bahagia</em>')}
    <div class="bm-bigdate" data-reveal>
      <b>${pad(dt.getDate())}</b>
      <div><span>${h.esc(monthName)}</span><span>${h.esc(String(year))}</span><em>${h.esc(dayName)}</em></div>
    </div>
    <div class="bm-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="bm-note" data-reveal>Merupakan suatu kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    <a class="bm-btn bm-btn--tc" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="bm-sec bm-light" data-shot="events">
    ${selvedge}
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="bm-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="bm-sec bm-dark" data-shot="story">
    ${selvedge}
    ${head('Perjalanan Kami', 'Kisah <em>Cinta</em>')}
    <ol class="bm-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true">${svg(kawungFlower(6.4, 2.8), '-12 -12 24 24')}</i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="bm-sec bm-light" data-shot="gallery">
    ${selvedge}
    ${head('Momen Kami', 'Galeri <em>Foto</em>')}
    <div class="bm-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="bm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="bm-sec bm-dark" data-shot="rsvp">
    ${selvedge}
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="bm-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="bm-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa restu untuk kedua mempelai"></textarea></label>
      <button type="submit" class="bm-btn bm-btn--tc">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="bm-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="bm-sec bm-light" data-shot="gift">
    ${selvedge}
    ${head('Tanda Kasih', 'Amplop <em>Digital</em>')}
    <p class="bm-lead" data-reveal>Doa restu Anda adalah hadiah terindah. Bila berkenan memberi tanda kasih, dapat melalui:</p>
    <div class="bm-gifts">
      ${d.gifts.map((x) => `
      <article class="bm-card" data-reveal>
        <i class="bm-card__band" aria-hidden="true"></i>
        <header><small>${h.esc(x.bank)}</small>${svg('<rect x="1" y="1" width="34" height="26" rx="5"/><path d="M1 10h10M1 18h10M25 10h10M25 18h10M11 1v26M25 1v26M11 14h14"/>', '0 0 36 28', 'bm-card__chip')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="bm-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="bm-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="bm-copy bm-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="bm-sec bm-dark" data-shot="wishes">
    ${selvedge}
    ${head('Untaian Doa', 'Ucapan &amp; <em>Doa</em>')}
    <div class="bm-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="bm-sec bm-tc bm-end">
    ${selvedge}
    <div class="bm-end__in">
      ${stamp('bm-end__stamp')}
      <small class="bm-kicker">Dengan Penuh Syukur</small>
      <h2>Terima <em>Kasih</em></h2>
      <p class="bm-closing" data-reveal>Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
      <small class="bm-kicker">Kami yang berbahagia</small>
      <p class="bm-end__names">${nm}</p>
      ${g.parents || b.parents ? `<p class="bm-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
      ${d.photoCredit ? `<small class="bm-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="bm-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
    ${mega('bm-end__cloud bm-end__cloud--l', MEGA_LT)}
    ${mega('bm-end__cloud bm-end__cloud--r', MEGA_LT)}
  </footer>
</main>

<div class="bm-lightbox" hidden><button type="button" class="bm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="bm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="bm-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar, dua helai kain parang kembali menutup layar, lalu sampul memudar
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 1250);
      });
    },
  };
})();
