/* Tema 25 — Rumah Baru (Syukuran Rumah Baru)
 * Hangat & homey: krem, terakota, hijau sage, cokelat kayu. Sampul berupa ilustrasi depan rumah;
 * "Buka Pintu" membuka pintu rumah lalu kamera masuk ke dalam rumah.
 *
 * Kolom Sheets yang sama dengan undangan pernikahan, dengan arti:
 *   pria_*   = Bapak (kepala keluarga)        wanita_* = Ibu (boleh kosong)
 *   foto_sampul = foto rumah                  foto_berdua = foto keluarga
 *   akad_*   = acara utama (judul bawaan "Syukuran Rumah Baru")
 *   resepsi_* = acara kedua, opsional (judul bawaan "Ramah Tamah")
 *   cerita   = cerita rumah (tahun|judul|isi)  galeri = foto sudut rumah
 */
(function () {
  const NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/></svg>';
  const KEY = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="8" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 12h9M18 12v3M21 12v2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';
  const pad = (n) => String(n).padStart(2, '0');

  // ilustrasi depan rumah (dipakai di sampul, pembuka bila tanpa foto, dan penutup)
  const house = (cls) => `
  <svg class="rb-house ${cls || ''}" viewBox="0 0 320 250" aria-hidden="true">
    <ellipse class="rb-house__shadow" cx="160" cy="238" rx="150" ry="9"/>
    <rect class="rb-house__chimney" x="214" y="42" width="20" height="40" rx="2"/>
    <path class="rb-house__roof" d="M40 118 L160 34 L280 118 Z"/>
    <path class="rb-house__roofline" d="M28 122 L160 28 L292 122" />
    <rect class="rb-house__wall" x="58" y="114" width="204" height="122" rx="3"/>
    <g class="rb-house__win"><rect x="78" y="138" width="44" height="40" rx="3"/><path d="M100 138v40M78 158h44"/></g>
    <g class="rb-house__win"><rect x="198" y="138" width="44" height="40" rx="3"/><path d="M220 138v40M198 158h44"/></g>
    <circle class="rb-house__round" cx="160" cy="84" r="11"/>
    <rect class="rb-house__inside" x="138" y="160" width="44" height="76" rx="22" ry="22"/>
    <rect class="rb-house__door" x="138" y="160" width="44" height="76" rx="3"/>
    <circle class="rb-house__knob" cx="174" cy="200" r="2.6"/>
    <rect class="rb-house__step" x="128" y="234" width="64" height="6" rx="2"/>
    <g class="rb-house__plant"><path d="M44 236c-6-14 2-26 10-30-2 10 2 18 6 30M60 236c2-14 12-22 20-22-6 8-8 14-10 22"/></g>
    <g class="rb-house__plant"><path d="M262 236c-4-12 4-24 12-26-2 10 0 18 4 26M276 236c4-12 14-18 22-16-8 6-10 10-12 16"/></g>
  </svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const dt = h.parseDate(e0.start);
      const stamp = dt ? `${pad(dt.getDate())} · ${pad(dt.getMonth() + 1)} · ${dt.getFullYear()}` : '';
      const guest = h.guest || 'Bapak/Ibu/Saudara/i';
      const names = [g.nick, b.nick].filter(Boolean).map(h.esc).join(' <span>&amp;</span> ');
      const family = `Keluarga ${names}`;
      // judul acara bawaan mesin masih bernuansa pernikahan → ganti ke istilah syukuran
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const cover = d.cover || d.couplephoto;

      const host = (p, role) => p.name ? `
        <article class="rb-host" data-reveal>
          ${p.photo ? `<div class="rb-host__photo">${h.img(p.photo, p.name)}</div>` : ''}
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e) => `
        <article class="rb-event" data-reveal>
          <span class="rb-event__icon">${KEY}</span>
          <h3>${h.esc(title(e))}</h3>
          <p class="rb-event__date">${h.esc(h.date(e.start))}</p>
          <p class="rb-event__time">Pukul ${h.esc(h.time(e.start))}${e.end ? ' – ' + h.esc(h.time(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <p class="rb-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<br>${h.esc(e.address)}` : ''}</p>
          <div class="rb-event__btns">
            ${e.maps ? `<a class="rb-btn rb-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">Lihat Peta</a>` : ''}
            <a class="rb-btn rb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">Simpan Tanggal</a>
          </div>
        </article>`;

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const sectionTitle = (shot, label, text) => `<h2 class="rb-title"${shot ? ` data-shot="${shot}"` : ''}><small>${label}</small>${text}</h2>`;

      return `
