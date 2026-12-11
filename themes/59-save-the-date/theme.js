/* Tema 59 — Save the Date (Lamaran / Tunangan)
 * Lamaran modern, minimalis & playful-editorial untuk pasangan muda urban. Kertas off-white, tinta hitam,
 * satu aksen merah tomat & abu muda; tipografi grotesk besar (Bricolage Grotesque) dalam kisi editorial.
 * Motif: lembar kalender sobek dengan tanggal dilingkari spidol, cap karet "SAVE THE DATE", tiket sobek,
 * ikon cincin garis, strip foto ala photobooth, pita berjalan. Hitung mundur = angka flip besar.
 * "Buka Undangan": lembar kalender membalik cepat hari demi hari & berhenti di tanggal acara, spidol
 * melingkari tanggalnya, lalu cap "SAVE THE DATE" dihentakkan — undangan muncul.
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
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6" fill="currentColor"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const DOW = ['M', 'S', 'S', 'R', 'K', 'J', 'S'];   // Minggu … Sabtu

  // tekstur tinta cap karet (dipakai cap & tulisan cap)
  const DEFS = `<svg class="sd-defs" width="0" height="0" aria-hidden="true" focusable="false"><defs>
    <filter id="sd-ink" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="1.5" numOctaves="2" seed="7" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2 1.9" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
  </defs></svg>`;

  // lingkaran spidol coretan tangan (pathLength 1 → mudah digambar dengan stroke-dashoffset)
  const CIRCLE = (cls = '') => svg('<path pathLength="1" d="M58 9C34 6 9 16 7 37c-2 22 20 34 45 33 25-1 43-14 41-34C91 16 70 6 46 8c-8 1-15 3-20 6"/>', '0 0 100 78', 'sd-circle ' + cls);
  // ikon cincin garis
  const RING = (cls = '') => svg('<circle cx="24" cy="30" r="13.5"/><circle cx="24" cy="30" r="10"/><path d="M18.5 15.5l2.5-4.5h6l2.5 4.5L24 21z"/><path d="M18.5 15.5h11M21 11l3 10 3-10"/><path d="M34 6.5l1.2 2.8L38 10.5l-2.8 1.2L34 14.5l-1.2-2.8L30 10.5l2.8-1.2z" class="sd-ring__spk"/>', '0 0 48 48', 'sd-ring ' + cls);
  // garis coretan bawah
  const SCRIBBLE = svg('<path pathLength="1" d="M3 9C30 3 70 2 117 6c-30 1-62 3-86 8"/>', '0 0 120 16', 'sd-scribble');

  // Cap karet "SAVE THE DATE"
  const STAMP = (dateTxt, cls = '') => `<div class="sd-stamp ${cls}" aria-hidden="true"><div class="sd-stamp__in"><b>Save the</b><b>Date</b><span>${dateTxt}</span></div></div>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const ini = h.initials(g.nick || g.name, b.nick || b.name);
      const dt = h.parseDate(e0.start);
      const fmtD = (x, o) => (x ? new Intl.DateTimeFormat('id-ID', o).format(x) : '');
      const fmt = (o, s) => fmtD(h.parseDate(s || e0.start), o);
      const dotDate = dt ? `${pad(dt.getDate())}.${pad(dt.getMonth() + 1)}.${String(dt.getFullYear()).slice(2)}` : '';
      const longDot = dt ? `${pad(dt.getDate())} · ${pad(dt.getMonth() + 1)} · ${dt.getFullYear()}` : '';
      const t = (s) => h.time(s).replace(':', '.');
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Acara Lamaran' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const N = (p) => h.esc(p.nick || p.name);
      const head = (kicker, text, cls = '') => `<header class="sd-head ${cls}" data-reveal><small><i></i>${kicker}</small><h2>${text}</h2></header>`;

      // lembar kalender sobek (tanggal acara) + lembar-lembar sebelumnya untuk animasi membalik
      const calPage = (x) => `<div class="sd-cal__head"><span>${h.esc(fmtD(x, { month: 'long' }))}</span><span>${x ? x.getFullYear() : ''}</span></div>
        <div class="sd-cal__body"><b>${x ? x.getDate() : ''}</b><span>${h.esc(fmtD(x, { weekday: 'long' }))}</span></div>`;
      const FLIPS = 12;
      const CAL = (cls = '', flips = false) => {
        if (!dt) return '';
        const pages = flips ? Array.from({ length: FLIPS }, (_, i) => {
          const x = new Date(dt); x.setDate(x.getDate() - (FLIPS - i));
          return `<div class="sd-cal__page sd-cal__flip" style="--i:${i};z-index:${40 - i}">${calPage(x)}</div>`;
        }).join('') : '';
        return `<div class="sd-cal ${cls}" role="img" aria-label="${h.esc(fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }))}">
          <div class="sd-cal__bind"><i></i><i></i></div>
          <div class="sd-cal__stack">
            <div class="sd-cal__page sd-cal__main">${calPage(dt)}${CIRCLE('sd-cal__circle')}</div>
            ${pages}
          </div>
          <span class="sd-cal__note">catat ya!</span>
        </div>`;
      };

      // kalender bulan kecil (kartu acara) dengan tanggal dilingkari spidol
      const miniCal = (x) => {
        if (!x) return '';
        const first = new Date(x.getFullYear(), x.getMonth(), 1).getDay();
        const days = new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate();
        const cells = [];
        for (let i = 0; i < first; i++) cells.push('<i></i>');
        for (let n = 1; n <= days; n++) cells.push(n === x.getDate() ? `<i class="is-day"><span>${n}</span>${CIRCLE()}</i>` : `<i>${n}</i>`);
        return `<div class="sd-mini" aria-hidden="true">
          <header><b>${h.esc(fmtD(x, { month: 'long' }))}</b><span>${x.getFullYear()}</span></header>
          <div class="sd-mini__dow">${DOW.map((w) => `<i>${w}</i>`).join('')}</div>
          <div class="sd-mini__grid">${cells.join('')}</div>
        </div>`;
      };

      // strip foto photobooth (3 bingkai) — cadangan ilustrasi bila tanpa foto
      const stripPhotos = d.noPhoto ? [] : [d.cover, d.couplephoto, ...d.gallery].filter(Boolean).filter((u, i, a) => a.indexOf(u) === i).slice(0, 3);
      const stripFill = [
        `<div class="sd-tile sd-tile--red">${RING()}</div>`,
        `<div class="sd-tile sd-tile--grey"><b>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</b></div>`,
        `<div class="sd-tile sd-tile--paper"><b>Yes!</b>${SCRIBBLE}</div>`,
      ];
      const STRIP = (cls = '') => `<div class="sd-strip ${cls}">${[0, 1, 2].map((i) => `<div class="sd-strip__f">${stripPhotos[i] ? h.img(stripPhotos[i], `${g.nick} & ${b.nick}`) : stripFill[i]}</div>`).join('')}
        <small>${h.esc(N(g))} + ${h.esc(N(b))}${dotDate ? ' · ' + dotDate : ''}</small></div>`;

      const marquee = (dark = false) => {
        const item = `<span>Save the Date</span><i>✺</i><span>${h.esc(N(g))} &amp; ${h.esc(N(b))}</span><i>✺</i>${longDot ? `<span>${longDot}</span><i>✺</i>` : ''}<span>Kami Bertunangan</span><i>✺</i>`;
        return `<div class="sd-marquee${dark ? ' sd-marquee--dark' : ''}" aria-hidden="true"><div>${item.repeat(3)}</div><div>${item.repeat(3)}</div></div>`;
      };

      const person = (p, role, child, no) => `
        <article class="sd-person" data-reveal>
          <div class="sd-person__pic">${p.photo ? h.img(p.photo, p.name) : `<div class="sd-person__ini${no === '01' ? '' : ' is-alt'}" role="img" aria-label="${h.esc(p.name)}"><span>${h.esc((p.nick || p.name || '?').trim()[0] || '')}</span></div>`}
            <em>${no}</em></div>
          <div class="sd-person__txt">
            <small>${role}</small>
            <h3>${h.esc(p.name)}</h3>
            ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
            ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
          </div>
        </article>`;

      const event = (e, i) => {
        const ed = h.parseDate(e.start);
        const ev = { ...e, title: title(e) };
        return `
        <article class="sd-event" data-reveal>
          <header class="sd-event__top"><b>${pad(i + 1)}</b><span>${i ? 'Acara Berikutnya' : 'Acara Utama'}</span></header>
          <h3>${h.esc(ev.title)}</h3>
          <div class="sd-event__grid">
            ${miniCal(ed)}
            <div class="sd-event__info">
              <p><small>Hari</small><b>${h.esc(fmt({ weekday: 'long' }, e.start))}, ${h.esc(fmt({ day: 'numeric', month: 'long' }, e.start))}</b></p>
              <p><small>Jam</small><b>${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</b></p>
            </div>
          </div>
          <p class="sd-event__place"><small>Tempat</small><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
          <div class="sd-event__btns">
            ${e.maps || e.place || e.address ? `<a class="sd-btn sd-btn--ink sd-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
            <a class="sd-btn sd-btn--line sd-btn--sm" href="${h.esc(h.calendarUrl(ev, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="sd-flipc"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const stampDate = longDot || 'Kami Bertunangan';

      return `
${DEFS}

<!-- Sampul: lembar kalender sobek, tanggal dilingkari spidol & cap SAVE THE DATE -->
<section class="sd-cover" id="cover" data-shot="cover">
  <div class="sd-cover__bg" aria-hidden="true"></div>
  <div class="sd-cover__in">
    <header class="sd-cover__mast">
      <span>Undangan Lamaran</span>
      <span>${dotDate ? h.esc(dotDate) : 'Kabar Bahagia'}</span>
    </header>
    <h1 class="sd-cover__title"><span>Kami</span><span>bertunangan<em>!</em></span></h1>
    <div class="sd-cover__stage">
      ${CAL('sd-cal--cover', true) || `<div class="sd-cover__ring">${RING()}</div>`}
      ${STAMP(h.esc(stampDate), 'sd-stamp--cover')}
    </div>
    <p class="sd-cover__names"><span>${h.esc(N(g))}</span><i>&amp;</i><span>${h.esc(N(b))}</span></p>
    <div class="sd-ticket sd-cover__to">
      <div class="sd-ticket__main">
        <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
        <b class="${(h.guest || '').length > 22 ? 'is-long' : ''}">${h.esc(h.guest || 'Tamu Undangan')}</b>
      </div>
      <div class="sd-ticket__stub"><small>Tamu</small><b>Spesial</b></div>
    </div>
    <button type="button" class="sd-btn sd-btn--red sd-cover__btn" data-open><span>Buka Undangan</span>${I.arrow}</button>
  </div>
</section>

<main id="main">
  <!-- Pembuka -->
  <section class="sd-sec sd-paper sd-hero" data-shot="hero">
    <div class="sd-hero__mast" data-reveal><span>No. 01 — Kabar Bahagia</span><span>${dotDate ? h.esc(dotDate) : ''}</span></div>
    <h1 class="sd-hero__title" data-reveal>Kami <span>bertunangan<em>!</em></span></h1>
    <div class="sd-hero__grid">
      <div class="sd-hero__strip" data-reveal>${STRIP()}</div>
      <div class="sd-hero__side" data-reveal>
        <p class="sd-hero__names"><span>${h.esc(N(g))}</span><i>&amp;</i><span>${h.esc(N(b))}</span></p>
        ${RING('sd-hero__ring')}
        <p class="sd-hero__line">Dua hati sudah sepakat. Sekarang giliran kami meminta doa restu kalian.</p>
        ${dt ? `<p class="sd-hero__date"><small>${h.esc(fmt({ weekday: 'long' }))}</small><b>${h.esc(fmt({ day: 'numeric', month: 'long', year: 'numeric' }))}</b></p>` : ''}
      </div>
    </div>
    ${marquee()}
  </section>

  ${d.quote ? `
  <!-- Kutipan -->
  <section class="sd-sec sd-red sd-quote">
    <span class="sd-quote__mark" aria-hidden="true">“</span>
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>— ${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
    ${d.couplephoto && !d.noPhoto ? `<div class="sd-quote__photo" data-reveal>${h.img(d.couplephoto, `${g.nick} & ${b.nick}`)}</div>` : RING('sd-quote__ring')}
  </section>` : ''}

  <!-- Kedua calon -->
  <section class="sd-sec sd-paper" data-shot="couple">
    ${head('Kedua Calon', 'Ini <em>Kami</em>, Berdua')}
    <p class="sd-lead" data-reveal>Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan acara lamaran putra-putri kami:</p>
    <div class="sd-people">
      ${person(g, 'Calon Pria', 'Putra', '01')}
      <div class="sd-people__amp" aria-hidden="true"><span>&amp;</span>${RING()}</div>
      ${person(b, 'Calon Wanita', 'Putri', '02')}
    </div>
  </section>

  ${dt ? `
  <!-- Hitung mundur -->
  <section class="sd-sec sd-grey sd-count-sec" data-shot="countdown">
    ${head('Catat tanggalnya ya', 'Menghitung <em>Hari</em>')}
    <div class="sd-count-sec__cal" data-reveal>${CAL('sd-cal--small')}</div>
    <div class="sd-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="sd-note" data-reveal>Mohon doa restu agar acara lamaran kami berjalan lancar dan penuh keberkahan.</p>
    <a class="sd-btn sd-btn--ink" href="${h.esc(h.calendarUrl({ ...e0, title: title(e0) }, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
  </section>` : ''}

  ${d.events.length ? `
  <!-- Acara -->
  <section class="sd-sec sd-paper" data-shot="events">
    ${head('Waktu &amp; Tempat', 'Rangkaian <em>Acara</em>')}
    <div class="sd-events">${d.events.map(event).join('')}</div>
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="sd-sec sd-grey" data-shot="story">
    ${head('Perjalanan Kami', 'Kisah <em>Kami</em>')}
    <ol class="sd-story">${d.story.map((s, i) => `
      <li data-reveal><span class="sd-story__yr">${h.esc(s.date)}</span><div><small>Bab ${pad(i + 1)}</small><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <!-- Galeri -->
  <section class="sd-sec sd-paper" data-shot="gallery">
    ${head('Momen Kami', 'Galeri <em>Foto</em>')}
    <div class="sd-gallery">${d.gallery.map((u, i) => `
      <button type="button" class="sd-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}<span>${pad(i + 1)}</span></button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="sd-sec sd-grey" data-shot="rsvp">
    ${head('Buku Tamu', 'Konfirmasi <em>Kehadiran</em>')}
    <form class="sd-form" data-rsvp data-reveal>
      <header class="sd-form__top"><b>RSVP</b><span>${dotDate ? h.esc(dotDate) : 'Lamaran'}</span></header>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama kamu"></label>
      <fieldset class="sd-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa &amp; ucapan untuk kedua calon"></textarea></label>
      <button type="submit" class="sd-btn sd-btn--red">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="sd-form__done" data-rsvp-done hidden>Terima kasih, konfirmasimu sudah kami terima!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Tanda kasih -->
  <section class="sd-sec sd-paper" data-shot="gift">
    ${head('Dari Hati', 'Tanda <em>Kasih</em>')}
    <p class="sd-lead" data-reveal>Doa restu kalian sudah lebih dari cukup. Namun bila ingin memberikan tanda kasih, bisa melalui:</p>
    <div class="sd-gifts">
      ${d.gifts.map((x) => `
      <article class="sd-card" data-reveal>
        <header><small>${h.esc(x.bank)}</small>${RING('sd-card__ring')}</header>
        <b>${h.esc(x.number)}</b>
        <footer><span>a.n. ${h.esc(x.name)}</span><button type="button" class="sd-copy" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></footer>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="sd-addr" data-reveal>
        <i aria-hidden="true">${I.gift}</i>
        <div><small>Kirim Kado</small><p>${h.esc(d.giftAddress)}</p></div>
        <button type="button" class="sd-copy sd-copy--line" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin</button>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="sd-sec sd-ink" data-shot="wishes">
    ${head('Dari Kalian', 'Ucapan &amp; <em>Doa</em>')}
    <div class="sd-wishes" data-wishes data-reveal></div>
  </section>

  <!-- Penutup -->
  <footer class="sd-sec sd-paper sd-end">
    <div class="sd-end__stage" data-reveal>${CAL('sd-cal--end') || RING('sd-end__ring')}${STAMP(h.esc(stampDate), 'sd-stamp--end')}</div>
    <h2 class="sd-end__title" data-reveal>Terima <em>kasih!</em></h2>
    <p class="sd-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu pada acara lamaran kami. Sampai jumpa!</p>
    <small class="sd-kicker">Kami yang berbahagia</small>
    <p class="sd-end__names">${h.esc(N(g))} <i>&amp;</i> ${h.esc(N(b))}</p>
    ${g.parents || b.parents ? `<p class="sd-end__fam">Keluarga Besar<br>${[g.parents, b.parents].filter(Boolean).map(h.esc).join('<br>')}</p>` : ''}
    ${d.photoCredit ? `<small class="sd-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="sd-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="sd-lightbox" hidden><button type="button" class="sd-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="sd-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = String(w.kehadiran || '').toLowerCase();
      const cls = k.startsWith('hadir') ? 'is-yes' : k.startsWith('tidak') ? 'is-no' : 'is-maybe';
      const a = (String(w.nama || '?').trim()[0] || '?').toUpperCase();
      return `<article class="sd-wish"><i aria-hidden="true">${h.esc(a)}</i><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span class="${cls}">${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sd-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar & kalender ke tengah → lembar kalender membalik cepat sampai tanggal acara →
      // spidol melingkari tanggal → cap SAVE THE DATE dihentakkan → panel merah menyapu → undangan
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      const stage = cover.querySelector('.sd-cover__stage');
      const r = stage.getBoundingClientRect(), c = cover.getBoundingClientRect();
      stage.style.setProperty('--dy', (c.top + c.height / 2 - (r.top + r.height / 2)).toFixed(0) + 'px');
      const flips = [...cover.querySelectorAll('.sd-cal__flip')];
      // jeda antarlembar: cepat di awal, melambat menjelang tanggal acara
      let acc = 0;
      flips.forEach((p, i) => { p.style.setProperty('--d', acc.toFixed(3) + 's'); acc += 0.07 + Math.pow(i / Math.max(1, flips.length - 1), 2.4) * 0.2; });
      const flipEnd = flips.length ? 700 + acc * 1000 + 250 : 700;
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-flipping'), 700);
        setTimeout(() => cover.classList.add('is-circled'), flipEnd);
        setTimeout(() => cover.classList.add('is-stamped'), flipEnd + 750);
        setTimeout(() => cover.classList.add('is-wipe'), flipEnd + 1650);
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, flipEnd + 2200);
      });
    },
  };
})();
