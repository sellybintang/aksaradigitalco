/* Tema 73 — Malam Kudus (Perayaan Natal)
 * Undangan ibadah & perayaan Natal yang anggun dan khidmat: langit malam biru tengah malam, emas hangat & gading.
 * Motif pusat: Bintang Betlehem bersinar dengan berkas cahaya panjang di atas bukit-bukit yang tenang, siluet
 * kandang dengan Maria, Yusuf & palungan di bawah sorotan bintang, bintang-bintang kecil berkelip, garis ornamen emas tipis.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek / nama gereja apa pun).
 * Sampul: pemandangan malam kudus, "Selamat Natal", nama penyelenggara, kartu emas "Kepada Yth." untuk tamu.
 * "Buka Undangan": langit gelap, bintang-bintang menyala, Bintang Betlehem naik dari balik bukit, berkas cahayanya
 * tergambar memancar, cahaya menyapu bukit & menyingkap siluet kandang, lalu "Selamat Natal" + penyelenggara muncul.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Jemaat GKJ …", "Keluarga Besar Simanjuntak") · anak_panggilan = nama singkat
 *   anak_angkatan = "Natal 2027" · anak_keterangan = tema Natal (opsional) · anak_arti = sambutan panitia / gembala (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Ibadah Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan / kutipan_sumber = ayat Alkitab · jamuan · cerita · galeri · rekening / alamat_kado = Persembahan (hanya bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    user: svg('<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-4 3.6-6 7-6s6.2 2 7 6"/>'),
    shirt: svg('<path d="M8 3.5 3.5 6.5l2 4 2-1V20.5h9V9.5l2 1 2-4L16 3.5c-.6 1.6-2.2 2.6-4 2.6S8.6 5.1 8 3.5z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    star: svg('<path d="M12 1.5l2 8.5 8.5 2-8.5 2-2 8.5-2-8.5-8.5-2 8.5-2z"/>'),
    candle: svg('<path d="M9 21V11h6v10z"/><path d="M12 8.5c-1.4-1.2-1.4-3 0-5 1.4 2 1.4 3.8 0 5z"/><path d="M7 21h10"/>'),
    dove: svg('<path d="M3 13c3 0 5-1 7-4 1-1.6 2.4-3 4.5-3 1.6 0 2.6.8 3.2 1.8L21 8l-2.6 1.2C18 14 14.5 18 9 18c-2.4 0-4.4-1-6-2.6 2 .2 3.6-.2 5-1.4-2 .2-3.8-.2-5-1z"/>'),
  };
  const C = { night: '#0b1533', deep: '#070d22', navy: '#13204a', gold: '#d6b25e', goldL: '#f1d999', ivory: '#f8f2e4', ink: '#1a2246' };

  // PRNG kecil berbiji agar bintang selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // bintang delapan sudut (4 sudut panjang + 4 pendek), pusat cx,cy
  const starPath = (cx, cy, L, S, inner, down = L) => {
    let p = '';
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 ? inner : (i % 4 === 0 ? (i === 8 ? down : L) : S);
      p += (i ? 'L' : 'M') + (cx + Math.cos(a) * r).toFixed(1) + ' ' + (cy + Math.sin(a) * r).toFixed(1);
    }
    return p + 'Z';
  };
  const SPARK = (x, y, r) => `M${x} ${y - r}L${x + r * .22} ${y - r * .22}L${x + r} ${y}L${x + r * .22} ${y + r * .22}L${x} ${y + r}L${x - r * .22} ${y + r * .22}L${x - r} ${y}L${x - r * .22} ${y - r * .22}Z`;
  const TWINKLES = (() => {
    const r = rng(25), out = [];
    while (out.length < 46) {
      const x = 8 + r() * 384, y = 6 + r() * 220;
      if (Math.hypot(x - 200, y - 96) < 70) continue;
      if (y > 190 && x > 120 && x < 280) continue;
      out.push({ x: x.toFixed(1), y: y.toFixed(1), s: (0.6 + r() * 1.3).toFixed(2), sp: r() < 0.16, d: (r() * 4).toFixed(2) });
    }
    return out;
  })();

  // pemandangan malam kudus: kotak 0 0 400 360, bintang di (200,96), lantai kandang di y=292
  const SCENE = ({ id = 'mks', cls = '', rays = true, figures = true } = {}) => {
    const ray = (pts, k, o = 1) => `<polygon class="mk-ray" style="--k:${k}" points="${pts}" fill="url(#${id}-ray)" opacity="${o}"/>`;
    const rayEls = [
      ray('197,96 203,96 200,6', 0), ray('196,96 204,96 200,300', 0), ray('200,93 200,99 30,96', 1), ray('200,93 200,99 370,96', 1),
      ray('198,94 202,98 148,44', 2, .8), ray('198,98 202,94 252,44', 2, .8), ray('198,94 202,98 142,154', 3, .8), ray('198,98 202,94 258,154', 3, .8),
    ].join('');
    const tw = TWINKLES.map((t, i) => t.sp
      ? `<path class="mk-tw" style="--d:${t.d}s;--i:${i}" d="${SPARK(+t.x, +t.y, 3.4 * t.s)}" fill="${C.goldL}"/>`
      : `<circle class="mk-tw" style="--d:${t.d}s;--i:${i}" cx="${t.x}" cy="${t.y}" r="${t.s}" fill="${C.ivory}"/>`).join('');
    const palm = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C1-14 3-26 1-40" fill="none" stroke-width="3"/><path d="M1-40C-8-44-16-42-22-36C-14-40-6-39 1-40ZM1-40C10-46 18-44 24-38C16-41 8-40 1-40ZM1-40C-4-50-12-54-18-54C-10-50-4-46 1-40ZM1-40C6-50 14-53 20-52C12-49 6-45 1-40ZM1-40C0-48 2-54 6-58C4-52 3-46 1-40Z" stroke="none"/></g>`;
    const sheep = (x, y, f = 1) => `<g transform="translate(${x} ${y}) scale(${f} 1)"><ellipse cx="0" cy="-5" rx="8" ry="5"/><ellipse cx="8" cy="-7" rx="3.2" ry="2.6"/><path d="M-5-1v4M4-1v4" stroke-width="1.6"/></g>`;
    return `<svg class="mk-scene ${cls}" viewBox="0 0 400 360" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-glow" cx="200" cy="96" r="120" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".55"/><stop offset=".35" stop-color="${C.gold}" stop-opacity=".18"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}-ray" cx="200" cy="96" r="215" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff6d8"/><stop offset=".25" stop-color="${C.goldL}" stop-opacity=".85"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}-beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".0"/><stop offset=".5" stop-color="${C.goldL}" stop-opacity=".14"/><stop offset="1" stop-color="${C.goldL}" stop-opacity=".3"/></linearGradient>
        <radialGradient id="${id}-in" cx="200" cy="286" r="58" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#ffe6a6"/><stop offset=".55" stop-color="${C.gold}" stop-opacity=".75"/><stop offset="1" stop-color="#8a6a2a" stop-opacity=".25"/></radialGradient>
        <radialGradient id="${id}-wash" cx="200" cy="300" r="210" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".32"/><stop offset="1" stop-color="${C.goldL}" stop-opacity="0"/></radialGradient>
      </defs>
      <g class="mk-tws">${tw}</g>
      ${rays ? `<g class="mk-starg">
        <circle class="mk-glow" cx="200" cy="96" r="120" fill="url(#${id}-glow)"/>
        <polygon class="mk-beam" points="194,104 206,104 266,292 134,292" fill="url(#${id}-beam)"/>
        <g class="mk-rays">${rayEls}</g>
        <path class="mk-core" d="${starPath(200, 96, 30, 13, 4.2, 40)}" fill="#fff8e2" stroke="${C.goldL}" stroke-width="1"/>
        <circle class="mk-core" cx="200" cy="96" r="4.6" fill="#fff"/>
      </g>` : ''}
      <path class="mk-hill mk-hill--3" d="M0 248C70 222 128 236 176 244S300 214 400 236V360H0Z"/>
      <g class="mk-palms">${palm(58, 236, 1)}${palm(80, 240, .72)}${palm(340, 232, .9)}</g>
      <path class="mk-hill mk-hill--2" d="M0 290C60 274 120 284 168 291H232C282 282 340 270 400 284V360H0Z"/>
      <ellipse class="mk-wash" cx="200" cy="300" rx="210" ry="80" fill="url(#${id}-wash)"/>
      <g class="mk-stable">
        <path class="mk-inside" d="M156 292V252L200 226L244 252V292Z" fill="url(#${id}-in)"/>
        ${figures ? `<g class="mk-fig">
          <circle cx="179" cy="263" r="5.2"/><path d="M168 292C168 280 171 270 179 267C185 268 189 274 191 284L194 292Z"/><path d="M173 268C174 262 184 259 186 266" fill="none" stroke-width="2.4"/>
          <circle cx="222" cy="254" r="5.2"/><path d="M213 292C213 274 215 262 222 260C229 262 232 274 232 292Z"/><path d="M236 248V292" fill="none" stroke-width="2.4" stroke-linecap="round"/>
          <path d="M193 292L197 281H209L213 292M197 281L211 292M209 281L195 292" fill="none" stroke-width="2"/><path d="M195 281H211V278H195Z"/>
          <circle class="mk-halo" cx="203" cy="276" r="7.5" fill="none" stroke="${C.goldL}" stroke-width="1.3"/><ellipse cx="203" cy="277" rx="5.5" ry="2.6"/>
        </g>` : ''}
        <path class="mk-roof" d="M134 254L200 214L266 254L260 258L200 222L140 258Z"/>
        <path class="mk-wood" d="M150 256H158V292H150ZM242 256H250V292H242Z"/>
        <path class="mk-rim" d="M134 254L200 214L266 254" fill="none" stroke="${C.goldL}" stroke-width="1.2"/>
      </g>
      <g class="mk-sheep">${sheep(108, 306)}${sheep(124, 310, -1)}${sheep(292, 304, -1)}</g>
      <path class="mk-hill mk-hill--1" d="M0 318C90 304 160 330 240 322S352 304 400 316V360H0Z"/>
    </svg>`;
  };

  // ornamen garis emas tipis
  const ORN = (cls = '') => `<svg class="mk-orn ${cls}" viewBox="0 0 180 18" aria-hidden="true"><path d="M6 9H68M112 9H174" stroke="currentColor" stroke-width="1"/><path d="M74 9H82M98 9H106" stroke="currentColor" stroke-width="1"/><circle cx="6" cy="9" r="1.6" fill="currentColor"/><circle cx="174" cy="9" r="1.6" fill="currentColor"/><path d="${SPARK(90, 9, 8)}" fill="currentColor"/></svg>`;
  const SMALLSTAR = (cls = '') => `<svg class="${cls}" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="url(#mkss-g)"/><defs><radialGradient id="mkss-g"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".6"/><stop offset="1" stop-color="${C.gold}" stop-opacity="0"/></radialGradient></defs><path d="${starPath(60, 60, 34, 14, 4.6, 46)}" fill="#fff8e2" stroke="${C.goldL}" stroke-width="1"/><circle cx="60" cy="60" r="5" fill="#fff"/></svg>`;
  const CORNERS = '<i class="mk-cn mk-cn--tl"></i><i class="mk-cn mk-cn--tr"></i><i class="mk-cn mk-cn--bl"></i><i class="mk-cn mk-cn--br"></i>';

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim() || (h.year(e0.start) ? 'Natal ' + h.year(e0.start) : '');
      const theme = String(c.info || '').trim();
      const sub = String(d.subtheme || '').trim();
      const program = d.program || [];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="mk-head"><span class="mk-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2>${ORN()}</header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="mk-card" data-reveal>
          ${CORNERS}
          <p class="mk-card__no">${i ? 'Acara Kedua' : 'Acara Utama'}</p>
          <h3 class="mk-card__title">${h.esc(title(e))}</h3>
          <div class="mk-card__date"><span>${h.esc(full.split(',')[0])}</span><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
          <p class="mk-card__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${!i && d.speaker ? `<p class="mk-card__speaker">${I.dove}<span><small>Pelayan Firman</small>${h.esc(d.speaker)}</span></p>` : ''}
          ${e.place || e.address ? `<div class="mk-card__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="mk-card__btns">
            <a class="mk-btn mk-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="mk-btn mk-btn--sm mk-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label) => `<div class="mk-cd__cell"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="mk-gift" data-reveal>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="mk-btn mk-btn--sm mk-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: Bintang Betlehem di atas bukit & siluet kandang -->
<section class="mk-cover" id="cover" data-shot="cover">
  <div class="mk-c-frame" aria-hidden="true"><i></i></div>
  <p class="mk-c-top"><span>Ibadah &amp; Perayaan Natal</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt.replace(/^natal\s*/i, ''))}</span>` : ''}</p>
  <div class="mk-c-scene">${SCENE({ id: 'mkcv' })}</div>
  <div class="mk-c-name">
    <p class="mk-c-hello">Selamat Natal</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="mk-c-full">${h.esc(name)}</p>` : ''}
    ${theme ? `<p class="mk-c-theme">“${h.esc(theme)}”</p>` : ''}
    ${sub ? `<p class="mk-c-sub">${h.esc(sub)}</p>` : ''}
  </div>
  <div class="mk-c-guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga terkasih</span>
  </div>
  ${dt0 ? `<p class="mk-c-date">${I.star}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="mk-c-actions"><button type="button" class="mk-btn mk-btn--big" data-open>${I.star}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: langit gelap → bintang naik → berkas cahaya → bukit & kandang tersingkap → Selamat Natal -->
  <div class="mk-op" aria-hidden="true">
    <div class="mk-op__scene">${SCENE({ id: 'mkop' })}</div>
    <div class="mk-op__txt">
      <p class="mk-op__kick">Selamat Natal</p>
      <p class="mk-op__name">${h.esc(name)}</p>
      ${theme || yearTxt ? `<p class="mk-op__tag">${h.esc(theme || yearTxt)}</p>` : ''}
    </div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + penyelenggara -->
  <section class="mk-sec mk-sec--ivory mk-hello-sec" data-shot="couple">
    <p class="mk-greet" data-reveal>Salam damai Natal</p>
    <p class="mk-lead" data-reveal>Dengan sukacita, kami mengundang Bapak/Ibu/Saudara/i beserta keluarga terkasih untuk bersama-sama merayakan kelahiran Tuhan Yesus Kristus dalam Ibadah &amp; Perayaan Natal:</p>
    <article class="mk-host" data-reveal>
      ${CORNERS}
      <div class="mk-host__pic">
        ${photo ? `<figure class="mk-photo">${h.img(photo, 'Foto ' + name)}</figure>`
          : `<div class="mk-medal">${SCENE({ id: 'mkmd', figures: true })}</div>`}
      </div>
      <p class="mk-host__kick">Penyelenggara</p>
      <h3 class="mk-host__name">${h.esc(name)}</h3>
      ${yearTxt ? `<span class="mk-badge">${I.star}<span>${h.esc(yearTxt)}</span></span>` : ''}
      ${theme ? `<p class="mk-host__theme"><small>Tema Natal</small>“${h.esc(theme)}”</p>` : ''}
      ${sub ? `<p class="mk-host__sub">${h.esc(sub)}</p>` : ''}
      ${g.name || d.contact ? `<ul class="mk-host__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="mk-letter" data-reveal>${I.candle}<small>Kata Sambutan</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="mk-sec mk-sec--night mk-verse-sec">
    ${head('', 'Firman Tuhan', 'Kabar Sukacita')}
    <figure class="mk-verse" data-reveal>${SMALLSTAR('mk-verse__star')}<blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (kartu berbingkai emas) + hitung mundur di bawah bintang -->
  <section class="mk-sec mk-sec--deep mk-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="mk-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="mk-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="mk-btn mk-btn--sm mk-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="mk-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      ${SMALLSTAR('mk-cd__star')}
      <i class="mk-cd__beam" aria-hidden="true"></i>
      <p class="mk-cd__cap">Menanti Malam Kudus</p>
      <div class="mk-cd__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div>
      <p class="mk-cd__foot">Imanuel, Allah beserta kita</p>
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="mk-sec mk-sec--ivory mk-program-sec">
    ${head('', 'Tata Ibadah', 'Susunan Ibadah')}
    <article class="mk-program" data-reveal>
      ${CORNERS}
      ${theme ? `<p class="mk-program__h">“${h.esc(theme)}”</p>` : ''}
      <ol>${program.map((x) => `<li>${x.time ? `<time>${h.esc(x.time)}</time>` : `<i class="mk-program__dot" aria-hidden="true">${I.star}</i>`}<span>${h.esc(x.title)}</span></li>`).join('')}</ol>
      ${d.speaker ? `<p class="mk-program__f">Pelayan Firman: <b>${h.esc(d.speaker)}</b></p>` : ''}
    </article>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="mk-sec mk-sec--ivory mk-menu">
    ${head('', 'Kebersamaan', 'Hidangan Kasih')}
    <article class="mk-dish" data-reveal>
      ${CORNERS}
      <ul>${d.dishes.map((x) => `<li>${I.star}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="mk-dish__f">Disiapkan dengan sukacita untuk dinikmati bersama.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="mk-sec mk-sec--night mk-story-sec">
    ${head('story', 'Perjalanan Kasih', 'Cerita Natal Kami')}
    <ol class="mk-story">${d.story.map((s) => `
      <li data-reveal>
        <span class="mk-story__dot">${I.star}</span>
        <div class="mk-story__card"><b class="mk-story__yr">${h.esc(s.date)}</b><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="mk-sec mk-sec--ivory">
    ${head('gallery', 'Kenangan', 'Galeri Kebersamaan')}
    <div class="mk-gallery">${d.gallery.map((u, i) => `
      <button class="mk-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="mk-sec mk-sec--ivory mk-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Hadir dalam Sukacita')}
    <form class="mk-form" data-rsvp data-reveal>
      ${CORNERS}
      <p class="mk-form__h">${I.candle}<span>Daftar Hadir · ${h.esc(nick)}</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Andi"></label>
      <fieldset class="mk-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang hadir<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Salam &amp; doa Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis salam Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="mk-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="mk-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda sudah kami terima. Tuhan Yesus memberkati!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="mk-sec mk-sec--night mk-gifts" data-shot="gift">
    ${head('', 'Persembahan / Donasi', 'Berbagi Kasih Natal')}
    <p class="mk-lead mk-lead--light" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk mendukung perayaan Natal dan pelayanan kasih, persembahan dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="mk-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="mk-sec mk-sec--ivory mk-wishes-sec">
    ${head('wishes', 'Salam &amp; Doa', 'Ucapan Natal')}
    <div class="mk-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="mk-footer">
    <div class="mk-footer__scene">${SCENE({ id: 'mkft' })}</div>
    <p class="mk-footer__big">Selamat Natal</p>
    <p class="mk-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i akan menambah sukacita perayaan kelahiran Sang Juru Selamat. Kiranya damai Natal memenuhi hati dan keluarga kita semua.</p>
    <small class="mk-footer__cap">Tuhan Yesus memberkati</small>
    <p class="mk-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="mk-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    ${d.photoCredit ? `<small class="mk-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="mk-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="mk-lightbox" hidden><button class="mk-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="mk-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="mk-wish"><span class="mk-wish__ico">${I.star}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.mk-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → langit gelap & bintang kecil menyala → Bintang Betlehem naik dari balik bukit
      // → berkas cahaya tergambar memancar → cahaya menyapu bukit & siluet kandang tersingkap → "Selamat Natal" + penyelenggara
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 4800);
        setTimeout(() => cover.classList.add('is-reveal'), 5100);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5500);
      });
    },
  };
})();
