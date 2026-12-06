/* Tema 26 — Rumah Hangat (Syukuran Rumah Baru)
 * Modern, segar & ramah: dinding pasir, pintu lengkung hijau sage, aksen terakota, ilustrasi garis rumah modern.
 * Sampul = pintu rumah dengan keset bertuliskan nama tamu. "Buka Pintu": daun pintu terbuka ke dalam,
 * cahaya hangat dari dalam rumah memenuhi layar, lalu tamu "masuk" ke halaman sambutan.
 *
 * Kolom Sheets sama dengan undangan pernikahan (sama seperti tema 25 Rumah Baru):
 *   pria_* = Bapak · wanita_* = Ibu (boleh kosong) · foto_sampul = foto rumah · foto_berdua = foto keluarga
 *   akad_* = acara utama (bawaan "Syukuran Rumah Baru") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   cerita = cerita rumah (tahun|judul|isi) · galeri = foto sudut rumah · jamuan = daftar hidangan
 */
(function () {
  const ART = '/assets/rumah-hangat/rumah-garis.svg';
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    key: svg('<circle cx="8" cy="12" r="4.2"/><path d="M12.2 12H21M17.5 12v3.2M20.5 12v2.4"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    leaf: svg('<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l8-8"/>'),
  };
  // tanaman pot (dipakai mengapit pintu sampul)
  const PLANT = (cls) => `<svg class="rh-plant ${cls}" viewBox="0 0 60 110" aria-hidden="true">
    <path class="rh-plant__leaf" d="M30 62C14 56 6 40 8 22c14 6 22 20 22 40z"/>
    <path class="rh-plant__leaf" d="M30 62c2-20 10-36 24-44 2 18-8 36-24 44z"/>
    <path class="rh-plant__leaf rh-plant__leaf--b" d="M30 66C20 52 20 30 30 10c10 20 10 42 0 56z"/>
    <path class="rh-plant__stem" d="M30 66V40M30 64L16 34M30 64l16-34"/>
    <path class="rh-plant__pot" d="M14 70h32l-4 36H18z"/><path class="rh-plant__rim" d="M12 66h36v6H12z"/>
  </svg>`;
  // lampu gantung untuk interior yang terlihat saat pintu terbuka
  const LAMP = svg('<path d="M30 0v26"/><path class="rh-lamp__shade" d="M16 40c0-8 6-14 14-14s14 6 14 14z"/><circle class="rh-lamp__bulb" cx="30" cy="42" r="4"/>', '0 0 60 50');

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const hostsText = hosts.replace('&amp;', '&');
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const art = (cls) => `<div class="rh-art ${cls || ''}"><img src="${ART}" alt="Ilustrasi rumah baru bergaya garis modern" decoding="async"></div>`;
      const head = (shot, label, text) => `<header class="rh-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const host = (p, role) => p.name ? `
        <article class="rh-host" data-reveal>
          ${p.photo ? `<div class="rh-host__photo">${h.img(p.photo, p.name)}</div>` : `<span class="rh-host__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      // kartu acara berbentuk rumah (atap pelana)
      const event = (e) => `
        <article class="rh-event" data-reveal>
          <div class="rh-event__roof" aria-hidden="true">${I.key}</div>
          <h3>${h.esc(title(e))}</h3>
          <div class="rh-event__date">
            <b>${h.esc(String(h.parseDate(e.start) ? h.parseDate(e.start).getDate() : ''))}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
          </div>
          <p class="rh-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="rh-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="rh-event__btns">
            ${e.maps ? `<a class="rh-btn rh-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="rh-btn rh-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: pintu rumah. Judul di atas, pintu lengkung di tengah, keset bertuliskan nama tamu, lalu tuan rumah & tanggal. -->
<section class="rh-cover" id="cover">
  <div class="rh-c-top">
    <small>Undangan Tasyakuran</small>
    <h1>Rumah <em>Baru</em></h1>
  </div>
  <div class="rh-doorway">
    <div class="rh-door" aria-hidden="true">
      <div class="rh-door__inside">
        <span class="rh-lamp">${LAMP}</span>
        ${d.cover ? `<div class="rh-door__photo">${h.img(d.cover, '')}</div>` : ''}
      </div>
      <div class="rh-leaf rh-leaf--l"><i></i></div>
      <div class="rh-leaf rh-leaf--r"><i></i></div>
    </div>
    <span class="rh-doorway__sign" aria-hidden="true">Selamat Datang</span>
    ${PLANT('rh-plant--l')}${PLANT('rh-plant--r')}
  </div>
  <div class="rh-mat"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  <p class="rh-c-host">Keluarga ${hosts}</p>
  ${dt0 ? `<p class="rh-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="rh-c-actions">
    <button type="button" class="rh-btn rh-btn--solid" data-open>${I.key}<span>Buka Pintu</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Sambutan + tuan rumah -->
  <section class="rh-sec rh-welcome" data-shot="couple">
    ${head('', 'Dengan Rasa Syukur', 'Selamat Datang di Rumah Kami')}
    <p class="rh-lead" data-reveal>Alhamdulillah, rumah yang kami impikan kini siap ditinggali. Kami mengundang Bapak/Ibu/Saudara/i, tetangga, sahabat &amp; kerabat untuk berkumpul dan berbagi kebahagiaan bersama kami.</p>
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="rh-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="rh-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${d.quote ? `
  <!-- 2. Doa untuk rumah, dalam jendela lengkung -->
  <section class="rh-sec rh-pray">
    ${head('', 'Doa untuk Rumah', 'Semoga Penuh Berkah')}
    <figure class="rh-quote" data-reveal>
      <span class="rh-quote__mark" aria-hidden="true">“</span>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 3. Acara, lokasi, jamuan & hitung mundur -->
  <section class="rh-sec rh-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="rh-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="rh-sec rh-menu">
    ${head('', 'Jamuan', 'Hidangan untuk Tamu')}
    <article class="rh-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama dalam suasana hangat kekeluargaan.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="rh-sec">
    ${head('story', 'Perjalanan', 'Cerita Rumah Kami')}
    <ol class="rh-story">${d.story.map((s, i) => `
      <li data-reveal><span class="rh-story__n">${i + 1}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="rh-sec">
    ${head('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="rh-gallery">${d.gallery.map((u, i) => `
      <button class="rh-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="rh-sec" id="rh-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="rh-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="rh-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="rh-btn rh-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="rh-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa Amplop Digital: di syukuran, tuan rumah yang menjamu tamu (kolom rekening & alamat_kado diabaikan). -->

  <section class="rh-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="rh-wishes" data-wishes></div>
  </section>

  <footer class="rh-footer">
    ${art('rh-art--footer')}
    <p class="rh-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan mendoakan rumah serta keluarga kami.</p>
    <small>Kami yang berbahagia</small>
    <p class="rh-footer__host">Keluarga ${hosts}</p>
    ${d.photoCredit ? `<small class="rh-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="rh-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="rh-lightbox" hidden><button class="rh-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="rh-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="rh-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.rh-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // daun pintu terbuka ke dalam → cahaya hangat dari dalam → kamera masuk melewati pintu
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 900);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1900);
      });
    },
  };
})();
