/* Tema 49 — Pesta Dino (Ulang Tahun Anak)
 * Pesta ulang tahun bertema dinosaurus kartun yang ceria & orisinal: hijau hutan, oranye, kuning cerah & biru toska,
 * daun-daun palem, gunung api mungil berasap, jejak kaki dino, telur dino berbintik, topi pesta, bendera segitiga
 * & kue ulang tahun berlilin (jumlah lilin = usia). Si dino kecil digambar sendiri dengan SVG di file ini
 * (bukan tokoh berlisensi).
 * Sampul: bendera pesta, judul "Pesta Ulang Tahun", si dino bertopi pesta di depan gunung api, stiker usia besar.
 * "Buka Undangan": sebutir telur dino bergoyang, retak, cangkangnya terlempar & dino kecil bertopi pesta
 * meloncat keluar diiringi konfeti, lalu semuanya membesar & memudar ke halaman pertama.
 *
 * Kolom Sheets:
 *   anak_nama · anak_panggilan · anak_usia (angka, mis. "4" → "Ulang Tahun ke-4"; kosong → angka disembunyikan)
 *   anak_keterangan (mis. "Putra pertama") · anak_arti · anak_foto · anak_lahir (opsional, kosong → baris disembunyikan)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si kecil (opsional, kosong → ilustrasi)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Pesta Ulang Tahun")
 *   resepsi_* = acara kedua (bawaan "Tiup Lilin & Potong Kue") · kutipan = harapan (opsional) · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    egg: svg('<path d="M12 2.5c-4 0-7 6.2-7 11a7 7 0 0 0 14 0c0-4.8-3-11-7-11z"/><path d="M5.6 12.5l2.6-2 2.4 2.2 2.6-2.2 2.4 2.2 2.8-2"/>'),
    cake: svg('<path d="M4 20.5h16M5 20.5v-7a1.5 1.5 0 0 1 1.5-1.5h11a1.5 1.5 0 0 1 1.5 1.5v7"/><path d="M5 15.5c1.2 1 2.3 1 3.5 0s2.3-1 3.5 0 2.3 1 3.5 0 2.3-1 3.5 0"/><path d="M12 12V8.5"/><path d="M12 3.5c1 1.2 1.4 2 1.4 2.7a1.4 1.4 0 0 1-2.8 0c0-.7.4-1.5 1.4-2.7z"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    foot: svg('<ellipse cx="12" cy="16" rx="5" ry="5.6"/><ellipse cx="6.2" cy="8.6" rx="2" ry="3.6" transform="rotate(-24 6.2 8.6)"/><ellipse cx="12" cy="6.2" rx="2" ry="3.9"/><ellipse cx="17.8" cy="8.6" rx="2" ry="3.6" transform="rotate(24 17.8 8.6)"/>'),
  };

  const f1 = (n) => n.toFixed(1);
  // duri punggung: segitiga yang alasnya tersembunyi di dalam badan, ujungnya mengarah keluar (sudut a)
  const spike = (cx, cy, rx, ry, deg, s) => {
    const r = (deg * Math.PI) / 180, c = Math.cos(r), n = Math.sin(r);
    const x = cx + rx * 0.86 * c, y = cy + ry * 0.86 * n;
    const tip = [x + c * s, y + n * s], b1 = [x - n * s * 0.6, y + c * s * 0.6], b2 = [x + n * s * 0.6, y - c * s * 0.6];
    return `<polygon points="${[b1, tip, b2].map((p) => p.map(f1).join(',')).join(' ')}"/>`;
  };

  // Si dino kecil (viewBox 0 -14 200 214): badan bulat, perut krem bergaris, duri punggung, topi pesta & tangan melambai.
  // tone = 'g' (hijau, duri oranye) | 't' (toska, duri kuning)
  const DINO_G = (tone = 'g') => `<g class="pd-dino pd-dino--${tone}">
      <g class="pd-spikes">
        ${[258, 234, 210, 188].map((a) => spike(112, 72, 42, 34, a, 17)).join('')}
        ${[214, 192, 170].map((a) => spike(100, 132, 48, 44, a, 19)).join('')}
        <polygon points="30,128 22,108 42,118"/>
      </g>
      <path class="pd-o pd-body" d="M70 150C46 162 18 156 6 122C26 138 46 134 62 116Z"/>
      <rect class="pd-o pd-body" x="70" y="156" width="30" height="34" rx="13"/>
      <rect class="pd-o pd-body" x="108" y="156" width="30" height="34" rx="13"/>
      <g class="pd-toe"><circle cx="78" cy="186" r="3"/><circle cx="85" cy="187.5" r="3"/><circle cx="92" cy="186" r="3"/><circle cx="116" cy="186" r="3"/><circle cx="123" cy="187.5" r="3"/><circle cx="130" cy="186" r="3"/></g>
      <ellipse class="pd-o pd-body" cx="100" cy="132" rx="48" ry="44"/>
      <ellipse class="pd-o pd-belly" cx="106" cy="142" rx="28" ry="31"/>
      <path class="pd-plate" d="M84 128Q106 135 128 128M80 142Q106 150 132 142M84 157Q106 164 128 157"/>
      <path class="pd-arm-o" d="M72 124Q58 134 62 150M134 118Q152 110 156 92"/>
      <path class="pd-arm" d="M72 124Q58 134 62 150M134 118Q152 110 156 92"/>
      <ellipse class="pd-o pd-body" cx="112" cy="72" rx="42" ry="34"/>
      <ellipse class="pd-eye-w" cx="101" cy="64" rx="9.5" ry="11.5"/><ellipse class="pd-eye-w" cx="128" cy="62" rx="9.5" ry="11.5"/>
      <circle class="pd-eye" cx="103" cy="66" r="5.6"/><circle class="pd-eye" cx="130" cy="64" r="5.6"/>
      <circle class="pd-glint" cx="105" cy="63.5" r="2"/><circle class="pd-glint" cx="132" cy="61.5" r="2"/>
      <ellipse class="pd-nose" cx="140" cy="76" rx="2" ry="1.4"/><ellipse class="pd-nose" cx="148" cy="74.5" rx="2" ry="1.4"/>
      <circle class="pd-cheek" cx="89" cy="80" r="5"/><circle class="pd-cheek" cx="149" cy="84" r="4.4"/>
      <path class="pd-o pd-mouth" d="M100 86Q121 106 143 85Q121 93 100 86Z"/>
      <g class="pd-hat">
        <path class="pd-o pd-hat__cone" d="M90 45L130 41L116 -2Z"/>
        <circle class="pd-hat__dot" cx="110" cy="30" r="3.2"/><circle class="pd-hat__dot" cx="118" cy="18" r="2.6"/><circle class="pd-hat__dot" cx="101" cy="40" r="2.8"/><circle class="pd-hat__dot" cx="121" cy="36" r="2.8"/>
        <path class="pd-hat__trim" d="M89 45Q110 40 131 41"/>
        <circle class="pd-o pd-hat__pom" cx="116" cy="-4" r="7"/>
      </g>
    </g>`;
  const DINO = (cls, tone) => `<svg class="pd-dino-svg ${cls || ''}" viewBox="0 -14 200 214" aria-hidden="true">${DINO_G(tone)}</svg>`;

  // daun palem: satu helai (panjang len) berputar rot derajat dari titik (x,y)
  const leaf = (x, y, rot, len, c) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${f1(len / 110)})"><path class="pd-leaf pd-leaf--${c}" d="M0 0Q46 -30 112 -4Q58 20 0 0Z"/><path class="pd-vein" d="M8 -1Q58 -11 104 -4"/></g>`;
  // gerombol daun di pojok kiri atas (dibalik lewat CSS untuk pojok lain)
  const FRONDS = (cls) => `<svg class="pd-fronds ${cls}" viewBox="0 0 170 170" aria-hidden="true">
    ${leaf(-6, -4, 8, 150, 'a')}${leaf(-8, 2, 34, 170, 'b')}${leaf(-4, 6, 60, 150, 'a')}${leaf(0, 0, 84, 120, 'b')}${leaf(4, -6, -14, 110, 'b')}</svg>`;

  // gunung api mungil berasap
  const VOLCANO = `<g class="pd-volcano">
      <g class="pd-smoke"><circle cx="64" cy="26" r="11"/><circle cx="76" cy="14" r="13"/><circle cx="60" cy="4" r="10"/></g>
      <path class="pd-o pd-volc" d="M4 124L46 44Q54 38 62 42Q70 46 80 40L120 124Z"/>
      <path class="pd-lava" d="M46 44Q54 38 62 42Q70 46 80 40L84 50Q78 62 74 52Q70 66 64 54Q58 70 54 54Q48 62 44 50Z"/>
      <path class="pd-volc-shade" d="M80 40L120 124H96Z"/>
    </g>`;

  // telur dino berbintik (cx,cy, rx, ry) — untuk hiasan
  const EGG = (x, y, s, cracked) => `<g class="pd-egg-deco" transform="translate(${x} ${y}) scale(${s})">
      <ellipse class="pd-o pd-eggshell" cx="0" cy="0" rx="20" ry="25"/>
      <circle class="pd-spot" cx="-7" cy="-9" r="4"/><circle class="pd-spot" cx="8" cy="2" r="5"/><circle class="pd-spot" cx="-4" cy="12" r="3"/>
      ${cracked ? '<path class="pd-crack" d="M-19 -2L-12 -8L-6 0L1 -9L7 -1L13 -8L19 -3"/>' : ''}
    </g>`;

  // balon pesta
  const BALLOON = (x, y, c, r = 1) => `<g class="pd-balloon" transform="translate(${x} ${y}) rotate(${r})">
      <path class="pd-string" d="M0 30Q-6 48 2 64Q8 80 0 96"/>
      <path class="pd-o pd-bal pd-bal--${c}" d="M0 30C-17 26 -24 8 -22 -6C-20 -22 -10 -30 0 -30C10 -30 20 -22 22 -6C24 8 17 26 0 30Z"/>
      <path class="pd-o pd-bal pd-bal--${c}" d="M-4 34L0 29L4 34Z"/>
      <path class="pd-shine" d="M-12 -14Q-10 -22 -3 -24"/>
    </g>`;

  // bendera pesta segitiga di sepanjang tali melengkung
  const BUNTING = (n = 11) => {
    const flags = Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n, x = 400 * t, y = (1 - t) ** 2 * 6 + 2 * (1 - t) * t * 46 + t ** 2 * 6;
      return `<path class="pd-flag pd-flag--${i % 4}" d="M${f1(x - 14)} ${f1(y)}L${f1(x + 14)} ${f1(y)}L${f1(x)} ${f1(y + 30)}Z"/>`;
    }).join('');
    return `<svg class="pd-bunting" viewBox="0 0 400 70" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path class="pd-rope" d="M-10 2Q200 50 410 2"/>${flags}</svg>`;
  };

  // kue ulang tahun 2 tingkat, jumlah lilin = usia (1–9; selain itu 3 lilin)
  const CAKE = (age) => {
    const n = age >= 1 && age <= 9 ? age : 3;
    const xs = Array.from({ length: n }, (_, i) => (n === 1 ? 80 : 54 + (52 * i) / (n - 1)));
    return `<g class="pd-cake">
      <ellipse class="pd-o pd-plate-c" cx="80" cy="141" rx="72" ry="9"/>
      <rect class="pd-o pd-tier1" x="18" y="92" width="124" height="48" rx="10"/>
      <path class="pd-drip1" d="M20 100Q20 92 30 92H130Q140 92 140 100V104Q134 112 128 104Q122 116 114 104Q106 114 98 104Q90 116 82 104Q74 112 66 104Q58 116 50 104Q42 112 34 104Q28 114 20 104Z"/>
      <g class="pd-cdots"><circle cx="34" cy="124" r="3.4"/><circle cx="58" cy="128" r="3.4"/><circle cx="82" cy="123" r="3.4"/><circle cx="106" cy="128" r="3.4"/><circle cx="128" cy="123" r="3.4"/></g>
      <rect class="pd-o pd-tier2" x="40" y="56" width="80" height="38" rx="9"/>
      <path class="pd-drip2" d="M41 64Q41 56 50 56H110Q119 56 119 64V67Q114 74 108 67Q102 77 95 67Q88 75 81 67Q74 77 67 67Q60 75 53 67Q47 75 41 67Z"/>
      <path class="pd-cspike" d="M50 94L57 82L64 94ZM70 94L77 82L84 94ZM90 94L97 82L104 94Z"/>
      ${xs.map((x, i) => `<g class="pd-candle"><rect class="pd-o pd-candle__s pd-candle--${i % 3}" x="${f1(x - 3.5)}" y="36" width="7" height="21" rx="2"/><path class="pd-flame" style="animation-delay:-${(i * 0.23).toFixed(2)}s" d="M${f1(x)} 20C${f1(x + 5)} 26 ${f1(x + 5)} 31 ${f1(x)} 33C${f1(x - 5)} 31 ${f1(x - 5)} 26 ${f1(x)} 20Z"/></g>`).join('')}
    </g>`;
  };

  // telur besar untuk animasi buka undangan (cangkang atas & bawah terpisah, dino di dalamnya)
  const ZIG = 'L62 168L76 184L92 168L106 186L120 170L134 186L148 168L162 184L176 168';
  const HATCH = `<svg class="pd-hatch__art" viewBox="0 0 240 300" aria-hidden="true">
      <defs><clipPath id="pd-hatch-clip"><rect x="0" y="-60" width="240" height="322"/></clipPath></defs>
      <ellipse class="pd-hatch__shadow" cx="120" cy="284" rx="64" ry="9"/>
      <g class="pd-hatch__egg">
        <ellipse class="pd-hatch__inside" cx="120" cy="190" rx="66" ry="84"/>
        <g clip-path="url(#pd-hatch-clip)"><g class="pd-hatch__dino"><g transform="translate(60 100) scale(.6)">${DINO_G('g')}</g></g></g>
        <g class="pd-hatch__bottom"><path class="pd-o pd-eggshell" d="M50.5 180${ZIG}L189.5 180A70 88 0 1 1 50.5 180Z"/>
          <circle class="pd-spot" cx="84" cy="222" r="9"/><circle class="pd-spot" cx="146" cy="236" r="11"/><circle class="pd-spot" cx="114" cy="262" r="6"/><circle class="pd-spot" cx="166" cy="204" r="5"/></g>
        <g class="pd-hatch__top"><path class="pd-o pd-eggshell" d="M50.5 180${ZIG}L189.5 180A70 88 0 0 0 50.5 180Z"/>
          <circle class="pd-spot" cx="96" cy="130" r="10"/><circle class="pd-spot" cx="146" cy="118" r="7"/><circle class="pd-spot" cx="160" cy="154" r="6"/><circle class="pd-spot" cx="78" cy="160" r="5"/></g>
      </g>
    </svg>`;

  const CONFETTI = (n, cls) => `<div class="pd-confetti ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
    `<i style="--x:${(i * 37 + 7) % 100}%;--d:${((i * 0.61) % 4).toFixed(2)}s;--r:${(i * 47) % 360}deg;--s:${(5 + ((i * 3) % 5)) * 1}px"></i>`).join('')}</div>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const age = String(c.age || '').trim();
      const ageN = parseInt(age, 10);
      const keAge = age ? `ke-${h.esc(age)}` : '';
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Tiup Lilin & Potong Kue' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="pd-head"><small class="pd-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;
      const ageBadge = (cls) => (age ? `<span class="pd-age ${cls}" aria-label="Ulang tahun ${keAge}"><small>ke</small><b>${h.esc(age)}</b><small>tahun</small></span>` : '');

      const parent = (p, role) => p.name ? `
        <article class="pd-parent pd-card" data-reveal>
          ${p.photo ? `<div class="pd-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="pd-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        return `
        <article class="pd-event pd-card ${i % 2 ? 'pd-event--alt' : ''}" data-reveal>
          <header class="pd-event__head">${i % 2 ? I.cake : I.egg}<h3>${h.esc(title(e))}</h3></header>
          <div class="pd-event__body">
            <div class="pd-event__date">
              <b>${dt ? dt.getDate() : ''}</b>
              <span><em>${h.esc(h.date(e.start).split(',')[0])}</em>${h.esc(h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '') || h.date(e.start))}</span>
            </div>
            <p class="pd-event__time">Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <div class="pd-event__place">${I.pin}<div><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div></div>
            <div class="pd-event__btns">
              ${e.maps ? `<a class="pd-btn pd-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="pd-btn pd-btn--sm pd-btn--white" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <article class="pd-gift pd-card" data-reveal>
          <span class="pd-gift__ic" aria-hidden="true">${I.egg}</span>
          <div><small>${label}</small>${main ? `<b>${main}</b>` : ''}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="pd-btn pd-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article>`;

      return `
<!-- Sampul: bendera pesta, gunung api berasap, si dino bertopi pesta & stiker usia -->
<section class="pd-cover" id="cover">
  <div class="pd-sky" aria-hidden="true"></div>
  ${BUNTING()}
  ${FRONDS('pd-fronds--tl')}${FRONDS('pd-fronds--tr')}
  ${CONFETTI(14, 'pd-confetti--cover')}
  <div class="pd-c-top">
    <small class="pd-chip">Hai! Kamu diundang ke</small>
    <p class="pd-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="pd-scene">
    <svg class="pd-scene__art" viewBox="0 0 360 290" aria-hidden="true">
      <g transform="translate(8 96)">${VOLCANO}</g>
      ${BALLOON(312, 70, 'o', 8)}${BALLOON(282, 92, 't', -6)}
      <path class="pd-hill pd-hill--b" d="M-160 244Q-60 214 40 240Q120 204 200 236T380 222Q460 206 540 230V320H-160Z"/>
      <path class="pd-hill" d="M-160 262Q-40 246 60 262Q140 236 230 258T380 250Q460 240 540 254V320H-160Z"/>
      ${EGG(276, 250, 0.9, true)}${EGG(306, 258, 0.62, false)}
      ${d.cover ? '' : `<g transform="translate(92 58) scale(1.02)">${DINO_G('g')}</g>`}
      <g class="pd-prints"><g transform="translate(26 276) rotate(-80) scale(.9)">${I.foot.replace(/<\/?svg[^>]*>/g, '')}</g><g transform="translate(52 290) rotate(-100) scale(.9)">${I.foot.replace(/<\/?svg[^>]*>/g, '')}</g></g>
    </svg>
    ${d.cover ? `<div class="pd-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${ageBadge('pd-age--cover')}
  </div>
  <div class="pd-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="pd-guest"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
  ${dt0 ? `<p class="pd-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="pd-c-actions">
    <button type="button" class="pd-btn pd-btn--big" data-open>${I.egg}<span>Buka Undangan</span></button>
  </div>
  <div class="pd-hatch" aria-hidden="true">
    ${HATCH}
    ${CONFETTI(34, 'pd-confetti--burst')}
    <p class="pd-hatch__say">Yeay! Ayo Berpesta!</p>
  </div>
</section>

<main id="main">
  <!-- 1. Sapaan + profil si kecil -->
  <section class="pd-sec pd-sec--cream pd-kid" data-shot="couple">
    <p class="pd-hello" data-reveal>Hai, Teman-teman!</p>
    <p class="pd-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i beserta teman-teman kecil untuk bermain dan bergembira di pesta ulang tahun ${keAge ? keAge + ' ' : ''}buah hati kami:</p>
    <article class="pd-kid-card pd-card" data-reveal>
      ${age ? `<p class="pd-ribbon"><span>Ulang Tahun ${keAge}</span></p>` : ''}
      <div class="pd-kid-card__art">
        ${c.photo ? `<div class="pd-kid-card__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : `<div class="pd-kid-card__bg">${DINO('', 't')}</div>`}
        ${ageBadge('pd-age--card')}
      </div>
      <h3 class="pd-kid-card__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="pd-kid-card__nick">Panggil aku <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="pd-kid-card__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="pd-kid-card__born">${I.cake}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="pd-kid-card__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="pd-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="pd-sec pd-sec--sun pd-family">
    ${head('', 'Keluarga Kecil Kami', 'Ayah &amp; Bunda')}
    <div class="pd-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="pd-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Harapan (hanya bila kutipan diisi) -->
  <section class="pd-sec pd-sec--teal pd-wish-sec">
    ${head('', 'Harapan Kami', 'Untukmu, Si Kecil')}
    <figure class="pd-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="pd-sec pd-sec--green pd-events">
    ${FRONDS('pd-fronds--sec-l')}${FRONDS('pd-fronds--sec-r')}
    ${head('events', 'Waktu &amp; Tempat', 'Jadwal Pesta')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="pd-count-wrap" data-shot="countdown" data-reveal><p class="pd-count-title">Menuju hari pesta</p><div class="pd-count" data-countdown="${h.esc(e0.start)}">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div></div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="pd-sec pd-sec--sun pd-menu">
    ${head('', 'Jamuan Pesta', 'Menu Seru Hari Ini')}
    <article class="pd-dishes pd-card" data-reveal>
      <svg class="pd-dishes__cake" viewBox="0 0 160 150" aria-hidden="true">${CAKE(ageN)}</svg>
      <ul>${d.dishes.map((x) => `<li>${I.foot}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Ayo makan kue bersama dan rayakan hari spesial ${h.esc(nick)}!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="pd-sec pd-sec--cream">
    ${head('story', 'Jejak Langkah', 'Petualangan Si Kecil')}
    <ol class="pd-story">${d.story.map((s, i) => `
      <li class="pd-card" data-reveal><span class="pd-story__no" aria-hidden="true">${i + 1}</span><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="pd-sec pd-sec--teal">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="pd-gallery">${d.gallery.map((u, i) => `
      <button class="pd-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="pd-sec pd-sec--teal" id="pd-rsvp">
    ${head('rsvp', 'Kehadiran', 'Konfirmasi Kehadiran')}
    <form class="pd-form pd-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="pd-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat ulang tahun untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="pd-btn pd-btn--orange">${I.send}<span>Kirim</span></button>
      <p class="pd-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di pesta ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="pd-sec pd-sec--cream pd-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    <p class="pd-lead" data-reveal>Kehadiran dan doa Anda adalah kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<span class="pd-num">${h.esc(x.number)}</span>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="pd-sec pd-sec--green pd-wishes-sec">
    ${FRONDS('pd-fronds--sec-l')}${FRONDS('pd-fronds--sec-r')}
    ${head('wishes', 'Dari Teman &amp; Keluarga', 'Ucapan &amp; Doa')}
    <div class="pd-wishes" data-wishes></div>
  </section>

  <footer class="pd-footer">
    ${BUNTING(9)}
    <div class="pd-footer__art">
      <svg viewBox="0 0 330 230" aria-hidden="true">
        <path class="pd-hill pd-hill--b" d="M-120 196Q-40 176 40 194Q100 166 170 190T340 182Q400 172 460 188V260H-120Z"/>
        <path class="pd-hill" d="M-120 212Q-20 200 60 212Q130 192 200 210T340 204Q400 196 460 206V260H-120Z"/>
        <g transform="translate(4 30) scale(.98)">${DINO_G('g')}</g>
        <g transform="translate(176 70) scale(.92)">${CAKE(ageN)}</g>
      </svg>
    </div>
    <p class="pd-footer__say">Sampai jumpa di pesta!</p>
    <p class="pd-closing pd-card" data-reveal>Merupakan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i dan teman-teman berkenan hadir, bermain bersama, dan memberikan doa terbaik untuk ${h.esc(nick)}.</p>
    <small class="pd-chip">Kami yang berbahagia</small>
    ${parents.length ? `<p class="pd-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="pd-footer__nick">beserta ${h.esc(nick)}${age ? ` yang berulang tahun ${keAge}` : ''}</p>
    ${d.photoCredit ? `<small class="pd-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="pd-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="pd-lightbox" hidden><button class="pd-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="pd-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="pd-wish"><span class="pd-wish__ic" aria-hidden="true">${I.foot}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.pd-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // telur bergoyang → retak → cangkang terlempar & dino bertopi pesta meloncat keluar + konfeti → membesar & memudar
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-hatched'), 1150);
        setTimeout(() => cover.classList.add('is-entering'), 2250);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2950);
      });
    },
  };
})();
