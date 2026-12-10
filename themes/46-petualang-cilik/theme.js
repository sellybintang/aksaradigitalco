/* Tema 46 — Petualang Cilik (Khitanan / Sunatan)
 * Ceria seperti peta harta karun: kertas perkamen & kraft yang menua, jalur putus-putus, mawar kompas, tanda X,
 * pulau, pohon kelapa & gunung yang digambar tangan, papan penunjuk jalan dari kayu, dan si jagoan sebagai
 * penjelajah cilik berpeci dengan ransel kecil & teropong. Semua ilustrasi SVG orisinal (tanpa tokoh berlisensi).
 * Sampul: kompas berayun, si jagoan melambai. "Buka Undangan": gulungan peta terbuka dari tengah, jalur
 * putus-putus tergambar sendiri menuju tanda X, X tercap, lalu halaman pertama muncul.
 *
 * Kolom Sheets (sama seperti tema khitanan lain, tanpa tanggal lahir):
 *   anak_nama · anak_panggilan · anak_keterangan ("Putra pertama · 9 tahun") · anak_arti (opsional) · anak_foto (opsional)
 *   anak_lahir dikosongkan untuk khitanan (bila diisi tetap ditampilkan kecil di kartu)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si jagoan (opsional, kosong → ilustrasi)
 *   akad_* = acara utama (bawaan "Tasyakuran Khitanan") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa · jamuan · cerita · galeri · rekening / alamat_kado (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    x: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    flag: svg('<path d="M6 21V4"/><path class="f" d="M6 4h11l-2.5 4L17 12H6z"/>'),
    compass: svg('<circle cx="12" cy="12" r="9"/><path class="f" d="M15.5 8.5l-2 5-5 2 2-5z"/>'),
    chest: svg('<path d="M3.5 10.5h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M3.5 10.5V9a5 5 0 0 1 5-5h7a5 5 0 0 1 5 5v1.5"/><path d="M3.5 13.5h17"/><rect class="f" x="10" y="12" width="4" height="4.5" rx="1"/>'),
    bag: svg('<path d="M7 8V6.5a5 5 0 0 1 10 0V8"/><rect x="4.5" y="8" width="15" height="12.5" rx="3"/><path d="M8.5 13.5h7"/>'),
  };

  // Mawar kompas: dua lapis bintang mata angin + jarum utara oranye + garis derajat.
  const COMPASS = (cls) => `<svg class="pc-compass ${cls}" viewBox="-50 -50 100 100" aria-hidden="true">
    <circle class="pc-compass__ring" r="46"/><circle class="pc-compass__ring2" r="39"/>
    <g class="pc-compass__ticks">${Array.from({ length: 36 }, (_, i) => `<path d="M0-39v${i % 9 ? 3 : 6}" transform="rotate(${i * 10})"/>`).join('')}</g>
    <g class="pc-compass__rose">
      <path class="pc-compass__s2" d="M0-24L5-5 24 0 5 5 0 24-5 5-24 0-5-5Z" transform="rotate(45)"/>
      <path class="pc-compass__s1" d="M0-34L7-7 34 0 7 7 0 34-7 7-34 0-7-7Z"/>
      <path class="pc-compass__n" d="M0-34L7-7 0 0-7-7Z"/>
      <circle class="pc-compass__hub" r="4"/>
    </g>
    <text class="pc-compass__u" y="-41.5">U</text>
  </svg>`;

  // Si penjelajah cilik: berpeci, kemeja safari, ransel oranye, teropong di dada, gulungan peta di tangan, melambai.
  const BOY = `<g class="pc-kid">
      <rect class="pc-pack" x="56" y="112" width="88" height="80" rx="18"/>
      <rect class="pc-pack__roll" x="58" y="102" width="84" height="16" rx="8"/>
      <path class="pc-pack__tie" d="M76 102v16M124 102v16"/>
      <rect class="pc-skin" x="81" y="198" width="13" height="34" rx="6"/><rect class="pc-skin" x="106" y="198" width="13" height="34" rx="6"/>
      <path class="pc-sock" d="M81 222h13v8H81zM106 222h13v8h-13z"/>
      <path class="pc-boot" d="M78 229h18v9q0 4-4 4H72q-5 0-3-5 3-8 9-8zM104 229h18q6 0 9 8 2 5-3 5h-20q-4 0-4-4z"/>
      <path class="pc-shorts" d="M72 178h56l4 30h-28l-4-13-4 13H68z"/>
      <path class="pc-shirt" d="M70 124q30-14 60 0l3 60H67z"/>
      <path class="pc-collar" d="M88 118l12 12 12-12"/>
      <path class="pc-placket" d="M100 130v50"/>
      <rect class="pc-pocket" x="74" y="146" width="16" height="14" rx="2"/><rect class="pc-pocket" x="110" y="146" width="16" height="14" rx="2"/>
      <path class="pc-belt" d="M69 178h62"/>
      <path class="pc-strap" d="M78 124v34M122 124v34"/>
      <path class="pc-lanyard" d="M90 120q-4 18 4 26M110 120q4 18-4 26"/>
      <g class="pc-binos"><rect x="86" y="142" width="12" height="18" rx="4"/><rect x="102" y="142" width="12" height="18" rx="4"/><rect class="pc-binos__mid" x="96" y="146" width="8" height="7" rx="2"/>
        <circle class="pc-binos__lens" cx="92" cy="157" r="3"/><circle class="pc-binos__lens" cx="108" cy="157" r="3"/></g>
      <path class="pc-sleeve" d="M73 128q-14 16-12 38"/>
      <g class="pc-roll"><rect x="46" y="160" width="26" height="10" rx="5" transform="rotate(-24 59 165)"/><path d="M50 172l18-8" /></g>
      <circle class="pc-skin" cx="61" cy="168" r="6"/>
      <g class="pc-wave"><path class="pc-sleeve" d="M127 128q20-8 26-34"/><circle class="pc-skin" cx="155" cy="88" r="6.5"/></g>
      <rect class="pc-skin" x="93" y="106" width="14" height="12" rx="4"/>
      <circle class="pc-skin" cx="73" cy="86" r="5"/><circle class="pc-skin" cx="127" cy="86" r="5"/>
      <circle class="pc-skin" cx="100" cy="84" r="27"/>
      <path class="pc-hair" d="M75 74q2 10 6 12M125 74q-2 10-6 12"/>
      <path class="pc-peci" d="M73 75V58Q100 46 127 58V75Q100 67 73 75Z"/>
      <path class="pc-peci__band" d="M74 71Q100 63 126 71"/>
      <path class="pc-face" d="M87 85q4-4.5 8 0M105 85q4-4.5 8 0"/>
      <path class="pc-face" d="M92 95q8 8 16 0"/>
      <circle class="pc-cheek" cx="84" cy="93" r="3.4"/><circle class="pc-cheek" cx="116" cy="93" r="3.4"/>
    </g>`;

  // Papan penunjuk jalan dari kayu.
  const SIGN = `<g class="pc-sign">
      <rect class="pc-sign__post" x="262" y="62" width="12" height="190" rx="3"/>
      <path class="pc-sign__plank" d="M222 78h84l14 15-14 15h-84z"/>
      <text class="pc-sign__txt" x="266" y="100">Khitanan</text>
      <path class="pc-sign__plank pc-sign__plank--b" d="M238 120h78v28h-78l-14-14z"/>
      <text class="pc-sign__txt pc-sign__txt--b" x="272" y="140">Ayo Hadir!</text>
      <path class="pc-sign__nail" d="M268 93h.01M268 134h.01"/>
    </g>`;

  // Rumput & batu kecil di pijakan.
  const GROUND = `<ellipse class="pc-shadow" cx="150" cy="250" rx="140" ry="7"/>
      <path class="pc-grass" d="M28 250q4-14 8 0q3-10 6 0M236 250q4-14 8 0q3-10 6 0q3-12 7 0M282 250q4-10 7 0"/>
      <path class="pc-stone" d="M190 250q2-8 10-8t10 8z"/>`;

  const SCENE = (cls) => `<svg class="pc-scene-svg ${cls || ''}" viewBox="0 0 320 258" aria-hidden="true">
      ${GROUND}${SIGN}<g transform="translate(28 4)">${BOY}</g>
    </svg>`;

  // Latar peta di sampul: laut, pulau, gunung, kelapa, ombak, jalur putus-putus & tanda X di tepi.
  const PALM = (x, y, s) => `<g class="pc-palm" transform="translate(${x} ${y}) scale(${s})">
      <path class="pc-palm__trunk" d="M0 0Q-4-22 4-46"/>
      <path class="pc-palm__leaf" d="M4-46q-18-8-28 4q14-2 28-4zM4-46q16-12 28-2q-14 0-28 2zM4-46q-6-16-20-18q8 8 20 18zM4-46q12-14 24-12q-12 4-24 12z"/>
    </g>`;
  const MAP = `<svg class="pc-map" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path class="pc-sea" d="M0 0H150Q132 34 96 46 58 58 38 92 20 122 0 128Z"/>
      <path class="pc-coast" d="M150 0Q132 34 96 46 58 58 38 92 20 122 0 128"/>
      <path class="pc-sea" d="M390 586Q344 600 334 640 324 690 352 724 370 744 390 748Z"/>
      <path class="pc-coast" d="M390 586Q344 600 334 640 324 690 352 724 370 744 390 748"/>
      <path class="pc-sea" d="M0 700Q54 684 80 712 104 738 96 786 92 818 112 844H0Z"/>
      <path class="pc-coast" d="M0 700Q54 684 80 712 104 738 96 786 92 818 112 844"/>
      <path class="pc-wavelet" d="M22 30q6-5 12 0t12 0M78 18q6-5 12 0t12 0M16 82q6-5 12 0t12 0M352 660q6-5 12 0t12 0M360 704q6-5 12 0t12 0M20 760q6-5 12 0t12 0M40 806q6-5 12 0t12 0"/>
      <g class="pc-mtn"><path d="M318 228l22-36 22 36z"/><path d="M344 228l18-28 18 28z"/><path class="pc-mtn__snow" d="M333 204l7-12 7 12-7-4z"/></g>
      <g class="pc-mtn"><path d="M14 420l18-30 18 30z"/><path class="pc-mtn__snow" d="M26 400l6-10 6 10-6-3z"/></g>
      ${PALM(46, 794, 0.9)}${PALM(66, 800, 0.7)}${PALM(362, 700, 0.8)}
      <path class="pc-trail" d="M58 112Q40 190 30 260 18 330 40 370 70 420 40 480 14 540 34 610 50 660 24 700"/>
      <path class="pc-trail" d="M356 260Q372 330 356 400 340 470 366 530 382 570 360 600"/>
      <g class="pc-xmark" transform="translate(58 112)"><path d="M-7-7l14 14M7-7l-14 14"/></g>
      <g class="pc-xmark" transform="translate(356 252)"><path d="M-7-7l14 14M7-7l-14 14"/></g>
    </svg>`;

  // Jalur & pulau di gulungan peta saat "Buka Undangan".
  const TRAIL = 'M40 330Q30 260 92 250 160 240 140 180 120 120 190 110 250 100 232 62';
  const UNROLL = `<div class="pc-unroll" aria-hidden="true">
      <div class="pc-unroll__sheet">
        <svg viewBox="0 0 300 400" preserveAspectRatio="xMidYMid meet">
          <defs><mask id="pc-trail-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="400"><path class="pc-unroll__draw" d="${TRAIL}" pathLength="1"/></mask></defs>
          <path class="pc-unroll__isle" d="M150 40Q228 18 270 60 300 100 270 150 236 196 170 190 110 184 108 130 106 70 150 40Z"/>
          <path class="pc-unroll__isle pc-unroll__isle--s" d="M20 300Q30 262 80 268 124 276 110 320 98 360 54 356 14 352 20 300Z"/>
          <g class="pc-mtn"><path d="M168 120l18-30 18 30z"/><path class="pc-mtn__snow" d="M180 100l6-10 6 10-6-3z"/></g>
          ${PALM(258, 150, 0.8)}${PALM(44, 330, 0.7)}
          <path class="pc-wavelet" d="M40 120q6-5 12 0t12 0M60 200q6-5 12 0t12 0M220 250q6-5 12 0t12 0M200 340q6-5 12 0t12 0"/>
          <path class="pc-unroll__trail" d="${TRAIL}" mask="url(#pc-trail-mask)"/>
          <g class="pc-unroll__x" transform="translate(232 62)"><path d="M-12-12l24 24M12-12l-24 24"/></g>
          <circle class="pc-unroll__start" cx="40" cy="330" r="6"/>
        </svg>
        <p class="pc-unroll__txt">Petualangan dimulai!</p>
      </div>
      <span class="pc-roller pc-roller--t"></span><span class="pc-roller pc-roller--b"></span>
    </div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Jagoan';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Khitanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const ofLabel = /putri/i.test(c.info) ? 'Putri dari' : 'Putra dari';
      const bornDate = h.date(c.born);
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="pc-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      const MONTH = (s) => { const x = h.parseDate(s); return x ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(x) : ''; };

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="pc-stop" data-reveal>
          <span class="pc-stop__num" aria-hidden="true">${i + 1}</span>
          <small class="pc-stop__tag">Titik Singgah ${i + 1}</small>
          <h3>${h.esc(title(e))}</h3>
          <div class="pc-stamp"><div class="pc-stamp__in">
            <em>${h.esc(h.date(e.start).split(',')[0])}</em><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(MONTH(e.start))}</span>
          </div></div>
          <p class="pc-stop__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="pc-stop__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
          <div class="pc-stop__btns">
            <a class="pc-btn pc-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>
            <a class="pc-btn pc-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const dial = (k, label) => `<div class="pc-dial"><div class="pc-dial__face"><span data-cd="${k}">00</span></div><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="pc-gift" data-reveal>
          <span class="pc-gift__icon" aria-hidden="true">${I.chest}</span>
          <div><small>${label}</small>${main ? `<b>${main}</b>` : ''}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="pc-btn pc-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: peta harta karun, kompas & papan penunjuk jalan -->
<section class="pc-cover" id="cover">
  <div class="pc-deco" aria-hidden="true">${MAP}${COMPASS('pc-compass--cover')}</div>
  <div class="pc-c-top">
    <small>Undangan Tasyakuran</small>
    <p class="pc-c-title">Khitanan</p>
  </div>
  <div class="pc-scene">
    ${d.cover ? `<div class="pc-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${SCENE('pc-scene--cover')}
  </div>
  <div class="pc-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="pc-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="pc-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="pc-c-actions">
    <button type="button" class="pc-btn pc-btn--solid" data-open>${I.compass}<span>Buka Undangan</span></button>
  </div>
  ${UNROLL}
</section>

<main id="main">
  <!-- 1. Salam pembuka + kartu penjelajah -->
  <section class="pc-sec pc-sec--paper pc-intro" data-shot="couple">
    <p class="pc-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="pc-salam" data-reveal>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="pc-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="pc-card" data-reveal>
      <span class="pc-tape pc-tape--l" aria-hidden="true"></span><span class="pc-tape pc-tape--r" aria-hidden="true"></span>
      <small class="pc-card__tag">${I.compass}Kartu Penjelajah</small>
      <div class="pc-card__art">${c.photo ? `<div class="pc-card__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : SCENE('pc-scene--card')}</div>
      <h3 class="pc-card__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="pc-card__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="pc-card__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="pc-card__born">Lahir ${h.esc(bornDate.replace(/^\S+,?\s*/, ''))}</p>` : ''}
      ${parents.length ? `<p class="pc-card__of"><small>${ofLabel}</small><b>${parents.join('<i>&amp;</i>')}</b></p>` : ''}
    </article>
    ${c.meaning ? `<figure class="pc-meaning" data-reveal><small>${I.x}Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.quote ? `
  <!-- 2. Doa -->
  <section class="pc-sec pc-sec--sea pc-pray">
    ${COMPASS('pc-compass--sea')}
    ${head('', 'Doa untuk Si Petualang', 'Bekal Paling Berharga')}
    <figure class="pc-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara (titik singgah di peta) & hitung mundur kompas -->
  <section class="pc-sec pc-sec--paper pc-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="pc-stops">${d.events.map(event).join('')}</div>
    ${e0.start ? `<div class="pc-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="pc-count__lead">Menuju hari petualangan besar ${h.esc(nick)}</p>
      <div class="pc-count__row">${dial('d', 'Hari')}${dial('h', 'Jam')}${dial('m', 'Menit')}${dial('s', 'Detik')}</div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="pc-sec pc-sec--kraft pc-menu">
    ${head('', 'Jamuan', 'Bekal Petualang')}
    <article class="pc-dishes" data-reveal>
      <span class="pc-dishes__hole" aria-hidden="true"></span>
      <ul>${d.dishes.map((x) => `<li>${I.x}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama, berbagi syukur atas khitanan ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="pc-sec pc-sec--paper pc-journey">
    ${head('story', 'Jejak Petualangan', 'Perjalanan Si Jagoan')}
    <ol class="pc-story">${d.story.map((s, i) => `
      <li data-reveal><span class="pc-story__dot" aria-hidden="true">${i === d.story.length - 1 ? I.x : I.flag}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="pc-sec pc-sec--forest">
    ${head('gallery', 'Album Penjelajah', 'Momen Si Jagoan')}
    <div class="pc-gallery">${d.gallery.map((u, i) => `
      <button class="pc-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="pc-sec pc-sec--forest" id="pc-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="pc-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="pc-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="pc-btn pc-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="pc-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk ${h.esc(nick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="pc-sec pc-sec--paper pc-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Jagoan')}
    <p class="pc-lead" data-reveal>Doa tulus Anda adalah harta karun terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="pc-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="pc-sec pc-sec--sea pc-wishes-sec">
    ${head('wishes', 'Kiriman Doa', 'Doa &amp; Ucapan')}
    <div class="pc-wishes" data-wishes></div>
  </section>

  <footer class="pc-footer">
    <div class="pc-footer__art">${SCENE('pc-scene--foot')}</div>
    <p class="pc-closing" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(nick)}.</p>
    <p class="pc-salam pc-salam--end">Terima kasih.<br>Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    ${parents.length ? `<p class="pc-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="pc-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="pc-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="pc-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="pc-lightbox" hidden><button class="pc-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="pc-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="pc-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.pc-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // gulungan peta terbuka → jalur putus-putus tergambar menuju X → X tercap → halaman pertama
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2700);
      });
    },
  };
})();
