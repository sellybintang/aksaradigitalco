/* Tema 42 — Buku Dongeng (Aqiqah & Kelahiran)
 * Buku cerita bergambar: kertas krem bertekstur, coretan krayon & pensil warna (bintang, bulan, rumah mungil,
 * pohon, bayi tidur di buaian bulan), palet krem, terakota, mustard & hijau toska pudar.
 * Sampul = buku bersampul keras dengan nama si kecil sebagai judul buku. "Buka Buku": sampul berayun terbuka
 * (rotateY 3D) seperti membalik halaman, tampak halaman pertama "Pada suatu hari…", lalu kamera masuk ke halaman.
 *
 * Kolom Sheets (lihat README.md):
 *   anak_* = si kecil (nama, panggilan, lahir, keterangan, arti, foto) · pria_* = Ayah · wanita_* = Ibu
 *   foto_sampul = foto bayi (opsional, kosong → ilustrasi) · foto_berdua = foto keluarga (opsional)
 *   akad_* = acara utama (bawaan "Tasyakuran Aqiqah") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa untuk si kecil · cerita = kisah menanti (bulan|judul|isi) · galeri · jamuan · rekening / alamat_kado
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    book: svg('<path d="M12 6.5C9.6 5 6.6 4.6 3.5 5v13c3.1-.4 6.1 0 8.5 1.5 2.4-1.5 5.4-1.9 8.5-1.5V5c-3.1-.4-6.1 0-8.5 1.5z"/><path d="M12 6.5v13"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
  };

  /* ---------- coretan krayon (SVG orisinal; tekstur krayon dari filter #bd-crayon) ---------- */
  const STAR_P = 'M12 2.6l2.7 6 6.5.6-4.9 4.4 1.5 6.5L12 16.6 6.2 20.1l1.5-6.5-4.9-4.4 6.5-.6z';
  const STAR = (cls = '') => svg(`<g filter="url(#bd-crayon)"><path class="bd-c-mus" d="${STAR_P}"/></g>`, '0 0 24 24', `bd-star ${cls}`);
  const MOON = (cls = '') => svg('<g filter="url(#bd-crayon)"><path class="bd-c-mus" d="M16.5 3.2a9 9 0 1 0 4.6 13.6A7.4 7.4 0 0 1 16.5 3.2z"/></g>', '0 0 24 24', `bd-moon ${cls}`);
  const HEART = (cls = '') => svg('<g filter="url(#bd-crayon)"><path class="bd-c-ter" d="M12 20.5S3.5 15 3.5 9.2A4.4 4.4 0 0 1 12 7.4a4.4 4.4 0 0 1 8.5 1.8C20.5 15 12 20.5 12 20.5z"/></g>', '0 0 24 24', `bd-heart ${cls}`);
  const CLOUD = (cls = '') => svg('<g filter="url(#bd-crayon)"><path class="bd-c-cloud" d="M14 34c-7 0-11-4-10-9 1-5 6-7 10-5 1-7 8-11 15-8 4-5 13-5 16 2 7-1 12 4 11 10 0 6-5 10-11 10z"/></g>', '0 0 60 40', `bd-cloud ${cls}`);

  // bayi tidur di buaian bulan sabit yang tergantung (ilustrasi utama, dipakai bila tanpa foto)
  const CRADLE = (cls = '') => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-line" d="M26 74L100 8l74 66"/>
      <path class="bd-c-mus" d="M100 1.5l2.6 5.6 6.1.6-4.6 4.1 1.4 6-5.5-3.2-5.5 3.2 1.4-6-4.6-4.1 6.1-.6z"/>
      <path class="bd-c-teal-l" d="M58 104c-6-14 4-30 22-32 14-2 30 0 44 4 18 5 26 16 20 28-12 8-74 10-86 0z"/>
      <path class="bd-c-line" d="M86 76c6 10 6 22 2 32M108 78c4 9 4 19 0 28"/>
      <circle class="bd-c-skin" cx="60" cy="86" r="17"/>
      <path class="bd-c-hair" d="M48 76c4-8 16-10 22-4-6-1-9 1-11 4-3-3-7-3-11 0z"/>
      <path class="bd-c-line bd-c-thin" d="M52 88q3 3 6 0M64 88q3 3 6 0"/>
      <circle class="bd-c-blush" cx="53" cy="94" r="3.2"/><circle class="bd-c-blush" cx="70" cy="94" r="3.2"/>
      <path class="bd-c-line bd-c-thin" d="M59 97q2 1.6 4 0"/>
      <path class="bd-c-mus" d="M18 72A82 82 0 0 0 182 72 82 46 0 0 1 18 72z"/>
      <path class="bd-c-line" d="M18 72A82 82 0 0 0 182 72 82 46 0 0 1 18 72z"/>
    </g>
    <text class="bd-zz" x="150" y="52">z</text><text class="bd-zz bd-zz--2" x="162" y="38">z</text>`, '0 0 200 160', `bd-cradle ${cls}`);

  // rumah mungil dengan jendela menyala
  const HOUSE = (cls = '') => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-ter-d" d="M80 22h10v22H80z"/>
      <path class="bd-c-paper" d="M22 52h76v52H22z"/>
      <path class="bd-c-ter" d="M12 56L60 16l48 40z"/>
      <path class="bd-c-teal" d="M50 104V80a10 10 0 0 1 20 0v24z"/>
      <path class="bd-c-mus" d="M30 64h14v14H30zM76 64h14v14H76z"/>
      <path class="bd-c-line bd-c-thin" d="M37 64v14M30 71h14M83 64v14M76 71h14"/>
      <path class="bd-c-line" d="M6 104h108"/>
      <path class="bd-c-line bd-c-thin bd-smoke" d="M86 18c-4-4 4-6 0-10s4-6 2-8"/>
    </g>`, '0 0 120 110', `bd-house ${cls}`);

  const TREE = (cls = '', alt) => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-ter-d" d="M27 52h6v34h-6z"/>
      <path class="${alt ? 'bd-c-mus' : 'bd-c-teal'}" d="M30 6c14 0 24 10 22 24 6 6 2 20-10 20-4 4-14 4-18 0-12 0-16-14-10-20-2-14 8-24 16-24z"/>
      <path class="bd-c-line bd-c-thin" d="M30 50V34M30 40l-7-6M30 44l8-7"/>
    </g>`, '0 0 60 88', `bd-tree ${cls}`);

  // untaian bendera kecil
  const BUNTING = (cls = '') => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-line" d="M4 8q116 34 232 0"/>
      ${[[18, 'ter'], [48, 'mus'], [78, 'teal'], [108, 'ter'], [138, 'mus'], [168, 'teal'], [198, 'ter']].map(([x, c]) => {
        const y = 8 + 34 * ((x - 4) / 232) * (1 - (x - 4) / 232) * 2;
        return `<path class="bd-c-${c}" d="M${x - 10} ${y.toFixed(1)}L${x + 10} ${(y + 1).toFixed(1)}L${x} ${(y + 22).toFixed(1)}z"/>`;
      }).join('')}
    </g>`, '0 0 240 46', `bd-bunting ${cls}`);

  const GIFT = (cls = '') => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-teal" d="M10 30h52v38H10z"/><path class="bd-c-ter" d="M6 20h60v12H6z"/>
      <path class="bd-c-mus" d="M31 20h10v48H31z"/>
      <path class="bd-c-ter" d="M36 20c-8-12-22-12-20-4 1 4 10 4 20 4zm0 0c8-12 22-12 20-4-1 4-10 4-20 4z"/>
    </g>`, '0 0 72 72', `bd-gift ${cls}`);

  // pemandangan bukit: rumah, pohon, bulan & bintang (penutup & halaman pertama di balik sampul)
  const SCENE = (cls = '') => svg(`
    <g filter="url(#bd-crayon)">
      <path class="bd-c-mus" d="M300 14a16 16 0 1 0 12 26 12.5 12.5 0 0 1-12-26z"/>
      <path class="bd-c-mus" d="M60 18l2 4.6 5 .4-3.8 3.3 1.2 4.9-4.4-2.6-4.4 2.6 1.2-4.9L53 23l5-.4zM230 30l1.6 3.6 4 .3-3 2.6.9 3.9-3.5-2-3.5 2 .9-3.9-3-2.6 4-.3zM130 10l1.4 3.1 3.4.3-2.6 2.2.8 3.3-3-1.7-3 1.7.8-3.3-2.6-2.2 3.4-.3z"/>
      <path class="bd-c-teal-l" d="M-4 118c40-46 96-58 150-30 40-30 110-40 218-4v38H-4z"/>
      <path class="bd-c-teal" d="M-4 124c70-26 150-30 200-10 60-20 120-14 168 0v16H-4z"/>
    </g>
    <g transform="translate(150 50) scale(.62)">${HOUSE().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
    <g transform="translate(40 58) scale(.72)">${TREE().replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
    <g transform="translate(88 70) scale(.5)">${TREE('', true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
    <g transform="translate(262 62) scale(.6)">${TREE('', true).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`, '0 0 360 132', `bd-scene ${cls}`);

  // definisi filter krayon & tekstur (satu kali per halaman)
  const DEFS = `<svg class="bd-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <filter id="bd-crayon" x="-8%" y="-8%" width="116%" height="116%">
      <feTurbulence type="fractalNoise" baseFrequency=".06" numOctaves="2" seed="4" result="w"/>
      <feDisplacementMap in="SourceGraphic" in2="w" scale="2.4" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="9" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2.4 2.05" result="ga"/>
      <feComposite in="d" in2="ga" operator="in"/>
    </filter></defs></svg>`;

  const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child || {}, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const name = c.name || 'Si Kecil';
      const nick = c.nick || name.split(' ')[0];
      const info = c.info || '';
      const kind = /\bputri\b|perempuan/i.test(info) ? 'Putri' : /\bputra\b|laki/i.test(info) ? 'Putra' : '';
      const sizeCls = name.length > 26 ? ' is-xlong' : name.length > 16 ? ' is-long' : '';
      const born = h.parseDate(c.born);
      const bornTime = born && /\d{1,2}[:.]\d{2}/.test(c.born) ? `Pukul ${h.time(c.born).replace(':', '.')} ${d.tz || 'WIB'}` : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean).join(' &amp; ');
      const parentsShort = [g.name && g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.name && b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = c.photo || d.cover;
      let pg = 0;
      const folio = () => `<p class="bd-folio" aria-hidden="true"><i></i><span>${++pg}</span><i></i></p>`;
      const head = (shot, label, text) => `<header class="bd-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `
        <article class="bd-parent" data-reveal>
          ${p.photo ? `<div class="bd-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="bd-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="bd-event${i % 2 ? ' bd-event--alt' : ''}" data-reveal>
          <span class="bd-event__tape" aria-hidden="true"></span>
          <h3>${h.esc(title(e))}</h3>
          <div class="bd-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span><em>${h.esc(h.date(e.start).split(',')[0])}</em>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span>
          </div>
          <p class="bd-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="bd-event__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
          <div class="bd-event__btns">
            ${e.maps ? `<a class="bd-btn bd-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="bd-btn bd-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `${DEFS}
<!-- Sampul: buku cerita bersampul keras. Judul buku = nama si kecil; di bawahnya nama tamu & tombol Buka Buku. -->
<section class="bd-cover" id="cover">
  <div class="bd-sky" aria-hidden="true">${CLOUD('bd-sky__c1')}${CLOUD('bd-sky__c2')}${STAR('bd-sky__s1')}${STAR('bd-sky__s2')}${MOON('bd-sky__m')}${SCENE('bd-sky__hills')}</div>
  <div class="bd-top">
    <small>Undangan</small>
    <p>Tasyakuran Aqiqah</p>
  </div>
  <div class="bd-stage">
    <div class="bd-book">
      <div class="bd-book__page" aria-hidden="true">
        <span class="bd-book__page-no">1</span>
        ${STAR('bd-book__pstar')}
        <p>Pada suatu hari yang penuh berkah, telah lahir…</p>
        ${SCENE('bd-book__pscene')}
      </div>
      <div class="bd-book__cover">
        <div class="bd-book__front">
          <span class="bd-book__spine" aria-hidden="true"></span>
          <div class="bd-book__label">
            ${STAR('bd-book__s1')}${STAR('bd-book__s2')}${STAR('bd-book__s3')}
            <small>Kisah Si Kecil</small>
            <h1 class="bd-book__title${sizeCls}">${h.esc(name)}</h1>
            <div class="bd-book__art">${photo ? `<div class="bd-book__photo">${h.img(photo, 'Foto ' + name)}</div>` : CRADLE()}</div>
            <span class="bd-book__by">Buah hati ${parentsShort || 'kami'}</span>
          </div>
        </div>
        <div class="bd-book__back" aria-hidden="true"></div>
      </div>
    </div>
  </div>
  <div class="bd-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${e0.start ? `<p class="bd-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="bd-actions">
    <button type="button" class="bd-btn bd-btn--solid" data-open>${I.book}<span>Buka Buku</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Bismillah + kabar kelahiran -->
  <section class="bd-page bd-born" data-shot="couple">
    ${STAR('bd-float bd-float--1')}${MOON('bd-float bd-float--2')}${STAR('bd-float bd-float--3')}
    <p class="bd-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    ${head('','Kabar Gembira', 'Pada suatu hari yang penuh berkah, telah lahir…')}
    <article class="bd-baby" data-reveal>
      <div class="bd-baby__art">${photo ? `<div class="bd-baby__photo">${h.img(photo, 'Foto ' + name)}</div>` : CRADLE()}</div>
      ${kind ? `<small class="bd-baby__kind">${kind} kecil kami</small>` : ''}
      <h3 class="bd-baby__name${sizeCls}">${h.esc(name)}</h3>
      ${c.nick && c.nick !== name ? `<p class="bd-baby__nick">dipanggil <b>${h.esc(nick)}</b></p>` : ''}
      ${born ? `<p class="bd-baby__born"><span>${h.esc(h.date(c.born))}</span>${bornTime ? `<span>${h.esc(bornTime)}</span>` : ''}</p>` : ''}
      ${info ? `<p class="bd-baby__info">${h.esc(info)}</p>` : ''}
      ${c.meaning ? `<div class="bd-baby__meaning"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
    <p class="bd-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan si kecil di hari tasyakuran aqiqahnya.</p>
    ${folio()}
  </section>

  ${parents ? `
  <!-- 2. Ayah & Bunda -->
  <section class="bd-page bd-parents">
    ${HOUSE('bd-parents__house')}
    ${head('', kind ? `${kind} dari` : 'Buah hati dari', 'Ayah &amp; Bunda')}
    ${d.couplephoto && d.couplephoto !== photo ? `<div class="bd-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="bd-parents__list">${parent(g, 'Ayah')}${g.name && b.name ? `<span class="bd-parents__amp" aria-hidden="true">${HEART()}</span>` : ''}${parent(b, 'Bunda')}</div>
    <p class="bd-lead" data-reveal>Bersama seisi rumah, kami menyambut ${h.esc(nick)} dengan penuh cinta dan rasa syukur.</p>
    ${folio()}
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa untuk si kecil: halaman malam berbintang -->
  <section class="bd-page bd-night">
    ${STAR('bd-float bd-float--4')}${STAR('bd-float bd-float--5')}${STAR('bd-float bd-float--6')}
    ${head('', 'Doa Kami', 'Doa untuk Si Kecil')}
    <figure class="bd-quote" data-reveal>
      ${MOON('bd-quote__moon')}
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${folio()}
  </section>` : ''}

  <!-- 4. Acara & hitung mundur -->
  <section class="bd-page bd-events" data-shot="events">
    ${BUNTING('bd-events__bunting')}
    ${head('','Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="bd-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
    ${folio()}
  </section>

  ${d.dishes.length ? `
  <section class="bd-page bd-menu">
    ${head('', 'Jamuan', 'Hidangan untuk Tamu')}
    <article class="bd-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Hidangan aqiqah disajikan sebagai wujud syukur, mari bersantap bersama.</p>
    </article>
    ${folio()}
  </section>` : ''}

  ${d.story.length ? `
  <section class="bd-page bd-tale">
    ${head('story', 'Kisah Kami', 'Menanti Si Kecil')}
    <ol class="bd-story">${d.story.map((s, i) => `
      <li data-reveal><span class="bd-story__n">Bab ${ROMAN[i] || i + 1}</span><div>${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
    ${folio()}
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="bd-page">
    ${head('gallery', 'Galeri', 'Album Si Kecil')}
    <div class="bd-gallery">${d.gallery.map((u, i) => `
      <button class="bd-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
    ${folio()}
  </section>` : ''}

  <section class="bd-page bd-rsvp" id="bd-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="bd-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="bd-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa terbaik untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="bd-btn bd-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="bd-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
    ${folio()}
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="bd-page bd-gifts">
    ${GIFT('bd-gifts__art')}
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="bd-lead" data-reveal>Doa restu Bapak/Ibu/Saudara/i adalah hadiah terindah. Bila ingin memberi tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => `
      <article class="bd-gift" data-reveal>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="bd-btn bd-btn--line" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `<article class="bd-gift" data-reveal><div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div><button type="button" class="bd-btn bd-btn--line" data-copy="${h.esc(d.giftAddress)}">Salin</button></article>` : ''}
    ${folio()}
  </section>` : ''}

  <section class="bd-page bd-wishbook">
    ${head('wishes', 'Buku Tamu', 'Doa &amp; Ucapan')}
    <div class="bd-wishes" data-wishes></div>
    ${folio()}
  </section>

  <footer class="bd-footer">
    <p class="bd-end" data-reveal>Tamat<span>… dan kisahnya baru dimulai</span></p>
    <p class="bd-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(nick)}.</p>
    <small>Kami yang berbahagia</small>
    <p class="bd-footer__host">${parents || 'Keluarga besar'}</p>
    ${SCENE('bd-footer__scene')}
    ${d.photoCredit ? `<small class="bd-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="bd-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="bd-lightbox" hidden><button class="bd-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="bd-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="bd-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bd-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // sampul buku berayun terbuka (rotateY) → halaman pertama tampak → kamera masuk ke halaman
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1700);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2600);
      });
    },
  };
})();
