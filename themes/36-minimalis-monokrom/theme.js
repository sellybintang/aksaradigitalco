/* Tema 36 — Minimalis Monokrom (Pernikahan bergaya katalog galeri / majalah mode hitam-putih)
 * Kertas putih tulang & hitam pekat, garis rambut tipis, kisi Swiss, angka tanggal raksasa (18.09.27),
 * kontras huruf isi vs huruf garis (outline), pita teks berjalan, foto hitam-putih (berwarna saat diperbesar).
 * Sampul: panel hitam tersapu ke atas → baris teks naik dari balik "masker" → foto tersingkap → nama mempelai.
 * "Buka Undangan": baris teks naik keluar, panel hitam menutup dari bawah membawa monogram, lalu halaman isi.
 * Tanpa foto → blok hitam berkisi dengan inisial bergaris (tipografis).
 */
(function () {
  const svg = (p, vb = '0 0 24 24', cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    arrow: svg('<path d="M4 12h15M13 6l6 6-6 6"/>'),
    ig: svg('<rect x="3.5" y="3.5" width="17" height="17" rx="4.5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".6"/>'),
    copy: svg('<rect x="8" y="8" width="12" height="12"/><path d="M16 8V4H4v12h4"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const pad = (n) => String(n).padStart(2, '0');
  const timeOf = (h, s) => h.time(s).replace(':', '.');
  // nomor rekening angka saja → dikelompokkan 4-4 agar mudah dibaca (yang disalin tetap nomor asli)
  const groupNo = (s) => (/^\d{8,}$/.test(String(s).replace(/\s/g, '')) ? String(s).replace(/\s/g, '').replace(/(\d{4})(?=\d)/g, '$1 ') : s);

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {}, eN = d.events[d.events.length - 1] || {};
      const np = d.noPhoto;
      const pic = (u) => (np ? '' : u);
      const dt0 = h.parseDate(e0.start);
      const num = dt0 ? `${pad(dt0.getDate())}.${pad(dt0.getMonth() + 1)}.${String(dt0.getFullYear()).slice(-2)}` : '';
      const dateLong = e0.start ? h.date(e0.start) : '';
      const city = (eN.address || e0.address || '').split(',').pop().trim();
      const gN = h.esc(g.nick), bN = h.esc(b.nick);
      const ini = h.initials(g.nick, b.nick);
      const len = Math.max(6, String(g.nick || '').length, String(b.nick || '').length);

      // kepala bagian bergaya kisi Swiss: nomor · keterangan · tanggal, garis rambut, judul isi + judul bergaris
      let n = 0;
      const head = (shot, kicker, a, o) => `
        <header class="mm-head"${shot ? ` data-shot="${shot}"` : ''}>
          <p class="mm-head__meta"><span>${pad(++n)}</span><span>${kicker}</span><span>${num}</span></p>
          <h2><span>${a}</span> <span class="mm-o">${o}</span></h2>
        </header>`;
      // blok tanpa foto: hitam berkisi + inisial bergaris
      const ph = (text, cls = '') => `<div class="mm-ph ${cls}" role="img" aria-label="${h.esc(text)}"><span>${h.esc(text)}</span></div>`;
      const ticker = (cls = '') => {
        const bits = [`${gN} &amp; ${bN}`, h.esc(dateLong), city ? h.esc(city) : '', 'Simpan Tanggalnya'].filter(Boolean);
        const run = bits.map((t) => `<span>${t}</span><i aria-hidden="true">/</i>`).join('');
        return `<div class="mm-ticker ${cls}" aria-hidden="true"><div class="mm-ticker__track"><div>${run}</div><div>${run}</div></div></div>`;
      };

      const person = (p, role, child, k) => p.name ? `
        <article class="mm-person${k === 2 ? ' mm-person--rev' : ''}" data-reveal>
          <div class="mm-person__pic">${pic(p.photo) ? h.img(p.photo, p.name) : ph((p.nick || p.name).trim()[0] || '')}<small>${pad(k)}</small></div>
          <div class="mm-person__txt">
            <small>${role}</small>
            <h3>${h.esc(p.name)}</h3>
            ${p.parents ? `<p>${child} dari<br><b>${h.esc(p.parents)}</b></p>` : ''}
            ${p.ig ? `<a class="mm-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">${I.ig}<span>@${h.esc(p.ig)}</span></a>` : ''}
          </div>
        </article>` : '';

      const event = (e) => {
        const dt = h.parseDate(e.start);
        const day = dt ? new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(dt) : '';
        return `
        <article class="mm-event" data-reveal>
          <div class="mm-event__time"><b>${h.esc(timeOf(h, e.start))}</b><small>${h.esc(e.tz || 'WIB')}</small></div>
          <div class="mm-event__body">
            <h3>${h.esc(e.title)}</h3>
            <p class="mm-event__when">${h.esc(day)} · ${h.esc(timeOf(h, e.start))}${e.end ? '–' + h.esc(timeOf(h, e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <p class="mm-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</p>
            <div class="mm-event__btns">
              ${e.maps ? `<a class="mm-btn mm-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Petunjuk Arah</span></a>` : ''}
              <a class="mm-btn mm-btn--line" href="${h.esc(h.calendarUrl(e, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gallery = (np ? [] : d.gallery).slice(0, 9);
      const heroPic = pic(d.couplephoto || d.cover);
      const coverPic = pic(d.cover || d.couplephoto);
      const dayName = dt0 ? new Intl.DateTimeFormat('id-ID', { weekday: 'long' }).format(dt0) : '';
      const mon = dt0 ? new Intl.DateTimeFormat('id-ID', { month: 'long', year: 'numeric' }).format(dt0) : '';
      const line = (inner, cls = '') => `<span class="mm-line ${cls}"><span>${inner}</span></span>`;

      return `
<!-- Sampul: panel hitam tersapu, baris teks naik dari masker, foto tersingkap -->
<section class="mm-cover" id="cover" style="--len:${len}">
  <div class="mm-cover__bar">
    ${line('Nº 01')}${line('Undangan Pernikahan', 'mm-cover__kind')}${line(h.esc(num) || '&nbsp;')}
  </div>
  ${ticker('mm-cover__ticker')}
  <div class="mm-cover__stage">
    ${dt0 ? `<p class="mm-cover__num" aria-hidden="true">${line(pad(dt0.getDate()))}${line(pad(dt0.getMonth() + 1))}${line(String(dt0.getFullYear()).slice(-2))}</p>` : ''}
    <figure class="mm-cover__photo">${coverPic ? h.img(coverPic, `${g.nick} & ${b.nick}`) : ph(num || ini, 'mm-ph--num')}</figure>
    <h1 class="mm-cover__names">
      ${line(gN)}
      ${line('<i>&amp;</i>', 'mm-line--amp')}
      ${line(`<span class="mm-o">${bN}</span>`)}
    </h1>
  </div>
  ${dateLong ? `<p class="mm-cover__date">${line(h.esc(dayName))}<i></i>${line(h.esc(dt0 ? `${dt0.getDate()} ${mon}` : ''))}</p>` : ''}
  <div class="mm-cover__guest">
    <small>Kepada Yth. Bapak/Ibu/Saudara/i</small>
    <b>${h.esc(h.guest || 'Tamu Undangan')}</b>
  </div>
  <button type="button" class="mm-btn mm-btn--solid mm-cover__open" data-open><span>Buka Undangan</span>${I.arrow}</button>
  <p class="mm-cover__note">Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
  <div class="mm-wipe" aria-hidden="true"><b>${h.esc(ini[0] || '')}<i>&amp;</i>${h.esc(ini[1] || '')}</b><small>${h.esc(num)}</small></div>
</section>

<main id="main" style="--len:${len}">
  <!-- Pembuka: sampul majalah -->
  <section class="mm-sec mm-hero" data-shot="hero">
    <p class="mm-hero__mast"><span>Edisi Pernikahan</span><span>${h.esc(city || 'Indonesia')}</span></p>
    <figure class="mm-hero__photo" data-reveal>
      ${heroPic ? h.img(heroPic, `${g.nick} & ${b.nick}`) : ph(ini, 'mm-ph--ini')}
      ${num ? `<figcaption class="mm-hero__num">${h.esc(num)}</figcaption>` : ''}
      <span class="mm-hero__side">${gN} &amp; ${bN}${dt0 ? ` — ${dt0.getFullYear()}` : ''}</span>
    </figure>
    <h2 class="mm-hero__names" data-reveal><span>${gN}</span><i>&amp;</i><span class="mm-o">${bN}</span></h2>
    ${dateLong ? `<p class="mm-hero__date" data-reveal>${h.esc(dateLong)}${city ? ` · ${h.esc(city)}` : ''}</p>` : ''}
  </section>

  ${d.quote ? `
  <section class="mm-sec mm-quote mm-dark">
    <span class="mm-quote__mark" aria-hidden="true">“</span>
    <figure data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>
      ${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- Mempelai -->
  <section class="mm-sec mm-couple">
    ${head('couple', 'Mempelai', 'Kedua', 'Mempelai')}
    <p class="mm-lead" data-reveal><b>Bismillahirrahmanirrahim.</b> Dengan memohon rahmat dan ridha Allah Subhanahu wa Ta'ala, kami bermaksud menyelenggarakan pernikahan putra-putri kami:</p>
    <div class="mm-people">
      ${person(g, 'Mempelai Pria', 'Putra', 1)}
      ${g.name && b.name ? '<p class="mm-amp" aria-hidden="true"><i>&amp;</i></p>' : ''}
      ${person(b, 'Mempelai Wanita', 'Putri', 2)}
    </div>
  </section>

  ${d.events.length ? `
  <!-- Acara -->
  <section class="mm-sec mm-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian', 'Acara')}
    ${num ? `<div class="mm-bigdate" data-reveal><b>${h.esc(num)}</b><span>${h.esc(dayName)}<br>${h.esc(mon)}</span></div>` : ''}
    <div class="mm-events__list">${d.events.map(event).join('')}</div>
  </section>

  <!-- Hitung mundur -->
  <section class="mm-sec mm-countsec mm-dark">
    <header class="mm-head" data-shot="countdown">
      <p class="mm-head__meta"><span>${pad(++n)}</span><span>Hitung Mundur</span><span>${h.esc(num)}</span></p>
      <h2><span>Menuju Hari</span> <span class="mm-o">Bahagia</span></h2>
    </header>
    <div class="mm-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
    <p class="mm-countsec__note" data-reveal>Setiap detik membawa kami lebih dekat pada hari yang kami nantikan.</p>
    <a class="mm-btn mm-btn--invert" href="${h.esc(h.calendarUrl(e0, d))}" target="_blank" rel="noopener" data-reveal>${I.cal}<span>Simpan ke Kalender</span></a>
    ${ticker('mm-countsec__ticker')}
  </section>` : ''}

  ${d.story.length ? `
  <!-- Kisah -->
  <section class="mm-sec mm-storysec">
    ${head('story', 'Perjalanan', 'Kisah', 'Kami')}
    <ol class="mm-story">${d.story.map((s) => `
      <li data-reveal><b class="mm-story__yr${String(s.date || '').length > 4 ? ' is-long' : ''}">${h.esc(s.date || '·')}</b><div><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${gallery.length ? `
  <!-- Galeri -->
  <section class="mm-sec mm-gallerysec">
    ${head('gallery', 'Momen', 'Galeri', 'Kami')}
    <div class="mm-gallery mm-gallery--${gallery.length > 6 ? 'grid' : gallery.length}">${gallery.map((u, i) => `
      <button type="button" class="mm-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}<small>${pad(i + 1)}</small></button>`).join('')}
    </div>
    <p class="mm-gallery__hint">Ketuk foto untuk melihat versi berwarna</p>
  </section>` : ''}

  <!-- RSVP -->
  <section class="mm-sec mm-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi', 'Kehadiran')}
    <form class="mm-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama Anda"></label>
      <fieldset class="mm-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Titipkan doa terbaik untuk kami"></textarea></label>
      <button type="submit" class="mm-btn mm-btn--solid"><span>Kirim Konfirmasi</span>${I.arrow}</button>
      <p class="mm-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi &amp; doa Anda telah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <!-- Amplop digital -->
  <section class="mm-sec mm-giftsec">
    ${head('gift', 'Tanda Kasih', 'Amplop', 'Digital')}
    <p class="mm-lead" data-reveal>Doa restu Anda adalah karunia terindah bagi kami. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    <div class="mm-gifts">
      ${d.gifts.map((x, i) => `
      <article class="mm-gift${i % 2 ? '' : ' mm-gift--ink'}" data-reveal>
        <div class="mm-gift__top"><b>${h.esc(x.bank)}</b><small>${pad(i + 1)}</small></div>
        <p class="mm-gift__no">${h.esc(groupNo(x.number))}</p>
        <div class="mm-gift__foot"><span>a.n. ${h.esc(x.name)}</span><button type="button" class="mm-btn mm-btn--mini" data-copy="${h.esc(x.number)}" data-copied="Tersalin">Salin</button></div>
      </article>`).join('')}
      ${d.giftAddress ? `
      <article class="mm-gift mm-gift--addr" data-reveal>
        <div class="mm-gift__top"><b>${I.gift}Kirim Kado</b></div>
        <p class="mm-gift__addr">${h.esc(d.giftAddress)}</p>
        <div class="mm-gift__foot"><span></span><button type="button" class="mm-btn mm-btn--mini" data-copy="${h.esc(d.giftAddress)}" data-copied="Tersalin">Salin Alamat</button></div>
      </article>` : ''}
    </div>
  </section>` : ''}

  <!-- Ucapan -->
  <section class="mm-sec mm-wishsec">
    ${head('wishes', 'Buku Tamu', 'Ucapan', '&amp; Doa')}
    <div class="mm-wishes" data-wishes></div>
  </section>

  <footer class="mm-footer mm-dark">
    <h2 class="mm-footer__thanks"><span>Terima</span><span class="mm-o">Kasih</span></h2>
    <p class="mm-closing" data-reveal>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
    <div class="mm-footer__sign">
      <small>Kami yang berbahagia</small>
      <p class="mm-footer__names">${gN} <i>&amp;</i> ${bN}</p>
      ${num ? `<p class="mm-footer__num">${h.esc(num)}</p>` : ''}
    </div>
    ${ticker('mm-footer__ticker')}
    <div class="mm-footer__fine">
      ${d.photoCredit && !np ? `<small>Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small>Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
  </footer>
</main>

<div class="mm-lightbox" hidden><button type="button" class="mm-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button type="button" class="mm-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="mm-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.mm-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.removeAttribute('src'); };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // baris teks naik keluar, panel hitam menutup dari bawah membawa monogram, lalu halaman isi
      const cover = root.querySelector('#cover');
      const slide = () => document.body.classList.contains('u-slide');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { if (!slide()) cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => { if (!slide()) cover.classList.add('is-gone'); ok(); }, 1050);
      });
    },
  };
})();
