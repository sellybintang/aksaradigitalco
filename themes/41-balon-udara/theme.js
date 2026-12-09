/* Tema 41 — Balon Udara (Aqiqah & Kelahiran)
 * Langit siang yang cerah: gradasi biru muda, awan putih menggembung, balon udara bergaris (biru lembut,
 * mustard, koral) dan burung kertas kecil. Nama si kecil tergantung sebagai spanduk dari keranjang balon.
 * "Buka Undangan": balon utama naik menjauh, awan bergeser ke samping, langit terbuka → halaman 1.
 *
 * Kolom Sheets (lihat README.md):
 *   anak_* = data si kecil · pria_* = Ayah · wanita_* = Ibu (boleh kosong)
 *   foto_sampul / anak_foto = foto bayi (kosong → ilustrasi balon) · foto_berdua = foto keluarga
 *   akad_* = acara utama (bawaan "Tasyakuran Aqiqah") · resepsi_* = acara kedua (bawaan "Ramah Tamah")
 *   kutipan = doa untuk si kecil · cerita · galeri · jamuan · rekening / alamat_kado = kado (opsional)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    up: svg('<path d="M12 20V5M6 11l6-6 6 6"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };

  // Balon udara orisinal: amplop bergaris (warna dasar a, garis b), rok, tali & keranjang anyaman.
  // Tidak memakai id/clipPath supaya aman dipakai berkali-kali dalam satu halaman.
  const BALLOON = (cls, a, b, letter) => `<svg class="bu-balloon ${cls || ''}" viewBox="0 0 100 140" aria-hidden="true">
    <path fill="${a}" d="M50 4C22 4 6 24 6 48c0 24 24 40 32 52h24c8-12 32-28 32-52C94 24 78 4 50 4z"/>
    <path fill="${b}" d="M50 4C36 4 26 26 26 48c0 24 10 40 14 52h20c4-12 14-28 14-52C74 26 64 4 50 4z"/>
    <path fill="${a}" d="M50 4c-6 0-10 22-10 44 0 24 4 40 6 52h8c2-12 6-28 6-52C60 26 56 4 50 4z"/>
    <path fill="#fff" opacity=".28" d="M30 14c-12 8-18 22-17 36 4-14 10-26 21-33z"/>
    <path fill="none" stroke="rgba(30,60,100,.18)" stroke-width="1.2" d="M8 44c26 6 58 6 84 0M14 70c22 6 50 6 72 0"/>
    ${letter ? `<text x="50" y="58" text-anchor="middle" class="bu-balloon__ltr">${letter}</text>` : ''}
    <rect x="37" y="99" width="26" height="6" rx="2" fill="#2f4f73"/>
    <path fill="none" stroke="#6b5440" stroke-width="1.3" d="M39 105l3 15M61 105l-3 15M47 105l1 15M53 105l-1 15"/>
    <path fill="#c98b52" d="M40 119h20l-2 16a3 3 0 0 1-3 3H45a3 3 0 0 1-3-3z"/>
    <path fill="none" stroke="#9a6435" stroke-width="1.1" d="M41 124h18M41.6 129h16.8M47 119v19M53 119v19"/>
    <rect x="39" y="117.5" width="22" height="3.4" rx="1.6" fill="#a86d3a"/>
  </svg>`;
  const CLOUD = (cls) => `<svg class="bu-cloud ${cls || ''}" viewBox="0 0 120 60" aria-hidden="true"><path d="M18 56a15 15 0 0 1-2-30 20 20 0 0 1 36-14 17 17 0 0 1 30 4 14 14 0 0 1 22 12 14 14 0 0 1-2 28z"/></svg>`;
  const BIRD = (cls) => `<svg class="bu-bird ${cls || ''}" viewBox="0 0 30 18" aria-hidden="true"><path class="bu-bird__w1" d="M2 7l13 3 6-8z"/><path class="bu-bird__w2" d="M15 10l13-4-7 3z"/><path class="bu-bird__b" d="M2 7l13 3 13-4-9 7-8 1z"/></svg>`;
  const BLUE = ['#7cbbe8', '#eef7fd'], MUST = ['#f2b63c', '#fff4d6'], CORAL = ['#f08470', '#ffe8e2'];

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child || {}, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const childName = c.name || 'Si Kecil';
      const childNick = c.nick || childName.split(' ')[0];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const role = /putri|perempuan/i.test(c.info) ? 'Putri' : /putra|laki/i.test(c.info) ? 'Putra' : 'Buah hati';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean).join(' &amp; ');
      const parentsShort = [g.nick ? `Bapak ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' &amp; ');
      const bornHasTime = /\d{1,2}[:.]\d{2}/.test(c.born || '');
      const bornDate = h.parseDate(c.born) ? h.date(c.born) : (c.born || '');
      const babyPhoto = c.photo || d.cover;
      const ini = h.esc((childNick.trim()[0] || 'A').toUpperCase());
      // nama per kata tidak dipotong di tanda hubung (mis. "Al-Fatih"), hanya di antara kata
      const nw = (s) => String(s || '').split(/\s+/).filter(Boolean).map((w) => `<span class="bu-nw">${h.esc(w)}</span>`).join(' ');
      const head = (shot, label, text) => `<header class="bu-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, lbl, col) => p.name ? `
        <article class="bu-parent" data-reveal>
          ${p.photo ? `<div class="bu-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="bu-parent__ini" style="--c:${col}" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${lbl}</small><h3>${lbl === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="bu-event" data-reveal>
          <span class="bu-event__tag" aria-hidden="true">${BALLOON('', ...[BLUE, CORAL, MUST][i % 3])}</span>
          <h3>${h.esc(title(e))}</h3>
          <div class="bu-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span><i>${h.esc(h.date(e.start).split(',')[0])}</i>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, ''))}</span>
          </div>
          <p class="bu-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="bu-event__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
          <div class="bu-event__btns">
            ${e.maps ? `<a class="bu-btn bu-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="bu-btn bu-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label, col) => `<div style="--c:${col}"><span data-cd="${k}">00</span><small>${label}</small></div>`;

      return `
<!-- Sampul: langit siang. Awan & burung kertas, balon kecil di kejauhan, balon utama membawa spanduk nama si kecil. -->
<section class="bu-cover" id="cover">
  <div class="bu-sky" aria-hidden="true">
    <span class="bu-sun"></span>
    ${CLOUD('bu-cloud--1')}${CLOUD('bu-cloud--2')}${CLOUD('bu-cloud--3')}${CLOUD('bu-cloud--4')}
    ${BALLOON('bu-mini bu-mini--l', ...MUST)}${BALLOON('bu-mini bu-mini--r', ...CORAL)}
    ${BIRD('bu-bird--1')}${BIRD('bu-bird--2')}
  </div>
  <div class="bu-c-top">
    <small>Undangan Tasyakuran</small>
    <h1>Aqiqah</h1>
  </div>
  <div class="bu-hero">
    ${babyPhoto ? `<div class="bu-hero__photo">${h.img(babyPhoto, 'Foto ' + childName)}</div>` : ''}
    ${BALLOON('bu-hero__balloon', ...BLUE)}
    <div class="bu-banner"><span class="bu-banner__pre">${role === 'Buah hati' ? 'Si Kecil' : role + ' kami'}</span><b>${nw(childName)}</b></div>
  </div>
  <div class="bu-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="bu-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="bu-c-actions">
    <button type="button" class="bu-btn bu-btn--solid" data-open>${I.up}<span>Buka Undangan</span></button>
  </div>
  <div class="bu-c-bank" aria-hidden="true"></div>
</section>

<main id="main">
  <!-- 1. Salam + kabar kelahiran -->
  <section class="bu-sec bu-born" data-shot="couple">
    ${CLOUD('bu-deco bu-deco--a')}${BIRD('bu-deco bu-deco--bird')}
    <p class="bu-bism" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    ${head('', 'Assalamu’alaikum Wr. Wb.', 'Telah Lahir Buah Hati Kami')}
    <p class="bu-lead" data-reveal>Dengan penuh rasa syukur kepada Allah SWT, kami mengabarkan kelahiran ${role === 'Buah hati' ? 'buah hati' : role.toLowerCase()} kami dan mengundang Bapak/Ibu/Saudara/i untuk hadir di tasyakuran aqiqahnya.</p>
    <article class="bu-baby" data-reveal>
      <div class="bu-baby__pic">
        ${babyPhoto ? h.img(babyPhoto, 'Foto ' + childName) : `<div class="bu-baby__art">${CLOUD('bu-baby__cloud')}${BALLOON('', ...BLUE, ini)}</div>`}
      </div>
      <h3>${nw(childName)}</h3>
      ${c.nick && c.nick !== childName ? `<p class="bu-baby__nick">Panggilan: <b>${h.esc(c.nick)}</b></p>` : ''}
      <ul class="bu-baby__facts">
        ${bornDate ? `<li><small>Lahir</small><span>${h.esc(bornDate)}</span></li>` : ''}
        ${bornHasTime && h.parseDate(c.born) ? `<li><small>Waktu</small><span>Pukul ${h.esc(t(c.born))} ${h.esc(d.tz || 'WIB')}</span></li>` : ''}
        ${c.info ? `<li><small>Keterangan</small><span>${h.esc(c.info)}</span></li>` : ''}
      </ul>
      ${c.meaning ? `<div class="bu-meaning"><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></div>` : ''}
    </article>
  </section>

  ${g.name || b.name || d.couplephoto ? `
  <!-- 2. Orang tua -->
  <section class="bu-sec bu-parents">
    ${CLOUD('bu-deco bu-deco--b')}
    ${head('', role === 'Buah hati' ? 'Buah Hati dari' : role + ' dari', 'Ayah &amp; Ibu')}
    ${d.couplephoto && d.couplephoto !== babyPhoto ? `<div class="bu-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="bu-parent-list">${parent(g, 'Ayah', '#7cbbe8')}${parent(b, 'Ibu', '#f08470')}</div>
    <p class="bu-note" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i adalah hadiah terindah bagi ${h.esc(childNick)}.</p>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa untuk si kecil -->
  <section class="bu-sec bu-pray">
    ${head('', 'Doa untuk Si Kecil', 'Semoga Menjadi Penyejuk Hati')}
    <figure class="bu-quote" data-reveal>
      ${BALLOON('bu-quote__b', ...MUST)}
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="bu-sec bu-events">
    ${CLOUD('bu-deco bu-deco--c')}
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="bu-count" data-shot="countdown" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari', '#7cbbe8')}${cell('h', 'Jam', '#f2b63c')}${cell('m', 'Menit', '#f08470')}${cell('s', 'Detik', '#8fd0c4')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="bu-sec bu-menu">
    ${head('', 'Jamuan', 'Hidangan Aqiqah')}
    <article class="bu-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li><span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama, berbagi kebahagiaan atas kelahiran ${h.esc(childNick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="bu-sec bu-storysec">
    ${head('story', 'Perjalanan', 'Cerita Si Kecil')}
    <ol class="bu-story">${d.story.map((s, i) => `
      <li data-reveal><span class="bu-story__n" style="--c:${['#7cbbe8', '#f2b63c', '#f08470'][i % 3]}">${i + 1}</span><div>${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="bu-sec">
    ${head('gallery', 'Galeri', 'Potret Si Kecil')}
    <div class="bu-gallery">${d.gallery.map((u, i) => `
      <button class="bu-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="bu-sec bu-rsvpsec" id="bu-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="bu-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="bu-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(childNick)}"></textarea></label>
      <button type="submit" class="bu-btn bu-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="bu-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk ${h.esc(childNick)}.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="bu-sec bu-giftsec">
    ${head('gift', 'Amplop Digital', 'Kado untuk Si Kecil')}
    <p class="bu-lead" data-reveal>Doa Bapak/Ibu/Saudara/i sudah sangat berarti. Bila ingin mengirim tanda kasih untuk ${h.esc(childNick)}, dapat melalui:</p>
    ${d.gifts.map((x) => `
      <article class="bu-gift" data-reveal>
        <span class="bu-gift__ic">${I.gift}</span>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b>${x.name ? `<span>a.n. ${h.esc(x.name)}</span>` : ''}</div>
        <button type="button" class="bu-btn bu-btn--line bu-btn--sm" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `<article class="bu-gift" data-reveal><span class="bu-gift__ic">${I.pin}</span><div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div><button type="button" class="bu-btn bu-btn--line bu-btn--sm" data-copy="${h.esc(d.giftAddress)}">Salin</button></article>` : ''}
  </section>` : ''}

  <section class="bu-sec bu-wishsec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="bu-wishes" data-wishes></div>
  </section>

  <footer class="bu-footer">
    <div class="bu-footer__art" aria-hidden="true">${BALLOON('bu-fb bu-fb--1', ...MUST)}${BALLOON('bu-fb bu-fb--2', ...BLUE)}${BALLOON('bu-fb bu-fb--3', ...CORAL)}${CLOUD('bu-fc bu-fc--1')}${CLOUD('bu-fc bu-fc--2')}</div>
    <p class="bu-closing" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu untuk ${h.esc(childNick)}.</p>
    <p class="bu-salam">Wassalamu’alaikum Wr. Wb.</p>
    <small>Kami yang berbahagia</small>
    ${parentsShort ? `<p class="bu-footer__host">${parents || parentsShort}</p>` : `<p class="bu-footer__host">Keluarga ${h.esc(childNick)}</p>`}
    <p class="bu-footer__fam">beserta keluarga besar</p>
    ${d.photoCredit ? `<small class="bu-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="bu-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="bu-lightbox" hidden><button class="bu-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="bu-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="bu-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bu-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // balon utama naik menjauh membawa spanduk nama, awan menyingkir ke samping, langit terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-clearing'), 1100);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1900);
      });
    },
  };
})();
