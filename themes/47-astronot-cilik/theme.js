/* Tema 47 — Astronot Cilik (Khitanan / Sunatan)
 * Misi luar angkasa yang ceria & orisinal: langit nila-ungu pekat, planet oranye bercincin, planet toska & merah muda,
 * roket kartun gembul, dan si jagoan sebagai astronot cilik (helm bulat, peci terlihat di balik kaca helm,
 * lambang bulan sabit di bahu). Sentuhan "ruang kendali misi": label MISI KHITANAN, status siap meluncur,
 * daftar periksa, hitung mundur gaya T-MINUS, kartu acara berbentuk lencana misi. Semua ilustrasi SVG orisinal.
 * "Buka Undangan": hitung mundur 3-2-1, roket menyala & meluncur dengan asap, bintang melesat, lalu halaman pertama.
 *
 * Kolom Sheets (sama seperti undangan aqiqah / khitanan lain):
 *   anak_nama · anak_panggilan · anak_keterangan (mis. "Putra pertama · 7 tahun") · anak_arti · anak_foto
 *   anak_lahir TIDAK dipakai untuk khitanan (bila diisi, tampil sebagai baris tanggal lahir)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si jagoan di sampul (opsional, kosong → ilustrasi)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Tasyakuran Khitanan")
 *   resepsi_* = acara kedua (bawaan "Ramah Tamah") · kutipan = doa · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Jagoan (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    rocket: svg('<path d="M12 2.5c3.2 2.4 4.6 6 4.2 10.5l-1.7 3H9.5l-1.7-3C7.4 8.5 8.8 4.9 12 2.5z"/><circle cx="12" cy="9.5" r="1.8"/><path d="M8 13.5l-3 2.5v3l3.6-1.6M16 13.5l3 2.5v3l-3.6-1.6M10.5 19l1.5 2.5 1.5-2.5"/>'),
    check: svg('<path d="M5 12.5l4.2 4.2L19 7"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // Si astronot cilik: helm bulat, wajah ceria berpeci di balik kaca, baju putih, panel dada toska,
  // lambang bulan sabit di bahu, tangan kiri melambai. photo = true → hanya helm kosong (foto dipasang lewat HTML).
  const ASTRO = (id, photo) => `<svg class="ac-astro" viewBox="0 0 200 220" aria-hidden="true">
    <defs><clipPath id="${id}-v"><circle cx="100" cy="64" r="34"/></clipPath></defs>
    <rect class="ac-o ac-pack" x="56" y="92" width="88" height="70" rx="16"/>
    <path class="ac-limb-o" d="M72 114L48 94 42 70M128 114L152 128 158 150M88 158L84 194M112 158L118 194"/>
    <path class="ac-limb" d="M72 114L48 94 42 70M128 114L152 128 158 150M88 158L84 194M112 158L118 194"/>
    <circle class="ac-o ac-glove" cx="41" cy="64" r="11"/><circle class="ac-o ac-glove" cx="159" cy="154" r="11"/>
    <rect class="ac-o ac-boot" x="68" y="188" width="30" height="20" rx="9"/><rect class="ac-o ac-boot" x="104" y="188" width="30" height="20" rx="9"/>
    <rect class="ac-o ac-suit" x="62" y="98" width="76" height="70" rx="28"/>
    <rect class="ac-o ac-panel" x="82" y="118" width="36" height="26" rx="7"/>
    <circle class="ac-led ac-led--1" cx="91" cy="127" r="3.6"/><circle class="ac-led ac-led--2" cx="100" cy="127" r="3.6"/><circle class="ac-led ac-led--3" cx="109" cy="127" r="3.6"/>
    <rect class="ac-slot" x="88" y="135" width="24" height="4" rx="2"/>
    <g class="ac-badge"><circle class="ac-o" cx="127" cy="110" r="9.5"/><circle class="ac-moon" cx="125.6" cy="110.4" r="6"/><circle class="ac-moon-cut" cx="128.4" cy="108.6" r="5"/></g>
    <rect class="ac-o ac-collar" x="70" y="94" width="60" height="12" rx="6"/>
    <circle class="ac-o ac-knob" cx="55" cy="66" r="8"/><circle class="ac-o ac-knob" cx="145" cy="66" r="8"/>
    <circle class="ac-o ac-helmet" cx="100" cy="62" r="46"/>
    <rect class="ac-o ac-ant" x="97" y="6" width="6" height="12" rx="3"/><circle class="ac-o ac-ant-tip" cx="100" cy="6" r="5.5"/>
    <circle class="ac-o ac-visor" cx="100" cy="64" r="34"/>
    ${photo ? '' : `<g clip-path="url(#${id}-v)">
      <circle class="ac-skin" cx="100" cy="74" r="23"/>
      <circle class="ac-skin" cx="77" cy="74" r="5"/><circle class="ac-skin" cx="123" cy="74" r="5"/>
      <path class="ac-peci" d="M77.5 64L80 47Q100 41 120 47L122.5 64Q100 58 77.5 64Z"/>
      <path class="ac-peci-line" d="M79.5 59Q100 54 120.5 59"/>
      <ellipse class="ac-eye" cx="91.5" cy="74" rx="3.2" ry="4.2"/><ellipse class="ac-eye" cx="108.5" cy="74" rx="3.2" ry="4.2"/>
      <circle class="ac-glint" cx="92.6" cy="72.4" r="1.2"/><circle class="ac-glint" cx="109.6" cy="72.4" r="1.2"/>
      <circle class="ac-cheek" cx="85" cy="83" r="3.6"/><circle class="ac-cheek" cx="115" cy="83" r="3.6"/>
      <path class="ac-mouth" d="M93 84Q100 93 107 84Z"/>
    </g>`}
    <path class="ac-shine" d="M76 52Q80 38 96 34"/><circle class="ac-shine-dot" cx="72" cy="62" r="2.6"/>
  </svg>`;

  // Roket kartun gembul: hidung merah muda, jendela toska, sabuk & sirip oranye, api berkedip
  const ROCKET = (cls = '') => `<svg class="ac-rocket ${cls}" viewBox="0 0 120 250" aria-hidden="true">
    <g class="ac-flame"><path class="ac-flame__o" d="M42 184Q60 196 78 184Q80 214 60 246Q40 214 42 184Z"/><path class="ac-flame__i" d="M49 186Q60 194 71 186Q72 206 60 228Q48 206 49 186Z"/></g>
    <path class="ac-o ac-fin" d="M31 124L7 166 9 194 33 176Z"/><path class="ac-o ac-fin" d="M89 124L113 166 111 194 87 176Z"/>
    <path class="ac-o ac-nozzle" d="M40 172H80L75 188H45Z"/>
    <path class="ac-o ac-body" d="M60 8C87 30 95 72 92 122L90 176H30L28 122C25 72 33 30 60 8Z"/>
    <path class="ac-nose" d="M60 10.5C78 25.5 86.5 45 89.2 60H30.8C33.5 45 42 25.5 60 10.5Z"/>
    <path class="ac-o ac-noseline" d="M30.6 61.5H89.4"/>
    <rect class="ac-o ac-band" x="29" y="140" width="62" height="14"/>
    <path class="ac-o ac-fin ac-fin--mid" d="M55 150H65V196Q60 200 55 196Z"/>
    <circle class="ac-o ac-window" cx="60" cy="99" r="17"/><circle class="ac-window-in" cx="60" cy="99" r="10.5"/>
    <path class="ac-shine" d="M51 93Q54 87 61 86"/>
    <circle class="ac-rivet" cx="40" cy="128" r="2.2"/><circle class="ac-rivet" cx="80" cy="128" r="2.2"/>
  </svg>`;

  // Planet oranye bercincin
  const RINGED = (cls = '') => `<svg class="ac-ringed ${cls}" viewBox="0 0 160 110" aria-hidden="true">
    <path class="ac-ring" d="M18 70C4 58 46 38 80 36S160 44 144 60"/>
    <circle class="ac-o ac-pl-orange" cx="80" cy="56" r="38"/>
    <path class="ac-pl-band" d="M45 46Q80 36 115 46M43 64Q80 56 117 64"/>
    <circle class="ac-crater" cx="68" cy="40" r="5"/><circle class="ac-crater" cx="96" cy="74" r="4"/>
    <path class="ac-o ac-ring ac-ring--front" d="M144 60C156 74 118 88 80 90S6 84 18 70"/>
  </svg>`;

  // Lencana misi (bentuk bordir bulat) untuk kartu acara
  const PATCH = (i, id) => {
    const tone = ['orange', 'teal', 'pink'][i % 3];
    return `<svg class="ac-patch ac-patch--${tone}" viewBox="0 0 120 120" aria-hidden="true">
      <defs><path id="${id}" d="M60 60m-41 0a41 41 0 1 1 82 0a41 41 0 1 1 -82 0"/></defs>
      <circle class="ac-patch__rim" cx="60" cy="60" r="57"/>
      <circle class="ac-patch__bg" cx="60" cy="60" r="50"/>
      <circle class="ac-patch__stitch" cx="60" cy="60" r="53.5"/>
      <text class="ac-patch__txt"><textPath href="#${id}" startOffset="0%">MISI KHITANAN · 0${i + 1} · MISI KHITANAN · 0${i + 1} ·</textPath></text>
      <circle class="ac-patch__core" cx="60" cy="60" r="29"/>
      ${i % 2 ? `<circle class="ac-patch__moon" cx="57" cy="60" r="15"/><circle class="ac-patch__cut" cx="63.5" cy="55" r="12.5"/><path class="ac-patch__star" d="M74 66l1.8 3.6 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4-2.9-2.8 4-.6z"/>`
        : `<path class="ac-patch__rk" d="M60 38c7 5.5 9.6 13 8.6 22.5l-3 5.5h-11.2l-3-5.5C50.4 51 53 43.5 60 38z"/><circle class="ac-patch__win" cx="60" cy="53" r="3.6"/><path class="ac-patch__fin" d="M51.6 61l-5.6 6.5v5l7.2-3.4zM68.4 61l5.6 6.5v5l-7.2-3.4z"/><path class="ac-patch__fire" d="M56 68h8l-4 9z"/>`}
    </svg>`;
  };

  // Lapisan langit: bintang berkelip & planet hiasan
  const SKY = (cls = '') => `<div class="ac-sky ${cls}" aria-hidden="true"><i class="ac-tw ac-tw--1"></i><i class="ac-tw ac-tw--2"></i><i class="ac-tw ac-tw--3"></i><i class="ac-tw ac-tw--4"></i></div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Jagoan';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Khitanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="ac-head"><small class="ac-tag"${shot ? ` data-shot="${shot}"` : ''}><i aria-hidden="true"></i>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `
        <article class="ac-parent ac-card" data-reveal>
          ${p.photo ? `<div class="ac-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="ac-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="ac-event ac-card ${i % 2 ? 'ac-event--alt' : ''}" data-reveal>
          <div class="ac-event__patch">${PATCH(i, 'acp' + i)}</div>
          <small class="ac-event__code">Tahap 0${i + 1}</small>
          <h3 class="ac-event__title">${h.esc(title(e))}</h3>
          <div class="ac-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span><em>${h.esc(h.date(e.start).split(',')[0])}</em>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, ''))}</span>
          </div>
          <p class="ac-event__time">${I.rocket}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          <div class="ac-event__place"><small>Titik Pendaratan</small><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="ac-event__btns">
            ${e.maps ? `<a class="ac-btn ac-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="ac-btn ac-btn--sm ac-btn--ghost" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="ac-gift ac-card" data-reveal>
          <span class="ac-gift__ic" aria-hidden="true">${I.star}</span>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="ac-btn ac-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: langit misi, planet bercincin, astronot cilik melayang & roket -->
<section class="ac-cover" id="cover">
  ${SKY('ac-sky--cover')}
  <span class="ac-deco ac-deco--teal" aria-hidden="true"></span>
  <span class="ac-deco ac-deco--pink" aria-hidden="true"></span>
  <div class="ac-c-top">
    <small class="ac-chip"><i aria-hidden="true"></i>Misi Khitanan</small>
    <p class="ac-c-sub">Undangan Tasyakuran Khitanan</p>
  </div>
  <div class="ac-scene">
    ${RINGED('ac-scene__planet')}
    <div class="ac-scene__kid">${ASTRO('acc', !!d.cover)}${d.cover ? `<div class="ac-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}</div>
    ${ROCKET('ac-scene__rocket')}
  </div>
  <div class="ac-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="ac-guest"><small>Kepada Yth. Kru Undangan</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="ac-c-date"><span>Jadwal Peluncuran</span>${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="ac-c-actions">
    <button type="button" class="ac-btn ac-btn--big" data-open>${I.rocket}<span>Buka Undangan</span></button>
  </div>
  <div class="ac-launch" aria-hidden="true">
    <div class="ac-streaks"></div>
    <div class="ac-cd"><b>3</b><b>2</b><b>1</b></div>
    <p class="ac-go">Meluncur!</p>
    <div class="ac-pad"><span class="ac-smoke ac-smoke--1"></span><span class="ac-smoke ac-smoke--2"></span><span class="ac-smoke ac-smoke--3"></span><span class="ac-smoke ac-smoke--4"></span></div>
    <div class="ac-lift">${ROCKET('ac-lift__rocket')}</div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam pembuka + Sang Astronot -->
  <section class="ac-sec ac-sec--deep ac-kid" data-shot="couple">
    ${SKY()}
    <p class="ac-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="ac-salam" data-reveal>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="ac-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="ac-crew ac-card" data-reveal>
      <header class="ac-crew__bar"><span>Kartu Kru</span><span><i aria-hidden="true"></i>Siap Meluncur</span></header>
      <div class="ac-crew__art">
        <span class="ac-crew__orbit" aria-hidden="true"></span>
        ${ASTRO('ack', !!c.photo)}
        ${c.photo ? `<div class="ac-crew__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : ''}
      </div>
      <small class="ac-crew__role">Sang Astronot Cilik</small>
      <h3 class="ac-crew__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="ac-crew__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="ac-crew__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="ac-crew__born">${I.star}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="ac-crew__parents"><small>Putra dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="ac-meaning" data-reveal><small><i aria-hidden="true"></i>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="ac-sec ac-sec--violet ac-family">
    ${SKY()}
    ${head('', 'Putra dari', 'Ayah &amp; Bunda')}
    <div class="ac-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="ac-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa -->
  <section class="ac-sec ac-sec--violet ac-pray">
    ${SKY()}
    ${RINGED('ac-pray__planet')}
    ${head('', 'Doa untuk Sang Astronot', 'Penyejuk Hati Kami')}
    <figure class="ac-quote" data-reveal>
      <span class="ac-quote__bar" aria-hidden="true"><i></i><i></i><i></i></span>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara & hitung mundur -->
  <section class="ac-sec ac-sec--deep ac-events">
    ${SKY()}
    ${head('events', 'Jadwal Misi', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="ac-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="ac-count__label"><i aria-hidden="true"></i>T-minus menuju hari H</p>
      <div class="ac-count__cells">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    </div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="ac-sec ac-sec--violet ac-menu">
    ${SKY()}
    ${head('', 'Perbekalan Kru', 'Hidangan Syukuran')}
    <article class="ac-check ac-card" data-reveal>
      <header class="ac-check__bar"><span>Checklist Jamuan</span><span>${d.dishes.length}/${d.dishes.length} siap</span></header>
      <ul>${d.dishes.map((x) => `<li><i aria-hidden="true">${I.check}</i><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama, berbagi syukur atas khitanan ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="ac-sec ac-sec--deep ac-story-sec">
    ${SKY()}
    ${head('story', 'Log Perjalanan', 'Petualangan Kecil')}
    <ol class="ac-story">${d.story.map((s, i) => `
      <li data-reveal><span class="ac-story__dot ac-story__dot--${i % 3}" aria-hidden="true"></span>
        <div class="ac-card"><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="ac-sec ac-sec--violet">
    ${SKY()}
    ${head('gallery', 'Galeri', 'Momen Si Jagoan')}
    <div class="ac-gallery">${d.gallery.map((u, i) => `
      <button class="ac-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="ac-sec ac-sec--violet" id="ac-rsvp">
    ${SKY()}
    ${head('rsvp', 'Konfirmasi Kru', 'Konfirmasi Kehadiran')}
    <form class="ac-form ac-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="ac-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="ac-btn">${I.send}<span>Kirim</span></button>
      <p class="ac-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk si astronot cilik!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="ac-sec ac-sec--deep ac-gifts">
    ${SKY()}
    ${head('gift', 'Kiriman Kargo', 'Kado untuk Si Jagoan')}
    <p class="ac-lead" data-reveal>Doa tulus Anda adalah hadiah terbaik bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="ac-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="ac-sec ac-sec--violet ac-wishes-sec">
    ${SKY()}
    ${head('wishes', 'Transmisi Doa', 'Doa &amp; Ucapan')}
    <div class="ac-wishes" data-wishes></div>
  </section>

  <footer class="ac-footer">
    ${SKY()}
    <div class="ac-footer__art">${RINGED('ac-footer__planet')}${ASTRO('acf', false)}${ROCKET('ac-footer__rocket')}</div>
    <p class="ac-closing ac-card" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan mendoakan ${h.esc(nick)}.</p>
    <p class="ac-salam ac-salam--end">Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small class="ac-chip ac-chip--soft">Kami yang berbahagia</small>
    ${parents.length ? `<p class="ac-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="ac-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="ac-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="ac-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="ac-lightbox" hidden><button class="ac-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="ac-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ac-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ac-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // hitung mundur 3-2-1 → roket menyala & meluncur, asap mengepul, bintang melesat → halaman pertama
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 2500);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 3050);
      });
    },
  };
})();
