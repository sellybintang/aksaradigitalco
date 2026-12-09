/* Tema 32 — Pesisir Senja (Pernikahan di pantai saat golden hour)
 * Langit peach → koral → lavender, matahari terbenam dengan kilau pantulan di laut, ombak berlapis yang bergerak pelan,
 * siluet pohon kelapa, burung camar, kerang & bintang laut di atas pasir.
 * Bingkai foto melengkung (arch), kartu "vellum" bening berembun, serif anggun + aksen tulisan tangan.
 * Halaman bergeser dari senja hangat (atas) ke petang (tengah) lalu malam berbintang (penutup).
 * Sampul: matahari turun ke cakrawala, ombak bergulung masuk, lalu nama muncul.
 * "Buka Undangan": matahari tenggelam ke laut & langit meredup.
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    open: svg('<path d="M3 15h18"/><path d="M6.5 15a5.5 5.5 0 0 1 11 0"/><path d="M12 4.5v2.2M5.2 7.6l1.5 1.5M18.8 7.6l-1.5 1.5M3 19c2 0 2-1.2 4.5-1.2S9.5 19 12 19s2-1.2 4.5-1.2S19 19 21 19"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    rings: svg('<circle cx="9" cy="14" r="5.5"/><circle cx="15" cy="14" r="5.5"/><path d="M7.5 5.5L9 3.5h6l1.5 2L12 8.5z"/>'),
    sunset: svg('<path d="M3 16h18"/><path d="M7 16a5 5 0 0 1 10 0"/><path d="M12 6v2M6 9l1.3 1.3M18 9l-1.3 1.3M4 20c2.2 0 2.2-1.3 4.4-1.3S10.6 20 12.8 20s2.2-1.3 4.4-1.3"/>'),
  };

  // ---------- ornamen SVG (semua gambar dekoratif dibuat di sini, tanpa file gambar) ----------
  let uid = 0;
  const WAVE = 'M0 30C60 12 120 12 180 30S300 48 360 30 480 12 540 30 660 48 720 30V80H0z';
  // ombak: dua periode (lebar 720) supaya bisa digeser mulus tanpa sambungan
  const wave = (cls) => `<div class="ps-wave ${cls}"><svg class="ps-wave__svg" viewBox="0 0 720 80" preserveAspectRatio="none" aria-hidden="true"><path d="${WAVE}"/></svg></div>`;

  // pelepah daun kelapa (menunjuk ke kanan, ujung terkulai), bergerigi di sisi bawah
  const FROND = 'M0 0C26-20 70-26 108 4C100 1 92 0 86 2L90 9C80 4 70 4 62 6L65 13C54 7 42 7 32 9L34 15C24 9 12 8 0 7Z';
  const palm = (cls, flip) => `<svg class="ps-palm ${cls}" viewBox="0 0 220 420" aria-hidden="true">
    <g${flip ? ' transform="translate(220 0) scale(-1 1)"' : ''}>
      <path class="ps-palm__trunk" d="M34 420C44 318 66 214 118 128L128 134C80 218 60 320 52 420Z"/>
      <path class="ps-palm__ring" d="M44 380h12M48 330h13M54 282h13M62 236h13M74 194h12M88 160h11" />
      <g class="ps-palm__crown" transform="translate(122 128)">
        ${[-168, -140, -112, -76, -40, -10, 22, 150].map((a, i) => `<path d="${FROND}" transform="rotate(${a}) scale(${[0.95, 1.05, 0.8, 0.75, 1, 1.1, 0.9, 0.85][i]})"/>`).join('')}
        <circle r="7"/>
      </g>
    </g>
  </svg>`;

  const birds = (cls) => `<svg class="ps-birds ${cls}" viewBox="0 0 120 50" aria-hidden="true">
    <path d="M10 22q6-7 12 0q6-7 12 0"/><path d="M48 12q4-5 8 0q4-5 8 0"/><path d="M78 30q5-6 10 0q5-6 10 0"/>
  </svg>`;

  const SHELL = svg('<path class="ps-fill" d="M20 34L5 16C9 7 15 4 20 4s11 3 15 12z"/><path d="M20 34L12 9M20 34V4M20 34l8-25M20 34L7 13M20 34l13-21"/><path class="ps-fill" d="M16 34h8v3h-8z"/>', '0 0 40 40', 'ps-shell');
  const STAR = svg('<path class="ps-fill" d="M20 3c1.6 0 2.6 6.3 4 7.6s7.9.6 8.4 2.1-5 4.6-5.5 6.5 3.3 7.4 2 8.4-6.3-2.4-8.9-2.4-7.7 3.4-8.9 2.4 2.5-6.5 2-8.4-6-5-5.5-6.5 7-0.8 8.4-2.1S18.4 3 20 3z"/><g class="ps-dots"><circle cx="20" cy="12" r=".9"/><circle cx="20" cy="17" r=".9"/><circle cx="26" cy="17" r=".9"/><circle cx="14" cy="17" r=".9"/><circle cx="24" cy="24" r=".9"/><circle cx="16" cy="24" r=".9"/></g>', '0 0 40 40', 'ps-star');

  // pemandangan senja mini (dipakai di bingkai arch tanpa foto & di halaman hitung mundur)
  const scene = (cls = '') => {
    const id = 'ps' + (++uid);
    const W = 'M0 14C25 6 50 6 75 14S125 22 150 14 200 6 225 14 275 22 300 14 350 6 375 14 425 22 450 14V40H0z';
    return `<svg class="ps-scene ${cls}" viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8d7bb4"/><stop offset=".45" stop-color="#e98f86"/><stop offset=".8" stop-color="#fbc28f"/><stop offset="1" stop-color="#ffe0ae"/></linearGradient>
        <linearGradient id="${id}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2a586"/><stop offset=".5" stop-color="#b5779a"/><stop offset="1" stop-color="#584a85"/></linearGradient>
        <radialGradient id="${id}g"><stop offset="0" stop-color="#fffbe8"/><stop offset=".55" stop-color="#ffd58a"/><stop offset="1" stop-color="#ff9e6a"/></radialGradient>
        <radialGradient id="${id}h"><stop offset="0" stop-color="#ffe6b0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb487" stop-opacity="0"/></radialGradient>
      </defs>
      <rect width="200" height="160" fill="url(#${id}s)"/>
      <circle class="ps-scene__halo" cx="100" cy="156" r="78" fill="url(#${id}h)"/>
      <circle class="ps-scene__sun" cx="100" cy="158" r="36" fill="url(#${id}g)"/>
      <path class="ps-scene__bird" d="M40 62q5-6 10 0q5-6 10 0M138 46q4-5 8 0q4-5 8 0" fill="none" stroke="#5a3d5e" stroke-width="1.6" stroke-linecap="round"/>
      <rect y="158" width="200" height="102" fill="url(#${id}w)"/>
      <g class="ps-scene__glint" fill="#ffe7b8">
        <rect x="70" y="164" width="60" height="2.4" rx="1.2"/><rect x="78" y="172" width="44" height="2.2" rx="1.1"/>
        <rect x="84" y="180" width="32" height="2" rx="1"/><rect x="89" y="188" width="22" height="1.8" rx=".9"/><rect x="93" y="196" width="14" height="1.6" rx=".8"/>
      </g>
      <g transform="translate(0 206)"><path class="ps-scene__w1" d="${W}" fill="#7a5f96" opacity=".75"/></g>
      <g transform="translate(0 222)"><path class="ps-scene__w2" d="${W}" fill="#f6dcc7" opacity=".9"/></g>
      <g transform="translate(0 236)"><path class="ps-scene__w3" d="${W}" fill="#f1d2b6"/></g>
    </svg>`;
  };

  // langit malam: bintang dengan posisi tetap (hasil sama setiap dibuka)
  const stars = (n, seed) => {
    let s = seed;
    const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
    return Array.from({ length: n }, (_, i) => `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 100).toFixed(1)}%;--s:${(1 + r() * 2).toFixed(1)}px;--d:${(r() * 4).toFixed(1)}s"${i % 5 ? '' : ' class="is-big"'}></i>`).join('');
  };

  const ORN = svg('<path d="M2 14c6 0 6-4 12-4s6 4 12 4 6-4 12-4 6 4 12 4 6-4 12-4 6 4 12 4"/><path class="ps-fill" d="M40 8a8 8 0 0 0-16 0z" transform="translate(4 -1)"/>', '0 0 76 18', 'ps-orn');

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const guest = h.guest;
      const ini = h.initials(g.nick, b.nick);
      const t = (s) => h.time(s).replace(':', '.');
      const hero = d.cover || d.couplephoto;
      const second = d.couplephoto && d.couplephoto !== hero ? d.couplephoto : '';
      const head = (shot, label, text) => `<header class="ps-head" data-reveal><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2>${ORN}</header>`;

      const person = (p, role, child) => p.name ? `
        <article class="ps-person" data-reveal>
          <div class="ps-person__arch ps-arch">${p.photo ? h.img(p.photo, p.name) : `${scene()}<span class="ps-person__ini">${h.esc((p.nick || p.name).trim()[0] || '')}</span>`}</div>
          <div class="ps-person__txt">
            <small>${role}</small>
            <h3>${h.esc(p.name)}</h3>
            ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
            ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
          </div>
        </article>` : '';

      const event = (e, i) => `
        <article class="ps-event ps-vellum" data-reveal>
          <div class="ps-event__ico">${i ? I.sunset : I.rings}</div>
          <h3>${h.esc(e.title)}</h3>
          <p class="ps-event__date">${h.esc(h.date(e.start))}</p>
          <p class="ps-event__time">Pukul ${h.esc(t(e.start))}${e.end ? ' – ' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          ${e.place || e.address ? `<p class="ps-event__place">${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>` : ''}
          <div class="ps-event__btns">
            ${e.maps ? `<a class="ps-btn ps-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="ps-btn ps-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      const cell = (k, label) => `<div class="ps-vellum"><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: pantai saat matahari terbenam -->
<section class="ps-cover" id="cover">
  <div class="ps-cover__sky">
    <div class="ps-sunwrap"><div class="ps-sun"></div></div>
    ${birds('ps-birds--cover')}
  </div>
  <div class="ps-cover__sea">
    <div class="ps-glint"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    ${wave('ps-wave--1')}${wave('ps-wave--2')}${wave('ps-wave--foam')}${wave('ps-wave--sand')}
  </div>
  ${palm('ps-palm--cl')}${palm('ps-palm--cr', true)}
  <span class="ps-cover__shell">${SHELL}</span><span class="ps-cover__star">${STAR}</span>
  <div class="ps-nightfall" aria-hidden="true"></div>
  <div class="ps-cover__in">
    <div class="ps-cover__top">
      <small class="ps-cover__kicker">Undangan Pernikahan</small>
      <h1 class="ps-cover__names"><span>${h.esc(g.nick)}</span><em>&amp;</em><span>${h.esc(b.nick)}</span></h1>
      ${e0.start ? `<p class="ps-cover__date">${h.esc(h.date(e0.start))}</p>` : ''}
    </div>
    <div class="ps-cover__card ps-vellum">
      <small>Kepada Yth.</small>
      <p class="ps-cover__guest">${h.esc(guest || 'Bapak/Ibu/Saudara/i')}</p>
      <p class="ps-cover__note">Mohon maaf apabila ada kesalahan penulisan nama &amp; gelar</p>
      <button type="button" class="ps-btn ps-btn--solid" data-open>${I.open}<span>Buka Undangan</span></button>
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Pembuka -->
  <section class="ps-sec ps-t1 ps-hero">
    <div class="ps-glow" aria-hidden="true"></div>
    ${birds('ps-birds--sec')}
    <div class="ps-hero__frame" data-reveal data-shot="hero">
      <div class="ps-arch ps-hero__arch">${hero ? h.img(hero, `${g.nick} & ${b.nick}`) : `${scene()}<span class="ps-hero__ini">${h.esc(ini.split('').join(' & '))}</span>`}</div>
    </div>
    <div class="ps-hero__txt" data-reveal>
      <small>Pernikahan</small>
      <h1>${h.esc(g.nick)} <em>&amp;</em> ${h.esc(b.nick)}</h1>
      ${e0.start ? `<p>${h.esc(h.date(e0.start))}</p>` : ''}
      <span class="ps-hero__line">Saat senja menyentuh laut, dua hati memilih untuk pulang bersama.</span>
    </div>
  </section>

  ${d.quote ? `
  <!-- 2. Kutipan -->
  <section class="ps-sec ps-t2 ps-quote">
    <div class="ps-glow" aria-hidden="true"></div>
    <figure class="ps-quote__card ps-vellum" data-reveal>
      ${SHELL}
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${second ? `<div class="ps-quote__photo ps-arch" data-reveal>${h.img(second, `${g.nick} & ${b.nick}`)}</div>` : ''}
  </section>` : ''}

  <!-- 3. Mempelai -->
  <section class="ps-sec ps-t2 ps-couple">
    <div class="ps-glow" aria-hidden="true"></div>
    ${head('couple', 'Bismillahirrahmanirrahim', 'Kedua Mempelai')}
    <p class="ps-lead" data-reveal>Dengan memohon rahmat dan rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk menjadi saksi ketika dua hati berlabuh di satu dermaga.</p>
    <div class="ps-people">
      ${person(g, 'Mempelai Pria', 'Putra')}
      <span class="ps-amp" aria-hidden="true">&amp;</span>
      ${person(b, 'Mempelai Wanita', 'Putri')}
    </div>
  </section>

  <!-- 4. Acara -->
  <section class="ps-sec ps-t3 ps-events">
    <div class="ps-glow" aria-hidden="true"></div>
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="ps-events__list">${d.events.map(event).join('')}</div>
  </section>

  ${e0.start ? `
  <!-- 5. Hitung mundur -->
  <section class="ps-sec ps-t4 ps-count">
    ${head('countdown', 'Menghitung Senja', 'Menuju Hari Bahagia')}
    <div class="ps-count__arch ps-arch" data-reveal>${second && !d.quote ? h.img(second, `${g.nick} & ${b.nick}`) : scene('ps-scene--live')}</div>
    <div class="ps-count__grid" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="ps-count__date" data-reveal>${h.esc(h.date(e0.start))}</p>
  </section>` : ''}

  ${d.story.length ? `
  <!-- 6. Kisah -->
  <section class="ps-sec ps-t5 ps-dark ps-storysec">
    <div class="ps-stars" aria-hidden="true">${stars(18, 7)}</div>
    ${head('story', 'Jejak di Pasir', 'Kisah Cinta Kami')}
    <ol class="ps-story">${d.story.map((s) => `
      <li data-reveal><i aria-hidden="true">${SHELL}</i><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <!-- 7. Galeri -->
  <section class="ps-sec ps-t5 ps-dark ps-gallerysec">
    <div class="ps-stars" aria-hidden="true">${stars(14, 21)}</div>
    ${head('gallery', 'Album Senja', 'Galeri Kami')}
    <div class="ps-gallery ps-gallery--${Math.min(d.gallery.length, 6)}">${d.gallery.map((u, i) => `
      <button type="button" class="ps-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- 8. RSVP -->
  <section class="ps-sec ps-t6 ps-dark ps-rsvp" id="ps-rsvp">
    <div class="ps-stars" aria-hidden="true">${stars(22, 5)}</div>
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="ps-form ps-vellum" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="ps-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Titipkan doa terbaik untuk kami"></textarea></label>
      <button type="submit" class="ps-btn ps-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="ps-form__done" data-rsvp-done hidden>Terima kasih, doa Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- 9. Amplop digital -->
  <section class="ps-sec ps-t6 ps-dark ps-giftsec">
    <div class="ps-stars" aria-hidden="true">${stars(16, 13)}</div>
    ${head('gift', 'Tanda Kasih', 'Amplop Digital')}
    <p class="ps-lead" data-reveal>Doa restu Anda adalah hadiah terindah bagi kami. Bila berkenan memberi tanda kasih, dapat melalui:</p>
    <div class="ps-gifts">
    ${d.gifts.map((x) => `
      <article class="ps-gift ps-vellum" data-reveal>
        <div class="ps-gift__wave" aria-hidden="true"></div>
        <small>${h.esc(x.bank)}</small>
        <b>${h.esc(x.number)}</b>
        <span>a.n. ${h.esc(x.name)}</span>
        <button type="button" class="ps-btn ps-btn--line" data-copy="${h.esc(x.number)}" data-copied="Tersalin!">Salin Nomor</button>
      </article>`).join('')}
    ${d.giftAddress ? `
      <article class="ps-gift ps-gift--addr ps-vellum" data-reveal>
        <small>${I.gift} Kirim Kado</small>
        <span>${h.esc(d.giftAddress)}</span>
        <button type="button" class="ps-btn ps-btn--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin!">Salin Alamat</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- 10. Ucapan -->
  <section class="ps-sec ps-t7 ps-dark ps-wishsec">
    <div class="ps-stars" aria-hidden="true">${stars(26, 31)}</div>
    ${head('wishes', 'Doa yang Dititipkan', 'Ucapan &amp; Doa')}
    <div class="ps-wishes" data-wishes></div>
  </section>

  <!-- Penutup: malam berbintang di pantai -->
  <footer class="ps-sec ps-dark ps-footer">
    <div class="ps-stars ps-stars--night" aria-hidden="true">${stars(46, 99)}</div>
    <div class="ps-moon" aria-hidden="true"></div>
    <div class="ps-footer__sea" aria-hidden="true"><div class="ps-moonpath"><i></i><i></i><i></i><i></i><i></i></div>${wave('ps-wave--n1')}${wave('ps-wave--n2')}</div>
    ${palm('ps-palm--fl')}${palm('ps-palm--fr', true)}
    <div class="ps-footer__in" data-reveal>
      <h2>Terima Kasih</h2>
      <p class="ps-closing">Seperti matahari yang selalu kembali esok pagi, semoga kebahagiaan ini juga kembali kepada setiap hati yang mendoakan. Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami.</p>
      <small>Kami yang berbahagia</small>
      <p class="ps-footer__names">${h.esc(g.nick)} &amp; ${h.esc(b.nick)}</p>
      ${d.photoCredit ? `<small class="ps-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="ps-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
  </footer>
</main>

<div class="ps-lightbox" hidden><button type="button" class="ps-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="ps-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="ps-wish ps-vellum"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.ps-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // matahari tenggelam ke laut, langit meredup, lalu sampul menghilang
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1300);
      });
    },
  };
})();
