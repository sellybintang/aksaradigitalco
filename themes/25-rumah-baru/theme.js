/* Tema 25 — Rumah Baru (Syukuran Rumah Baru)
 * Elegan & bertradisi: krem lembut, bingkai emas ganda, ornamen bunga garis emas di sudut,
 * judul kaligrafi emas, teks navy, dan ilustrasi cat air rumah Joglo saat golden hour.
 * Buka undangan: kamera perlahan masuk ke rumah Joglo dengan cahaya senja yang hangat.
 *
 * Kolom Sheets sama dengan undangan pernikahan, dengan arti:
 *   pria_*   = Bapak (kepala keluarga)        wanita_* = Ibu (boleh kosong)
 *   foto_sampul = foto rumah                  foto_berdua = foto keluarga
 *   akad_*   = acara utama (judul bawaan "Syukuran Rumah Baru")
 *   resepsi_* = acara kedua, opsional (judul bawaan "Ramah Tamah")
 *   cerita   = cerita rumah (tahun|judul|isi)  galeri = foto sudut rumah
 */
(function () {
  const ART = '/assets/rumah-baru/joglo.webp';
  const NOTE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/></svg>';
  const ENVELOPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="6" width="17" height="12" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.4"/><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>';
  const MAP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7l5-2 6 2 5-2v12l-5 2-6-2-5 2z M9 5v12 M15 7v12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="M12 3.2c1.6 0 2.8 1.2 2.8 2.7 0 2-2.8 4.6-2.8 4.6S9.2 7.9 9.2 5.9c0-1.5 1.2-2.7 2.8-2.7z" fill="currentColor"/></svg>';
  // lentera gantung tradisional dengan cahaya hangat (halaman Doa & Keluarga)
  const LANTERN = `<svg class="rb-lantern" viewBox="0 0 40 120" aria-hidden="true">
    <path class="rb-lantern__cord" d="M20 0v34"/>
    <path class="rb-lantern__cap" d="M12 38h16l-3-5h-10z"/>
    <rect class="rb-lantern__glass" x="11" y="38" width="18" height="34" rx="3"/>
    <path class="rb-lantern__bars" d="M17 38v34M23 38v34"/>
    <path class="rb-lantern__cap" d="M10 72h20l-4 6h-12z"/>
    <circle class="rb-lantern__flame" cx="20" cy="56" r="5"/>
  </svg>`;
  const pad = (n) => String(n).padStart(2, '0');

  // ornamen bunga garis emas untuk sudut bingkai
  const corner = (pos) => `
  <svg class="rb-corner rb-corner--${pos}" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M6 70C14 40 34 18 66 8" /><path d="M10 104C22 90 30 72 30 52" />
    <g class="rb-corner__flower" transform="translate(34 34)"><path d="M0-13c5 4 5 9 0 13-5-4-5-9 0-13zM13 0c-4 5-9 5-13 0 4-5 9-5 13 0zM0 13c-5-4-5-9 0-13 5 4 5 9 0 13zM-13 0c4-5 9-5 13 0-4 5-9 5-13 0z"/><circle r="2.6"/></g>
    <g class="rb-corner__flower rb-corner__flower--s" transform="translate(62 14) scale(.6)"><path d="M0-13c5 4 5 9 0 13-5-4-5-9 0-13zM13 0c-4 5-9 5-13 0 4-5 9-5 13 0zM0 13c-5-4-5-9 0-13 5 4 5 9 0 13zM-13 0c4-5 9-5 13 0-4 5-9 5-13 0z"/><circle r="2.6"/></g>
    <path class="rb-corner__leaf" d="M18 58c-8-2-12-8-12-14 7 1 11 6 12 14zM46 20c2-8 8-12 14-12-1 7-6 11-14 12zM24 82c-7 2-13-1-16-6 6-2 12 0 16 6z"/>
  </svg>`;
  // sesuai panduan: kluster bunga di sudut kiri atas & kanan bawah bingkai
  const corners = () => ['tl', 'br'].map(corner).join('');
  // keterangan waktu salat (perkiraan umum) untuk jam acara, mis. 16.00 → "Ba'da Ashar"
  const badda = (dt) => {
    if (!dt) return '';
    const m = dt.getHours() * 60 + dt.getMinutes();
    if (m >= 750 && m < 900) return "Ba'da Dzuhur";
    if (m >= 930 && m < 1050) return "Ba'da Ashar";
    if (m >= 1110 && m < 1170) return "Ba'da Maghrib";
    if (m >= 1170 && m < 1260) return "Ba'da Isya";
    return '';
  };
  const flourish = '<svg class="rb-flourish" viewBox="0 0 220 18" aria-hidden="true"><path d="M2 9h80M138 9h80"/><path d="M84 9c8-8 16-8 26 0 10 8 18 8 26 0"/><circle cx="110" cy="9" r="2.4"/></svg>';

  window.UndanganTheme = {
    render(d, h) {
      const g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const guest = h.guest || 'Bapak/Ibu/Saudara/i';
      const hosts = [g.nick ? `Bp. ${h.esc(g.nick)}` : '', b.nick ? `Ibu ${h.esc(b.nick)}` : ''].filter(Boolean).join(' <span>&amp;</span> ');
      const hostsText = hosts.replace(/<[^>]+>/g, '').replace('&amp;', '&');
      // judul acara bawaan mesin masih bernuansa pernikahan → ganti ke istilah syukuran
      const title = (e) => (e.title === 'Akad Nikah' ? 'Syukuran Rumah Baru' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const when = (e) => {
        const dt = h.parseDate(e.start); if (!dt) return '';
        return `${h.date(e.start)} | Pukul ${h.time(e.start).replace(':', '.')} ${e.tz || 'WIB'}`;
      };
      const whenNote = (e) => { const n = badda(h.parseDate(e.start)); return n ? `<span class="rb-when__note">(${n})</span>` : ''; };
      const place = h.esc(e0.address || e0.place || '');
      const art = (cls) => `<div class="rb-art ${cls || ''}"><img src="${ART}" alt="Ilustrasi rumah Joglo" decoding="async"></div>`;
      const photo = d.cover || d.couplephoto;

      const host = (p, role) => p.name ? `
        <article class="rb-host" data-reveal>
          ${p.photo ? `<div class="rb-host__photo">${h.img(p.photo, p.name)}</div>` : ''}
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e) => `
        <article class="rb-event" data-reveal>
          <h3>${h.esc(title(e))}</h3>
          <p class="rb-event__date">${h.esc(h.date(e.start))}</p>
          <p class="rb-event__time">Pukul ${h.esc(h.time(e.start).replace(':', '.'))}${e.end ? ' – ' + h.esc(h.time(e.end).replace(':', '.')) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
          <div class="rb-event__place"><small>Kediaman Baru Kami</small><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
          <div class="rb-event__btns">
            ${e.maps ? `<a class="rb-btn rb-btn--line" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${MAP}<span>Lihat Peta</span></a>` : ''}
            <a class="rb-btn rb-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">Simpan Tanggal</a>
          </div>
        </article>`;

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const sectionTitle = (shot, label, text) => `<h2 class="rb-title"${shot ? ` data-shot="${shot}"` : ''}><small>${label}</small>${text}${flourish}</h2>`;

      return `
<section class="rb-cover" id="cover">
  <div class="rb-frame" aria-hidden="true">${corners()}</div>
  <div class="rb-cover__head">
    <small>Undangan Syukuran</small>
    <h1>Rumah Baru</h1>
    ${flourish}
  </div>
  <p class="rb-cover__invite">Hadirilah &amp; Berdoalah<br>Bersama Kami</p>
  <p class="rb-hostline">Keluarga ${hosts}</p>
  ${e0.start ? `<p class="rb-when">${h.esc(when(e0))}${whenNote(e0)}</p>` : ''}
  ${art('rb-art--cover')}
  <div class="rb-cover__guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(guest)}</b>
  </div>
  <button class="rb-btn rb-btn--solid" data-open>${ENVELOPE}<span>Buka Undangan</span></button>
  <div class="rb-quick">
    <button type="button" class="rb-quick__item" data-open data-jump="rb-rsvp">${ENVELOPE}<span>RSVP</span></button>
    ${e0.maps ? `<a class="rb-quick__item" href="${h.esc(h.mapsUrl(e0))}" target="_blank" rel="noopener">${MAP}<span>Map</span></a>` : ''}
  </div>
  <p class="rb-cover__note">Mohon maaf apabila ada kesalahan penulisan nama/gelar</p>
</section>

<main id="main">
  <!-- kartu undangan utama sesuai panduan layout: Zona A (judul) · B (pembuka & tuan rumah) · C (ilustrasi) · D (acara) · E (penutup & aksi) -->
  <section class="rb-hero" data-shot="hero">
    <div class="rb-frame" aria-hidden="true">${corners()}</div>
    <header class="rb-zone rb-zone--a" data-reveal>
      <small>Undangan Syukuran</small>
      <h1>Rumah Baru</h1>
      ${flourish}
    </header>
    <div class="rb-zone rb-zone--b" data-reveal>
      <p class="rb-cover__invite">Hadirilah &amp; Berdoalah Bersama Kami</p>
      <p class="rb-zone__text">Kami mengundang Bapak/Ibu/Saudara/i, Sahabat &amp; Kerabat untuk hadir dalam acara tasyakuran atas kediaman baru kami.</p>
      <p class="rb-hostline">Keluarga ${hosts}</p>
      ${e0.start ? `<p class="rb-when">${h.esc(when(e0))}${whenNote(e0)}</p>` : ''}
    </div>
    ${photo ? `<div class="rb-hero__photo" data-reveal>${h.img(photo, 'Rumah baru keluarga ' + hostsText)}</div>` : art('rb-art--hero')}
    ${place ? `<p class="rb-zone rb-zone--d" data-reveal><b>Kediaman Baru Kami:</b><br>${place}</p>` : ''}
    <div class="rb-closing" data-reveal>
      <p>Merupakan suatu kebahagiaan &amp; kehormatan bagi kami apabila Bapak/Ibu dapat hadir.</p>
      <p class="rb-closing__dua">Jazakumullah Khairan Katsiran.</p>
    </div>
    <div class="rb-actions" data-reveal>
      <a class="rb-action" href="#rb-rsvp">${ENVELOPE}<span>Konfirmasi Kehadiran</span></a>
      ${e0.maps ? `<a class="rb-action" href="${h.esc(h.mapsUrl(e0))}" target="_blank" rel="noopener">${MAP}<span>Denah Lokasi</span></a>` : ''}
    </div>
  </section>

  <!-- Doa & Makna Rumah + Keluarga: satu halaman bernuansa ruang tamu malam dengan lentera menyala -->
  <section class="rb-sec rb-doa">
    <div class="rb-lanterns" aria-hidden="true">${LANTERN}${LANTERN}</div>
    ${d.quote ? `
    <div class="rb-quote" data-reveal>
      <span class="rb-script rb-quote__basmalah">Bismillahirrahmanirrahim</span>
      <p>“${h.esc(d.quote)}”</p>${d.quoteSource ? `<cite>${h.esc(d.quoteSource)}</cite>` : ''}
    </div>` : ''}
    ${sectionTitle('couple', 'Doa &amp; Keluarga', 'Kami yang Berbahagia')}
    <p class="rb-lead" data-reveal>Dengan penuh rasa syukur, semoga kediaman baru ini menjadi tempat yang penuh berkah, teduh, dan selalu hangat oleh silaturahmi.</p>
    ${d.couplephoto && d.couplephoto !== photo ? `<div class="rb-family" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>` : ''}
    <div class="rb-hosts">${host(g, 'Bapak')}${host(b, 'Ibu')}</div>
  </section>

  ${e0.start ? `
  <section class="rb-sec">
    ${sectionTitle('countdown', 'Menghitung Hari', 'Menuju Hari Syukuran')}
    <div class="rb-count" data-countdown="${h.esc(e0.start)}" data-reveal>${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
  </section>` : ''}

  <section class="rb-sec rb-sec--art">
    ${sectionTitle('events', 'Waktu, Tempat &amp; Jamuan', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${d.dishes.length ? `
    <article class="rb-dishes" data-reveal>
      <small>Jamuan yang Kami Siapkan</small>
      <ul>${d.dishes.map((x) => `<li>${h.esc(x)}</li>`).join('')}</ul>
      <p>Mari bersantap bersama dalam suasana hangat kekeluargaan.</p>
    </article>` : ''}
    ${art('rb-art--events')}
  </section>

  ${d.story.length ? `
  <section class="rb-sec">
    ${sectionTitle('story', 'Perjalanan', 'Cerita Rumah Kami')}
    <ol class="rb-story">${d.story.map((s) => `
      <li data-reveal><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="rb-sec rb-sec--frame">
    ${sectionTitle('gallery', 'Galeri', 'Sudut Rumah Kami')}
    <div class="rb-gallery">${d.gallery.map((u, i) => `
      <button class="rb-shot rb-shot--${i % 5}" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="rb-sec" id="rb-rsvp">
    ${sectionTitle('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="rb-form" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="rb-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Titipan Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Titipkan doa untuk rumah & keluarga kami"></textarea></label>
      <button type="submit" class="rb-btn rb-btn--solid">${ENVELOPE}<span>Kirim</span></button>
      <p class="rb-form__done" data-rsvp-done hidden>Terima kasih atas konfirmasi dan doanya.</p>
    </form>
  </section>

  <!-- Tanpa bagian Amplop Digital / hadiah: di syukuran, tuan rumah yang menjamu tamu.
       Kolom rekening & alamat_kado sengaja diabaikan di tema ini. -->

  <section class="rb-sec">
    ${sectionTitle('wishes', 'Titipan Doa', 'Doa Tamu')}
    <div class="rb-wishes" data-wishes></div>
  </section>

  <footer class="rb-footer">
    <div class="rb-frame" aria-hidden="true">${corners()}</div>
    ${art('rb-art--footer')}
    <p class="rb-footer__thanks">Terima kasih atas doa dan kehadiran Anda.</p>
    <span class="rb-script">Kami yang berbahagia,</span>
    <p class="rb-hostline">Keluarga ${hosts}</p>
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
      // tombol cepat di sampul (mis. RSVP): buka undangan, lalu langsung ke bagian tujuan
      root.querySelectorAll('[data-jump]').forEach((b) => b.addEventListener('click', () => {
        const id = b.dataset.jump; let n = 0;
        const wait = setInterval(() => {
          if (document.body.classList.contains('u-opened') || ++n > 60) {
            clearInterval(wait);
            setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); }, 300);
          }
        }, 100);
      }));
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // tulisan memudar, lalu kamera perlahan masuk ke rumah Joglo dengan cahaya senja yang hangat
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-entering'), 500);
        // mode slide: mesin yang memudarkan sampul (tetap di posisi masuk rumah); mode gulir: tema yang menyembunyikan
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 1600);
      });
    },
  };
})();