<section class="rb-cover" id="cover">
  <div class="rb-cover__sky" aria-hidden="true"><i class="rb-sun"></i><i class="rb-cloud rb-cloud--1"></i><i class="rb-cloud rb-cloud--2"></i></div>
  <div class="rb-cover__text">
    <small>Undangan Syukuran</small>
    <h1>Rumah <em>Baru</em></h1>
    <p class="rb-cover__family">${family}</p>
    ${stamp ? `<p class="rb-cover__date">${h.esc(stamp)}</p>` : ''}
  </div>
  <div class="rb-cover__house">${house('rb-house--cover')}</div>
  <div class="rb-cover__guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(guest)}</b>
  </div>
  <button class="rb-btn rb-btn--solid" data-open>${KEY}<span>Buka Pintu</span></button>
  <p class="rb-cover__note">Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
</section>

<main id="main">
  <section class="rb-hero" data-shot="hero">
    <div class="rb-hero__frame" data-reveal>${cover ? h.img(cover, 'Rumah baru ' + family.replace(/<[^>]+>/g, '')) : house('rb-house--hero')}</div>
    <div class="rb-hero__text" data-reveal>
      <small>Alhamdulillah</small>
      <h1>Rumah Baru Kami</h1>
      <p class="rb-hero__family">${family}</p>
      ${e0.start ? `<p class="rb-hero__date">${h.esc(h.date(e0.start))}</p>` : ''}
    </div>
  </section>

  ${d.quote ? `
  <section class="rb-quote" data-reveal>
    <span class="rb-quote__mark" aria-hidden="true">“</span>
    <p>${h.esc(d.quote)}</p>${d.quoteSource ? `<cite>${h.esc(d.quoteSource)}</cite>` : ''}
  </section>` : ''}

  <section class="rb-sec rb-sec--paper">
    ${sectionTitle('couple', 'Tuan Rumah', 'Dengan Penuh Syukur')}
    <p class="rb-lead" data-reveal>Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan turut mendoakan rumah baru kami.</p>
    ${d.couplephoto && d.couplephoto !== cover ? `<div class="rb-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="rb-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${e0.start ? `
  <section class="rb-sec">
    ${sectionTitle('countdown', 'Menghitung Hari', 'Menuju Hari Syukuran')}
    <div class="rb-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
  </section>` : ''}

  <section class="rb-sec rb-sec--paper">
    ${sectionTitle('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
  </section>

  ${d.story.length ? `
  <section class="rb-sec">
    ${sectionTitle('story', 'Perjalanan', 'Cerita Rumah Kami')}
    <ol class="rb-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="rb-sec rb-sec--paper">
    ${sectionTitle('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="rb-gallery">${d.gallery.map((u, i) => `
      <button class="rb-shot rb-shot--${i % 5}" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="rb-sec">
    ${sectionTitle('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="rb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="rb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Doa &amp; Ucapan<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis doa untuk rumah baru kami"></textarea></label>
      <button type="submit" class="rb-btn rb-btn--solid">Kirim</button>
      <p class="rb-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="rb-sec rb-sec--paper">
    ${sectionTitle('gift', 'Tanda Kasih', 'Amplop Digital')}
    <p class="rb-lead">Kehadiran dan doa Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => `
      <article class="rb-gift" data-reveal>
        <div><small>${h.esc(x.bank)}</small><b>${h.esc(x.number)}</b><span>a.n. ${h.esc(x.name)}</span></div>
        <button class="rb-btn rb-btn--line" data-copy="${h.esc(x.number)}">Salin</button>
      </article>`).join('')}
    ${d.giftAddress ? `<article class="rb-gift" data-reveal><div><small>Kirim Kado</small><span>${h.esc(d.giftAddress)}</span></div><button class="rb-btn rb-btn--line" data-copy="${h.esc(d.giftAddress)}">Salin</button></article>` : ''}
  </section>` : ''}

  <section class="rb-sec">
    ${sectionTitle('wishes', 'Doa &amp; Harapan', 'Doa &amp; Ucapan')}
    <div class="rb-wishes" data-wishes></div>
  </section>

  <footer class="rb-footer">
    ${house('rb-house--footer')}
    <p>Terima kasih atas doa dan kehadiran Anda.</p>
    <h2>${family}</h2>
    ${d.photoCredit ? `<small>Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small>Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="rb-lightbox" hidden><button class="rb-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="rb-music" data-music aria-label="Putar/hentikan musik">${NOTE}</button>`;
    },

    renderWish(w, h) {
      return `<article class="rb-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.rb-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // pintu rumah terbuka (cahaya hangat dari dalam), lalu kamera masuk melewati pintu
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 900);
        // mode slide: mesin yang memudarkan sampul (tetap di posisi masuk pintu); mode gulir: tema yang menyembunyikan
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1750);
      });
    },
  };
})();
