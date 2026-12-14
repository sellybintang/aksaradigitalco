/* Tema 75 — Salju Ceria (Perayaan Natal anak / Sekolah Minggu / pesta Natal kantor)
 * Natal yang ceria & terang: langit biru es, salju putih, merah permen & hijau mint. Motif: manusia salju ramah
 * yang melambai, permen tongkat, kepingan salju, sarung tangan rajut, rusa kutub lucu, kue jahe berbentuk orang
 * (generik), kado & pohon cemara bersalju. Font bulat menggelembung (Fredoka) + Nunito.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa karakter komersial, logo, atau merek apa pun).
 * Sampul: pemandangan salju dengan manusia salju melambai, rusa, kado & permen tongkat; kartu es bertopi salju
 * "Kepada Yth." untuk tamu.
 * "Buka Undangan": bola salju kaca jatuh ke layar lalu diguncang, salju di dalamnya berputar, kaca "meletus"
 * jadi hujan kepingan salju & konfeti, manusia salju membesar dan melambai, lalu "Selamat Natal!" + penyelenggara muncul.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Sekolah Minggu Gereja Taman Kencana") · anak_panggilan = nama singkat
 *   anak_angkatan = "Natal 2027" · anak_keterangan = tema Natal (opsional) · anak_arti = sambutan panitia / gembala (opsional)
 *   pria_nama = ketua panitia (opsional) · narahubung (opsional) · dress_code (opsional) · foto_sampul / anak_foto (opsional)
 *   akad_* = acara 1 (bawaan "Perayaan Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah")
 *   kutipan (ayat Alkitab) · jamuan · cerita · galeri · rekening / alamat_kado = Persembahan Kasih (hanya tampil bila diisi)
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
    flake: svg('<path d="M12 2.5v19M3.8 7.25l16.4 9.5M3.8 16.75l16.4-9.5M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5M4 10.3l3.4.9-.9 3.4M20 10.3l-3.4.9.9 3.4"/>'),
    gift: svg('<rect x="3.5" y="9" width="17" height="11" rx="1.5"/><path d="M2.5 9h19M12 9v11M12 9S10.5 4 7.8 4.6C5.4 5.2 7 9 12 9zm0 0s1.5-5 4.2-4.4C18.6 5.2 17 9 12 9z"/>'),
    star: svg('<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6 6.7 19.5l1.1-5.9L3.4 9.5l6-.8z"/>'),
    mic: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7"/>'),
    heart: svg('<path d="M12 20s-7-4.4-9.3-9A5.2 5.2 0 0 1 12 6.2 5.2 5.2 0 0 1 21.3 12C19 16.6 12 20 12 20z"/>'),
  };
  const C = { red: '#e8424f', redD: '#c22f3c', mint: '#3fbf9f', mintL: '#9be5d1', sky: '#bfe6f7', ice: '#eaf7fd', navy: '#1f4e79', ink: '#22405e', sun: '#ffc94a', cookie: '#c97f45', brown: '#8a5a35' };

  // PRNG kecil berbiji agar butir salju selalu di posisi yang sama
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // ---------- ilustrasi ----------
  // manusia salju (kotak 0 0 200 240), lengan kanan melambai (.sc-arm)
  const SNOWMAN = (scarf = C.mint, hat = C.red) => `
    <ellipse cx="100" cy="230" rx="74" ry="9" fill="#9fcfe8" opacity=".55"/>
    <circle cx="100" cy="178" r="52" fill="#d5ebf8"/><circle cx="95" cy="172" r="47" fill="#fff"/>
    <circle cx="100" cy="112" r="40" fill="#d5ebf8"/><circle cx="96" cy="107" r="36" fill="#fff"/>
    <g class="sc-arm-l"><path d="M64 112L28 94M40 100l-6-14" stroke="${C.brown}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M30 96c-8 4-16-2-14-10s9-10 13-8l2-5c3-1 5 1 4 4l-2 5c4 3 4 11-3 14z" fill="${hat}"/><path d="M33 96l-5 3" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    <g class="sc-arm"><path d="M136 112L170 82M160 90l12 -2" stroke="${C.brown}" stroke-width="4.5" stroke-linecap="round" fill="none"/>
      <path d="M172 84c-4-7 0-16 8-16s12 6 11 11l5 1c2 2 1 5-2 5l-5-1c-1 5-11 8-17 0z" fill="${scarf}"/><path d="M170 82l4 5" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>
    <circle cx="100" cy="58" r="32" fill="#d5ebf8"/><circle cx="97" cy="54" r="29" fill="#fff"/>
    <circle cx="100" cy="100" r="4.6" fill="${C.red}"/><circle cx="100" cy="119" r="4.6" fill="${C.red}"/><circle cx="100" cy="164" r="5.2" fill="${scarf}"/><circle cx="100" cy="184" r="5.2" fill="${C.sun}"/>
    <circle cx="88" cy="52" r="4.2" fill="${C.ink}"/><circle cx="112" cy="52" r="4.2" fill="${C.ink}"/><circle cx="89.5" cy="50.5" r="1.4" fill="#fff"/><circle cx="113.5" cy="50.5" r="1.4" fill="#fff"/>
    <ellipse cx="80" cy="64" rx="6.5" ry="3.8" fill="#ff9aa8" opacity=".75"/><ellipse cx="120" cy="64" rx="6.5" ry="3.8" fill="#ff9aa8" opacity=".75"/>
    <path d="M100 58l26 6-26 5z" fill="#ff8a2b"/><path d="M106 60l2 7M114 62l1 4" stroke="#e06d15" stroke-width="1.4"/>
    <path d="M88 72q12 10 24 0" stroke="${C.ink}" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    <path d="M67 40c0-30 66-30 66 0z" fill="${hat}"/><path d="M80 24l6 14M100 16v22M120 24l-6 14" stroke="#fff" stroke-width="3" opacity=".35"/>
    <rect x="63" y="36" width="74" height="13" rx="6.5" fill="#fff"/><circle cx="100" cy="14" r="9.5" fill="#fff"/><circle cx="97" cy="11" r="3" fill="#e6f3fb"/>
    <path d="M66 86q34 16 68 0v12q-34 16-68 0z" fill="${scarf}"/><path d="M80 91v12M94 94v12M108 94v12M122 91v12" stroke="#fff" stroke-width="3.4" opacity=".85"/>
    <path d="M112 98l12 34-14 3-8-36z" fill="${scarf}"/><path d="M110 118l12-2M113 127l11-2" stroke="#fff" stroke-width="3" opacity=".85"/>`;
  // rusa kutub lucu (kotak 0 0 160 160)
  const REINDEER = `
    <ellipse cx="80" cy="152" rx="52" ry="6" fill="#9fcfe8" opacity=".55"/>
    <path d="M42 98c-8-4-14 2-12 8" stroke="#a0663c" stroke-width="7" stroke-linecap="round" fill="none"/>
    <rect x="50" y="112" width="11" height="36" rx="5.5" fill="#a0663c"/><rect x="98" y="112" width="11" height="36" rx="5.5" fill="#a0663c"/>
    <ellipse cx="80" cy="106" rx="42" ry="27" fill="#b97a4a"/><ellipse cx="84" cy="114" rx="22" ry="12" fill="#e2b78c"/>
    <rect x="62" y="116" width="11" height="34" rx="5.5" fill="#b97a4a"/><rect x="86" y="116" width="11" height="34" rx="5.5" fill="#b97a4a"/>
    <path d="M62 144h11v4a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3zM86 144h11v4a3 3 0 0 1-3 3h-5a3 3 0 0 1-3-3z" fill="#6b4226"/>
    <path d="M102 96c4-14 6-24 10-34l18 6c-4 12-8 22-14 34z" fill="#b97a4a"/>
    <path d="M104 46c-6-10-4-22 2-30M105 34c-8-2-12-8-12-14M107 24c4-4 4-10 2-14" stroke="#7a4a28" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <path d="M128 44c4-12 12-20 20-24M136 32c-2-8 0-14 4-18M142 26c6 0 10 2 14 6" stroke="#7a4a28" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <ellipse cx="96" cy="54" rx="11" ry="6" transform="rotate(-30 96 54)" fill="#a0663c"/><ellipse cx="96" cy="54" rx="6" ry="3" transform="rotate(-30 96 54)" fill="#f2b8a8"/>
    <circle cx="118" cy="60" r="22" fill="#c98b58"/><ellipse cx="134" cy="72" rx="15" ry="11" fill="#e7c09a"/>
    <ellipse cx="146" cy="69" rx="6.5" ry="5.5" fill="#5a331c"/><circle cx="144" cy="67" r="1.8" fill="#fff" opacity=".7"/>
    <circle cx="117" cy="55" r="4" fill="${C.ink}"/><circle cx="118.5" cy="53.5" r="1.3" fill="#fff"/><ellipse cx="111" cy="66" rx="5" ry="3" fill="#ff9aa8" opacity=".7"/>
    <path d="M132 80q6 4 10 0" stroke="#6b4226" stroke-width="2.2" stroke-linecap="round" fill="none"/>
    <path d="M100 90q14 10 30-2l3 9q-18 12-36 2z" fill="${C.red}"/><circle cx="116" cy="99" r="5.5" fill="${C.sun}" stroke="#d99a1e" stroke-width="1.5"/>`;
  // kue jahe berbentuk orang (generik), kotak 0 0 60 70
  const COOKIE = (cls = '', b1 = C.red, b2 = C.mint) => `<svg class="sc-cookie ${cls}" viewBox="0 0 60 70" aria-hidden="true">
    <path d="M30 2a12 12 0 0 1 10 18.5c3 1 5 3 6 4.5l9 3c5 2 4 10-2 10l-8-2 1 12 7 9c3 5-3 10-8 6L30 54l-15 9.5c-5 4-11-1-8-6l7-9 1-12-8 2c-6 0-7-8-2-10l9-3c1-1.5 3-3.5 6-4.5A12 12 0 0 1 30 2z" fill="${C.cookie}"/>
    <path d="M8 31q3 3 6 0t6 0M40 31q3 3 6 0t6 0M13 57q3-3 6 0M41 57q3-3 6 0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cx="25.5" cy="12" r="2" fill="#4a2a14"/><circle cx="34.5" cy="12" r="2" fill="#4a2a14"/><path d="M25 17q5 4 10 0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>
    <circle cx="30" cy="30" r="2.8" fill="${b1}"/><circle cx="30" cy="39" r="2.8" fill="${b2}"/><circle cx="30" cy="48" r="2.8" fill="${b1}"/></svg>`;
  // permen tongkat
  const CANE = (cls = '', bow = C.mint) => `<svg class="sc-cane ${cls}" viewBox="0 0 44 124" aria-hidden="true">
    <path d="M30 118V36a13 13 0 0 0-26 0" stroke="#fff" stroke-width="11" stroke-linecap="round" fill="none"/>
    <path d="M30 118V36a13 13 0 0 0-26 0" stroke="${C.red}" stroke-width="11" stroke-dasharray="7 8" fill="none"/>
    <path d="M30 70c-10-8-16-4-14 2s10 4 14-2zm0 0c10-8 16-4 14 2s-10 4-14-2z" fill="${bow}"/><path d="M28 72l-6 14M32 72l6 14" stroke="${bow}" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="71" r="3.5" fill="${bow}"/></svg>`;
  const FLAKE = (cls = '', c = '#fff') => `<svg class="sc-flake ${cls}" viewBox="-12 -12 24 24" aria-hidden="true"><g stroke="${c}" stroke-width="1.7" stroke-linecap="round" fill="none">${[0, 60, 120].map((a) => `<g transform="rotate(${a})"><path d="M0-10.5V10.5M-3-8l3 3 3-3M-3 8l3-3 3 3"/></g>`).join('')}</g><circle r="1.8" fill="${c}"/></svg>`;
  const GIFT = (x, y, s, box, rib) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="2" y="16" width="46" height="34" rx="4" fill="${box}"/><rect x="0" y="9" width="50" height="11" rx="3" fill="${box}"/><rect x="0" y="9" width="50" height="11" rx="3" fill="#000" opacity=".08"/>
    <rect x="21" y="9" width="8" height="41" fill="${rib}"/><path d="M25 9c-8-10-18-8-16-2s10 4 16 2zm0 0c8-10 18-8 16-2s-10 4-16 2z" fill="${rib}"/></g>`;
  const TREE = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="25" y="86" width="10" height="14" rx="2" fill="${C.brown}"/>
    <path d="M30 0L52 36H42L60 64H48L64 90H-4L12 64H0L18 36H8z" fill="${C.mint}"/><path d="M10 36q20 8 40 0M4 64q26 9 52 0M-2 89q32 8 64 0" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none"/>
    <circle cx="22" cy="52" r="3.5" fill="${C.red}"/><circle cx="40" cy="74" r="3.5" fill="${C.sun}"/><circle cx="18" cy="78" r="3.5" fill="#fff"/><circle cx="36" cy="28" r="3" fill="${C.red}"/>
    <path d="M30-12l3 6 6.5 1-4.7 4.4 1.1 6.4L30 2.8 24.1 5.8l1.1-6.4L20.5-5l6.5-1z" fill="${C.sun}"/></g>`;
  // pemandangan salju sampul (kotak 0 0 400 270)
  const SCENE = (cls = '') => `<svg class="sc-scene ${cls}" viewBox="0 0 400 270" aria-hidden="true">
    <path d="M0 196C60 170 120 176 180 190S300 168 400 186V270H0Z" fill="#dff1fb"/>
    ${TREE(14, 108, 0.95)}${TREE(330, 120, 0.82)}
    <g class="sc-scene__rein" transform="translate(252 98) scale(.86)">${REINDEER}</g>
    ${GIFT(34, 208, 0.82, C.red, '#fff')}${GIFT(72, 220, 0.6, C.mint, C.red)}${GIFT(300, 226, 0.56, C.sun, C.red)}
    <path d="M0 238C70 222 130 228 200 236S330 224 400 232V270H0Z" fill="#fff"/>${cls ? '<rect x="-60" y="266" width="520" height="400" fill="#fff"/>' : ''}
    <g class="sc-scene__man" transform="translate(108 4) scale(1.04)">${SNOWMAN()}</g>
    <g transform="translate(96 178) scale(.56)">${CANE().replace(/<\/?svg[^>]*>/g, '')}</g>
  </svg>`;
  // topi salju untuk kartu es (menempel di tepi atas kartu)
  const CAP = `<svg class="sc-cap" viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><path d="M0 26C0 12 14 6 26 12C34 0 58 0 66 10C76 2 96 4 102 14C112 4 136 2 146 12C156 0 182 2 190 12C200 4 222 4 230 14C240 4 262 4 270 12C282 6 300 12 300 26V30C292 30 290 40 284 40S278 30 270 30H214C206 30 206 44 198 44S190 30 182 30H120C112 30 112 38 106 38S100 30 92 30H40C32 30 32 42 25 42S18 30 10 30H0Z" fill="#fff"/><path d="M8 20C40 14 70 22 110 17S200 14 240 19S290 16 296 20" stroke="#d6ecf8" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  // bola salju kaca untuk animasi buka (kotak 0 0 300 340)
  const GLOBE = (() => {
    const r = rng(25);
    let dots = '';
    for (let k = 0; k < 34; k++) {
      const a = r() * Math.PI * 2, d = 18 + r() * 84;
      dots += `<circle cx="${(150 + Math.cos(a) * d).toFixed(1)}" cy="${(150 + Math.sin(a) * d).toFixed(1)}" r="${(1.8 + r() * 2.8).toFixed(1)}" fill="#fff"/>`;
    }
    return `<svg class="sc-globe" viewBox="0 0 300 340" aria-hidden="true">
      <defs><clipPath id="sc-gclip"><circle cx="150" cy="150" r="114"/></clipPath></defs>
      <g class="sc-gb-base"><ellipse cx="150" cy="268" rx="88" ry="13" fill="${C.redD}"/>
        <path d="M66 268H234L250 322Q150 340 50 322Z" fill="${C.red}"/><rect x="58" y="286" width="184" height="13" fill="${C.sun}"/>
        ${[78, 104, 130, 156, 182, 208].map((x, i) => `<circle cx="${x + 6}" cy="${i % 2 ? 312 : 310}" r="4" fill="${i % 2 ? C.mintL : '#fff'}"/>`).join('')}</g>
      <g class="sc-gb-glass"><circle cx="150" cy="150" r="118" fill="#cfeefb" opacity=".72"/></g>
      <g clip-path="url(#sc-gclip)">
        <path class="sc-gb-ground" d="M20 224C70 204 230 204 280 224V280H20Z" fill="#fff"/>
        <ellipse class="sc-gb-pile" cx="150" cy="238" rx="96" ry="16" fill="#fff"/>
        <g opacity=".9">${TREE(52, 150, 0.6)}${TREE(212, 156, 0.52)}</g>
      </g>
      <g class="sc-gb-man"><g transform="translate(90 70) scale(.6)">${SNOWMAN()}</g></g>
      <g class="sc-swirl" clip-path="url(#sc-gclip)"><g class="sc-swirl__in">${dots}</g></g>
      <g class="sc-gb-glass"><circle cx="150" cy="150" r="118" fill="none" stroke="#fff" stroke-width="6"/>
        <path d="M70 92A96 96 0 0 1 128 46" stroke="#fff" stroke-width="9" stroke-linecap="round" fill="none" opacity=".8"/><circle cx="62" cy="114" r="5" fill="#fff" opacity=".8"/></g>
    </svg>`;
  })();
  // konfeti & kepingan salju saat kaca meletus
  const BURST = (() => {
    const cols = ['#fff', C.red, C.mint, C.sun, '#fff', C.sky];
    return Array.from({ length: 22 }, (_, i) => {
      const a = Math.round((i / 22) * 360 + (i % 3) * 7), dist = 110 + (i % 4) * 38;
      return i % 3 === 0 ? `<i class="sc-bf" style="--a:${a}deg;--r:${dist}px">${FLAKE('', '#fff')}</i>` : `<i class="sc-bd" style="--a:${a}deg;--r:${dist}px;background:${cols[i % cols.length]}"></i>`;
    }).join('');
  })();

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim();
      const tagline = c.info || 'Sukacita Natal untuk Semua';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Perayaan Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const head = (shot, tag, text) => `<header class="sc-head"><span class="sc-kick"${shot ? ` data-shot="${shot}"` : ''}>${tag}</span><h2>${text}</h2><i class="sc-head__cane" aria-hidden="true"></i></header>`;
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        const month = full.replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <article class="sc-card sc-ev ${i % 2 ? 'sc-ev--b' : ''}" data-reveal>
          ${CAP}
          <span class="sc-ev__ico">${i % 2 ? `<svg viewBox="0 0 50 50" aria-hidden="true">${GIFT(0, 0, 1, C.mint, C.red)}</svg>` : COOKIE()}</span>
          <p class="sc-ev__no">Acara ${i + 1}</p>
          <h3 class="sc-ev__title">${h.esc(title(e))}</h3>
          <div class="sc-ev__date"><b>${dt ? dt.getDate() : ''}</b><div><span>${h.esc(full.split(',')[0])}</span><em>${h.esc(month)}</em></div></div>
          ${i === 0 && d.speaker ? `<p class="sc-ev__speaker">${I.mic}<span><small>Pelayan Firman</small>${h.esc(d.speaker)}</span></p>` : ''}
          <p class="sc-ev__line">${I.clock}<span>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</span></p>
          ${e.place || e.address ? `<div class="sc-ev__place">${I.pin}<div>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>` : ''}
          <div class="sc-ev__btns">
            <a class="sc-btn sc-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="sc-btn sc-btn--sm sc-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const ball = (k, label) => `<div class="sc-ball"><span class="sc-ball__b"><b data-cd="${k}">00</b></span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="sc-card sc-kas" data-reveal>
          ${CAP}<span class="sc-kas__ico">${I.gift}</span>
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="sc-btn sc-btn--sm sc-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;

      return `
<!-- Sampul: pemandangan salju, manusia salju melambai, kartu es untuk tamu -->
<section class="sc-cover" id="cover" data-shot="cover">
  <div class="sc-snow" aria-hidden="true"></div>
  <div class="sc-c-hang" aria-hidden="true">
    <span style="left:7%;--l:46px;--k:0"><i class="sc-orn" style="background:${C.red}"></i></span>
    <span style="left:19%;--l:82px;--k:1">${FLAKE('', '#fff')}</span>
    <span style="right:19%;--l:70px;--k:2">${FLAKE('', '#fff')}</span>
    <span style="right:7%;--l:40px;--k:3"><i class="sc-orn" style="background:${C.mint}"></i></span>
  </div>
  <p class="sc-c-top"><span>Perayaan Natal</span>${yearTxt ? `<i></i><span>${h.esc(yearTxt)}</span>` : ''}</p>
  <div class="sc-c-scene">${SCENE()}</div>
  <div class="sc-c-name">
    <p class="sc-ribbon"><span>${h.esc(tagline)}</span></p>
    ${d.subtheme ? `<p class="sc-c-sub">${h.esc(d.subtheme)}</p>` : ''}
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="sc-c-full">${h.esc(name)}</p>` : ''}
  </div>
  <div class="sc-card sc-c-guest">
    ${CAP}
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga &amp; adik-adik</span>
  </div>
  ${dt0 ? `<p class="sc-c-date">${I.cal}<span>${h.esc(h.date(e0.start))}</span></p>` : ''}
  <div class="sc-c-actions"><button type="button" class="sc-btn sc-btn--big" data-open>${I.flake}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: bola salju kaca diguncang → salju berputar → kaca meletus → manusia salju melambai -->
  <div class="sc-op" aria-hidden="true">
    <div class="sc-op__txt">
      <p class="sc-op__kick">Selamat Natal!</p>
      <p class="sc-op__name">${h.esc(name)}</p>
      <p class="sc-op__tag">${h.esc(tagline)}</p>
    </div>
    <div class="sc-op__globe">${GLOBE}<div class="sc-op__burst">${BURST}</div></div>
  </div>
</section>

<main id="main">
  <!-- 1. Salam + penyelenggara -->
  <section class="sc-sec sc-sec--ice sc-fam" data-shot="couple">
    ${CANE('sc-deco sc-deco--l')}${FLAKE('sc-deco sc-deco--r', '#9fd3ee')}
    <p class="sc-hello" data-reveal>Salam damai Natal!</p>
    <p class="sc-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i, keluarga terkasih, serta adik-adik semua untuk hadir dan merayakan kelahiran Tuhan Yesus bersama kami dalam Ibadah &amp; Perayaan Natal:</p>
    <article class="sc-card sc-host" data-reveal>
      ${CAP}
      <div class="sc-host__pic">
        ${photo ? `<figure class="sc-photo">${h.img(photo, 'Foto ' + name)}</figure>`
          : `<div class="sc-medal"><svg viewBox="0 0 200 240" aria-hidden="true">${SNOWMAN(C.red, C.mint)}</svg></div>`}
      </div>
      <p class="sc-host__kick">Penyelenggara</p>
      <h3 class="sc-host__name">${h.esc(name)}</h3>
      ${yearTxt ? `<span class="sc-badge">${I.star}<span>${h.esc(yearTxt)}</span></span>` : ''}
      <p class="sc-host__tag">“${h.esc(tagline)}”</p>
      ${d.subtheme ? `<p class="sc-host__sub">${h.esc(d.subtheme)}</p>` : ''}
      ${g.name || d.contact ? `<ul class="sc-host__facts">
        ${g.name ? `<li>${I.user}<span><small>Ketua Panitia</small>${h.esc(g.name)}</span></li>` : ''}
        ${d.contact ? `<li>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></li>` : ''}
      </ul>` : ''}
    </article>
    ${c.meaning ? `<figure class="sc-letter" data-reveal>${COOKIE('sc-letter__cookie')}<small>Sepatah kata dari panitia</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>— ${h.esc(g.name)}, Ketua Panitia</figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="sc-sec sc-sec--sky sc-word">
    ${head('', 'Firman Tuhan', 'Kabar Sukacita')}
    <figure class="sc-card sc-quote" data-reveal>${CAP}<span class="sc-quote__star">${I.star}</span><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- 2. Acara (kartu es bertopi salju) + hitung mundur bola salju -->
  <section class="sc-sec sc-sec--mint sc-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="sc-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<div class="sc-notes" data-reveal>
      ${d.dress ? `<p>${I.shirt}<span><small>Dress Code</small>${h.esc(d.dress)}</span></p>` : ''}
      ${d.contact ? `<p>${I.chat}<span><small>Narahubung</small>${h.esc(d.contact)}</span></p>` : ''}
      ${wa ? `<a class="sc-btn sc-btn--sm sc-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </div>` : ''}
    ${e0.start ? `<div class="sc-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="sc-count__cap">Menghitung hari menuju Natal</p>
      <div class="sc-count__row">${ball('d', 'Hari')}${ball('h', 'Jam')}${ball('m', 'Menit')}${ball('s', 'Detik')}</div>
      <div class="sc-count__ground">${CANE('sc-count__cane')}${COOKIE('sc-count__cookie')}${CANE('sc-count__cane sc-count__cane--r', C.red)}</div>
    </div>` : ''}
  </section>

  ${d.program.length ? `
  <section class="sc-sec sc-sec--sky sc-prog-sec">
    ${head('', 'Rundown Ceria', 'Susunan Acara')}
    <ol class="sc-card sc-prog" data-reveal>
      ${CAP}${d.program.map((p, i) => `
      <li class="sc-prog__it"><span class="sc-prog__no" style="--c:${[C.red, C.mint, C.sun][i % 3]}">${i + 1}</span><div>${p.time ? `<small class="sc-prog__time">${h.esc(p.time)}</small>` : ''}<b>${h.esc(p.title)}</b></div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="sc-sec sc-sec--ice sc-menu">
    ${head('', 'Makan Bersama', 'Hidangan Natal')}
    <article class="sc-card sc-dish" data-reveal>
      ${CAP}
      <ul>${d.dishes.map((x, i) => `<li>${COOKIE('', i % 2 ? C.mint : C.red, i % 2 ? C.red : C.mint)}<b>${h.esc(x)}</b></li>`).join('')}</ul>
      <p class="sc-dish__f">Disiapkan dengan sukacita untuk dinikmati bersama.</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="sc-sec sc-sec--sky sc-story-sec">
    ${head('story', 'Cerita Sukacita', 'Persiapan Natal Kami')}
    <ol class="sc-story">${d.story.map((s, i) => `
      <li data-reveal>
        <span class="sc-story__orn" style="--c:${[C.red, C.mint, C.sun][i % 3]}"><b>${h.esc(s.date)}</b></span>
        <div class="sc-card sc-story__card">${FLAKE('sc-story__flake', '#bfe0f2')}<h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div>
      </li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="sc-sec sc-sec--ice">
    ${head('gallery', 'Momen Ceria', 'Galeri Foto')}
    <div class="sc-gallery">${d.gallery.map((u, i) => `
      <button class="sc-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="sc-sec sc-sec--mint sc-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Ikut Merayakan?')}
    <form class="sc-card sc-form" data-rsvp data-reveal>
      ${CAP}
      <p class="sc-form__h">${I.flake}<span>Kami tunggu, ya!</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Bapak Daniel"></label>
      <fieldset class="sc-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang datang (dewasa &amp; anak)<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Ucapan Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="sc-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="sc-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di Perayaan Natal. Tuhan Yesus memberkati.</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="sc-sec sc-sec--ice sc-gifts" data-shot="gift">
    ${head('', 'Berbagi Kasih', 'Persembahan Kasih')}
    <p class="sc-lead" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk berbagi, persembahan kasih untuk kado anak-anak &amp; kegiatan Natal dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="sc-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="sc-sec sc-sec--sky sc-wishes-sec">
    ${head('wishes', 'Kartu Natal', 'Ucapan Natal')}
    <div class="sc-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="sc-footer">
    <div class="sc-snow" aria-hidden="true"></div>
    <p class="sc-footer__big">Selamat Natal!</p>
    <p class="sc-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i dan adik-adik akan menambah sukacita Natal kami. Terima kasih, Tuhan Yesus memberkati.</p>
    <small class="sc-footer__cap">Salam damai Natal dari kami</small>
    <p class="sc-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="sc-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    <div class="sc-footer__ground">
      <div class="sc-footer__scene">${SCENE('sc-scene--foot')}</div>
      ${d.photoCredit ? `<small class="sc-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
      ${h.brand ? `<small class="sc-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
    </div>
  </footer>
</main>

<div class="sc-lightbox" hidden><button class="sc-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="sc-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      const k = (String(w.nama || '').length % 3);
      return `<article class="sc-wish sc-wish--${k}"><span class="sc-wish__ico">${I.flake}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sc-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → bola salju kaca jatuh & diguncang → salju berputar → kaca meletus jadi kepingan salju
      // & konfeti → manusia salju membesar dan melambai → "Selamat Natal!" + penyelenggara → undangan terbuka
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 4700);
        setTimeout(() => cover.classList.add('is-reveal'), 5000);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 5400);
      });
    },
  };
})();
