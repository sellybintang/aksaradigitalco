/* Tema 37 — Bulan Bintang (Aqiqah / Tasyakuran Kelahiran)
 * Langit malam yang tenang: biru nila pekat, emas lembut & lavender pucat. Bulan sabit berbentuk ayunan
 * (ayunan bulan sabit) tempat si kecil tidur berselimut, digantung pada bintang; bintang berkelip & awan lembut.
 * Sampul: ayunan bulan berayun pelan. "Buka Undangan": ayunan berayun, bintang menyala satu per satu,
 * awan tersibak ke kiri-kanan, lalu kamera naik ke langit menuju halaman pertama.
 *
 * Kolom Sheets (sama seperti undangan lain, ditambah data anak):
 *   anak_nama · anak_panggilan · anak_lahir ("2027-01-10 04:30", jam boleh kosong) · anak_keterangan · anak_arti · anak_foto
 *   pria_* = Ayah · wanita_* = Ibu (boleh kosong) · foto_sampul = foto si kecil (opsional, kosong → ilustrasi)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Tasyakuran Aqiqah")
 *   resepsi_* = acara kedua (bawaan "Ramah Tamah") · kutipan = doa untuk si kecil · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    moon: svg('<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'),
    star: svg('<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  // bintang lima sudut berujung bulat (pusat 0,0, jari-jari 10)
  const STAR_D = 'M0-10L2.47-3.4 9.51-3.09 3.99 1.3 5.88 8.09 0 4.2-5.88 8.09-3.99 1.3-9.51-3.09-2.47-3.4z';
  const star = (x, y, s, cls = '') => `<path class="bb-st ${cls}" d="${STAR_D}" transform="translate(${x} ${y}) scale(${s})"/>`;
  const CLOUD = (cls) => `<svg class="bb-cloud ${cls}" viewBox="0 0 120 60" aria-hidden="true"><defs><linearGradient id="${cls}-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddd7f7"/><stop offset="1" stop-color="#7d74c0"/></linearGradient></defs><g fill="url(#${cls}-g)"><circle cx="32" cy="36" r="17"/><circle cx="60" cy="27" r="23"/><circle cx="89" cy="36" r="16"/><rect x="14" y="34" width="92" height="22" rx="11"/></g></svg>`;

  // Ayunan bulan sabit: bintang gantung di atas, tali ke kedua ujung bulan, si kecil berselimut di dalamnya,
  // tiga bintang kecil menjuntai di bawah. Grup .bb-swing berayun dari titik gantung (130,16).
  const CRADLE = (id) => `<svg class="bb-cradle" viewBox="0 0 260 236" aria-hidden="true">
    <defs>
      <linearGradient id="${id}-moon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe7b0"/><stop offset="1" stop-color="#d9a955"/></linearGradient>
      <linearGradient id="${id}-wrap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e9e3fb"/><stop offset="1" stop-color="#b9b0e6"/></linearGradient>
      <radialGradient id="${id}-glow"><stop offset="0" stop-color="#9d93e0" stop-opacity=".42"/><stop offset=".55" stop-color="#6f66c0" stop-opacity=".16"/><stop offset="1" stop-color="#6f66c0" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse class="bb-cradle__glow" cx="130" cy="130" rx="122" ry="86" fill="url(#${id}-glow)"/>
    <g class="bb-swing">
      <path class="bb-rope" d="M130 24L42 100M130 24l88 76"/>
      ${star(130, 16, 1.05, 'bb-st--hang')}
      <path class="bb-rope bb-rope--thin" d="M78 160v26M130 170v40M182 160v28"/>
      ${star(78, 192, .62, 'bb-st--d1')}${star(130, 216, .72, 'bb-st--d2')}${star(182, 194, .58, 'bb-st--d3')}
      <ellipse cx="150" cy="128" rx="44" ry="13" fill="url(#${id}-wrap)"/>
      <path class="bb-wrap-line" d="M118 122q32 8 70-2"/>
      ${star(158, 126, .42, 'bb-st--tiny')}
      <circle class="bb-face" cx="102" cy="124" r="14"/>
      <path class="bb-cap" d="M87.4 122a14.6 14.6 0 0 1 29.2 0c-8-3.4-21.2-3.4-29.2 0z"/>
      <circle class="bb-pom" cx="102" cy="106" r="3.2"/>
      <path class="bb-eye" d="M94 126q3 3 6 0M104.5 126q3 3 6 0"/>
      <circle class="bb-cheek" cx="95.5" cy="131" r="2.4"/><circle class="bb-cheek" cx="110" cy="131" r="2.4"/>
      <path class="bb-moon" fill="url(#${id}-moon)" d="M38 100C50 196 210 196 222 100 198 162 62 162 38 100z"/>
      <circle class="bb-crater" cx="100" cy="157" r="3"/><circle class="bb-crater" cx="160" cy="160" r="2.4"/><circle class="bb-crater" cx="131" cy="164" r="1.6"/>
    </g>
  </svg>`;

  // bintang-bintang langit di sampul (posisi %, ukuran px, urutan menyala)
  const SKY = [[8, 9, 14], [22, 4, 9], [84, 7, 13], [93, 19, 8], [70, 15, 7], [5, 34, 9], [94, 40, 11], [14, 56, 7], [88, 62, 8], [36, 12, 6], [58, 5, 8], [76, 30, 6]];

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Tasyakuran Aqiqah' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const kind = /putri/i.test(c.info) ? 'putri' : /putra/i.test(c.info) ? 'putra' : '';
      const ofLabel = kind === 'putri' ? 'Putri dari' : kind === 'putra' ? 'Putra dari' : 'Buah Hati dari';
      const ours = kind ? `${kind} kami` : 'buah hati kami';
      const bornHasTime = /\d{1,2}[:.]\d{2}/.test(c.born);
      const bornDate = h.date(c.born);
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="bb-head"><small${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `
        <article class="bb-parent" data-reveal>
          ${p.photo ? `<div class="bb-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="bb-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="bb-event" data-reveal>
          <span class="bb-event__icon" aria-hidden="true">${I.moon}</span>
          <h3>${h.esc(title(e))}</h3>
          <div class="bb-event__date">
            <b>${dt ? dt.getDate() : ''}</b>
            <span>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
          </div>
          <p class="bb-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="bb-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="bb-event__btns">
            ${e.maps ? `<a class="bb-btn bb-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
            <a class="bb-btn bb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="bb-gift" data-reveal>
          <div><small>${label}</small><b>${main}</b>${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="bb-btn bb-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: langit malam, ayunan bulan sabit, nama si kecil menggantung di bawahnya -->
<section class="bb-cover" id="cover">
  <div class="bb-sky" aria-hidden="true">${SKY.map(([x, y, s], i) => `<i class="bb-twinkle" style="--x:${x}%;--y:${y}%;--s:${s}px;--i:${i}">${I.star}</i>`).join('')}</div>
  <div class="bb-c-top">
    <small>Undangan Tasyakuran</small>
    <p class="bb-c-title">Aqiqah</p>
  </div>
  <div class="bb-scene">
    ${d.cover ? `<div class="bb-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${CRADLE('bbc')}
    ${CLOUD('bb-cloud--l')}${CLOUD('bb-cloud--r')}
  </div>
  <div class="bb-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="bb-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="bb-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="bb-c-actions">
    <button type="button" class="bb-btn bb-btn--solid" data-open>${I.star}<span>Buka Undangan</span></button>
  </div>
</section>

<main id="main">
  <!-- 1. Salam pembuka + kabar kelahiran -->
  <section class="bb-sec bb-born" data-shot="couple">
    <p class="bb-bismillah" lang="ar" dir="rtl" data-reveal>بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ</p>
    <p class="bb-salam" data-reveal>Assalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <p class="bb-lead" data-reveal>Dengan memohon rahmat dan ridha Allah SWT, dengan penuh rasa syukur kami mengabarkan telah lahir ${ours}:</p>
    <article class="bb-baby" data-reveal>
      <small class="bb-baby__tag">Telah Lahir</small>
      <div class="bb-baby__art">${c.photo ? `<div class="bb-baby__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : CRADLE('bbb')}</div>
      <h3 class="bb-baby__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="bb-baby__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${bornDate ? `<p class="bb-baby__born">${I.moon}<span>${h.esc(bornDate)}${bornHasTime ? `<br>Pukul ${h.esc(t(c.born))} ${h.esc(d.tz || 'WIB')}` : ''}</span></p>` : ''}
      ${c.info ? `<p class="bb-baby__info">${h.esc(c.info)}</p>` : ''}
    </article>
    ${c.meaning ? `<figure class="bb-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${parents.length ? `
  <!-- 2. Orang tua -->
  <section class="bb-sec bb-family">
    ${head('', ofLabel, 'Ayah &amp; Bunda')}
    ${d.couplephoto && d.couplephoto !== d.cover ? `<div class="bb-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="bb-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
    <p class="bb-lead bb-lead--after" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i akan menjadi kebahagiaan bagi kami dan keberkahan bagi ${h.esc(nick)}.</p>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Doa untuk si kecil -->
  <section class="bb-sec bb-pray">
    ${head('', 'Doa untuk Si Kecil', 'Semoga Menjadi Penyejuk Hati')}
    <figure class="bb-quote" data-reveal>
      <span class="bb-quote__moon" aria-hidden="true">${I.moon}</span>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="bb-sec bb-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="bb-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="bb-sec bb-menu">
    ${head('', 'Jamuan', 'Hidangan Aqiqah')}
    <article class="bb-dishes" data-reveal>
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Mari bersantap bersama, berbagi syukur atas kelahiran ${h.esc(nick)}.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="bb-sec">
    ${head('story', 'Perjalanan Kecil', 'Kisah Menantimu')}
    <ol class="bb-story">${d.story.map((s) => `
      <li data-reveal><span class="bb-story__dot" aria-hidden="true">${I.star}</span><div><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="bb-sec">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="bb-gallery">${d.gallery.map((u, i) => `
      <button class="bb-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="bb-sec" id="bb-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="bb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="bb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tuliskan doa untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="bb-btn bb-btn--solid">${I.send}<span>Kirim</span></button>
      <p class="bb-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya untuk si kecil.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="bb-sec bb-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="bb-lead" data-reveal>Doa tulus Anda adalah hadiah terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="bb-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="bb-sec bb-wishes-sec">
    ${head('wishes', 'Doa Tamu', 'Doa &amp; Ucapan')}
    <div class="bb-wishes" data-wishes></div>
  </section>

  <footer class="bb-footer">
    <div class="bb-footer__art">${CRADLE('bbf')}</div>
    <p class="bb-closing" data-reveal>Merupakan kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan mendoakan ${h.esc(nick)}.</p>
    <p class="bb-salam bb-salam--end">Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
    <small>Kami yang berbahagia</small>
    ${parents.length ? `<p class="bb-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="bb-footer__nick">beserta Ananda ${h.esc(nick)}</p>
    ${d.photoCredit ? `<small class="bb-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="bb-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="bb-lightbox" hidden><button class="bb-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="bb-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="bb-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bb-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // ayunan berayun → bintang menyala satu per satu & awan tersibak → kamera naik ke langit
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 1500);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2400);
      });
    },
  };
})();
