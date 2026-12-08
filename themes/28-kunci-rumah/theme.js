/* Tema 28 — Kunci Rumah (Syukuran Rumah Baru, ceria & retro)
 * Krem hangat bertabur titik terrazzo, koral, hijau toska & kuning mustard. Motif utama: kunci berkepala rumah
 * dan gantungan kunci (key tag) — kartu tamu, kartu tuan rumah & kartu acara berbentuk label gantungan kunci.
 * Sampul: pelat pintu berlubang kunci dengan kunci terpasang. "Putar Kunci": kunci berputar 90°, lubang kunci
 * berpendar, lalu layar terbuka melingkar dari lubang kunci menuju halaman sambutan.
 *
 * Kolom Sheets sama dengan tema 25–27:
 *   pria_* = Bapak · wanita_* = Ibu (boleh kosong) · foto_sampul = foto rumah · foto_berdua = foto keluarga
 *   akad_* = acara utama · resepsi_* = acara kedua · kutipan · cerita (tahun|judul|isi) · galeri · jamuan
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    key: svg('<path d="M3 12h10M7 12v3M10 12v2"/><path d="M13 12l4-3.5 4 3.5v5h-8z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // kunci berkepala rumah (menghadap kanan, ujung batang di titik 0,0)
  const KEY = `
    <rect class="kr-key__blade" x="-4" y="-5" width="84" height="10" rx="3"/>
    <path class="kr-key__blade" d="M12 4v9h7v-5h6v10h7v-7h6v6h7V4z"/>
    <rect class="kr-key__collar" x="78" y="-10" width="10" height="20" rx="3"/>
    <path class="kr-key__bow" fill-rule="evenodd" d="M88 -6L120 -36l32 30v38H88z M112 -2h16v16h-16z"/>
    <rect class="kr-key__bow" x="136" y="-32" width="8" height="14" rx="1"/>
    <path class="kr-key__win" d="M120 -2v16M112 6h16"/>
    <circle class="kr-key__ring" cx="158" cy="30" r="14"/>`;

  // pelat pintu lengkung + lubang kunci; kunci berputar pada lubang kunci (titik 90,92)
  const LOCK = `<svg class="kr-lock" viewBox="20 6 250 252" aria-hidden="true">
    <circle class="kr-lock__sun" cx="150" cy="128" r="104"/>
    <path class="kr-lock__plate" d="M52 214V72a38 38 0 0 1 76 0v142z"/>
    <path class="kr-lock__trim" d="M62 204V74a28 28 0 0 1 56 0v130z"/>
    <circle class="kr-lock__screw" cx="90" cy="46" r="3"/><circle class="kr-lock__screw" cx="90" cy="190" r="3"/>
    <circle class="kr-lock__esc" cx="90" cy="92" r="17"/>
    <g class="kr-lock__hole"><circle cx="90" cy="88" r="5"/><path d="M87 90l-2.5 12h11L93 90z"/></g>
    <g class="kr-key"><g transform="translate(94 92)">${KEY}</g></g>
  </svg>`;

  // kunci lepas untuk penutup & hiasan
  const KEY_ART = (cls) => `<svg class="${cls}" viewBox="-10 -44 186 92" aria-hidden="true"><g>${KEY}</g></svg>`;

  // keterangan waktu salat (perkiraan umum), mis. 16.00 → "Ba'da Ashar"
  const badda = (dt) => {
    if (!dt) return "";
    const m = dt.getHours() * 60 + dt.getMinutes();
    if (m >= 750 && m < 900) return "Ba'da Dzuhur";
    if (m >= 930 && m < 1050) return "Ba'da Ashar";
    if (m >= 1110 && m < 1170) return "Ba'da Maghrib";
    if (m >= 1170 && m < 1260) return "Ba'da Isya";
    return "";
  };

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const head = (shot, label, text) => `<header class="kr-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2><span class="kr-head__key">${I.key}</span></header>`;

      const host = (p, role) => p.name ? `
        <article class="kr-tag kr-host" data-reveal>
          ${p.photo ? `<div class="kr-host__photo">${h.img(p.photo, p.name)}</div>` : `<div class="kr-host__ini" aria-hidden="true">${h.esc((p.nick || p.name).trim()[0] || '')}</div>`}
          <small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="kr-event" data-reveal>
          <div class="kr-event__date" aria-hidden="true"><small>${h.esc(h.date(e.start).split(',')[0])}</small><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(h.date(e.start).replace(/^[^,]+,\s*\d+\s*/, ''))}</span></div>
          <div class="kr-event__body">
            <h3>${h.esc(title(e))}</h3>
            <p class="kr-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}${badda(dt) ? ` <span class="kr-event__note">(${badda(dt)})</span>` : ''}</p>
            <p class="kr-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="kr-event__btns">
              ${e.maps ? `<a class="kr-btn kr-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="kr-btn kr-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: pelat pintu & kunci berkepala rumah; nama tamu di gantungan kunci -->
<section class="kr-cover" id="cover">
  <div class="kr-c-text">
    <small>Undangan Syukuran Rumah Baru</small>
    <h1>Rumah Baru,<br><em>Berkah Baru</em></h1>
    <p class="kr-c-host">Keluarga ${hosts}</p>
  </div>
  ${LOCK}
  <div class="kr-tag kr-c-to"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${e0.start ? `<p class="kr-c-date">${h.esc(h.date(e0.start))} · ${h.esc(t(e0.start))} ${h.esc(e0.tz || 'WIB')}</p>` : ''}
  <button type="button" class="kr-btn kr-btn--solid" data-open>${I.key}<span>Putar Kunci</span></button>
</section>

<main id="main">
  <!-- 1. Sambutan & tuan rumah -->
  <section class="kr-sec kr-welcome" data-shot="couple">
    ${head('', 'Alhamdulillah', 'Pintu Rumah Kami Terbuka untuk Anda')}
    <p class="kr-lead" data-reveal>Dengan penuh rasa syukur atas rumah baru yang Allah titipkan, kami mengundang Bapak/Ibu/Saudara/i, tetangga, sahabat &amp; kerabat untuk hadir berbagi doa dan kebahagiaan bersama kami.</p>
    ${d.cover ? `<div class="kr-photo" data-reveal>${h.img(d.cover, 'Rumah baru kami')}</div>` : ''}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="kr-photo kr-photo--round" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="kr-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${d.quote ? `
  <!-- 2. Doa untuk rumah -->
  <section class="kr-sec kr-pray">
    ${head('', 'Doa untuk Rumah', 'Semoga Penuh Berkah')}
    <figure class="kr-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara & hitung mundur -->
  <section class="kr-sec kr-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="kr-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="kr-sec kr-menu">
    ${head('', 'Jamuan', 'Hidangan Syukuran')}
    <div class="kr-menucard" data-reveal>
      <ul class="kr-dishes">${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
      <p class="kr-note">Mari bersantap bersama dalam suasana hangat kekeluargaan.</p>
    </div>
  </section>` : ''}

  ${d.story.length ? `
  <section class="kr-sec">
    ${head('story', 'Perjalanan', 'Cerita Rumah Kami')}
    <ol class="kr-story">${d.story.map((s, i) => `
      <li data-reveal><span class="kr-story__no">${String(i + 1).padStart(2, '0')}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="kr-sec">
    ${head('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="kr-gallery">${d.gallery.map((u, i) => `
      <button class="kr-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="kr-sec kr-rsvp" id="kr-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="kr-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="kr-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="kr-btn kr-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="kr-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa Amplop Digital: di syukuran, tuan rumah yang menjamu tamu (kolom rekening & alamat_kado diabaikan). -->

  <section class="kr-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="kr-wishes" data-wishes></div>
  </section>

  <footer class="kr-footer">
    ${KEY_ART('kr-footer__key')}
    <p class="kr-closing" data-reveal>Pintu rumah kami selalu terbuka. Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan mendoakan.</p>
    <small>Kami yang berbahagia</small>
    <p class="kr-footer__host">Keluarga ${hosts}</p>
    ${d.photoCredit ? `<small class="kr-fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="kr-fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="kr-lightbox" hidden><button class="kr-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="kr-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="kr-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.kr-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // kunci berputar → lubang kunci berpendar → layar terbuka melingkar dari lubang kunci
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      const hole = cover.querySelector('.kr-lock__esc'), c = cover.getBoundingClientRect();
      if (hole) {
        const r = hole.getBoundingClientRect();
        cover.style.setProperty('--kx', `${r.left + r.width / 2 - c.left}px`);
        cover.style.setProperty('--ky', `${r.top + r.height / 2 - c.top}px`);
      }
      cover.classList.add('is-turning');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 720);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1650);
      });
    },
  };
})();
