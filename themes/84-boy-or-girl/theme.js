/* Tema 84 — Boy or Girl? (Gender Reveal Party / Baby Shower / Tasyakuran Tujuh Bulanan)
 * Pesta tebak jenis kelamin yang modern, jenaka & netral untuk semua agama. Desain terbelah tegas: separuh pink lembut vs
 * separuh biru bedak dengan pita krem di tengah, aksen emas. Motif: satu balon raksasa hitam bertanda "?" krem, balon kecil
 * pink & biru, pita rambut (bow) vs dasi kupu-kupu (bow-tie), pasangan lencana "Team Pink / Team Biru", konfeti.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa karakter / merek komersial).
 * Sampul: latar terbelah pink | krem | biru, balon "?" raksasa diapit balon pink & biru, lencana tim, "Boy or Girl?",
 * nama calon Ayah & Bunda, tiket "Untuk" bernama tamu (separuh pink, separuh biru).
 * "Buka Undangan": balon "?" bergoyang, jarum pentul emas mendekat, POP! — konfeti pink & biru menyembur sama banyak
 * (jenis kelamin TIDAK dibocorkan), lalu "Boy or Girl? Ikut tebak bersama kami!" + nama calon Ayah & Bunda.
 * RSVP: pilihan visual "Tebakanmu?" (Team Pink / Team Biru) — bukan kolom baru: tebakan ditempel di depan ucapan
 * ("Tebakan: Pink — …") saat dikirim, jadi tersimpan bersama ucapan lewat kolom RSVP biasa mesin.
 *
 * Kolom data (tab Tujuh Bulanan):
 *   pria_* = calon Ayah (d.groom) · wanita_* = calon Ibu (d.bride) · anak_panggilan = nama panggilan calon bayi (opsional)
 *   anak_usia = usia kandungan · anak_keterangan = perkiraan lahir · anak_angkatan = "Kehamilan pertama" · anak_arti = harapan
 *   foto_berdua / foto_sampul (opsional) · dress_code · narahubung · susunan_acara ("16.00|Games" per baris) (semua opsional)
 *   akad_* = acara 1 (bawaan "Gender Reveal Party") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan · jamuan · cerita · galeri · rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.2-8.9A5 5 0 0 1 12 6a5 5 0 0 1 9.2 5.1C19 15.6 12 20 12 20z"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    cake: svg('<path d="M4 20h16v-7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2z"/><path d="M4 15.5c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0"/><path d="M12 11V7.5M12 4.5c.8.9.8 1.8 0 2.4-.8-.6-.8-1.5 0-2.4z"/>'),
    cam: svg('<path d="M4 8h3.2L9 5.5h6L16.8 8H20v11H4z"/><circle cx="12" cy="13.2" r="3.4"/>'),
    spoon: svg('<path d="M8 3v7a2 2 0 0 0 4 0V3M10 3v18"/><path d="M17 21V3c-2 1.5-3 4-3 7 0 1.6 1.2 2.6 3 2.6"/>'),
    balloon: svg('<path d="M12 3.5c3.6 0 6 2.8 6 6.2 0 4-3.2 6.8-6 7.3-2.8-.5-6-3.3-6-7.3 0-3.4 2.4-6.2 6-6.2z"/><path d="M11 17l1 1.6 1-1.6M12 18.6c-.8 1.2.8 1.8 0 2.9"/>'),
    star: svg('<path d="m12 3.5 2.5 5.3 5.8.7-4.3 4 1.1 5.7L12 16.4l-5.1 2.8L8 13.5l-4.3-4 5.8-.7z"/>'),
    ask: svg('<path d="M8.6 8.4a3.5 3.5 0 1 1 5 3.2c-1 .5-1.6 1.2-1.6 2.3v.6"/><circle cx="12" cy="18.2" r=".6" fill="currentColor"/>'),
    shirt: svg('<path d="M9 3.5c.6 1.4 1.7 2 3 2s2.4-.6 3-2l4.5 2.5-1.6 3.6-2.4-.8V20H7.5V8.8l-2.4.8L3.5 6z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    // pita rambut (Team Pink) & dasi kupu-kupu (Team Biru)
    bow: svg('<path d="M12 12C9 7.5 4.5 6 3.2 8.2 2 10.4 3.6 14.8 12 12zm0 0c3-4.5 7.5-6 8.8-3.8 1.2 2.2-.4 6.6-8.8 3.8z"/><path d="M11 12.6 8.4 19.5l2.2-.8 1.4 1.8M13 12.6l2.6 6.9-2.2-.8-1.4 1.8"/><circle cx="12" cy="12" r="1.7"/>'),
    tie: svg('<path d="M10.2 12 3.5 7.6v8.8zM13.8 12l6.7-4.4v8.8z"/><rect x="10" y="10" width="4" height="4" rx="1.2"/>'),
  };
  const C = { pink: '#f7c3d2', pinkL: '#fde6ed', pinkD: '#e2759a', blue: '#c2dcf3', blueL: '#e6f1fb', blueD: '#5b95cd', cream: '#fff7ea', gold: '#d6a846', goldL: '#f3d98f', ink: '#2a2530', ink2: '#5d5664', white: '#ffffff' };

  // PRNG kecil berbiji agar konfeti selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  /* ---------- ilustrasi ---------- */
  const BAL = 'M0 -60C34 -60 52 -34 52 -4C52 32 26 58 0 62C-26 58 -52 32 -52 -4C-52 -34 -34 -60 0 -60Z';
  // balon kecil pink / biru bertali (titik pusat x, y)
  const ball = (x, y, s, fill, dark, k = 0, tail = 70) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bg-ball" style="--k:${k}">
      <path d="M0 66C-6 ${66 + tail * .3} 6 ${66 + tail * .6} 0 ${66 + tail}" fill="none" stroke="${C.ink}" stroke-width="${(1.4 / s).toFixed(2)}" opacity=".45"/>
      <path d="${BAL}" fill="${fill}" stroke="${dark}" stroke-width="${(1.6 / s).toFixed(2)}"/>
      <path d="M-6 68H6L0 61Z" fill="${dark}"/>
      <ellipse cx="-22" cy="-28" rx="9" ry="17" fill="#fff" opacity=".55" transform="rotate(26 -22 -28)"/>
    </g></g>`;
  // balon raksasa hitam bertanda tanya (pusat 0,0; simpul di y=62)
  const QBAL = (cls = '') => `<g class="bg-q ${cls}">
      <path d="${BAL}" fill="${C.ink}" stroke="${C.gold}" stroke-width="2.2"/>
      <path d="${BAL}" fill="none" stroke="${C.goldL}" stroke-width="1" opacity=".5" transform="scale(.9)"/>
      <ellipse cx="-24" cy="-30" rx="9" ry="19" fill="#fff" opacity=".2" transform="rotate(26 -24 -30)"/>
      <circle cx="-30" cy="-6" r="2.4" fill="#fff" opacity=".18"/>
      <text x="2" y="30" text-anchor="middle" font-family="'Bagel Fat One', 'Outfit', sans-serif" font-size="88" fill="${C.cream}">?</text>
      <path d="M-8 69H8L0 61Z" fill="${C.gold}"/>
    </g>`;
  const SPARK = (x, y, s = 1, k = 0) => `<path class="bg-spark" style="--k:${k}" transform="translate(${x} ${y}) scale(${s})" d="M0 -9C1 -2 2 -1 9 0C2 1 1 2 0 9C-1 2 -2 1 -9 0C-2 -1 -1 -2 0 -9Z" fill="${C.gold}"/>`;
  const BOWS = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bg-bob" style="--k:${k}"><path d="M0 0C-8 -12 -22 -16 -25 -9C-28 -2 -22 9 0 0ZM0 0C8 -12 22 -16 25 -9C28 -2 22 9 0 0Z" fill="${C.pinkD}"/><path d="M-3 2-9 18-4 16-1 20M3 2 9 18 4 16 1 20" fill="${C.pinkD}"/><circle r="4.2" fill="${C.pink}" stroke="${C.pinkD}" stroke-width="1.6"/></g></g>`;
  const TIES = (x, y, s, k) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="bg-bob" style="--k:${k}"><path d="M-5 0-24 -12V12ZM5 0 24 -12V12Z" fill="${C.blueD}"/><path d="M-20 -6V6M20 -6V6" stroke="#fff" stroke-width="1.6" opacity=".45"/><rect x="-6" y="-6" width="12" height="12" rx="3" fill="${C.blue}" stroke="${C.blueD}" stroke-width="1.6"/></g></g>`;

  // ilustrasi utama: balon "?" raksasa diapit balon pink (kiri) & biru (kanan). Kotak 0 0 400 300.
  const ART = (cls = '') => `<svg class="bg-art ${cls}" viewBox="0 0 400 300" aria-hidden="true">
      ${ball(66, 92, .62, C.pink, C.pinkD, 0, 150)}${ball(112, 150, .48, C.pinkL, C.pinkD, 1, 150)}${ball(36, 178, .42, C.pinkD, '#c95c80', 2, 120)}
      ${ball(334, 92, .62, C.blue, C.blueD, 3, 150)}${ball(288, 150, .48, C.blueL, C.blueD, 4, 150)}${ball(364, 178, .42, C.blueD, '#447fb8', 5, 120)}
      <g class="bg-q-wrap" transform="translate(200 118) scale(1.48)">
        <path d="M0 68C-9 80 9 90 0 102S-6 120 0 128" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".6"/>
        ${QBAL()}
      </g>
      ${SPARK(132, 40, 1.1, 0)}${SPARK(276, 34, .8, 1)}${SPARK(300, 210, .9, 2)}${SPARK(96, 236, .7, 3)}
      ${BOWS(70, 270, .9, 0)}${TIES(330, 270, .9, 1)}
    </svg>`;

  // lencana tim (dekoratif)
  const BADGE = (team, cls = '') => team === 'pink'
    ? `<span class="bg-badge bg-badge--pink ${cls}">${I.bow}<b>Team</b><em>Pink</em></span>`
    : `<span class="bg-badge bg-badge--blue ${cls}">${I.tie}<b>Team</b><em>Biru</em></span>`;

  // siluet calon Bunda (menyamping, tangan di perut) memegang tali balon "?", tanpa wajah
  const MOM = `<svg class="bg-mom" viewBox="0 0 200 200" aria-hidden="true">
    <defs><clipPath id="bg-mom-c"><circle cx="100" cy="100" r="94"/></clipPath></defs>
    <g clip-path="url(#bg-mom-c)"><rect width="100" height="200" fill="${C.pinkL}"/><rect x="100" width="100" height="200" fill="${C.blueL}"/><rect x="92" width="16" height="200" fill="${C.cream}"/></g>
    <circle cx="100" cy="100" r="94" fill="none" stroke="${C.gold}" stroke-width="3"/>
    <circle cx="100" cy="100" r="86" fill="none" stroke="${C.gold}" stroke-width="1" stroke-dasharray="2 6" opacity=".7"/>
    <path d="M126 102C134 84 140 66 146 50" fill="none" stroke="${C.ink}" stroke-width="1.2" opacity=".6"/>
    <g transform="translate(150 36) scale(.3)">${QBAL()}</g>
    <g fill="${C.ink}">
      <circle cx="78" cy="48" r="8"/>
      <circle cx="92" cy="54" r="14"/>
      <path d="M86 66C82 70 80 76 80 84C79 96 80 106 82 116C76 140 70 160 62 182H134C128 166 124 156 122 146C138 140 146 124 140 110C135 98 122 94 112 92C110 84 106 76 100 70Z"/>
    </g>
    <path d="M88 80C92 94 102 106 116 112C122 110 126 106 128 102" fill="none" stroke="${C.cream}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M128 120c-3-3.6-8-1-6 2.8l6 5.2 6-5.2c2-3.8-3-6.4-6-2.8z" fill="${C.goldL}"/>
  </svg>`;

  const CONFETTI = (n, seed, spread) => {
    const r = rng(seed);
    let s = '';
    for (let i = 0; i < n; i++) {
      const a = r() * Math.PI * 2, dist = spread * (0.45 + r() * 0.75);
      const col = i % 9 === 8 ? C.gold : i % 2 ? C.blueD : C.pinkD;   // pink & biru sama banyak, sedikit emas
      const shape = i % 3 === 0 ? 'border-radius:50%;width:9px;height:9px' : i % 3 === 1 ? 'width:7px;height:14px' : 'width:12px;height:6px';
      s += `<i style="--dx:${(Math.cos(a) * dist).toFixed(0)}px;--dy:${(Math.sin(a) * dist * 0.85 - 40).toFixed(0)}px;--r:${Math.round(r() * 600 - 300)}deg;--d:${(r() * 0.18).toFixed(2)}s;background:${col};${shape}"></i>`;
    }
    return s;
  };

  const WORD = (cls) => `<p class="bg-word ${cls}" aria-label="Boy or Girl?"><span class="bg-word__boy" style="--i:0">Boy</span><span class="bg-word__or" style="--i:1">or</span><span class="bg-word__girl" style="--i:2">Girl</span><span class="bg-word__q" style="--i:3">?</span></p>`;

  const progIcon = (t) => {
    const s = String(t).toLowerCase();
    if (/welcome|sambut|registrasi|kedatangan|photo booth/.test(s)) return I.star;
    if (/game|permainan|tebak|kuis|lomba|vote|voting/.test(s)) return I.ask;
    if (/reveal|gender|balon|pop/.test(s)) return I.balloon;
    if (/doa|pengajian|tahlil|ibadah|syukur|tausiyah|berkat/.test(s)) return I.heart;
    if (/kue|cake|tiup/.test(s)) return I.cake;
    if (/foto|photo|dokumentasi/.test(s)) return I.cam;
    if (/makan|hidang|lunch|dinner|santap|snack|minum/.test(s)) return I.spoon;
    if (/kado|hadiah|souvenir/.test(s)) return I.gift;
    return I.star;
  };
  // ucapan bertebakan: "Tebakan: Pink — isi ucapan"
  const GUESS = /^Tebakan:\s*(Pink|Biru)\s*(?:—\s*)?/i;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const names = [g.nick, b.nick].filter(Boolean).join(' & ') || 'Ayah & Bunda';
      const baby = c.nick || 'Si Kecil';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Gender Reveal Party' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.couplephoto || d.cover;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="bg-head"><span class="bg-kick"${shot ? ` data-shot="${shot}"` : ''}><i>?</i>${tag}<i>?</i></span><h2>${text}</h2><i class="bg-head__bar" aria-hidden="true"><b></b><b></b><b></b></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';
      const facts = [c.age ? ['Usia kandungan', c.age] : null, c.info ? ['Perkiraan lahir', c.info] : null, c.year ? ['Kabar bahagia', c.year] : null].filter(Boolean);
      const side = (i) => (i % 2 ? 'blue' : 'pink');

      const parent = (p, role, cls, icon) => p.name ? `
        <article class="bg-parent bg-parent--${cls}" data-reveal>
          <span class="bg-parent__ico" aria-hidden="true">${icon}</span>
          <small>${role}</small>
          <h3>${h.esc(p.name)}</h3>
          ${p.parents ? `<p>${h.esc(p.parents)}</p>` : ''}
          ${p.ig ? `<a class="bg-ig" href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="bg-event bg-event--${side(i)}" data-reveal>
          <div class="bg-ribbon" aria-hidden="true"><i></i><i></i>${I.tie.replace('<svg', '<svg class="bg-ribbon__knot"')}</div>
          <p class="bg-event__no">Acara ${i + 1}</p>
          <h3 class="bg-event__title">${h.esc(title(e))}</h3>
          <div class="bg-event__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          <p class="bg-event__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="bg-event__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="bg-event__btns">
            <a class="bg-btn bg-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="bg-btn bg-btn--sm bg-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label, i) => `<div class="bg-cd__tile bg-cd__tile--${side(i)}"><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy, i) => `
        <article class="bg-gift bg-gift--${side(i)}" data-reveal>
          <i class="bg-gift__ico" aria-hidden="true">${I.gift}</i>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="bg-btn bg-btn--sm bg-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: latar terbelah pink | krem | biru, balon "?" raksasa, "Boy or Girl?" -->
<section class="bg-cover" id="cover" data-shot="cover">
  <div class="bg-split" aria-hidden="true"><i class="bg-split__mid"></i>
    <i class="bg-dot" style="left:9%;top:9%;--c:${C.pinkD}"></i><i class="bg-dot" style="left:88%;top:12%;--c:${C.blueD}"></i><i class="bg-dot bg-dot--s" style="left:20%;top:30%;--c:${C.gold}"></i><i class="bg-dot bg-dot--s" style="left:78%;top:33%;--c:${C.gold}"></i>
    <i class="bg-dot" style="left:6%;top:72%;--c:${C.pinkD}"></i><i class="bg-dot" style="left:92%;top:76%;--c:${C.blueD}"></i><i class="bg-dot bg-dot--s" style="left:14%;top:92%;--c:${C.blueD}"></i><i class="bg-dot bg-dot--s" style="left:84%;top:93%;--c:${C.pinkD}"></i>
  </div>
  <p class="bg-c-kick"><span>${h.esc(title(e0))}</span>${c.age ? `<i>?</i><span>${h.esc(c.age)}</span>` : ''}</p>
  <div class="bg-c-art">${ART()}${BADGE('pink', 'bg-c-badge bg-c-badge--l')}${BADGE('blue', 'bg-c-badge bg-c-badge--r')}</div>
  ${WORD('bg-c-word')}
  <div class="bg-c-names">
    <h1>${h.esc(names)}</h1>
    <p>Ikut tebak bersama kami: <b>${h.esc(baby)}</b> itu pink atau biru?</p>
  </div>
  <div class="bg-c-guest">
    <small>Untuk</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>tamu tim tebak kami</span>
  </div>
  ${dt0 ? `<p class="bg-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="bg-c-actions"><button type="button" class="bg-btn bg-btn--big" data-open>${I.balloon}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: balon "?" bergoyang → jarum mendekat → POP! konfeti pink & biru → "Boy or Girl?" + nama -->
  <div class="bg-op" aria-hidden="true">
    <div class="bg-split"><i class="bg-split__mid"></i></div>
    <div class="bg-op__stage">
      <svg class="bg-op__bal" viewBox="-80 -80 160 230"><path d="M0 68C-9 80 9 90 0 102S-6 120 0 128S6 140 0 150" fill="none" stroke="${C.ink}" stroke-width="1.3" opacity=".6"/>${QBAL()}</svg>
      <svg class="bg-op__pin" viewBox="0 0 120 30"><path d="M4 15H86" stroke="#9aa0a8" stroke-width="3" stroke-linecap="round"/><path d="M0 15l8-2.4v4.8z" fill="#9aa0a8"/><circle cx="98" cy="15" r="12" fill="${C.gold}" stroke="#b08530" stroke-width="2"/><circle cx="94" cy="11" r="3.4" fill="#fff" opacity=".6"/></svg>
      <i class="bg-op__ring"></i><i class="bg-op__ring bg-op__ring--b"></i>
      <p class="bg-op__pop">POP!</p>
      <div class="bg-op__conf">${CONFETTI(56, 7, 230)}</div>
    </div>
    ${WORD('bg-op__word')}
    <p class="bg-op__sub">Ikut tebak bersama kami!</p>
    <p class="bg-op__names">${h.esc(names)}</p>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + calon bayi + lencana tim -->
  <section class="bg-sec bg-sec--split bg-hello" data-shot="couple">
    <p class="bg-hi" data-reveal>Halo, Bapak/Ibu/Saudara/i!</p>
    <p class="bg-lead" data-reveal>Dengan penuh rasa syukur, kami ingin berbagi kabar bahagia: buah hati kami sedang tumbuh sehat di dalam kandungan${c.age ? ` dan kini memasuki usia <b>${h.esc(c.age)}</b>` : ''}. Laki-laki atau perempuan? Ayo ikut menebak dan merayakannya bersama kami!</p>
    <article class="bg-baby" data-reveal>
      <div class="bg-baby__pic">
        ${photo ? `<figure class="bg-photo">${h.img(photo, 'Foto ' + names)}<figcaption>${h.esc(names)}</figcaption></figure>` : MOM}
      </div>
      <p class="bg-baby__kick">Sedang dinanti dengan penuh cinta</p>
      <h2 class="bg-baby__name">${h.esc(baby)}</h2>
      <div class="bg-teams">${BADGE('pink')}<span class="bg-teams__vs">vs</span>${BADGE('blue')}</div>
      ${facts.length ? `<ul class="bg-facts">${facts.map(([k, v], i) => `<li class="bg-facts--${['pink', 'gold', 'blue'][i]}"><small>${k}</small><b>${h.esc(v)}</b></li>`).join('')}</ul>` : ''}
    </article>
  </section>

  ${g.name || b.name ? `
  <section class="bg-sec bg-sec--cream bg-parents-sec">
    ${head('', 'Dengan penuh syukur', 'Calon Ayah &amp; Bunda')}
    <div class="bg-parents">
      ${parent(g, 'Calon Ayah', 'blue', I.tie)}
      ${g.name && b.name ? `<span class="bg-parents__amp" aria-hidden="true">&amp;</span>` : ''}
      ${parent(b, 'Calon Bunda', 'pink', I.bow)}
    </div>
    ${c.meaning ? `<figure class="bg-hope" data-reveal><small>Harapan kami untukmu, ${h.esc(baby)}</small><p>${h.esc(c.meaning)}</p><figcaption>${h.esc(names)}</figcaption></figure>` : ''}
    <p class="bg-pray" data-reveal>Mohon doa restu agar ibu dan calon buah hati diberi kesehatan dan kelancaran hingga persalinan.</p>
  </section>` : ''}

  ${d.quote ? `
  <section class="bg-sec bg-sec--ink bg-quote-sec">
    <svg class="bg-quote__q" viewBox="-60 -64 120 140" aria-hidden="true">${QBAL()}</svg>
    <figure class="bg-quote" data-reveal><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara: kartu berpita pink/biru + dress code + hitung mundur ubin pink/biru -->
  <section class="bg-sec bg-sec--blue bg-events">
    ${head('events', 'Catat tanggalnya, ya!', 'Waktu &amp; Tempat')}
    <div class="bg-events__list">${d.events.map(event).join('')}</div>
    ${d.dress ? `<div class="bg-dress" data-reveal>
      <span class="bg-dress__ico"><i>${I.bow}</i><i>${I.tie}</i></span>
      <div><small>Dress code</small><b>${h.esc(d.dress)}</b></div>
    </div>` : ''}
    ${d.contact ? `<div class="bg-contact" data-reveal>
      <p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>
      ${wa ? `<a class="bg-btn bg-btn--sm bg-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="bg-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="bg-cd__cap">Menuju hari tebak-tebakan</p>
      <div class="bg-cd__row">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="bg-sec bg-sec--pink bg-prog-sec">
    ${head('', 'Seru-seruan bersama', 'Rangkaian Acara')}
    <ol class="bg-prog">${d.program.map((p, i) => `
      <li class="bg-prog--${side(i)}" data-reveal>
        <span class="bg-prog__ico">${progIcon(p.title)}</span>
        <div>${p.time ? `<small>${h.esc(p.time)}</small>` : `<small>${i + 1}</small>`}<b>${h.esc(p.title)}</b></div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="bg-sec bg-sec--cream bg-menu-sec">
    ${head('', 'Sambil bercengkerama', 'Camilan &amp; Hidangan')}
    <article class="bg-menu" data-reveal>
      <ul>${d.dishes.map((x, i) => `<li><i class="bg-menu--${side(i)}"></i><b>${h.esc(x)}</b></li>`).join('')}</ul>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="bg-sec bg-sec--split bg-story-sec">
    ${head('story', 'Dari dua garis hingga hari ini', 'Cerita Menanti')}
    <ol class="bg-story">${d.story.map((s, i) => `
      <li class="bg-story--${side(i)}" data-reveal>
        <span class="bg-story__no">${i + 1}</span>
        <div class="bg-story__card">${s.date ? `<small>${h.esc(s.date)}</small>` : ''}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="bg-sec bg-sec--cream">
    ${head('gallery', 'Momen manis', 'Galeri')}
    <div class="bg-gallery">${d.gallery.map((u, i) => `
      <button class="bg-shot bg-shot--${side(i)}" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP + tebakan visual (ditempel ke ucapan saat dikirim) -->
  <section class="bg-sec bg-sec--split bg-rsvp">
    ${head('rsvp', 'Konfirmasi kehadiran', 'Ikut Merayakan?')}
    <form class="bg-form" data-rsvp data-reveal>
      <p class="bg-form__h"><svg class="bg-form__q" viewBox="-60 -64 120 136" aria-hidden="true">${QBAL()}</svg><span>Kabari kami, ya! Jangan lupa pilih tim tebakanmu untuk ${h.esc(baby)}.</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="Nama kamu"></label>
      <fieldset class="bg-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah tamu<select name="jumlah">${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <fieldset class="bg-guess"><legend>Tebakanmu?</legend>
        <label class="bg-guess--pink"><input type="radio" name="tebakan" value="Pink"><span>${I.bow}<b>Team Pink</b><em>Perempuan</em></span></label>
        <label class="bg-guess--blue"><input type="radio" name="tebakan" value="Biru"><span>${I.tie}<b>Team Biru</b><em>Laki-laki</em></span></label>
      </fieldset>
      <label>Doa untuk Bunda &amp; ${h.esc(baby)}<textarea name="ucapan" rows="3" maxlength="480" placeholder="Tulis doa & harapan terbaikmu"></textarea></label>
      <button type="submit" class="bg-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="bg-form__done" data-rsvp-done hidden>Yay, terima kasih! Konfirmasi &amp; tebakanmu sudah kami terima.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="bg-sec bg-sec--pink bg-gifts" data-shot="gift">
    ${head('', 'Wishlist &amp; tanda kasih', 'Kado untuk Si Kecil')}
    <p class="bg-lead" data-reveal>Doa dan kehadiranmu sudah jadi kado terindah. Bila ingin mengirim tanda kasih untuk ${h.esc(baby)}, bisa melalui:</p>
    ${d.gifts.map((x, i) => gift(h.esc(x.bank), `<b class="bg-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number, i)).join('')}
    ${d.giftAddress ? gift('Kirim kado ke', '', h.esc(d.giftAddress), d.giftAddress, d.gifts.length) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="bg-sec bg-sec--blue bg-wishes-sec">
    ${head('wishes', 'Pesan &amp; tebakan tamu', 'Doa &amp; Ucapan')}
    <div class="bg-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="bg-footer">
    <div class="bg-split" aria-hidden="true"><i class="bg-split__mid"></i></div>
    <div class="bg-footer__art">${ART('bg-art--foot')}</div>
    <p class="bg-footer__big">Sampai jumpa di pesta tebakan!</p>
    <p class="bg-closing" data-reveal>Terima kasih atas doa dan kasih sayang untuk Bunda dan ${h.esc(baby)}. Pink atau biru, semoga persalinan nanti lancar dan si kecil lahir sehat, membawa banyak kebahagiaan.</p>
    <small class="bg-footer__cap">Dengan sayang, kami yang menanti</small>
    <p class="bg-footer__names">${h.esc(names)}</p>
    ${d.photoCredit ? `<small class="bg-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="bg-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="bg-lightbox" hidden><button class="bg-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="bg-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const m = String(w.ucapan || '').match(GUESS);
      const team = m ? (m[1].toLowerCase() === 'pink' ? 'pink' : 'blue') : '';
      const text = m ? String(w.ucapan).replace(GUESS, '').trim() : w.ucapan;
      return `<article class="bg-wish${team ? ' bg-wish--' + team : ''}"><span class="bg-wish__ico">${team === 'pink' ? I.bow : team === 'blue' ? I.tie : I.balloon}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header>${team ? `<em class="bg-wish__team">Tebakan: Team ${team === 'pink' ? 'Pink' : 'Biru'}</em>` : ''}${text ? `<p>${h.esc(text)}</p>` : ''}</div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.bg-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
      // Tebakan (Team Pink / Team Biru) ditempel di depan ucapan sebelum mesin membaca form (fase capture),
      // jadi tetap memakai kolom RSVP biasa: "Tebakan: Pink — doa…". Awalan lama dibuang dulu agar tidak dobel.
      root.addEventListener('submit', (ev) => {
        const form = ev.target;
        if (!form || !form.matches || !form.matches('form[data-rsvp]')) return;
        const ta = form.elements.ucapan; if (!ta) return;
        const pick = form.querySelector('input[name="tebakan"]:checked');
        const base = ta.value.replace(GUESS, '').trim();
        ta.value = pick ? `Tebakan: ${pick.value}${base ? ' — ' + base : ''}` : base;
      }, true);
    },

    onOpen(root) {
      // isi sampul memudar → balon "?" raksasa bergoyang → jarum pentul emas mendekat → POP! (cincin + konfeti pink & biru
      // sama banyak, tanpa membocorkan jenis kelamin) → "Boy or Girl?" → "Ikut tebak bersama kami!" + nama → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5000);
        setTimeout(() => cover.classList.add('is-reveal'), 5300);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5700);
      });
    },
  };
})();
