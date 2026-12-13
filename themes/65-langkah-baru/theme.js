/* Tema 65 — Langkah Baru (Wisuda / Syukuran Kelulusan)
 * Minimalis modern bergaya majalah (editorial) untuk wisudawan dewasa (S1/S2), dengan gagasan "bab baru / langkah
 * berikutnya". Kertas putih gading & pasir hangat, tinta arang, satu warna aksen terakota, tipografi besar
 * (Fraunces + Manrope), garis rambut tipis, ruang kosong lega & bagian bernomor (01, 02, …).
 * Satu garis line-art yang tidak terputus berkelok menuruni halaman, berpindah sisi di antara bagian
 * (start → garis finis → jalan di depan). Topi toga line-art kecil, tanpa logo / lambang kampus mana pun.
 * Sampul: titik START, garis berkelok melewati topi toga line-art (atau foto berbingkai tipis), nama besar,
 * lembar spesifikasi "Kepada Yth. / Tanggal".
 * "Buka Undangan": garis menggambar dirinya dari titik START melintasi layar, menembus pita finis yang lalu sobek
 * terbelah dua, nama wisudawan diketik huruf demi huruf dalam huruf besar, lalu garis terus melaju keluar layar
 * dengan tulisan "Langkah berikutnya →".
 *
 * Netral untuk semua agama: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab Wisuda):
 *   anak_nama (tanpa gelar) · anak_panggilan · anak_gelar (mis. "M.Ds.", boleh kosong untuk lulusan sekolah)
 *   anak_jurusan · anak_kampus · anak_angkatan (tahun lulus) · anak_keterangan (prestasi, opsional)
 *   anak_arti (pesan terima kasih / harapan, opsional) · anak_foto · foto_sampul (opsional → ilustrasi)
 *   pria_nama = Ayah · wanita_nama = Ibu (opsional) · foto_berdua = foto keluarga (opsional)
 *   akad_* = acara 1 (bawaan "Syukuran Wisuda") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening / alamat_kado = Kado Wisuda (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    arrow: svg('<path d="M3 12h17M14 6l6 6-6 6"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad2 = (n) => String(n).padStart(2, '0');

  // Topi toga line-art (hanya garis), kotak 0 0 120 84
  const CAP = `<g class="lb-capline" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">
      <path d="M60 8L116 30 60 52 4 30z"/>
      <path d="M26 39v16c0 7 15 12 34 12s34-5 34-12V39"/>
      <path d="M60 30c14 2 28 5 40 8v22"/>
      <path d="M96 60h8l3 14h-14z"/><path d="M98.5 64v9M101.5 64v9"/>
      <circle cx="60" cy="30" r="2.6" fill="currentColor"/>
    </g>`;
  const CAPSVG = (cls = 'lb-cap') => `<svg class="${cls}" viewBox="0 0 120 84" aria-hidden="true">${CAP}</svg>`;

  // Pita / garis finis line-art (tiang + pita), kotak 0 0 160 90
  const FINISH = `<svg class="lb-finish" viewBox="0 0 160 90" aria-hidden="true">
      <g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
        <path d="M20 86V10M140 86V10"/><path d="M14 86h12M134 86h12"/>
      </g>
      <path class="lb-finish__tape" d="M20 22h52l4 5 4-5 4 5 4-5h52v10H88l-4-5-4 5-4-5-4 5H20z"/>
      <text x="80" y="58" text-anchor="middle">FINISH</text>
    </svg>`;

  // Belokan garis di antara bagian (garis pindah sisi). from/to: 'l' | 'r' | 'c'
  const X = { l: 26, r: 364, c: 195 };
  const bendPath = (from, to) => {
    const a = X[from], b = X[to], s = b > a ? 1 : -1;
    return `M${a} 0V8C${a} 30 ${a + s * 18} 40 ${a + s * 44} 40H${b - s * 44}C${b - s * 18} 40 ${b} 50 ${b} 72V80`;
  };
  const BEND = (from, to) => `<svg class="lb-bend" viewBox="0 0 390 80" preserveAspectRatio="none" aria-hidden="true" data-reveal>
      <path d="${bendPath(from, to)}" pathLength="1"/>
      <circle class="lb-bend__dot" cx="${(X[from] + X[to]) / 2}" cy="40" r="3.2"/>
    </svg>`;

  // lapisan animasi buka undangan
  const OPENER = (kick, deg) => `<div class="lb-open" aria-hidden="true">
      <div class="lb-open__type">
        <span class="lb-open__kick">${kick}</span>
        <b class="lb-open__name"><span class="lb-open__txt"></span><i class="lb-caret"></i></b>
        ${deg ? `<span class="lb-open__deg">${deg}</span>` : ''}
      </div>
      <svg class="lb-open__svg" viewBox="0 0 390 240">
        <g class="lb-open__posts" fill="none" stroke-linecap="round">
          <path d="M195 70V100M195 200V222"/><path d="M187 222h16"/>
          <text x="195" y="60" text-anchor="middle">FINISH</text>
        </g>
        <path class="lb-open__l1" pathLength="1" d="M24 150C70 150 84 108 126 108S176 150 195 150"/>
        <polygon class="lb-tape lb-tape--a" points="191,100 199,100 199,146 197,151 195,146 193,152 191,147"/>
        <polygon class="lb-tape lb-tape--b" points="191,153 193,149 195,154 197,149 199,153 199,200 191,200"/>
        <path class="lb-open__l2" pathLength="1" d="M195 150H246C286 150 296 192 336 192S398 170 452 170"/>
        <g class="lb-open__start">
          <circle class="lb-open__ring" cx="24" cy="150" r="12"/>
          <circle cx="24" cy="150" r="5.5"/>
          <text x="24" y="128" text-anchor="middle">START</text>
        </g>
      </svg>
      <p class="lb-open__next">Langkah berikutnya ${I.arrow}</p>
    </div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ')[0] || 'Wisudawan';
      const degree = String(c.degree || '').trim();
      const fullName = (c.name || nick) + (degree ? ', ' + degree : '');
      const year = String(c.year || h.year(e0.start) || '').trim();
      const ini = h.initials(...String(c.name || nick).split(/\s+/).filter(Boolean).slice(0, 2));
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Syukuran Wisuda' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const coverPhoto = d.noPhoto ? '' : d.cover || c.photo;
      const mainPhoto = d.noPhoto ? '' : c.photo || d.cover;

      // penomoran bagian & sisi garis (berselang kiri/kanan); bagian pertama menyambung garis yang keluar di kanan sampul
      let no = 0, side = 'r';
      const sec = (cls, shot, body) => {
        const from = side; side = side === 'l' ? 'r' : 'l';
        return `<section class="lb-sec lb-sec--${side} ${cls}"${shot ? ` data-shot="${shot}"` : ''}>
    ${BEND(from, side)}
    ${body}
  </section>`;
      };
      const head = (kick, text, shot = '') => `<header class="lb-head" data-reveal${shot ? ` data-shot="${shot}"` : ''}>
      <span class="lb-node" aria-hidden="true"></span>
      <p class="lb-head__meta"><span class="lb-no">${pad2(++no)}</span><i></i><span>${kick}</span></p>
      <h2>${text}</h2>
    </header>`;

      const portrait = (photo, cls, caption) => `<figure class="lb-fig ${cls}">
      <div class="lb-fig__pic">${photo ? h.img(photo, 'Foto ' + nick) : `<div class="lb-fig__art" role="img" aria-label="Ilustrasi topi toga & inisial ${h.esc(nick)}">
        ${CAPSVG()}<b>${h.esc(ini)}</b><span>${year ? 'Class of ' + h.esc(year) : 'Wisuda'}</span>
      </div>`}</div>
      ${caption ? `<figcaption>${caption}</figcaption>` : ''}
    </figure>`;

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
      <article class="lb-event" data-reveal>
        <p class="lb-event__idx"><span>Acara ${pad2(i + 1)}</span><span>${h.esc(full.split(',')[0])}</span></p>
        <h3 class="lb-event__title">${h.esc(title(e))}</h3>
        <div class="lb-event__date"><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
        <dl class="lb-spec">
          <div><dt>Waktu</dt><dd>${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</dd></div>
          ${e.place ? `<div><dt>Tempat</dt><dd><b>${h.esc(e.place)}</b></dd></div>` : ''}
          ${e.address ? `<div><dt>Alamat</dt><dd>${h.esc(e.address)}</dd></div>` : ''}
        </dl>
        <div class="lb-event__btns">
          ${e.maps || e.place || e.address ? `<a class="lb-btn lb-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>` : ''}
          <a class="lb-btn lb-btn--sm lb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
        </div>
      </article>`;
      };

      const cell = (k, label) => `<div class="lb-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
      <article class="lb-gift" data-reveal>
        <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
        <button type="button" class="lb-btn lb-btn--sm lb-btn--line lb-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
      </article>`;

      const facts = [
        c.major ? ['Program Studi', h.esc(c.major)] : null,
        c.school ? ['Kampus', h.esc(c.school)] : null,
        year ? ['Tahun Lulus', h.esc(year)] : null,
        c.info ? ['Predikat', h.esc(c.info)] : null,
      ].filter(Boolean);

      const sections = [];
      // 01. wisudawan
      sections.push(sec('lb-grad', 'couple', `
    ${head('Wisudawan', 'Satu bab <em>selesai</em>, bab baru dimulai')}
    <p class="lb-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dalam syukuran wisuda:</p>
    ${portrait(mainPhoto, 'lb-fig--main', `<span>Fig. 01</span> ${h.esc(nick)}${year ? ', ' + h.esc(year) : ''}`)}
    <h3 class="lb-grad__name" data-reveal>${h.esc(c.name || nick)}${degree ? `<span>, ${h.esc(degree)}</span>` : ''}</h3>
    ${facts.length ? `<dl class="lb-spec lb-spec--grad" data-reveal>${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>` : ''}
    ${parents.length ? `<p class="lb-grad__parents" data-reveal><small>Buah hati dari</small><span>${parents.join(' <i>&amp;</i> ')}</span></p>` : ''}
    ${c.meaning ? `<blockquote class="lb-pull" data-reveal><p>${h.esc(c.meaning)}</p><cite>— Catatan ${h.esc(nick)}</cite></blockquote>` : ''}`));

      if (d.couplephoto && d.couplephoto !== mainPhoto && !d.noPhoto) sections.push(sec('lb-family', '', `
    ${head('Keluarga', 'Rumah tempat <em>semua</em> langkah bermula')}
    <figure class="lb-fig lb-fig--family" data-reveal><div class="lb-fig__pic">${h.img(d.couplephoto, 'Foto keluarga')}</div>
      <figcaption><span>Fig. ${pad2(no)}</span> ${parents.length ? parents.join(' &amp; ') : 'Keluarga tercinta'}</figcaption></figure>`));

      if (d.quote) sections.push(sec('lb-quote-sec', '', `
    ${head('Sepatah Kata', 'Pegangan untuk <em>melangkah</em>')}
    <blockquote class="lb-pull lb-pull--quote" data-reveal><p>${h.esc(d.quote)}</p>${d.quoteSource ? `<cite>— ${h.esc(d.quoteSource)}</cite>` : ''}</blockquote>`));

      // acara + hitung mundur
      sections.push(sec('lb-sec--sand lb-events', '', `
    ${head('Save the Date', 'Rangkaian Acara', 'events')}
    <div class="lb-events__list">${d.events.map(event).join('')}</div>
    ${e0.start ? `<div class="lb-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      ${FINISH}
      <p class="lb-cd__cap">Menuju garis finis <em>·</em> ${h.esc(h.date(e0.start))}</p>
      <div class="lb-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    </div>` : ''}`));

      if (d.dishes.length) sections.push(sec('lb-menu', '', `
    ${head('Jamuan', 'Menu Syukuran')}
    <ol class="lb-dishes" data-reveal>${d.dishes.map((x, i) => `<li><span>${pad2(i + 1)}</span><b>${h.esc(x)}</b></li>`).join('')}</ol>
    <p class="lb-note" data-reveal>Mari merayakan bersama sambil bersantap, semuanya disiapkan untuk Anda.</p>`));

      if (d.story.length) sections.push(sec('lb-story-sec', 'story', `
    ${head('Perjalanan', 'Jejak langkah ' + h.esc(nick))}
    <ol class="lb-story">${d.story.map((s) => `
      <li class="lb-mile" data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>`));

      if (d.gallery.length && !d.noPhoto) sections.push(sec('lb-gal', '', `
    ${head('Galeri', 'Potret di sepanjang jalan', 'gallery')}
    <div class="lb-gallery">${d.gallery.map((u, i) => `
      <button class="lb-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}<span>${pad2(i + 1)}</span></button>`).join('')}
    </div>`));

      sections.push(sec('lb-sec--sand lb-rsvp', 'rsvp', `
    ${head('RSVP', 'Konfirmasi Kehadiran')}
    <form class="lb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="lb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan Selamat<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="lb-btn lb-btn--ink">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="lb-form__done" data-rsvp-done hidden>Terima kasih. Sampai jumpa di syukuran ${h.esc(nick)}.</p>
    </form>`));

      if (d.gifts.length || d.giftAddress) sections.push(sec('lb-gifts', 'gift', `
    ${head('Tanda Kasih', 'Kado Wisuda')}
    <p class="lb-lead" data-reveal>Doa dan kehadiran Anda adalah hadiah terbaik untuk ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="lb-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}`));

      sections.push(sec('lb-wishes-sec', 'wishes', `
    ${head('Kata Mereka', 'Ucapan &amp; Doa')}
    <div class="lb-wishes" data-wishes></div>`));

      const endFrom = side;

      return `
<!-- Sampul: titik START, garis berkelok melewati topi toga line-art, nama besar & lembar spesifikasi tamu -->
<section class="lb-cover" id="cover" data-shot="cover">
  <div class="lb-c-in">
    <header class="lb-c-top"><span>Syukuran Wisuda</span><i></i><span>${year ? 'No. ' + h.esc(year) : 'Edisi Khusus'}</span></header>
    <div class="lb-c-art${coverPhoto ? ' has-photo' : ''}">
      <svg class="lb-c-line" viewBox="0 0 390 200" aria-hidden="true">
        <path class="lb-c-path" pathLength="1" d="M22 150C80 150 92 96 150 96S236 168 300 150 372 112 420 112"/>
        <g class="lb-c-ms"><circle cx="150" cy="96" r="3"/><circle cx="300" cy="150" r="3"/></g>
        <g class="lb-c-start"><circle cx="22" cy="150" r="10" class="lb-c-ring"/><circle cx="22" cy="150" r="4.5"/><text x="22" y="130" text-anchor="middle">START</text></g>
        ${coverPhoto ? '' : `<g class="lb-c-cap" transform="translate(140 6) scale(.92)">${CAP}</g>`}
        <text class="lb-c-next" x="368" y="186" text-anchor="end">langkah berikutnya →</text>
      </svg>
      ${coverPhoto ? `<figure class="lb-c-photo">${h.img(coverPhoto, 'Foto ' + nick)}</figure>` : ''}
    </div>
    <p class="lb-c-kick"><em>Bab baru,</em> langkah baru</p>
    <h1 class="lb-c-name">${h.esc(nick)}<span>.</span></h1>
    <p class="lb-c-full">${h.esc(fullName)}</p>
    ${c.major || c.school ? `<p class="lb-c-sub">${[c.major, c.school].filter(Boolean).map(h.esc).join(' · ')}</p>` : ''}
    <dl class="lb-c-spec">
      <div><dt>Kepada Yth.</dt><dd class="lb-c-guest">${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</dd></div>
      ${e0.start ? `<div><dt>Tanggal</dt><dd>${h.esc(h.date(e0.start))}</dd></div>` : ''}
    </dl>
    <button type="button" class="lb-btn lb-btn--ink lb-btn--big" data-open><span>Buka Undangan</span>${I.arrow}</button>
  </div>
  ${OPENER('Langkah Baru', h.esc(fullName))}
  <span class="lb-open__data" hidden>${h.esc(nick)}</span>
</section>

<main id="main">
  ${sections.join('\n  ')}

  <footer class="lb-footer lb-sec">
    ${BEND(endFrom, 'c')}
    <svg class="lb-road" viewBox="0 0 390 230" aria-hidden="true" data-reveal>
      <path class="lb-road__in" d="M195 0V60"/>
      <path class="lb-road__hz" d="M24 60H366"/>
      <path class="lb-road__sun" d="M171 60a24 24 0 0 1 48 0"/>
      <path class="lb-road__edge" d="M189 60L44 230M201 60L346 230"/>
      <path class="lb-road__mid" d="M195 64V230"/>
      <g transform="translate(286 16) scale(.38)" class="lb-road__cap">${CAP}</g>
    </svg>
    <p class="lb-footer__next">Langkah berikutnya ${I.arrow}</p>
    <p class="lb-closing" data-reveal>Terima kasih atas doa &amp; dukungannya selama ini. Kehadiran Bapak/Ibu/Saudara/i akan membuat syukuran wisuda ${h.esc(nick)} semakin bermakna.</p>
    <small class="lb-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="lb-footer__host">${parents.join(' &amp; ')}</p><p class="lb-footer__nick">beserta ${h.esc(fullName)}</p>` : `<p class="lb-footer__host">${h.esc(fullName)}</p>`}
    <p class="lb-footer__end"><span>Fin.</span><i></i><span>${year ? h.esc(year) : ''}</span></p>
    ${d.photoCredit ? `<small class="lb-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="lb-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="lb-lightbox" hidden><button class="lb-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="lb-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="lb-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.lb-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // garis tergambar dari START → pita finis sobek → nama diketik → garis melaju keluar layar ("Langkah berikutnya")
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      const name = (cover.querySelector('.lb-open__data') || {}).textContent || '';
      const out = cover.querySelector('.lb-open__txt');
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        const step = Math.max(55, Math.min(120, 1100 / Math.max(1, name.length)));
        setTimeout(() => {
          let i = 0;
          const tick = () => { out.textContent = name.slice(0, ++i); if (i < name.length) setTimeout(tick, step); else cover.classList.add('is-typed'); };
          if (name) tick(); else cover.classList.add('is-typed');
        }, 1750);
        setTimeout(() => cover.classList.add('is-leaving'), 3900);
        setTimeout(() => cover.classList.add('is-reveal'), 4200);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 4600);
      });
    },
  };
})();
