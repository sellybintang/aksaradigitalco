/* Tema 31 — Kebun Teh (Pernikahan di perkebunan teh berkabut)
 * Bukit teras hijau berlapis (SVG, 5 lapis kedalaman), kabut pagi yang melayang, matahari terbit lembut,
 * saung pemetik teh, dan motif "dua daun & sepucuk" (pucuk teh) sebagai ornamen.
 * Sampul: kabut tersibak → bukit muncul lapis demi lapis → nama mempelai. "Buka Undangan": kabut turun lagi
 * dan pandangan melaju masuk ke lembah.
 * Bingkai foto berbentuk lengkung (arch); tanpa foto → lukisan bukit mini + inisial.
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    leaf: svg('<path d="M5 19C5 10 11 4.5 20 4c.5 9-5 15-14 15z"/><path d="M5 19c4-5 8-8 12-11"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  /* ---------- pucuk teh: dua daun & sepucuk ---------- */
  const SPRIG = (cls, flip) => svg(`<g${flip ? ' transform="matrix(-1 0 0 1 62 0)"' : ''}>
    <path class="kt-sp__stem" d="M30 118C31 96 27 74 31 52C33 38 31 22 30 8"/>
    <path class="kt-sp__bud" d="M30 6C25.5 14 25.5 24 30.5 31C35 24 34.5 14 30 6z"/>
    <path class="kt-sp__leaf" d="M31 50C20 41 8 42 1 52C10 60 23 60 31 50z"/><path class="kt-sp__vein" d="M31 50C21 50 11 51 4 52"/>
    <path class="kt-sp__leaf kt-sp__leaf--b" d="M30 72C42 62 54 63 60 73C51 81 38 81 30 72z"/><path class="kt-sp__vein" d="M30 72C40 72 50 72 57 73"/>
    <path class="kt-sp__leaf kt-sp__leaf--c" d="M30 98C19 91 9 94 4 103C13 109 24 107 30 98z"/><path class="kt-sp__vein" d="M30 98C21 99 13 101 7 103"/></g>`, '0 0 62 120', 'kt-sp ' + (cls || ''));

  const ORN = svg(`<path class="kt-orn__line" d="M2 16H58M102 16H158"/><circle cx="2" cy="16" r="1.6"/><circle cx="158" cy="16" r="1.6"/>
    <path class="kt-orn__leaf" d="M80 17C73 9 63 8 57 13C63 20 73 21 80 17z"/><path class="kt-orn__leaf" d="M80 17C87 9 97 8 103 13C97 20 87 21 80 17z"/>
    <path class="kt-orn__bud" d="M80 16C76.5 11 77 5 80 1C83 5 83.5 11 80 16z"/>`, '0 0 160 24', 'kt-orn');

  /* ---------- lanskap kebun teh: 5 lapis bukit teras ---------- */
  const W0 = -20, W1 = 420, VB = '0 0 400 600';
  const LAYERS = [
    { top: 'M-20 282C30 262 80 250 135 258S235 286 300 268S385 246 420 254', fill: '#cfd9c4',
      extra: '<g class="kt-tree" fill="#b7c6ab" stroke="#b7c6ab" stroke-width="1.6"><path d="M214 282v-12M240 286v-14M262 282v-10"/><ellipse cx="214" cy="269" rx="11" ry="3.6"/><ellipse cx="240" cy="271" rx="14" ry="4.2"/><ellipse cx="262" cy="271" rx="9" ry="3.2"/></g>' },
    { top: 'M-20 312C45 296 105 292 165 304S275 328 335 306S405 294 420 298', fill: '#b5c6a5', rows: { gap: 5, w: 1.4, c: '#a5b995' },
      extra: '<g class="kt-tree" fill="#93a986" stroke="#93a986" stroke-width="1.6"><path d="M318 312v-16M346 306v-13"/><ellipse cx="318" cy="295" rx="16" ry="4.6"/><ellipse cx="346" cy="292" rx="11" ry="3.6"/></g>' },
    { top: 'M-20 346C35 322 95 314 150 326S255 360 325 336S400 318 420 322', fill: '#97ae87', rows: { gap: 7, w: 2.4, c: '#829b73' },
      extra: `<g class="kt-hut" transform="translate(96 330)"><path d="M0 0h22v11H0z" fill="#a8835c"/><path d="M-3 1L11-9l14 10z" fill="#7b5b3e"/><path d="M8 4h5v7H8z" fill="#5a412c"/><path d="M15 3h4v3h-4z" fill="#f1dcae"/></g>
        <g class="kt-tree" fill="#7f9870" stroke="#7f9870" stroke-width="1.6"><path d="M186 334v-20"/><ellipse cx="186" cy="313" rx="20" ry="5.6"/></g>` },
    { top: 'M-20 388C55 366 120 366 190 382S300 404 360 376S410 366 420 368', fill: '#73906a', rows: { gap: 10, w: 3.6, c: '#5f7d56' } },
    { top: 'M-20 428C70 406 150 404 225 420S345 440 420 414', fill: '#4f6e49', rows: { gap: 14, w: 5.2, c: '#3f5d3b' }, shade: true },
  ];
  let uid = 0;
  const layerInner = (L, id) => {
    const shape = `${L.top}L${W1} 600L${W0} 600z`;
    let rows = '';
    if (L.rows) {
      const y0 = Number(L.top.match(/^M-?\d+ (\d+)/)[1]) - 40;
      const n = Math.ceil((600 - y0) / L.rows.gap) + 2;
      const dash = `${(L.rows.w * 1.9).toFixed(1)} ${(L.rows.w * .55).toFixed(1)}`;
      for (let k = 1; k < n; k++) rows += `<path d="${L.top}" transform="translate(${(k % 2) * L.rows.w} ${(k * L.rows.gap).toFixed(1)})" stroke-dasharray="${dash}"/>`;
      rows = `<clipPath id="${id}"><path d="${shape}"/></clipPath><g clip-path="url(#${id})" fill="none" stroke="${L.rows.c}" stroke-width="${L.rows.w}" stroke-linecap="round">${rows}</g>`;
    }
    return `<path d="${shape}" fill="${L.fill}"/>${rows}${L.extra || ''}`;
  };
  const SUN = (id) => `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fff6e2"/><stop offset=".38" stop-color="#f8dfb3" stop-opacity=".95"/><stop offset="1" stop-color="#f6d6a6" stop-opacity="0"/></radialGradient></defs>
    <circle class="kt-sun" cx="250" cy="238" r="70" fill="url(#${id})"/><circle cx="250" cy="238" r="23" fill="#fbe7c2"/>`;
  // semua lapis dalam satu SVG (hiasan diam: pahlawan tanpa foto, penutup)
  const land = (cls, from = 0, vb = VB) => {
    const id = 'kt-l' + (++uid);
    return svg(`${from === 0 ? SUN(id + 's') : ''}${LAYERS.slice(from).map((L, i) => layerInner(L, `${id}-${i}`)).join('')}`, vb, cls).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
  };
  // tiap lapis SVG terpisah (sampul) agar kabut bisa menyelip di antara bukit & dianimasikan satu per satu
  const sceneLayers = () => {
    const id = 'kt-c' + (++uid);
    const lay = (i) => svg(layerInner(LAYERS[i], `${id}-${i}`), VB, `kt-layer kt-layer--${i + 1}`).replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
    const sun = svg(SUN(id + 's'), VB, 'kt-layer kt-layer--0').replace('<svg ', '<svg preserveAspectRatio="xMidYMax slice" ');
    const birds = svg('<path d="M0 6q4-5 8 0q4-5 8 0"/><path d="M26 0q3-4 6 0q3-4 6 0"/>', '0 0 40 10', 'kt-birds');
    return `${sun}${birds}${lay(0)}<i class="kt-mist kt-mist--1"></i>${lay(1)}${lay(2)}<i class="kt-mist kt-mist--2"></i>${lay(3)}<i class="kt-mist kt-mist--3"></i>${lay(4)}`;
  };

  const CUP = svg(`
    <g class="kt-steam" fill="none" stroke-linecap="round"><path d="M48 38c-6-8 6-12 0-20s4-12 0-17"/><path d="M60 40c-6-9 7-13 0-22s5-12 0-17"/><path d="M72 38c-6-8 6-12 0-20s4-12 0-17"/></g>
    <ellipse class="kt-cup__saucer" cx="60" cy="98" rx="46" ry="8"/>
    <path class="kt-cup__body" d="M24 52h72c0 26-14 42-36 42S24 78 24 52z"/>
    <path class="kt-cup__handle" d="M95 60c12-2 16 10 6 18-3 2-6 3-9 3" fill="none"/>
    <ellipse class="kt-cup__tea" cx="60" cy="52" rx="36" ry="6"/>
    <path class="kt-cup__band" d="M28 66h64" fill="none"/>
    <path class="kt-cup__leaf" d="M84 100c4-8 12-10 18-7-3 7-10 10-18 7z"/>`, '0 0 120 110', 'kt-cup');

  const timeOf = (h, s) => h.time(s).replace(':', '.');

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const np = d.noPhoto;
      const pic = (u) => (np ? '' : u);
      const dt0 = h.parseDate(e0.start);
      const ini = h.initials(g.nick, b.nick);
      const dateLong = e0.start ? h.date(e0.start) : '';
      const city = (e0.address || '').split(',').pop().trim();
      const head = (shot, kicker, title, extra = '') => `
        <header class="kt-head"${shot ? ` data-shot="${shot}"` : ''}><small>${kicker}</small><h2>${title}</h2>${ORN}${extra}</header>`;

      // bingkai lengkung: foto, atau lukisan bukit + inisial
      const arch = (url, alt, text, cls = '') => `<div class="kt-arch ${cls}">${url ? h.img(url, alt) : `<div class="kt-arch__art">${land('kt-arch__land', 1)}<span>${h.esc(text)}</span></div>`}</div>`;

      const person = (p, role, child, rev) => p.name ? `
        <article class="kt-person${rev ? ' kt-person--rev' : ''}" data-reveal>
          ${arch(pic(p.photo), p.name, (p.nick || p.name).trim()[0] || '', 'kt-arch--sm')}
          <div class="kt-person__txt">
            <small>${role}</small>
            <h3>${h.esc(p.name)}</h3>
            ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
            ${p.ig ? `<a class="kt-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
          </div>
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start);
        const day = dt ? new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(dt) : '';
        const mon = dt ? new Intl.DateTimeFormat('id-ID', { month: 'long' }).format(dt) : '';
        return `
        <article class="kt-event" data-reveal>
          <div class="kt-event__date" aria-hidden="true"><small>${h.esc(day)}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(mon)}<br>${dt ? dt.getFullYear() : ''}</span></div>
          <div class="kt-event__body">
            <h3>${h.esc(e.title)}</h3>
            <p class="kt-event__time">Pukul ${h.esc(timeOf(h, e.start))}${e.end ? ' – ' + h.esc(timeOf(h, e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <p class="kt-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="kt-event__btns">
              ${e.maps ? `<a class="kt-btn kt-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Petunjuk Arah</span></a>` : ''}
              <a class="kt-btn kt-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gallery = np ? [] : d.gallery;
      const heroPic = pic(d.couplephoto || d.cover);

      return `
<!-- Sampul: kebun teh berkabut, bukit muncul lapis demi lapis -->
<section class="kt-cover" id="cover">
  <div class="kt-scene" aria-hidden="true">
    <div class="kt-sky"></div>
    ${sceneLayers()}
    ${SPRIG('kt-cover__sprig kt-cover__sprig--l')}${SPRIG('kt-cover__sprig kt-cover__sprig--r', true)}
    <div class="kt-fog"></div>
  </div>
  <div class="kt-cover__top">
    <small class="kt-cover__kicker">Undangan Pernikahan</small>
    <h1 class="kt-cover__names"><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
    ${dateLong ? `<p class="kt-cover__date">${h.esc(dateLong)}</p>` : ''}
  </div>
  <div class="kt-cover__bottom">
    <div class="kt-guest">
      <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
      <b>${h.esc(h.guest || 'Tamu Undangan')}</b>
    </div>
    <button type="button" class="kt-btn kt-btn--gold" data-open>${I.leaf}<span>Buka Undangan</span></button>
    <p class="kt-cover__note">Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
  </div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="kt-sec kt-hero" data-shot="hero">
    <div class="kt-hero__frame" data-reveal>
      ${arch(heroPic, `${g.nick} & ${b.nick}`, ini, 'kt-arch--hero')}
      ${SPRIG('kt-hero__sprig kt-hero__sprig--l')}${SPRIG('kt-hero__sprig kt-hero__sprig--r', true)}
    </div>
    <div class="kt-hero__txt" data-reveal>
      <small>Pernikahan</small>
      <h2 class="kt-hero__names">${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}</h2>
      ${dateLong ? `<p class="kt-hero__date">${h.esc(dateLong)}${city ? ` · ${h.esc(city)}` : ''}</p>` : ''}
    </div>
    ${land('kt-hero__land', 1, '0 286 400 194')}
  </section>

  ${d.quote ? `
  <section class="kt-sec kt-quote">
    ${land('kt-quote__land', 1, '0 290 400 190')}${SPRIG('kt-quote__sprig')}
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- Mempelai -->
  <section class="kt-sec kt-couple">
    ${head('couple', 'Bismillahirrahmanirrahim', 'Kedua Mempelai')}
    <p class="kt-lead" data-reveal>Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
    <div class="kt-people">
      ${person(g, 'Mempelai Pria', 'Putra', false)}
      ${g.name && b.name ? '<p class="kt-amp" aria-hidden="true">&amp;</p>' : ''}
      ${person(b, 'Mempelai Wanita', 'Putri', true)}
    </div>
  </section>

  ${d.events.length ? `
  <!-- Acara -->
  <section class="kt-sec kt-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="kt-events__list">${d.events.map(event).join('')}</div>
  </section>

  <!-- Hitung mundur -->
  <section class="kt-sec kt-countsec">
    <div class="kt-countsec__cup" data-reveal>${CUP}</div>
    ${head('countdown', 'Secangkir Penantian', 'Menuju Hari Bahagia')}
    ${dateLong ? `<p class="kt-countsec__date" data-reveal>${h.esc(dateLong)}</p>` : ''}
    <div class="kt-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="kt-countsec__note" data-reveal>Seperti teh yang diseduh perlahan, kami menanti hari itu dengan sabar &amp; penuh syukur.</p>
    <a class="kt-btn kt-btn--leaf" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="kt-sec kt-storysec">
    ${head('story', 'Perjalanan Cinta', 'Kisah Kami')}
    <ol class="kt-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true">${I.leaf}</i>${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</li>`).join('')}
    </ol>
  </section>` : ''}

  ${gallery.length ? `
  <!-- Galeri -->
  <section class="kt-sec kt-gallerysec">
    ${head('gallery', 'Momen Bahagia', 'Galeri Kami')}
    <div class="kt-gallery kt-gallery--${Math.min(gallery.length, 6)}">${gallery.slice(0, 9).map((u, i) => `
      <button type="button" class="kt-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="kt-sec kt-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="kt-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="kt-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Titipkan doa terbaik untuk kami"></textarea></label>
      <button type="submit" class="kt-btn kt-btn--leaf">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="kt-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi &amp; doa Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Amplop digital -->
  <section class="kt-sec kt-giftsec">
    ${head('gift', 'Tanda Kasih', 'Amplop Digital')}
    <p class="kt-lead" data-reveal>Doa restu Anda adalah karunia terindah bagi kami. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    <div class="kt-gifts">
      ${d.gifts.map((x) => `
      <article class="kt-gift" data-reveal>
        <div class="kt-gift__top"><b>${h.esc(x.bank)}</b>${SPRIG('kt-gift__sprig')}</div>
        <p class="kt-gift__no">${h.esc(x.number)}</p>
        <p class="kt-gift__name">a.n. ${h.esc(x.name)}</p>
        <button type="button" class="kt-btn kt-btn--line" data-copy="${h.esc(x.number)}" data-copied="Nomor tersalin">Salin Nomor</button>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="kt-gift kt-gift--addr" data-reveal>
        <div class="kt-gift__top"><b>${I.gift} Kirim Kado</b></div>
        <p class="kt-gift__addr">${h.esc(d.giftAddress)}</p>
        <button type="button" class="kt-btn kt-btn--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Alamat tersalin">Salin Alamat</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="kt-sec kt-wishsec">
    ${head('wishes', 'Doa yang Dititipkan', 'Ucapan &amp; Doa')}
    <div class="kt-wishes" data-wishes></div>
  </section>

  <footer class="kt-footer">
    <div class="kt-footer__txt">
      ${ORN}
      <p class="kt-footer__thanks">Terima Kasih</p>
      <p class="kt-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
      <small>Kami yang berbahagia</small>
      <h2 class="kt-footer__names">${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}</h2>
      ${d.photoCredit && !np ? `<small class="kt-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="kt-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
    ${land('kt-footer__land', 0, '0 196 400 284')}
  </footer>
</main>

<div class="kt-lightbox" hidden><button type="button" class="kt-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="kt-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kt-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kt-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.removeAttribute('src'); };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // kabut turun lagi & pandangan melaju masuk ke lembah, lalu sampul memudar
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1150);
      });
    },
  };
})();
