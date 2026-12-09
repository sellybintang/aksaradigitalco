/* Tema 35 — Polaroid Scrapbook (Pernikahan)
 * Buku tempel (scrapbook) kisah cinta mempelai: sampul album karton kraft berjahit, foto-foto instan (polaroid)
 * berketerangan tulisan tangan, selotip washi, penjepit kertas, kertas buku catatan bertepi sobek, coretan
 * hati/panah/bintang, cap tanggal, label tiket & sketsa bunga kering.
 * Sampul: polaroid jatuh satu per satu lalu ditempel selotip, nama tertulis tangan. "Buka Album": sampul karton
 * terbuka ke kiri memperlihatkan halaman pertama. Palet: krem kertas, kraft, merah muda pudar, sage, mustard, tinta.
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    book: svg('<path d="M12 6.5C9.5 4.8 6.6 4.3 3.5 4.6v13.6c3.1-.3 6 .2 8.5 1.9 2.5-1.7 5.4-2.2 8.5-1.9V4.6c-3.1-.3-6 .2-8.5 1.9z"/><path d="M12 6.5v13.6"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // acak yang konsisten (hasil sama setiap dibuka)
  function rng(seed) {
    let s = 2166136261;
    for (const c of String(seed)) s = Math.imul(s ^ c.charCodeAt(0), 16777619) >>> 0;
    return () => { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }

  // tepi kertas sobek: atas bergerigi halus, bawah sobekan tak beraturan
  function tear(seed) {
    const R = rng(seed), pts = [], n = 44;
    for (let i = 0; i <= n; i++) pts.push(`${(i / n * 100).toFixed(2)}% ${(R() * 3.5).toFixed(1)}px`);
    for (let i = n; i >= 0; i--) {
      const big = R() > .82 ? 4 : 0;
      pts.push(`${(i / n * 100).toFixed(2)}% calc(100% - ${(1 + R() * 6 + big).toFixed(1)}px)`);
    }
    return `polygon(${pts.join(',')})`;
  }

  /* ---------- coretan tangan (pathLength=1 → bisa "digambar") ---------- */
  const P = (d, extra = '') => `<path pathLength="1" d="${d}"${extra}/>`;
  const DOODLE = {
    heart: P('M12 20.5c-3-2.3-8.6-6-8.9-10.6C2.9 6.6 5.3 4.3 8 4.6c1.8.2 3.2 1.6 4 3.4.9-1.9 2.4-3.4 4.3-3.5 2.8-.1 5 2.4 4.6 5.6-.5 4.4-5.9 8-8.9 10.4z'),
    star: P('M12 2.8l2.5 6.1 6.4.5-4.9 4.2 1.6 6.3L12 16.4l-5.6 3.5L8 13.6 3.1 9.4l6.4-.5z'),
    spark: P('M12 3c.4 4.8 2.2 7.6 8 9-5.8 1.4-7.6 4.2-8 9-.4-4.8-2.2-7.6-8-9 5.8-1.4 7.6-4.2 8-9z'),
    arrow: P('M4 34C14 14 32 6 46 16c8 6 4 16-4 12-7-4 2-18 18-20 6-1 11 0 16 2') + P('M66 3l11 7-11 6'),
    loop: P('M3 20c8-1 10-12 4-13s-4 12 6 12 10-12 4-13-4 12 6 12 10-12 4-13-4 12 8 13'),
    under: P('M3 9c18-5 40-6 62-3 18 2 34 1 52-3M10 14c22-3 52-4 90-1'),
    circle: P('M60 6C30 4 6 14 6 30s26 26 56 25 52-11 52-27C114 12 86 4 52 8'),
  };
  const doodle = (k, cls, vb = '0 0 24 24') => svg(DOODLE[k], vb, 'pl-doodle ' + (cls || ''));

  // sketsa bunga kering: tangkai, daun & kelopak
  const FLOWER = (cls) => svg(`
    <path class="pl-fl__stem" d="M40 118C38 92 42 66 40 40"/>
    <path class="pl-fl__stem" d="M40 84C30 78 24 70 22 60M40 70c9-5 15-12 17-22"/>
    <path class="pl-fl__leaf" d="M40 100C28 98 20 90 18 80c11 1 19 8 22 20z"/>
    <path class="pl-fl__leaf" d="M41 92c10-4 17-12 18-22-10 2-17 10-18 22z"/>
    <g class="pl-fl__head" transform="translate(40 30)">${[0, 72, 144, 216, 288].map((a) => `<path d="M0 0C-6-6-6-16 0-20 6-16 6-6 0 0z" transform="rotate(${a})"/>`).join('')}<circle r="3.6"/></g>
    <g class="pl-fl__bud"><path d="M22 60c-5-3-6-9-3-13 5 1 7 7 3 13z"/><path d="M57 48c1-6 6-9 11-8-1 5-6 9-11 8z"/></g>`, '0 0 80 120', 'pl-fl ' + (cls || ''));

  // penjepit kertas logam
  const CLIP = (cls) => svg('<path d="M15 20v30a5 5 0 0 1-10 0V12a7 7 0 0 1 14 0v40a9 9 0 0 1-18 0V22"/>', '-1 0 22 66', 'pl-clip ' + (cls || ''));

  const tape = (v, cls = '') => `<i class="pl-tape pl-tape--${v} ${cls}" aria-hidden="true"></i>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const names = `${h.esc(g.nick)} <span>&amp;</span> ${h.esc(b.nick)}`;
      const dt = h.parseDate(e0.start);
      const longDate = h.date(e0.start);
      const fmt = (o) => (dt ? new Intl.DateTimeFormat('id-ID', o).format(dt) : '');
      const dayNum = dt ? dt.getDate() : '';
      const dayName = fmt({ weekday: 'long' });
      const month = fmt({ month: 'long' });
      const year = dt ? dt.getFullYear() : '';
      const dots = dt ? `${String(dt.getDate()).padStart(2, '0')}.${String(dt.getMonth() + 1).padStart(2, '0')}.${dt.getFullYear()}` : '';
      const city = (e0.address || e0.place || '').split(',').pop().trim();
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.couplephoto || d.cover;
      const coverPhoto = d.cover || d.couplephoto;
      const gal = d.gallery;
      let bab = 0;
      const head = (label, title) => `<header class="pl-head"><span class="pl-label">Bab ${String(++bab).padStart(2, '0')} · ${label}</span><h2>${title}</h2>${doodle('under', 'pl-head__line', '0 0 120 18')}</header>`;

      // pengganti foto: kertas berwarna + coretan + huruf tulisan tangan
      const ph = (txt, tone, k = 'heart') => `<div class="pl-ph pl-ph--${tone}" role="img" aria-label="${h.esc(txt)}">${doodle(k, 'pl-ph__dd')}<b>${h.esc(txt)}</b></div>`;
      const pol = (src, alt, cap, o = {}) => `
        <figure class="pl-pol ${o.cls || ''}" style="--r:${o.r || 0}deg">
          <div class="pl-pol__card">
            ${o.tape ? tape(o.tape, 'pl-pol__tape') : ''}
            <div class="pl-pol__ph">${src ? h.img(src, alt) : ph(o.ph || ini, o.tone || 'blush', o.dd)}</div>
            ${cap ? `<figcaption>${cap}</figcaption>` : ''}
          </div>
        </figure>`;
      const sheet = (inner, o = {}) => `<div class="pl-sheet pl-sheet--${o.paper || 'dots'} ${o.cls || ''}">${o.deco || ''}<div class="pl-sheet__paper pl-tear-${o.tear || 1}"><div class="pl-sheet__in">${inner}</div></div></div>`;

      const person = (p, role, child, r, tone) => `
        <article class="pl-person" data-reveal>
          ${pol(p.photo, p.name, h.esc(p.nick), { r, tape: r < 0 ? 'blush' : 'sage', ph: (p.nick || p.name || '?').trim()[0] || '', tone, dd: r < 0 ? 'star' : 'heart' })}
          <small class="pl-type">${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a class="pl-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => `
        <article class="pl-card ${i % 2 ? 'is-alt' : ''}" data-reveal>
          ${tape(i % 2 ? 'mustard' : 'blush', 'pl-card__tape')}
          <h3>${h.esc(e.title)}</h3>
          <p class="pl-card__date">${h.esc(h.date(e.start))}</p>
          <p class="pl-card__time">Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <p class="pl-card__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="pl-card__btns">
            ${e.maps ? `<a class="pl-btn pl-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="pl-btn pl-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      const cell = (k, label, i) => `<div class="pl-tick" style="--r:${[-3, 2, -1.5, 3][i]}deg"><span data-cd="${k}">00</span><small>${label}</small></div>`;

      // cap tanggal tinta (karet stempel)
      const stamp = (id) => dt ? `<svg class="pl-stamp" viewBox="0 0 120 120" aria-hidden="true">
          <defs><path id="${id}" d="M60 60m-43 0a43 43 0 1 1 86 0a43 43 0 1 1-86 0"/></defs>
          <circle cx="60" cy="60" r="55" class="pl-stamp__ring"/><circle cx="60" cy="60" r="33" class="pl-stamp__ring pl-stamp__ring--in"/>
          <text class="pl-stamp__arc"><textPath href="#${id}" textLength="262" lengthAdjust="spacing">HARI BAHAGIA ✦ SIMPAN TANGGAL ✦</textPath></text>
          <text x="60" y="64" class="pl-stamp__day">${dayNum}</text>
          <text x="60" y="80" class="pl-stamp__my">${h.esc((fmt({ month: 'short' }) + ' ' + year).toUpperCase())}</text>
        </svg>` : '';

      const side = (i, r, tone, dd) => pol(gal[i], 'Kenangan ' + (i + 1), '', { r, cls: `pl-cl__pol pl-cl__pol--${i ? 'r' : 'l'}`, ph: '', tone, dd });

      return `
<style>${[1, 2, 3].map((k) => `.pl-tear-${k}{clip-path:${tear(d.slug + 'tear' + k)}}`).join('')}</style>

<!-- Sampul: album karton kraft berjahit, polaroid ditempel selotip, nama tulisan tangan -->
<section class="pl-cover" id="cover">
  <div class="pl-cover__inside" aria-hidden="true">
    ${doodle('heart', 'pl-cover__insideheart')}
    <p>Selamat datang di<br>kisah kecil kami</p>
    <small>${names}</small>
  </div>
  <div class="pl-board">
    <div class="pl-board__in">
      ${doodle('star', 'pl-bd pl-bd--1')}${doodle('spark', 'pl-bd pl-bd--2')}${doodle('heart', 'pl-bd pl-bd--3')}${doodle('loop', 'pl-bd pl-bd--4', '0 0 72 30')}
      <p class="pl-cover__kick"><span>Album Pernikahan</span></p>
      <div class="pl-cl">
        <div class="pl-ticket" aria-hidden="true"><small>Tiket Masuk</small><b>Hari Bahagia</b><span>${dt ? 'No. ' + h.esc(dots.slice(0, 5).replace('.', '')) : 'Untuk Anda'}</span></div>
        ${FLOWER('pl-cl__fl')}
        ${side(0, -10, 'sage', 'star')}
        ${side(1, 9, 'mustard', 'spark')}
        ${pol(coverPhoto, `${g.nick} & ${b.nick}`, h.esc(dots || 'selamanya'), { r: -2.5, cls: 'pl-cl__pol pl-cl__pol--m', tape: 'blush', ph: `${ini[0] || ''} & ${ini.slice(1) || ''}` })}
        <i class="pl-tape pl-tape--sage pl-cl__tape2" aria-hidden="true"></i>
        ${doodle('heart', 'pl-cl__heart')}
      </div>
      <h1 class="pl-cover__names">${names}</h1>
      ${longDate ? `<p class="pl-cover__date">${h.esc(longDate)}</p>` : ''}
      <div class="pl-guest">
        <i class="pl-guest__hole" aria-hidden="true"></i>
        <small>Kepada Yth.</small>
        <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
        <span>di Tempat</span>
      </div>
      <button type="button" class="pl-btn pl-btn--ink pl-cover__btn" data-open>${I.book}<span>Buka Album</span></button>
      <p class="pl-cover__note">Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar</p>
    </div>
  </div>
</section>

<main id="main">
  <!-- Pembuka: foto berdua ditempel, cap tanggal -->
  <section class="pl-page pl-hero" data-shot="hero">
    ${sheet(`
      <p class="pl-hero__kick">Dengan penuh syukur, kami</p>
      <h2 class="pl-hero__title">akan menikah!</h2>
      <div class="pl-hero__art" data-reveal>
        ${pol(photo, `${g.nick} & ${b.nick}`, names, { r: -3, cls: 'pl-hero__pol', tape: 'blush', ph: `${ini[0] || ''} & ${ini.slice(1) || ''}` })}
        ${stamp('pl-stamp-hero')}
        <div class="pl-hero__memo">${doodle('arrow', 'pl-hero__arrow', '0 0 80 40')}<span>hari bahagia kami</span></div>
        ${FLOWER('pl-hero__fl')}
      </div>
      ${longDate ? `<p class="pl-hero__date"><span>${h.esc(longDate)}</span>${city ? `<em>${h.esc(city)}</em>` : ''}</p>` : ''}`, { paper: 'dots', tear: 1, deco: tape('mustard', 'pl-sheet__tape pl-sheet__tape--tl') + tape('sage', 'pl-sheet__tape pl-sheet__tape--tr') })}
  </section>

  ${d.quote ? `
  <!-- Ayat suci: kertas bergaris dijepit -->
  <section class="pl-page pl-quotepage">
    ${sheet(`
      <figure class="pl-quote" data-reveal>
        ${doodle('spark', 'pl-quote__spark')}
        <blockquote>${h.esc(d.quote)}</blockquote>
        ${d.quoteSource ? `<figcaption>— ${h.esc(d.quoteSource)}</figcaption>` : ''}
      </figure>
      ${FLOWER('pl-quote__fl')}`, { paper: 'lines', tear: 2, cls: 'pl-sheet--note', deco: CLIP('pl-sheet__clip') })}
  </section>` : ''}

  <!-- Mempelai -->
  <section class="pl-page" data-shot="couple">
    ${sheet(`
      ${head('Mempelai', 'Kedua Mempelai')}
      <p class="pl-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
      <div class="pl-people">
        ${person(g, 'Mempelai Pria', 'Putra', -4, 'sage')}
        ${doodle('heart', 'pl-people__amp')}
        ${person(b, 'Mempelai Wanita', 'Putri', 3.5, 'blush')}
      </div>`, { paper: 'grid', tear: 3, deco: tape('blush', 'pl-sheet__tape pl-sheet__tape--tc') })}
  </section>

  ${e0.start ? `
  <!-- Hitung mundur: lembar kalender meja -->
  <section class="pl-page" data-shot="countdown">
    ${sheet(`
      ${head('Hitung Mundur', 'Menuju Hari Bahagia')}
      <div class="pl-cal" data-reveal>
        <i class="pl-cal__rings" aria-hidden="true"></i>
        <span class="pl-cal__month">${h.esc(month)} ${h.esc(String(year))}</span>
        <b class="pl-cal__day">${h.esc(String(dayNum))}${doodle('circle', 'pl-cal__circle', '0 0 120 62')}</b>
        <span class="pl-cal__name">${h.esc(dayName)}</span>
      </div>
      <div class="pl-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
      <p class="pl-note" data-reveal>Kami menghitung hari, dan berharap Bapak/Ibu/Saudara/i berkenan hadir memberikan doa restu.</p>
      <a class="pl-btn pl-btn--ink" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>`, { paper: 'dots', tear: 2, deco: tape('sage', 'pl-sheet__tape pl-sheet__tape--tl') })}
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara: kartu indeks bergaris -->
  <section class="pl-page" data-shot="events">
    ${sheet(`
      ${head('Waktu &amp; Tempat', 'Rangkaian Acara')}
      <div class="pl-events">${d.events.map(event).join('')}</div>`, { paper: 'grid', tear: 1 })}
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="pl-page" data-shot="story">
    ${sheet(`
      ${head('Catatan Perjalanan', 'Kisah Kami')}
      <ol class="pl-story">${d.story.map((s, i) => `
        <li data-reveal style="--r:${[-1.2, 1, -.6, 1.3][i % 4]}deg">${tape(['blush', 'sage', 'mustard', 'blush'][i % 4], 'pl-story__tape')}<i class="pl-story__yr" aria-hidden="true">${h.esc(s.date)}</i><div><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
      </ol>`, { paper: 'lines', tear: 3, deco: CLIP('pl-sheet__clip') })}
  </section>` : ''}

  ${gal.length ? `
  <!-- Galeri: dinding polaroid -->
  <section class="pl-page" data-shot="gallery">
    ${sheet(`
      ${head('Kenangan', 'Galeri Kami')}
      <div class="pl-gallery${gal.length < 5 ? ' is-few' : ''}">${gal.map((u, i) => `
        <button type="button" class="pl-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}" style="--r:${[-3, 2.5, -1.5, 3, -2.5, 1.5, -2, 3.5, -1][i % 9]}deg">
          ${i % 3 === 1 ? tape(['blush', 'sage', 'mustard'][i % 3], 'pl-shot__tape') : ''}
          <span class="pl-shot__ph">${h.img(u, 'Foto ' + (i + 1))}</span>
        </button>`).join('')}
      </div>
      <p class="pl-hint">${doodle('spark', 'pl-hint__dd')}ketuk foto untuk memperbesar</p>`, { paper: 'dots', tear: 2 })}
  </section>` : ''}

  <!-- RSVP: kartu buku tamu -->
  <section class="pl-page" data-shot="rsvp">
    ${sheet(`
      ${head('Buku Tamu', 'Konfirmasi Kehadiran')}
      <form class="pl-form" data-rsvp data-reveal>
        <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Tulis nama Anda"></label>
        <fieldset class="pl-choice"><legend>Kehadiran</legend>
          <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
          <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
          <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
        </fieldset>
        <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
        <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa & ucapan untuk kami"></textarea></label>
        <button type="submit" class="pl-btn pl-btn--ink">${I.send}<span>Kirim</span></button>
        <p class="pl-form__done" data-rsvp-done hidden>Terima kasih! Catatan Anda sudah kami tempel di album.</p>
      </form>`, { paper: 'lines', tear: 1, deco: tape('mustard', 'pl-sheet__tape pl-sheet__tape--tc') })}
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih: label gantung kraft -->
  <section class="pl-page" data-shot="gift">
    ${sheet(`
      ${head('Tanda Kasih', 'Amplop Digital')}
      <p class="pl-lead" data-reveal>Doa restu Anda sudah lebih dari cukup. Bila berkenan berbagi tanda kasih, dapat melalui:</p>
      <div class="pl-gifts">
        ${d.gifts.map((x, i) => `
        <article class="pl-gtag" data-reveal style="--r:${i % 2 ? 1.2 : -1.2}deg">
          <i class="pl-gtag__hole" aria-hidden="true"></i>
          <div class="pl-gtag__body">
            <small class="pl-type">${h.esc(x.bank)}</small>
            <b>${h.esc(x.number)}</b>
            <span>a.n. ${h.esc(x.name)}</span>
          </div>
          <button type="button" class="pl-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button>
        </article>`).join('')}
        ${d.giftAddress ? `
        <article class="pl-parcel" data-reveal>
          <span class="pl-parcel__stamp" aria-hidden="true"><i>${I.gift}</i></span>
          <div><small class="pl-type">Kirim Kado ke</small><p>${h.esc(d.giftAddress)}</p></div>
          <button type="button" class="pl-copy pl-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
        </article>` : ''}
      </div>`, { paper: 'grid', tear: 3, deco: tape('blush', 'pl-sheet__tape pl-sheet__tape--tr') })}
  </section>` : ''}

  <!-- Ucapan: catatan tempel -->
  <section class="pl-page" data-shot="wishes">
    ${sheet(`
      ${head('Dinding Doa', 'Ucapan &amp; Doa')}
      <div class="pl-wishes" data-wishes></div>`, { paper: 'dots', tear: 2, deco: tape('sage', 'pl-sheet__tape pl-sheet__tape--tl') })}
  </section>

  <!-- Penutup -->
  <footer class="pl-page pl-end">
    ${sheet(`
      ${pol(gal[gal.length - 1] || photo, `${g.nick} & ${b.nick}`, 'sampai jumpa!', { r: 3, cls: 'pl-end__pol', tape: 'mustard', ph: `${ini[0] || ''} & ${ini.slice(1) || ''}`, tone: 'sage' })}
      <h2>Terima Kasih</h2>
      <p class="pl-closing" data-reveal>Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu. Terima kasih telah menjadi bagian dari kisah kami.</p>
      <small class="pl-type">Kami yang berbahagia</small>
      <p class="pl-end__names">${names}</p>
      ${g.parents || b.parents ? `<p class="pl-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
      ${d.photoCredit ? `<small class="pl-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="pl-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}`, { paper: 'dots', tear: 1, cls: 'pl-sheet--end', deco: doodle('star', 'pl-end__star') + doodle('heart', 'pl-end__heart') })}
  </footer>
</main>

<div class="pl-lightbox" hidden><button type="button" class="pl-lightbox__close" aria-label="Tutup">×</button><div class="pl-lightbox__pol"><img alt=""></div></div>
<button type="button" class="pl-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      return `<article class="pl-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.pl-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // label tamu & tombol memudar → sampul karton terbuka ke kiri → halaman pertama terlihat
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2300);
      });
    },
  };
})();
