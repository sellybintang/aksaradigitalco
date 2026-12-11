/* Tema 55 — Cincin Kencana (Lamaran / Tunangan)
 * Lamaran yang elegan & mewah: kotak cincin beludru merah anggur dengan monogram inisial berlapis emas,
 * dua cincin bertaut, kilau berlian, garis ornamen emas tipis & partikel berkilau. Semua ilustrasi orisinal (SVG/CSS).
 * Sampul: kotak cincin tertutup bermonogram. "Buka Undangan": kotak bergeser ke tengah, tutup beludru terangkat,
 * cincin naik dari bantalan & menangkap cahaya (ledakan kilau), cahaya sampanye memenuhi layar, undangan muncul.
 * Palet: ivory, sampanye, emas foil lembut, aksen merah anggur. Font: Cormorant Garamond (judul) & Jost (teks).
 *
 * Kolom Sheets: pria_* = calon pria · wanita_* = calon wanita · akad_* = acara 1 (judul kosong → "Acara Lamaran")
 * resepsi_* = acara 2 opsional (judul bawaan → "Ramah Tamah") · kutipan (opsional) · cerita · galeri
 * rekening / alamat_kado = Tanda Kasih (hanya tampil bila diisi) · foto_sampul / foto_berdua / pria_foto / wanita_foto opsional.
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    open: svg('<path d="M3.5 9.5L12 4l8.5 5.5V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M3.8 9.8L12 15l8.2-5.2"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };

  // gradasi bersama (emas foil, beludru, satin) — dipakai semua SVG di halaman
  const DEFS = `<svg class="ck-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="ck-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8d6b2e"/><stop offset=".28" stop-color="#d6b46a"/><stop offset=".5" stop-color="#f6e6b4"/><stop offset=".72" stop-color="#bf9850"/><stop offset="1" stop-color="#e9cf8c"/></linearGradient>
    <linearGradient id="ck-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e1a8"/><stop offset=".5" stop-color="#c9a253"/><stop offset="1" stop-color="#8d6b2e"/></linearGradient>
    <linearGradient id="ck-velvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a2a3e"/><stop offset=".45" stop-color="#5c1527"/><stop offset="1" stop-color="#2f0812"/></linearGradient>
    <radialGradient id="ck-velvet-lid" cx=".5" cy=".18" r=".9"><stop offset="0" stop-color="#a23a50"/><stop offset=".45" stop-color="#6a1a2e"/><stop offset="1" stop-color="#330915"/></radialGradient>
    <linearGradient id="ck-satin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e3cfa9"/><stop offset=".22" stop-color="#fbf3e2"/><stop offset=".5" stop-color="#ead8b5"/><stop offset=".78" stop-color="#fcf5e6"/><stop offset="1" stop-color="#dcc59b"/></linearGradient>
    <radialGradient id="ck-cushion" cx=".5" cy=".2" r=".8"><stop offset="0" stop-color="#9c3449"/><stop offset="1" stop-color="#4a0f1f"/></radialGradient>
    <linearGradient id="ck-gem" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#e8f1ff"/><stop offset="1" stop-color="#bcd0ec"/></linearGradient>
  </defs></svg>`;

  // bintang kilau 4 sudut
  const STAR = 'M0 -10C1 -2.4 2.4 -1 10 0C2.4 1 1 2.4 0 10C-1 2.4 -2.4 1 -10 0C-2.4 -1 -1 -2.4 0 -10Z';
  const sparkle = (x, y, s, cls = '') => `<path class="ck-spk ${cls}" d="${STAR}" transform="translate(${x} ${y}) scale(${s})"/>`;

  // ornamen sudut garis emas (kotak 0 0 60 60, sudut kiri atas)
  const CORNER = (cls) => svg(`<path d="M3 58V16C3 8.5 8.5 3 16 3H58" /><path d="M9 58V20c0-6 5-11 11-11h38" opacity=".55"/>
    <path d="M16 16c6-8 16-8 18-2s-6 8-9 4" /><circle cx="16" cy="16" r="2.2" class="f"/><path class="f" d="M3 3l3.2 3.2L3 9.4-.2 6.2z" transform="translate(13 13) scale(.9)"/>`, '0 0 60 60', 'ck-corner ' + cls);
  const corners = `${CORNER('ck-corner--tl')}${CORNER('ck-corner--tr')}${CORNER('ck-corner--bl')}${CORNER('ck-corner--br')}`;

  // pembatas: garis – berlian – garis
  const DIV = svg(`<path d="M2 9H50M90 9h48" /><path class="f" d="M70 1.5l7.5 7.5L70 16.5 62.5 9z"/><path d="M70 4.5l4.5 4.5L70 13.5 65.5 9z" class="w"/><circle cx="56" cy="9" r="1.6" class="f"/><circle cx="84" cy="9" r="1.6" class="f"/>`, '0 0 140 18', 'ck-div');

  // dua cincin bertaut (kotak 0 0 120 80)
  const RINGS = (cls = '') => svg(`
    <circle cx="46" cy="46" r="24" class="ck-band"/>
    <circle cx="76" cy="46" r="24" class="ck-band"/>
    <path d="M57.6 25a24 24 0 0 1 0 42" class="ck-band ck-band--over"/>
    <g transform="translate(46 17)"><path class="ck-gem" d="M-7 0l3.5-5h7L7 0 0 8z"/><path class="ck-gem-l" d="M-7 0h14M-3.5 -5L-2 0 0 8M3.5 -5L2 0 0 8"/></g>
    ${sparkle(30, 14, .55)}${sparkle(98, 22, .4)}`, '0 0 120 80', 'ck-rings ' + cls);

  // Kotak cincin beludru (wadah 200 × 220, tiap bagian SVG sendiri agar tutup bisa diangkat dengan transform 3D)
  const BOX = (ini, cls = '') => `<div class="ck-box ${cls}" aria-hidden="true">
    <div class="ck-box__glow"></div>
    <div class="ck-box__shadow"></div>
    <div class="ck-box__inner">${svg(`
      <rect x="2" y="2" width="152" height="112" rx="22" fill="url(#ck-velvet-lid)"/>
      <rect x="10" y="9" width="136" height="98" rx="16" fill="url(#ck-satin)"/>
      <path d="M10 30h136M10 58h136M10 86h136" stroke="#c9ad7c" stroke-width=".6" opacity=".45"/>
      <rect x="10" y="9" width="136" height="98" rx="16" fill="none" stroke="url(#ck-gold)" stroke-width="1.4"/>
      <circle cx="78" cy="35" r="17" fill="none" stroke="url(#ck-gold)" stroke-width="1"/>
      <path d="M56 35H40M100 35h16" stroke="url(#ck-gold)" stroke-width=".6"/>
      <text x="78" y="41.5" text-anchor="middle" class="ck-box__emb">${ini}</text>`, '0 0 156 116')}</div>
    <div class="ck-box__ring">${svg(`
      <circle cx="30" cy="48" r="20" fill="none" stroke="url(#ck-gold)" stroke-width="5.4"/>
      <circle cx="30" cy="48" r="17.2" fill="none" stroke="#7a5a22" stroke-width=".8" opacity=".6"/>
      <path d="M24 27l2-5h8l2 5" fill="url(#ck-gold-v)" stroke="#8d6b2e" stroke-width=".6"/>
      <path d="M17 15l6-8h14l6 8-13 15z" fill="url(#ck-gem)" stroke="#9fb4d4" stroke-width=".7"/>
      <path d="M17 15h26M23 7l3 8 4 15 4-15 3-8M26 15l4-8 4 8" fill="none" stroke="#a9bfdc" stroke-width=".6"/>
      <path d="M21 10l4-2" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`, '0 0 60 72')}</div>
    <div class="ck-box__base">${svg(`
      <path d="M8 18Q8 4 24 4H140Q156 4 156 18Z" fill="#3a0a16"/>
      <path d="M14 18Q14 8 28 8H136Q150 8 150 18Z" fill="url(#ck-cushion)"/>
      <path d="M50 16Q82 9 114 16" stroke="#26050d" stroke-width="2.4" fill="none" stroke-linecap="round"/>
      <path d="M4 16H160V86Q160 100 146 100H18Q4 100 4 86Z" fill="url(#ck-velvet)"/>
      <path d="M4 16H160V20H4Z" fill="url(#ck-gold)"/>
      <path d="M12 30H152" stroke="#fff" stroke-opacity=".08" stroke-width="6"/>
      <rect x="74" y="18" width="16" height="10" rx="2" fill="url(#ck-gold-v)"/>
      <path d="M18 92H146" stroke="url(#ck-gold)" stroke-width=".9" opacity=".7"/>`, '0 0 164 104')}</div>
    <div class="ck-box__lid">${svg(`
      <path d="M4 80V44Q4 6 82 6Q160 6 160 44V80Z" fill="url(#ck-velvet-lid)"/>
      <path d="M22 26Q40 12 82 11Q124 12 142 26" stroke="#fff" stroke-opacity=".18" stroke-width="5" fill="none" stroke-linecap="round"/>
      <path d="M4 72H160V80H4Z" fill="url(#ck-gold)"/>
      <path d="M12 66H152" stroke="url(#ck-gold)" stroke-width=".7" opacity=".55"/>
      <circle cx="82" cy="41" r="22.5" fill="none" stroke="url(#ck-gold)" stroke-width="1.2"/>
      <circle cx="82" cy="41" r="19.5" fill="none" stroke="url(#ck-gold)" stroke-width=".5" opacity=".7"/>
      ${sparkle(82, 15.5, .32)}<path d="M57 41H42M107 41h15" stroke="url(#ck-gold)" stroke-width=".7"/><circle cx="40" cy="41" r="1.4" fill="url(#ck-gold)"/><circle cx="124" cy="41" r="1.4" fill="url(#ck-gold)"/>
      <text x="82" y="49" text-anchor="middle" class="ck-box__mono">${ini}</text>`, '0 0 164 82')}<i class="ck-box__sheen"></i></div>
    <div class="ck-box__burst">${svg(`
      <g class="ck-rays">${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, r1 = 12, r2 = i % 2 ? 46 : 74; return `<path d="M${(Math.cos(a) * r1).toFixed(1)} ${(Math.sin(a) * r1).toFixed(1)}L${(Math.cos(a) * r2).toFixed(1)} ${(Math.sin(a) * r2).toFixed(1)}"/>`; }).join('')}</g>
      <circle r="10" class="ck-flare"/>
      ${sparkle(0, 0, 2.2, 'ck-spk--main')}${sparkle(-44, -30, .9)}${sparkle(48, -22, .7)}${sparkle(-30, 40, .6)}${sparkle(40, 36, .8)}${sparkle(4, -58, .6)}`, '-80 -80 160 160')}</div>
  </div>`;

  // partikel berkilau
  const DUST = (n, seed, cls = '') => `<div class="ck-dust ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) => {
    const x = (rnd(i, seed) * 100).toFixed(1), y = (rnd(i, seed + 1) * 100).toFixed(1), s = (2 + rnd(i, seed + 2) * 5).toFixed(1), d = (rnd(i, seed + 3) * 6).toFixed(2), t = (3 + rnd(i, seed + 4) * 4).toFixed(2);
    return `<i style="left:${x}%;top:${y}%;--s:${s}px;--d:${d}s;--t:${t}s"${i % 3 ? '' : ' class="is-star"'}></i>`;
  }).join('')}</div>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const iniSvg = `${h.esc(ini[0] || '')}<tspan class="ck-amp" dx="1" dy="-1">&amp;</tspan><tspan dx="1" dy="1">${h.esc(ini[1] || '')}</tspan>`;
      const dt = h.parseDate(e0.start);
      const fmt = (o, s) => { const x = h.parseDate(s || e0.start); return x ? new Intl.DateTimeFormat('id-ID', o).format(x) : ''; };
      const dotDate = dt ? `${pad(dt.getDate())} · ${pad(dt.getMonth() + 1)} · ${dt.getFullYear()}` : '';
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Acara Lamaran' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const heroPhoto = d.cover || d.couplephoto;
      const nm = `${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}`;
      const head = (kicker, text) => `<header class="ck-head" data-reveal><small>${kicker}</small><h2>${text}</h2>${DIV}</header>`;
      const mono = (cls = '') => `<div class="ck-mono ${cls}" role="img" aria-label="${h.esc(g.nick)} &amp; ${h.esc(b.nick)}">${RINGS('ck-mono__rings')}<span>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</span></div>`;

      const person = (p, role, child) => `
        <article class="ck-person" data-reveal>
          <div class="ck-person__frame">${p.photo ? h.img(p.photo, p.name) : `<div class="ck-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}</div>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="ck-event" data-reveal>
          ${corners}
          <span class="ck-event__no" aria-hidden="true"><b>${i ? 'II' : 'I'}</b></span>
          <h3>${h.esc(ev.title)}</h3>
          <div class="ck-event__date">
            <span>${h.esc(fmt({ weekday: 'long' }, e.start))}</span>
            <b>${ed ? pad(ed.getDate()) : ''}</b>
            <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, e.start))}</span>
          </div>
          <p class="ck-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <p class="ck-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="ck-event__btns">
            ${e.maps ? `<a class="ck-btn ck-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="ck-btn ck-btn--line" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
${DEFS}

<!-- Sampul: kotak cincin beludru bermonogram -->
<section class="ck-cover" id="cover" data-shot="cover">
  <div class="ck-cover__bg" aria-hidden="true"></div>
  ${DUST(26, 3, 'ck-dust--cover')}
  <div class="ck-frame" aria-hidden="true">${corners}</div>
  <div class="ck-cover__in">
    <div class="ck-cover__top">
      <small class="ck-cover__kicker">Undangan Lamaran</small>
      <span class="ck-cover__sub">Tukar Cincin</span>
    </div>
    <div class="ck-cover__stage">${BOX(iniSvg)}</div>
    <h1 class="ck-cover__names"><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
    ${dt ? `<p class="ck-cover__date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
    <div class="ck-cover__to">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
    </div>
    <button type="button" class="ck-btn ck-btn--wine ck-cover__btn" data-open>${I.open}<span>Buka Undangan</span></button>
  </div>
  <div class="ck-cover__flash" aria-hidden="true"></div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="ck-sec ck-ivory ck-hero" data-shot="hero">
    ${DUST(14, 11)}
    <small class="ck-kicker" data-reveal>Undangan Lamaran</small>
    <div class="ck-hero__arch" data-reveal>
      <div class="ck-hero__photo">${heroPhoto ? h.img(heroPhoto, `${g.nick} & ${b.nick}`) : mono('ck-mono--hero')}</div>
      ${heroPhoto ? RINGS('ck-hero__rings') : ''}
    </div>
    <h1 class="ck-hero__names" data-reveal><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
    <p class="ck-hero__line" data-reveal>Dua hati, satu janji untuk melangkah bersama</p>
    ${dotDate ? `<p class="ck-hero__date" data-reveal>${h.esc(dotDate)}</p>` : ''}
  </section>

  ${d.quote ? `
  <!-- Kutipan -->
  <section class="ck-sec ck-wine ck-quote">
    ${DUST(16, 21)}
    ${d.couplephoto && d.couplephoto !== heroPhoto && !d.noPhoto ? `<div class="ck-quote__photo" data-reveal>${h.img(d.couplephoto, `${g.nick} & ${b.nick}`)}</div>` : RINGS('ck-quote__rings')}
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- Kedua calon -->
  <section class="ck-sec ck-champ" data-shot="couple">
    ${head('Kedua Calon', 'Dengan Penuh <em>Syukur</em>')}
    <p class="ck-lead" data-reveal>Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami:</p>
    <div class="ck-people">
      ${person(g, 'Calon Pria', 'Putra')}
      <span class="ck-people__amp" aria-hidden="true">${RINGS()}</span>
      ${person(b, 'Calon Wanita', 'Putri')}
    </div>
  </section>

  ${dt ? `
  <!-- Hitung mundur -->
  <section class="ck-sec ck-wine ck-count-sec" data-shot="countdown">
    ${DUST(18, 31)}
    ${head('Simpan Tanggal', 'Menghitung <em>Hari</em>')}
    <div class="ck-bigdate" data-reveal>
      <span>${h.esc(fmt({ weekday: 'long' }))}</span>
      <b>${pad(dt.getDate())}</b>
      <span>${h.esc(fmt({ month: 'long', year: 'numeric' }))}</span>
    </div>
    <div class="ck-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="ck-note" data-reveal>Mohon doa restu agar acara lamaran kami berjalan lancar dan penuh keberkahan.</p>
    <a class="ck-btn ck-btn--gold" href="${h.esc(h.calendarUrl({ ...e0, title: title(e0) }, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="ck-sec ck-ivory" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="ck-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="ck-sec ck-champ" data-shot="story">
    ${head('Perjalanan Kami', 'Kisah <em>Kami</em>')}
    <ol class="ck-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true"></i><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="ck-sec ck-ivory" data-shot="gallery">
    ${head('Momen Kami', 'Galeri <em>Foto</em>')}
    <div class="ck-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="ck-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="ck-sec ck-champ" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="ck-form" data-rsvp data-reveal>
      ${corners}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="ck-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa &amp; ucapan untuk kedua calon"></textarea></label>
      <button type="submit" class="ck-btn ck-btn--wine">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="ck-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="ck-sec ck-ivory" data-shot="gift">
    ${head('Dari Hati', 'Tanda <em>Kasih</em>')}
    <p class="ck-lead" data-reveal>Doa restu Anda adalah hadiah terindah bagi kami. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="ck-gifts">
      ${d.gifts.map((x) => `
      <article class="ck-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${RINGS('ck-card__rings')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="ck-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="ck-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="ck-copy ck-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="ck-sec ck-wine" data-shot="wishes">
    ${DUST(12, 41)}
    ${head('Untaian Doa', 'Ucapan &amp; <em>Doa</em>')}
    <div class="ck-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="ck-sec ck-champ ck-end">
    ${DUST(16, 51)}
    <div class="ck-end__box" data-reveal>${BOX(iniSvg, 'is-open')}</div>
    <h2 class="ck-end__title" data-reveal>Terima <em>Kasih</em></h2>
    ${DIV}
    <p class="ck-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu pada acara lamaran kami.</p>
    <small class="ck-kicker">Kami yang berbahagia</small>
    <p class="ck-end__names">${nm}</p>
    ${g.parents || b.parents ? `<p class="ck-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    ${d.photoCredit ? `<small class="ck-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ck-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ck-lightbox" hidden><button type="button" class="ck-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="ck-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="ck-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ck-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar & kotak bergeser ke tengah → tutup beludru terangkat → cincin naik & berkilau → cahaya sampanye → undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      const stage = cover.querySelector('.ck-cover__stage');
      const r = stage.getBoundingClientRect(), c = cover.getBoundingClientRect();
      stage.style.setProperty('--dy', (c.top + c.height / 2 - (r.top + r.height / 2)).toFixed(0) + 'px');
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-lift'), 650);
        setTimeout(() => cover.classList.add('is-shine'), 1450);
        setTimeout(() => cover.classList.add('is-flash'), 2450);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 3050);
      });
    },
  };
})();
