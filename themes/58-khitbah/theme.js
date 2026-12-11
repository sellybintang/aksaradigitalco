/* Tema 58 — Khitbah (Lamaran islami)
 * Khitbah yang tenang & anggun: sampul berupa jendela lengkung runcing (pointed arch) berwarna gading yang dibingkai
 * dinding ubin geometris bintang delapan hijau zamrud-teal, tiga lentera gantung bercahaya, bulan sabit & tepi arabesk halus.
 * "Buka Undangan": isi sampul memudar, dua daun pintu lengkung berkisi bintang menutup jendela, lentera turun & menyala
 * satu per satu, lalu pintu terbuka ke dua sisi memperlihatkan nama berdua di dalam cahaya; cahaya gading memenuhi layar.
 * Semua ilustrasi orisinal (SVG/CSS), tanpa teks Arab tiruan. Font: Amiri (judul & nama) + Manrope (teks).
 *
 * Kolom Sheets: pria_* = calon pria · wanita_* = calon wanita · akad_* = acara 1 (judul kosong → "Khitbah")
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
    open: svg('<path d="M5 21V10a7 7 0 0 1 14 0v11"/><path d="M12 3.2V21M3 21h18"/><circle cx="10" cy="13" r=".6" fill="currentColor"/><circle cx="14" cy="13" r=".6" fill="currentColor"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');

  // bintang delapan (dua bujur sangkar bertumpuk) — jari-jari luar R, pusat (cx, cy)
  const star8 = (cx, cy, R) => {
    const r = R * Math.cos(Math.PI / 4) / Math.cos(Math.PI / 8);
    return 'M' + Array.from({ length: 16 }, (_, i) => { const a = -Math.PI / 2 + i * Math.PI / 8, k = i % 2 ? r : R; return `${(cx + k * Math.cos(a)).toFixed(2)} ${(cy + k * Math.sin(a)).toFixed(2)}`; }).join('L') + 'Z';
  };

  const DEFS = `<svg class="kh-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <linearGradient id="kh-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8f6f32"/><stop offset=".3" stop-color="#d2b46e"/><stop offset=".52" stop-color="#f4e5b6"/><stop offset=".75" stop-color="#b89552"/><stop offset="1" stop-color="#e3cd8f"/></linearGradient>
    <linearGradient id="kh-gold-v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e0a8"/><stop offset=".55" stop-color="#c6a45e"/><stop offset="1" stop-color="#8a6a2e"/></linearGradient>
    <radialGradient id="kh-glass" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#fff8dc"/><stop offset=".45" stop-color="#f6d98a"/><stop offset="1" stop-color="#d79a3c"/></radialGradient>
    <linearGradient id="kh-teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#155f5a"/><stop offset="1" stop-color="#0a3936"/></linearGradient>
  </defs></svg>`;

  // lengkung runcing (kotak 0 0 100 64): dua busur r=60 bertemu di puncak
  const ARCH = 'M0 64V44A60 60 0 0 1 50 0A60 60 0 0 1 100 44V64';
  const ARCH_IN = 'M3.2 64V44.6A56.8 56.8 0 0 1 50 3.9A56.8 56.8 0 0 1 96.8 44.6V64';

  // lentera gantung (kotak 0 0 40 92): cincin, kubah, badan kaca berjendela lengkung, kaki & rumbai
  const LAMP = svg(`
    <circle cx="20" cy="3.2" r="2.6" class="kh-lamp__mt"/>
    <path class="kh-lamp__mt" d="M20 6v3M12 21q8-14 16 0z"/>
    <path class="kh-lamp__mt" d="M9 21h22l-2 4H11z"/>
    <path class="kh-lamp__glass" d="M11 25h18l3 9v20l-3 9H11l-3-9V34z"/>
    <path class="kh-lamp__win" d="M14.5 58V40a5.5 5.5 0 0 1 11 0v18z"/>
    <path class="kh-lamp__ln" d="M11 25l-3 9v20l3 9M29 25l3 9v20l-3 9M8 34h24M8 54h24M20 25v8M20 59v4"/>
    <path class="kh-lamp__ln" d="${star8(20, 47, 3.6)}"/>
    <path class="kh-lamp__mt" d="M10 63h20l-4 6H14z"/>
    <path class="kh-lamp__mt" d="M16 69h8l-4 7z"/>
    <path class="kh-lamp__tas" d="M20 76v5M17.5 81h5l-.8 9h-3.4z"/>`, '0 0 40 92');
  const archLine = () => `<div class="kh-archline" aria-hidden="true">${svg(`<path d="${ARCH}"/><path class="thin" d="${ARCH_IN}"/>`, '0 0 100 64')}<i></i></div>`;
  const lamp = (cls, chain) => `<div class="kh-lamp ${cls}" style="--c:${chain}px"><i class="kh-lamp__chain"></i><i class="kh-lamp__halo"></i>${LAMP}</div>`;

  // bulan sabit & bintang kecil
  const MOON = (cls = '') => svg(`<path class="f" d="M27 6a15 15 0 1 0 9 26A12.2 12.2 0 1 1 27 6z"/><path class="f" d="${star8(33, 14, 4.2)}"/>`, '0 0 44 44', 'kh-moon ' + cls);

  // pembatas: garis – bintang delapan – garis
  const DIV = svg(`<path d="M2 10H52M88 10h50"/><path class="f" d="${star8(70, 10, 8.5)}"/><path class="w" d="${star8(70, 10, 4.2)}"/><path class="f" d="${star8(57, 10, 2.4)}"/><path class="f" d="${star8(83, 10, 2.4)}"/>`, '0 0 140 20', 'kh-div');

  // medali bintang delapan
  const MEDAL = (inner, cls = '') => `<span class="kh-medal ${cls}">${svg(`<path class="o" d="${star8(30, 30, 28)}"/><path class="i" d="${star8(30, 30, 23.5)}"/>`, '0 0 60 60')}<b>${inner}</b></span>`;

  // tepi arabesk: sulur berulang (dipakai sebagai pita)
  const BAND = (cls = '') => `<div class="kh-band ${cls}" aria-hidden="true"></div>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const dt = h.parseDate(e0.start);
      const fmt = (o, s) => { const x = h.parseDate(s || e0.start); return x ? new Intl.DateTimeFormat('id-ID', o).format(x) : ''; };
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Khitbah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const heroPhoto = d.cover || d.couplephoto;
      const nm = `${h.esc(g.nick)} <i>&amp;</i> ${h.esc(b.nick)}`;
      const head = (kicker, text) => `<header class="kh-head" data-reveal><small>${kicker}</small><h2>${text}</h2>${DIV}</header>`;
      const mono = (cls = '') => `<div class="kh-mono ${cls}" role="img" aria-label="${h.esc(g.nick)} &amp; ${h.esc(b.nick)}">${MOON('kh-mono__moon')}<span>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</span><em>Khitbah</em></div>`;

      const person = (p, role, child) => `
        <article class="kh-person" data-reveal>
          <div class="kh-person__frame">${p.photo ? h.img(p.photo, p.name) : `<div class="kh-person__ini" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}${archLine()}</div>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="kh-event" data-reveal>
          <header class="kh-event__top">${MEDAL(i ? 'II' : 'I', 'kh-event__no')}<h3>${h.esc(ev.title)}</h3></header>
          <div class="kh-event__body">
            <div class="kh-event__date">
              <span>${h.esc(fmt({ weekday: 'long' }, e.start))}</span>
              <b>${ed ? pad(ed.getDate()) : ''}</b>
              <span>${h.esc(fmt({ month: 'long', year: 'numeric' }, e.start))}</span>
            </div>
            <p class="kh-event__time">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
            <p class="kh-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="kh-event__btns">
              ${e.maps ? `<a class="kh-btn kh-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
              <a class="kh-btn kh-btn--line" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div>${svg(`<path class="o" d="${star8(30, 30, 28)}"/><path class="i" d="${star8(30, 30, 24.5)}"/>`, '0 0 60 60')}<span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
${DEFS}

<!-- Sampul: jendela lengkung runcing dalam dinding ubin bintang delapan -->
<section class="kh-cover" id="cover" data-shot="cover">
  <div class="kh-cover__wall" aria-hidden="true"></div>
  <div class="kh-portal">
    <div class="kh-portal__panel" aria-hidden="true"></div>
    <div class="kh-portal__light" aria-hidden="true">
      <div class="kh-portal__rays"></div>
      <div class="kh-portal__reveal">
        <small>Walimatul Khitbah</small>
        <p><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></p>
        ${DIV}
      </div>
    </div>
    <div class="kh-door kh-door--l" aria-hidden="true">${svg(`<path d="M3.2 64V44.6A56.8 56.8 0 0 1 50 3.9"/>`, '0 0 50 64', 'kh-door__arch')}<i class="kh-door__knob"></i></div>
    <div class="kh-door kh-door--r" aria-hidden="true">${svg(`<path d="M0 3.9A56.8 56.8 0 0 1 46.8 44.6V64"/>`, '0 0 50 64', 'kh-door__arch')}<i class="kh-door__knob"></i></div>
    <div class="kh-portal__line" aria-hidden="true">${svg(`<path d="${ARCH}"/><path class="thin" d="${ARCH_IN}"/>`, '0 0 100 64')}<i></i></div>
    <div class="kh-portal__key" aria-hidden="true">${svg(`<path class="f" d="${star8(10, 10, 9)}"/><path class="w" d="${star8(10, 10, 4.5)}"/>`, '0 0 20 20')}</div>
    <div class="kh-lamps" aria-hidden="true">${lamp('kh-lamp--1', 40)}${lamp('kh-lamp--2', 12)}${lamp('kh-lamp--3', 40)}</div>
    <div class="kh-cover__in">
      <p class="kh-cover__basmalah">Bismillahirrahmanirrahim</p>
      <small class="kh-cover__kicker">Walimatul Khitbah</small>
      ${DIV}
      <h1 class="kh-cover__names"><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
      ${MOON('kh-cover__moon')}
      ${dt ? `<p class="kh-cover__date"><span>${h.esc(fmt({ weekday: 'long' }))}</span><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
      <div class="kh-cover__to">
        <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
        <b class="${(h.guest || '').length > 24 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
      </div>
      <button type="button" class="kh-btn kh-btn--teal kh-cover__btn" data-open>${I.open}<span>Buka Undangan</span></button>
    </div>
  </div>
  <div class="kh-cover__flash" aria-hidden="true"></div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="kh-sec kh-ivory kh-hero" data-shot="hero">
    ${BAND('kh-band--top')}
    <small class="kh-kicker" data-reveal>Walimatul Khitbah</small>
    <div class="kh-hero__arch" data-reveal>
      <div class="kh-hero__photo">${heroPhoto ? h.img(heroPhoto, `${g.nick} & ${b.nick}`) : mono('kh-mono--hero')}</div>
      ${archLine()}
      ${MEDAL(MOON(), 'kh-hero__medal')}
    </div>
    <h1 class="kh-hero__names" data-reveal><span>${h.esc(g.nick)}</span><i>&amp;</i><span>${h.esc(b.nick)}</span></h1>
    <p class="kh-hero__line2" data-reveal>Mengikat niat baik dalam ridha-Nya</p>
    ${dt ? `<p class="kh-hero__date" data-reveal>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</p>` : ''}
  </section>

  ${d.quote ? `
  <!-- Kutipan -->
  <section class="kh-sec kh-teal kh-quote">
    ${d.couplephoto && d.couplephoto !== heroPhoto && !d.noPhoto ? `<div class="kh-quote__photo" data-reveal>${h.img(d.couplephoto, `${g.nick} & ${b.nick}`)}</div>` : MOON('kh-quote__moon')}
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- Kedua calon -->
  <section class="kh-sec kh-sage" data-shot="couple">
    <p class="kh-basmalah" data-reveal>Bismillahirrahmanirrahim</p>
    <p class="kh-salam" data-reveal>Assalamu'alaikum Warahmatullahi Wabarakatuh</p>
    ${head('Kedua Calon', 'Niat Baik <em>Kami</em>')}
    <p class="kh-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan acara khitbah (lamaran) putra-putri kami:</p>
    <div class="kh-people">
      ${person(g, 'Calon Pria', 'Putra')}
      ${MEDAL('&amp;', 'kh-people__amp')}
      ${person(b, 'Calon Wanita', 'Putri')}
    </div>
  </section>

  ${dt ? `
  <!-- Hitung mundur -->
  <section class="kh-sec kh-teal kh-count-sec" data-shot="countdown">
    <div class="kh-count-sec__lamps" aria-hidden="true">${lamp('kh-lamp--a', 26)}${lamp('kh-lamp--b', 54)}</div>
    ${head('Simpan Tanggal', 'Menghitung <em>Hari</em>')}
    <div class="kh-bigdate" data-reveal>
      <span>${h.esc(fmt({ weekday: 'long' }))}</span>
      <b>${pad(dt.getDate())}</b>
      <span>${h.esc(fmt({ month: 'long', year: 'numeric' }))}</span>
    </div>
    <div class="kh-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="kh-note" data-reveal>Mohon doa restu agar niat baik kami dimudahkan dan dilimpahi keberkahan.</p>
    <a class="kh-btn kh-btn--gold" href="${h.esc(h.calendarUrl({ ...e0, title: title(e0) }, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="kh-sec kh-ivory" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="kh-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="kh-sec kh-sage" data-shot="story">
    ${head('Perjalanan Kami', 'Kisah <em>Kami</em>')}
    <ol class="kh-story">${d.story.map((s) => `
      <li data-reveal>${svg(`<path d="${star8(10, 10, 9)}"/>`, '0 0 20 20', 'kh-story__dot')}<div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="kh-sec kh-ivory" data-shot="gallery">
    ${head('Momen Kami', 'Galeri <em>Foto</em>')}
    <div class="kh-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="kh-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="kh-sec kh-sage" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="kh-form" data-rsvp data-reveal>
      ${BAND('kh-band--form')}
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="kh-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa &amp; ucapan untuk kedua calon"></textarea></label>
      <button type="submit" class="kh-btn kh-btn--teal">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="kh-form__done" data-rsvp-done hidden>Jazakumullahu khairan, konfirmasi Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="kh-sec kh-ivory" data-shot="gift">
    ${head('Dari Hati', 'Tanda <em>Kasih</em>')}
    <p class="kh-lead" data-reveal>Doa restu Anda adalah hadiah terindah bagi kami. Bila berkenan memberikan tanda kasih, dapat melalui:</p>
    <div class="kh-gifts">
      ${d.gifts.map((x) => `
      <article class="kh-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${MOON('kh-card__moon')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="kh-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="kh-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="kh-copy kh-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="kh-sec kh-teal" data-shot="wishes">
    ${head('Untaian Doa', 'Ucapan &amp; <em>Doa</em>')}
    <div class="kh-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="kh-sec kh-ivory kh-end">
    <div class="kh-end__lamps" aria-hidden="true">${lamp('kh-lamp--x', 18)}${lamp('kh-lamp--y', 40)}${lamp('kh-lamp--z', 18)}</div>
    <h2 class="kh-end__title" data-reveal>Jazakumullahu <em>Khairan</em></h2>
    ${DIV}
    <p class="kh-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu pada acara khitbah kami.</p>
    <p class="kh-salam" data-reveal>Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
    <small class="kh-kicker">Kami yang berbahagia</small>
    <p class="kh-end__names">${nm}</p>
    ${g.parents || b.parents ? `<p class="kh-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    ${d.photoCredit ? `<small class="kh-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kh-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="kh-lightbox" hidden><button type="button" class="kh-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="kh-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="kh-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kh-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar & pintu lengkung menutup → lentera turun & menyala satu per satu → pintu terbuka,
      // nama berdua tampak dalam cahaya → cahaya gading memenuhi layar → undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-l1'), 700);
        setTimeout(() => cover.classList.add('is-l2'), 1050);
        setTimeout(() => cover.classList.add('is-l3'), 1400);
        setTimeout(() => cover.classList.add('is-doors'), 1950);
        setTimeout(() => cover.classList.add('is-flash'), 3650);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 4250);
      });
    },
  };
})();
