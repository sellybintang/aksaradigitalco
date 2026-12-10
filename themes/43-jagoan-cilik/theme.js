/* Tema 43 — Jagoan Cilik (Khitanan / Sunatan)
 * Gaya komik pahlawan cilik yang ceria & orisinal: merah, kuning, biru di atas kertas krem, titik halftone,
 * garis tepi hitam tebal, panel komik, balon kata & ledakan ("Hore!", "Siap!"). Si jagoan digambar sebagai
 * pahlawan cilik berpeci dengan jubah sederhana & lambang bintang (SVG orisinal di file ini).
 * Sampul: sinar komik biru & jagoan di atas ledakan kuning. "Buka Undangan": panel-panel komik meluncur
 * masuk bergantian, ledakan "HORE!" meletup di tengah, lalu semuanya membesar & memudar ke halaman pertama.
 *
 * Kolom Sheets (sama seperti undangan aqiqah):
 *   anak_nama · anak_panggilan · anak_keterangan (mis. "Putra kedua · 8 tahun") · anak_arti · anak_foto
 *   anak_lahir TIDAK dipakai untuk khitanan (bila diisi, tampil sebagai baris tanggal lahir)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si jagoan (opsional, kosong → ilustrasi)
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
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    bolt: svg('<path d="M13.5 2L4.5 13.5h6L9.5 22l9.5-12h-6.2z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // poligon ledakan komik (pusat cx,cy) — ujung tajam berselang-seling, sedikit tak beraturan
  const burstPts = (cx, cy, ro, ri, n) => Array.from({ length: n * 2 }, (_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? ri + ((i * 7) % 5) : ro - ((i * 3) % 7);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  const STAR5 = (cx, cy, r) => Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * .45 : r;
    return `${(cx + rr * Math.cos(a)).toFixed(1)},${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

  // Si jagoan: anak berpeci, kostum biru, jubah merah, lambang bintang di dada, tangan di pinggang.
  // photo = true → hanya ledakan + bingkai (foto dipasang di atasnya lewat HTML)
  const HERO = (id, photo) => `<svg class="jc-hero" viewBox="0 0 220 250" aria-hidden="true">
    <defs><pattern id="${id}-dot" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="3.5" cy="3.5" r="1.5" fill="#f29a12"/></pattern></defs>
    <g class="jc-hero__burst">
      <polygon points="${burstPts(110, 122, 108, 80, 13)}" fill="#ffd23f"/>
      <polygon points="${burstPts(110, 122, 108, 80, 13)}" fill="url(#${id}-dot)" stroke="#141414" stroke-width="4" stroke-linejoin="round"/>
    </g>
    ${photo ? '' : `<g class="jc-hero__kid">
      <path class="jc-cape" d="M86 100C72 140 58 188 44 230Q64 220 80 234Q96 222 110 238Q124 222 140 234Q156 220 176 230C162 188 148 140 134 100Z"/>
      <path class="jc-ink jc-pants" d="M88 166L87 222H107L109 172ZM111 172L113 222H133L132 166Z"/>
      <rect class="jc-ink jc-boot" x="82" y="216" width="27" height="17" rx="6"/><rect class="jc-ink jc-boot" x="111" y="216" width="27" height="17" rx="6"/>
      <path class="jc-arm-o" d="M88 106L66 134 86 154M132 106L154 134 134 154"/>
      <path class="jc-arm-i" d="M88 106L66 134 86 154M132 106L154 134 134 154"/>
      <path class="jc-ink jc-suit" d="M85 102Q110 92 135 102L134 168Q110 175 86 168Z"/>
      <circle class="jc-ink jc-skin" cx="85" cy="153" r="8"/><circle class="jc-ink jc-skin" cx="135" cy="153" r="8"/>
      <rect class="jc-ink jc-belt" x="85" y="158" width="50" height="11" rx="3"/>
      <rect class="jc-ink jc-buckle" x="102" y="157" width="16" height="13" rx="3"/>
      <circle class="jc-ink jc-emblem" cx="110" cy="128" r="15"/>
      <polygon class="jc-emblem-star" points="${STAR5(110, 129, 10.5)}"/>
      <circle class="jc-ink jc-skin" cx="81" cy="70" r="7"/><circle class="jc-ink jc-skin" cx="139" cy="70" r="7"/>
      <circle class="jc-ink jc-skin" cx="110" cy="68" r="29"/>
      <path class="jc-ink jc-peci" d="M82 56L84 34Q110 26 136 34L138 56Q110 49 82 56Z"/>
      <path class="jc-peci-line" d="M84.5 50Q110 44 135.5 50"/>
      <path class="jc-brow" d="M93 60.5l10-2.5M127 60.5l-10-2.5"/>
      <ellipse class="jc-eye" cx="100" cy="69" rx="3.8" ry="5.2"/><ellipse class="jc-eye" cx="120" cy="69" rx="3.8" ry="5.2"/>
      <circle class="jc-glint" cx="101.3" cy="67" r="1.4"/><circle class="jc-glint" cx="121.3" cy="67" r="1.4"/>
      <circle class="jc-cheek" cx="91" cy="80" r="4.4"/><circle class="jc-cheek" cx="129" cy="80" r="4.4"/>
      <path class="jc-ink jc-mouth" d="M99 80Q110 96 121 80Z"/>
    </g>`}
    <g class="jc-spark"><polygon points="${STAR5(30, 42, 11)}"/><polygon points="${STAR5(192, 186, 9)}"/><polygon points="${STAR5(196, 40, 7)}"/></g>
  </svg>`;

  // panel-panel komik untuk animasi buka undangan
  const PANELS = [['jc-p1', 'Wush!'], ['jc-p2', 'Siap!'], ['jc-p3', 'Zoom!'], ['jc-p4', 'Yeay!']];

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Jagoan';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Khitanan' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="jc-head"><small class="jc-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      const burst = (text, cls = '') => `<span class="jc-burst ${cls}" aria-hidden="true"><span>${text}</span></span>`;

      const parent = (p, role) => p.name ? `
        <article class="jc-parent jc-card" data-reveal>
          ${p.photo ? `<div class="jc-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="jc-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="jc-event jc-card ${i % 2 ? 'jc-event--alt' : ''}" data-reveal>
          <h3 class="jc-event__title">${h.esc(title(e))}</h3>
          <div class="jc-event__body">
            <div class="jc-event__date">
              <b>${dt ? dt.getDate() : ''}</b>
              <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
            </div>
            <p class="jc-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <div class="jc-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
            <div class="jc-event__btns">
              ${e.maps ? `<a class="jc-btn jc-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="jc-btn jc-btn--sm jc-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="jc-gift jc-card" data-reveal>
          <div><small>${label}</small><b>${main}</b>${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="jc-btn jc-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: sinar komik, jagoan berjubah di atas ledakan kuning -->
<section class="jc-cover" id="cover">
  <div class="jc-rays" aria-hidden="true"></div>
  <div class="jc-c-top">
    <small class="jc-caption">Undangan Tasyakuran</small>
    <p class="jc-c-title">Khitanan</p>
  </div>
  <div class="jc-scene">
    ${HERO('jcc', !!d.cover)}
    ${d.cover ? `<div class="jc-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    <span class="jc-say jc-say--r" aria-hidden="true">Siap!</span>
    ${burst('Hore!', 'jc-burst--cover')}
  </div>
  <div class="jc-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="jc-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="jc-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="jc-c-actions">
    <button type="button" class="jc-btn jc-btn--big" data-open>${I.bolt}<span>Buka Undangan</span></button>
  </div>
  <div class="jc-panels" aria-hidden="true">${PANELS.map(([k, w]) => `<i class="jc-panel ${k}"><b>${w}</b></i>`).join('')}</div>
  ${burst('HORE!', 'jc-pow')}
</section>

<main id="main">
  <!-- 1. Salam pembuka + Sang Jagoan -->
  <section class="jc-sec jc-sec--paper jc-kid" data-shot="couple">
    <p class="jc-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="jc-salam" data-reveal>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="jc-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, kami bermaksud menyelenggarakan tasyakuran khitanan putra kami:</p>
    <article class="jc-hero-card jc-card" data-reveal>
      ${burst('Sang Jagoan', 'jc-burst--tag')}
      <div class="jc-hero-card__art">
        ${HERO('jck', !!c.photo)}
        ${c.photo ? `<div class="jc-hero-card__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : ''}
        <span class="jc-say jc-say--l" aria-hidden="true">Aku berani!</span>
      </div>
      <h3 class="jc-hero-card__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="jc-hero-card__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="jc-hero-card__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="jc-hero-card__born">${I.star}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="jc-hero-card__parents"><small>Putra dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="jc-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="jc-sec jc-sec--yellow jc-family">
    ${head('', 'Putra dari', 'Ayah &amp; Bunda')}
    <div class="jc-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="jc-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa -->
  <section class="jc-sec jc-sec--red jc-pray">
    ${head('', 'Doa untuk Sang Jagoan', 'Penyejuk Hati Kami')}
    <figure class="jc-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="jc-sec jc-sec--blue jc-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="jc-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="jc-sec jc-sec--yellow jc-menu">
    ${head('', 'Jamuan', 'Hidangan Syukuran')}
    <article class="jc-dishes jc-card" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama, berbagi syukur atas khitanan ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="jc-sec jc-sec--paper">
    ${head('story', 'Kisah Sang Jagoan', 'Petualangan Kecil')}
    <ol class="jc-story">${d.story.map((s, i) => `
      <li class="jc-card" data-reveal><span class="jc-story__no" aria-hidden="true">#${i + 1}</span><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="jc-sec jc-sec--blue">
    ${head('gallery', 'Galeri', 'Momen Si Jagoan')}
    <div class="jc-gallery">${d.gallery.map((u, i) => `
      <button class="jc-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="jc-sec jc-sec--paper" id="jc-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="jc-form jc-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="jc-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="jc-btn jc-btn--red">${I.send}<span>Kirim</span></button>
      <p class="jc-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk si jagoan!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="jc-sec jc-sec--yellow jc-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Jagoan')}
    <p class="jc-lead" data-reveal>Doa tulus Anda adalah hadiah terbaik bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="jc-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="jc-sec jc-sec--blue jc-wishes-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="jc-wishes" data-wishes></div>
  </section>

  <footer class="jc-footer">
    <div class="jc-footer__art">${HERO('jcf', false)}${burst('Terima Kasih!', 'jc-burst--end')}</div>
    <p class="jc-closing jc-card" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan mendoakan ${h.esc(nick)}.</p>
    <p class="jc-salam jc-salam--end">Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small class="jc-caption">Kami yang berbahagia</small>
    ${parents.length ? `<p class="jc-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="jc-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="jc-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="jc-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="jc-lightbox" hidden><button class="jc-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="jc-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="jc-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.jc-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // panel komik meluncur masuk bergantian → ledakan "HORE!" meletup → semuanya membesar & memudar
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1550);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2250);
      });
    },
  };
})();
