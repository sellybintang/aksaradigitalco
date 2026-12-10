/* Tema 51 — Sirkus Ceria (Ulang Tahun Anak)
 * Pesta ulang tahun bergaya karnaval sirkus vintage: tenda besar bergaris merah-krem, lampu untai, bendera segitiga,
 * balon, konfeti, popcorn, dan parade hewan sirkus yang ramah (gajah bertopi pesta, singa, anjing laut menyangga bola),
 * semuanya digambar orisinal sebagai SVG di file ini. Label berbentuk tiket ("TIKET MASUK") & huruf papan marquee.
 * Sampul: tenda sirkus di bawah untaian lampu, angka usia besar dalam lencana marquee berlampu.
 * "Buka Undangan": tirai tenda menutup, lalu terayun terbuka sambil konfeti meledak, dan isi undangan muncul.
 *
 * Untuk keluarga dari agama apa pun: tanpa bismillah / ayat. Bagian kutipan hanya tampil bila kolom `kutipan` diisi.
 *
 * Kolom Sheets (tab ulang tahun):
 *   anak_nama · anak_panggilan · anak_usia (mis. "6" → "Ulang Tahun ke-6", kosong → angka disembunyikan)
 *   anak_keterangan (mis. "Putri pertama") · anak_arti · anak_foto · anak_lahir (biasanya kosong → baris disembunyikan)
 *   pria_* = Ayah · wanita_* = Ibu · foto_sampul = foto si kecil di sampul (opsional, kosong → ilustrasi tenda)
 *   foto_berdua = foto keluarga (opsional) · akad_* = acara utama (bawaan "Pesta Ulang Tahun")
 *   resepsi_* = acara kedua (bawaan "Tiup Lilin & Potong Kue") · kutipan (opsional) · jamuan · cerita · galeri
 *   rekening / alamat_kado = Kado untuk Si Kecil (hanya tampil bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    star: svg('<path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9z"/>'),
    ticket: svg('<path d="M3 7.5h18v3a2 2 0 0 0 0 3v3H3v-3a2 2 0 0 0 0-3z"/><path d="M15 7.5v9" stroke-dasharray="1.6 1.8"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
  };
  const C = { red: '#d7263d', redD: '#a3172b', cream: '#fff4dc', mus: '#f2b134', musD: '#d98f12', teal: '#1f9e94', tealD: '#13716b', navy: '#1c2a4a' };

  // angka semu-acak yang tetap (sama di setiap muat ulang) untuk konfeti
  const rnd = (i, k) => { const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); };
  const CONF = [C.red, C.mus, C.teal, C.cream, '#f37a8c', '#5bc0eb'];

  // untaian lampu: kabel melengkung + bohlam berwarna (lebar 400)
  const LIGHTS = (n = 15, sag = 22, y0 = 4) => {
    const pts = Array.from({ length: n }, (_, i) => { const t = (i + .5) / n; return [400 * t, y0 + 4 * sag * t * (1 - t)]; });
    const col = [C.mus, C.cream, C.red, C.teal];
    return `<svg class="sc-lights" viewBox="0 0 400 ${y0 + sag + 18}" preserveAspectRatio="none" aria-hidden="true">
      <path d="M-4 ${y0}Q200 ${y0 + 2 * sag} 404 ${y0}" fill="none" stroke="#0e1528" stroke-width="2"/>
      ${pts.map(([x, y], i) => `<g class="sc-bulb" style="--i:${i % 4}"><rect x="${(x - 2.6).toFixed(1)}" y="${(y - 1).toFixed(1)}" width="5.2" height="5" rx="1" fill="#2b2b2b"/><ellipse cx="${x.toFixed(1)}" cy="${(y + 8.5).toFixed(1)}" rx="4.6" ry="6" fill="${col[i % 4]}"/></g>`).join('')}
    </svg>`;
  };
  // bendera segitiga di tali melengkung (lebar 400)
  const BUNTING = (n = 11, sag = 16, y0 = 2) => {
    const col = [C.red, C.mus, C.teal, C.cream];
    const flags = Array.from({ length: n }, (_, i) => {
      const t = (i + .5) / n, x = 400 * t, y = y0 + 4 * sag * t * (1 - t);
      return `<path d="M${(x - 15).toFixed(1)} ${y.toFixed(1)}L${(x + 15).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + 32).toFixed(1)}Z" fill="${col[i % 4]}" stroke="${C.navy}" stroke-width="1.5" stroke-linejoin="round"/>`;
    }).join('');
    return `<svg class="sc-bunting" viewBox="0 0 400 ${y0 + sag + 36}" aria-hidden="true"><path d="M-4 ${y0}Q200 ${y0 + 2 * sag} 404 ${y0}" fill="none" stroke="${C.navy}" stroke-width="2"/>${flags}</svg>`;
  };

  // balon (x,y = pusat, w = lebar)
  const BALLOON = (x, y, w, fill, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">
    <path d="M0 ${w * .62}q-4 ${w * .4} 3 ${w * .8} t-2 ${w * .7}" fill="none" stroke="${C.navy}" stroke-width="1.4" opacity=".7"/>
    <ellipse rx="${w / 2}" ry="${w * .6}" fill="${fill}" stroke="${C.navy}" stroke-width="2"/>
    <path d="M${-w * .08} ${w * .6}l${w * .08} ${-w * .08} ${w * .08} ${w * .08}z" fill="${fill}" stroke="${C.navy}" stroke-width="1.6" stroke-linejoin="round"/>
    <ellipse cx="${-w * .18}" cy="${-w * .24}" rx="${w * .08}" ry="${w * .15}" fill="#fff" opacity=".55" transform="rotate(25 ${-w * .18} ${-w * .24})"/>
  </g>`;

  // ---- hewan sirkus orisinal ----
  // Gajah bertopi pesta (kotak 0 0 140 135)
  const ELEPHANT = `<g class="sc-ele">
    <rect x="44" y="100" width="15" height="30" rx="7" fill="#8ea6bd" stroke="${C.navy}" stroke-width="2.5"/>
    <rect x="82" y="100" width="15" height="30" rx="7" fill="#8ea6bd" stroke="${C.navy}" stroke-width="2.5"/>
    <ellipse cx="70" cy="98" rx="38" ry="26" fill="#9fb6cc" stroke="${C.navy}" stroke-width="2.5"/>
    <path d="M44 112q26 12 52 0" fill="none" stroke="${C.red}" stroke-width="6" stroke-linecap="round"/>
    <rect x="56" y="104" width="14" height="27" rx="7" fill="#9fb6cc" stroke="${C.navy}" stroke-width="2.5"/>
    <rect x="72" y="104" width="14" height="27" rx="7" fill="#9fb6cc" stroke="${C.navy}" stroke-width="2.5"/>
    <ellipse cx="36" cy="60" rx="20" ry="24" fill="#9fb6cc" stroke="${C.navy}" stroke-width="2.5" transform="rotate(-12 36 60)"/>
    <ellipse cx="38" cy="61" rx="12" ry="16" fill="#f4a7b3" transform="rotate(-12 38 61)"/>
    <ellipse cx="104" cy="60" rx="20" ry="24" fill="#9fb6cc" stroke="${C.navy}" stroke-width="2.5" transform="rotate(12 104 60)"/>
    <ellipse cx="102" cy="61" rx="12" ry="16" fill="#f4a7b3" transform="rotate(12 102 61)"/>
    <circle cx="70" cy="60" r="27" fill="#a9bfd4" stroke="${C.navy}" stroke-width="2.5"/>
    <path d="M70 74c-1 14 2 24 12 26 7 1 11-4 10-10" fill="none" stroke="${C.navy}" stroke-width="13" stroke-linecap="round"/>
    <path d="M70 74c-1 14 2 24 12 26 7 1 11-4 10-10" fill="none" stroke="#a9bfd4" stroke-width="8" stroke-linecap="round"/>
    <circle cx="60" cy="56" r="3.4" fill="${C.navy}"/><circle cx="80" cy="56" r="3.4" fill="${C.navy}"/>
    <circle cx="61.2" cy="54.8" r="1.1" fill="#fff"/><circle cx="81.2" cy="54.8" r="1.1" fill="#fff"/>
    <ellipse cx="54" cy="67" rx="4.5" ry="3" fill="#f4a7b3"/><ellipse cx="86" cy="67" rx="4.5" ry="3" fill="#f4a7b3"/>
    <path d="M55 37L85 37L70 4Z" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M60.5 25L79.5 25M65.5 14L74.5 14" stroke="${C.red}" stroke-width="5"/>
    <path d="M55 37L85 37" stroke="${C.navy}" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="70" cy="5" r="5.5" fill="${C.red}" stroke="${C.navy}" stroke-width="2"/>
  </g>`;
  // Singa ramah (kotak 0 0 130 135)
  const MANE = Array.from({ length: 12 }, (_, i) => { const a = i / 12 * Math.PI * 2; return `<circle cx="${(65 + 36 * Math.cos(a)).toFixed(1)}" cy="${(56 + 36 * Math.sin(a)).toFixed(1)}" r="15"/>`; }).join('');
  const LION = `<g class="sc-lion">
    <path d="M92 116q24 4 26-18" fill="none" stroke="${C.navy}" stroke-width="7" stroke-linecap="round"/>
    <path d="M92 116q24 4 26-18" fill="none" stroke="#f2b134" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="118" cy="96" r="7" fill="#c9621d" stroke="${C.navy}" stroke-width="2"/>
    <ellipse cx="65" cy="108" rx="30" ry="22" fill="#f2b134" stroke="${C.navy}" stroke-width="2.5"/>
    <ellipse cx="50" cy="128" rx="11" ry="6" fill="#f6c86b" stroke="${C.navy}" stroke-width="2.5"/>
    <ellipse cx="80" cy="128" rx="11" ry="6" fill="#f6c86b" stroke="${C.navy}" stroke-width="2.5"/>
    <g fill="#d9772a" stroke="${C.navy}" stroke-width="2.5">${MANE}</g>
    <circle cx="65" cy="56" r="38" fill="#d9772a"/>
    <circle cx="44" cy="34" r="8" fill="#f6c86b" stroke="${C.navy}" stroke-width="2.5"/><circle cx="86" cy="34" r="8" fill="#f6c86b" stroke="${C.navy}" stroke-width="2.5"/>
    <circle cx="65" cy="58" r="28" fill="#f6c86b" stroke="${C.navy}" stroke-width="2.5"/>
    <ellipse cx="57" cy="70" rx="10" ry="8" fill="#fff1d0"/><ellipse cx="73" cy="70" rx="10" ry="8" fill="#fff1d0"/>
    <path d="M59.5 62h11l-5.5 6z" fill="${C.navy}" stroke="${C.navy}" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 75q7 6 14 0" fill="none" stroke="${C.navy}" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="54" cy="52" r="3.4" fill="${C.navy}"/><circle cx="76" cy="52" r="3.4" fill="${C.navy}"/>
    <circle cx="55.2" cy="50.8" r="1.1" fill="#fff"/><circle cx="77.2" cy="50.8" r="1.1" fill="#fff"/>
    <ellipse cx="46" cy="64" rx="4" ry="2.6" fill="#f48a7d" opacity=".8"/><ellipse cx="84" cy="64" rx="4" ry="2.6" fill="#f48a7d" opacity=".8"/>
    <path d="M52 92l13 7 13-7-3 12h-20z" fill="${C.red}" stroke="${C.navy}" stroke-width="2" stroke-linejoin="round"/>
  </g>`;
  // Anjing laut di atas tambur, menyangga bola (kotak 0 0 120 160)
  const SEAL = `<g class="sc-seal">
    <rect x="22" y="132" width="76" height="24" rx="3" fill="${C.red}" stroke="${C.navy}" stroke-width="2.5"/>
    <path d="M24 140l9 8 9-8 9 8 9-8 9 8 9-8 9 8 8-8" fill="none" stroke="${C.mus}" stroke-width="3" stroke-linejoin="round"/>
    <ellipse cx="60" cy="132" rx="38" ry="7" fill="${C.cream}" stroke="${C.navy}" stroke-width="2.5"/>
    <path d="M60 52c-19 0-25 26-23 50 1 14-5 24-13 30h72c-8-6-13-16-12-32 2-24-5-48-24-48z" fill="#5f7f93" stroke="${C.navy}" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M60 86c-9 0-13 12-12 26 1 9-2 15-5 20h34c-4-6-6-12-5-21 1-14-3-25-12-25z" fill="#8fb0c2"/>
    <ellipse cx="34" cy="110" rx="7" ry="15" fill="#4c6a7d" stroke="${C.navy}" stroke-width="2.5" transform="rotate(30 34 110)"/>
    <ellipse cx="86" cy="110" rx="7" ry="15" fill="#4c6a7d" stroke="${C.navy}" stroke-width="2.5" transform="rotate(-30 86 110)"/>
    <ellipse cx="60" cy="66" rx="10" ry="7" fill="#a9c6d4" stroke="${C.navy}" stroke-width="2"/>
    <ellipse cx="60" cy="61" rx="4" ry="3" fill="${C.navy}"/>
    <path d="M50 66l-10-2M50 69l-10 1M70 66l10-2M70 69l10 1" stroke="${C.navy}" stroke-width="1.3" stroke-linecap="round"/>
    <circle cx="51" cy="78" r="3.2" fill="${C.navy}"/><circle cx="69" cy="78" r="3.2" fill="${C.navy}"/>
    <circle cx="52.1" cy="76.9" r="1" fill="#fff"/><circle cx="70.1" cy="76.9" r="1" fill="#fff"/>
    <g class="sc-ball">
      <circle cx="60" cy="31" r="20" fill="${C.cream}" stroke="${C.navy}" stroke-width="2.5"/>
      <path d="M60 11a20 20 0 0 1 17.3 10L60 31z" fill="${C.red}"/><path d="M77.3 41A20 20 0 0 1 60 51V31z" fill="${C.teal}"/>
      <path d="M42.7 41A20 20 0 0 1 42.7 21L60 31z" fill="${C.mus}"/>
      <circle cx="60" cy="31" r="20" fill="none" stroke="${C.navy}" stroke-width="2.5"/>
      <circle cx="60" cy="31" r="3" fill="${C.navy}"/>
    </g>
  </g>`;
  const ANIMAL = {
    ele: (cls = '') => `<svg class="sc-animal ${cls}" viewBox="0 0 140 135" aria-hidden="true">${ELEPHANT}</svg>`,
    lion: (cls = '') => `<svg class="sc-animal ${cls}" viewBox="0 0 130 135" aria-hidden="true">${LION}</svg>`,
    seal: (cls = '') => `<svg class="sc-animal ${cls}" viewBox="0 0 120 160" aria-hidden="true">${SEAL}</svg>`,
  };

  // Tenda sirkus bergaris merah-krem (kotak 0 0 300 240)
  const TENT = (id) => {
    const wedges = Array.from({ length: 7 }, (_, i) => { const x0 = 24 + i * 36; return `<path d="M150 40L${x0} 128L${x0 + 18} 128Z"/>`; }).join('');
    const scallops = Array.from({ length: 13 }, (_, i) => { const x = 24 + i * 19.4; return `<path d="M${x.toFixed(1)} 122q9.7 20 19.4 0z" fill="${i % 2 ? C.cream : C.red}"/>`; }).join('');
    return `<svg class="sc-tent" viewBox="0 0 300 240" aria-hidden="true">
      <defs>
        <pattern id="${id}-st" width="28" height="10" patternUnits="userSpaceOnUse"><rect width="14" height="10" fill="${C.red}"/><rect x="14" width="14" height="10" fill="${C.cream}"/></pattern>
        <clipPath id="${id}-roof"><path d="M150 38C120 70 60 104 22 124H278C240 104 180 70 150 38Z"/></clipPath>
      </defs>
      <path d="M150 6V40" stroke="${C.navy}" stroke-width="3"/>
      <path class="sc-flag" d="M152 7l26 7-26 8z" fill="${C.teal}" stroke="${C.navy}" stroke-width="2" stroke-linejoin="round"/>
      <path d="M54 124L44 230H256L246 124Z" fill="url(#${id}-st)" stroke="${C.navy}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M118 230V180Q150 140 182 180V230Z" fill="#14203b" stroke="${C.navy}" stroke-width="3"/>
      <path d="M118 182Q132 172 140 230H118Z" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M182 182Q168 172 160 230H182Z" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5" stroke-linejoin="round"/>
      <g clip-path="url(#${id}-roof)"><rect x="0" y="30" width="300" height="100" fill="${C.cream}"/><g fill="${C.red}">${wedges}</g></g>
      <path d="M150 38C120 70 60 104 22 124H278C240 104 180 70 150 38Z" fill="none" stroke="${C.navy}" stroke-width="3" stroke-linejoin="round"/>
      <g stroke="${C.navy}" stroke-width="2.2" stroke-linejoin="round">${scallops}</g>
      <circle cx="150" cy="40" r="6" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5"/>
      <path d="M30 231H270" stroke="${C.navy}" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  };

  // lencana marquee berlampu untuk angka usia
  const MARQUEE = (age, cls = '') => {
    if (!age) return '';
    const bulbs = Array.from({ length: 18 }, (_, i) => { const a = i / 18 * Math.PI * 2; return `<circle class="sc-mq__b" style="--i:${i % 3}" cx="${(60 + 50 * Math.cos(a)).toFixed(1)}" cy="${(60 + 50 * Math.sin(a)).toFixed(1)}" r="4.2"/>`; }).join('');
    const long = String(age).length > 2;
    return `<div class="sc-mq ${cls}" aria-label="Ulang tahun ke-${age}">
      <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="58" fill="${C.red}" stroke="${C.navy}" stroke-width="3"/><circle cx="60" cy="60" r="42" fill="${C.mus}" stroke="${C.navy}" stroke-width="3"/>${bulbs}</svg>
      <span class="sc-mq__t"><small>ke-</small><b class="${long ? 'is-long' : ''}">${age}</b></span>
    </div>`;
  };

  // popcorn & kotak kado
  const POPCORN = `<svg class="sc-pop" viewBox="0 0 120 140" aria-hidden="true">
    <g fill="${C.cream}" stroke="${C.navy}" stroke-width="2">
      <circle cx="32" cy="46" r="13"/><circle cx="52" cy="34" r="14"/><circle cx="74" cy="36" r="14"/><circle cx="92" cy="48" r="12"/>
      <circle cx="44" cy="20" r="11"/><circle cx="66" cy="16" r="12"/><circle cx="84" cy="26" r="10"/><circle cx="60" cy="50" r="13"/>
    </g>
    <g fill="${C.mus}" opacity=".7"><circle cx="36" cy="50" r="5"/><circle cx="70" cy="20" r="4"/><circle cx="90" cy="52" r="4"/><circle cx="56" cy="38" r="4"/></g>
    <path d="M18 54H102L92 136H28Z" fill="${C.cream}" stroke="${C.navy}" stroke-width="3" stroke-linejoin="round"/>
    <path d="M32 54L38 136H48L46 54ZM60 54V136H70L74 54ZM88 54L82 136H90L102 54Z" fill="${C.red}"/>
    <path d="M18 54H102L92 136H28Z" fill="none" stroke="${C.navy}" stroke-width="3" stroke-linejoin="round"/>
    <rect x="36" y="78" width="48" height="24" rx="4" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5"/>
    <text x="60" y="95" text-anchor="middle" font-family="Bungee, sans-serif" font-size="12" fill="${C.navy}">POP!</text>
  </svg>`;
  const GIFTBOX = `<svg class="sc-giftbox" viewBox="0 0 120 120" aria-hidden="true">
    <path d="M60 34C50 14 30 14 32 26c2 10 18 9 28 8zM60 34c10-20 30-20 28-8-2 10-18 9-28 8z" fill="${C.red}" stroke="${C.navy}" stroke-width="2.5" stroke-linejoin="round"/>
    <rect x="22" y="56" width="76" height="56" rx="4" fill="${C.teal}" stroke="${C.navy}" stroke-width="3"/>
    <rect x="16" y="36" width="88" height="22" rx="4" fill="#26b5a9" stroke="${C.navy}" stroke-width="3"/>
    <rect x="52" y="36" width="16" height="76" fill="${C.mus}" stroke="${C.navy}" stroke-width="2.5"/>
    <g fill="${C.cream}" opacity=".85"><circle cx="34" cy="74" r="3"/><circle cx="84" cy="92" r="3"/><circle cx="36" cy="100" r="2.5"/><circle cx="86" cy="68" r="2.5"/></g>
  </svg>`;

  // konfeti: ambient (melayang di sampul) & ledakan saat tirai terbuka
  const confettiAmbient = (n) => Array.from({ length: n }, (_, i) =>
    `<i style="left:${(rnd(i, 1) * 96 + 2).toFixed(1)}%;top:${(rnd(i, 2) * 90 + 4).toFixed(1)}%;--c:${CONF[i % CONF.length]};--r:${Math.round(rnd(i, 3) * 360)}deg;--d:${(rnd(i, 4) * 4).toFixed(2)}s;--w:${i % 3 ? 8 : 6}px;--h:${i % 3 ? 4 : 6}px"></i>`).join('');
  const confettiBurst = (n) => Array.from({ length: n }, (_, i) => {
    const a = rnd(i, 5) * Math.PI * 2, dist = 110 + rnd(i, 6) * 190;
    return `<i style="--x:${Math.round(Math.cos(a) * dist)}px;--y:${Math.round(Math.sin(a) * dist * .8 - 60)}px;--c:${CONF[i % CONF.length]};--r:${Math.round(rnd(i, 7) * 720 - 360)}deg;--d:${(rnd(i, 8) * .25).toFixed(2)}s;--w:${i % 3 ? 10 : 8}px;--h:${i % 3 ? 5 : 8}px;--br:${i % 4 ? '2px' : '50%'}"></i>`;
  }).join('');

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, b = d.bride, e0 = d.events[0] || {};
      const nick = c.nick || c.name || 'Si Kecil';
      const age = String(c.age || '').trim().replace(/^ke-?\s*/i, '').replace(/\s*tahun$/i, '').slice(0, 3);
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Pesta Ulang Tahun' : e.title === 'Resepsi' ? 'Tiup Lilin & Potong Kue' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const dt0 = h.parseDate(e0.start);
      const bornDate = c.born ? h.date(c.born) : '';
      const parents = [g.name ? `Bapak ${h.esc(g.name)}` : '', b.name ? `Ibu ${h.esc(b.name)}` : ''].filter(Boolean);
      const head = (shot, label, text) => `<header class="sc-head"><small class="sc-tag"${shot ? ` data-shot="${shot}"` : ''}>${label}</small><h2>${text}</h2></header>`;

      const parent = (p, role) => p.name ? `
        <article class="sc-parent sc-card" data-reveal>
          ${p.photo ? `<div class="sc-parent__photo">${h.img(p.photo, p.name)}</div>` : `<span class="sc-parent__ini" aria-hidden="true">${h.esc(p.name.trim()[0] || '')}</span>`}
          <div><small>${role}</small><h3>${role === 'Ayah' ? 'Bapak' : 'Ibu'} ${h.esc(p.name)}</h3>
          ${p.ig ? `<a href="https://instagram.com/${h.esc(p.ig)}" target="_blank" rel="noopener">@${h.esc(p.ig)}</a>` : ''}</div>
        </article>` : '';

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const month = h.date(e.start).replace(/^\S+,?\s*\d+\s*/, '');
        return `
        <div class="sc-tk-wrap" data-reveal>
        <article class="sc-event sc-ticket ${i % 2 ? 'sc-event--alt' : ''}">
          <div class="sc-event__stub">
            <span class="sc-event__no">Tiket Masuk · Acara ${i + 1}</span>
            <div class="sc-event__date"><b>${dt ? dt.getDate() : ''}</b><span>${h.esc(month)}</span></div>
          </div>
          <div class="sc-event__body">
            <h3 class="sc-event__title">${h.esc(title(e))}</h3>
            <p class="sc-event__day">${h.esc(h.date(e.start).split(',')[0])} · Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</p>
            <div class="sc-event__place"><b>${h.esc(e.place)}</b>${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</div>
            <div class="sc-event__btns">
              ${e.maps ? `<a class="sc-btn sc-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Denah Lokasi</span></a>` : ''}
              <a class="sc-btn sc-btn--sm sc-btn--cream" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
            </div>
          </div>
        </article></div>`;
      };

      const cell = (k, label) => `<div><span data-cd="${k}">00</span><small>${label}</small></div>`;
      const gift = (label, main, sub, copy) => `
        <div class="sc-tk-wrap" data-reveal><article class="sc-gift sc-ticket sc-ticket--side">
          <div><small>${label}</small>${main}${sub ? `<span>${sub}</span>` : ''}</div>
          <button type="button" class="sc-btn sc-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin!">Salin</button>
        </article></div>`;

      return `
<!-- Sampul: tenda sirkus di bawah untaian lampu, lencana marquee berangka usia -->
<section class="sc-cover" id="cover">
  <div class="sc-c-bg" aria-hidden="true"></div>
  <div class="sc-c-conf" aria-hidden="true">${confettiAmbient(22)}</div>
  <div class="sc-c-deco" aria-hidden="true">
    <div class="sc-valance"></div>
    ${LIGHTS(15, 22, 4)}
    <svg class="sc-c-balloons sc-c-balloons--l" viewBox="0 0 80 150">${BALLOON(28, 40, 30, C.red, -8)}${BALLOON(54, 62, 26, C.teal, 8)}</svg>
    <svg class="sc-c-balloons sc-c-balloons--r" viewBox="0 0 80 150">${BALLOON(50, 38, 30, C.mus, 8)}${BALLOON(26, 66, 24, C.red, -6)}</svg>
  </div>
  <div class="sc-c-top">
    <span class="sc-stub">${I.ticket}<span>Tiket Masuk</span></span>
    <p class="sc-c-title">Pesta Ulang Tahun</p>
  </div>
  <div class="sc-scene">
    ${TENT('sct')}
    ${d.cover ? `<div class="sc-scene__photo">${h.img(d.cover, 'Foto ' + nick)}</div>` : ''}
    ${ANIMAL.ele('sc-scene__ele')}
    ${ANIMAL.seal('sc-scene__seal')}
    ${MARQUEE(age, 'sc-mq--cover')}
  </div>
  <div class="sc-c-name">
    <h1>${h.esc(nick)}</h1>
    ${c.name && c.name !== nick ? `<p>${h.esc(c.name)}</p>` : ''}
  </div>
  <div class="sc-tk-wrap sc-guest-wrap">
    <div class="sc-guest sc-ticket sc-ticket--side">
      <span class="sc-guest__stub" aria-hidden="true">Admit<b>01</b></span>
      <div class="sc-guest__main"><small>Kepada Yth.</small><b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b></div>
    </div>
  </div>
  ${dt0 ? `<p class="sc-c-date">${h.esc(h.date(e0.start))}</p>` : ''}
  <div class="sc-c-actions">
    <button type="button" class="sc-btn sc-btn--big" data-open>${I.star}<span>Buka Undangan</span></button>
  </div>
  <div class="sc-curtain sc-curtain--l" aria-hidden="true"></div>
  <div class="sc-curtain sc-curtain--r" aria-hidden="true"></div>
  <div class="sc-burst" aria-hidden="true">${confettiBurst(44)}</div>
</section>

<main id="main">
  <!-- 1. Sapaan + Si Kecil -->
  <section class="sc-sec sc-sec--cream sc-kid" data-shot="couple">
    <p class="sc-hello" data-reveal><span>Ayo datang ke pesta!</span></p>
    <p class="sc-lead" data-reveal>Dengan penuh sukacita, kami mengundang Bapak/Ibu/Saudara/i serta adik-adik untuk ikut memeriahkan pesta ulang tahun buah hati kami:</p>
    <article class="sc-poster" data-reveal>
      <div class="sc-poster__bulbs" aria-hidden="true"></div>
      ${age ? `<span class="sc-ribbon">Ulang Tahun ke-${h.esc(age)}</span>` : `<span class="sc-ribbon">Si Bintang Pesta</span>`}
      <div class="sc-poster__art">
        ${c.photo ? `<div class="sc-poster__photo">${h.img(c.photo, 'Foto ' + nick)}</div>` : `<svg class="sc-poster__balloons" viewBox="0 0 240 200" aria-hidden="true">${BALLOON(38, 46, 34, C.teal, -10)}${BALLOON(206, 40, 34, C.red, 10)}${BALLOON(30, 112, 24, C.mus, -4)}</svg>${ANIMAL.lion('sc-poster__lion')}`}
        ${MARQUEE(age, 'sc-mq--poster')}
      </div>
      <h3 class="sc-poster__name">${h.esc(c.name || nick)}</h3>
      ${c.nick && c.name && c.nick !== c.name ? `<p class="sc-poster__nick">Panggilan <b>${h.esc(c.nick)}</b></p>` : ''}
      ${c.info ? `<p class="sc-poster__info">${h.esc(c.info)}</p>` : ''}
      ${bornDate ? `<p class="sc-poster__born">${I.star}<span>Lahir ${h.esc(bornDate)}</span></p>` : ''}
      ${parents.length ? `<div class="sc-poster__parents"><small>Buah hati dari</small><p>${parents.join(' <i>&amp;</i> ')}</p></div>` : ''}
    </article>
    ${c.meaning ? `<figure class="sc-meaning" data-reveal><small>Arti Nama</small><p>${h.esc(c.meaning)}</p></figure>` : ''}
  </section>

  ${d.couplephoto && d.couplephoto !== d.cover && parents.length ? `
  <!-- 2. Keluarga (bila ada foto keluarga) -->
  <section class="sc-sec sc-sec--teal sc-family">
    ${head('', 'Tuan Rumah', 'Ayah &amp; Bunda')}
    <div class="sc-family__photo" data-reveal>${h.img(d.couplephoto, 'Foto keluarga')}</div>
    <div class="sc-parents">${parent(g, 'Ayah')}${parent(b, 'Ibu')}</div>
  </section>` : ''}

  ${d.quote ? `
  <!-- 3. Kutipan (hanya bila diisi) -->
  <section class="sc-sec sc-sec--red sc-pray">
    ${head('', 'Sepatah Kata', 'Harapan Kami')}
    <figure class="sc-quote" data-reveal>
      <blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}
    </figure>
  </section>` : ''}

  <!-- 4. Acara, lokasi & hitung mundur -->
  <section class="sc-sec sc-sec--navy sc-events">
    ${LIGHTS(13, 16, 2)}
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    ${d.events.map(event).join('')}
    ${e0.start ? `<div class="sc-count" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal><p class="sc-count__cap">Pertunjukan dimulai dalam</p><div class="sc-count__grid">${cell('d', 'Hari')}${cell('h', 'Jam')}${cell('m', 'Menit')}${cell('s', 'Detik')}</div></div>` : ''}
  </section>

  ${d.dishes.length ? `
  <section class="sc-sec sc-sec--mus sc-menu">
    ${head('', 'Jamuan', 'Hidangan Pesta')}
    <article class="sc-dishes sc-card" data-reveal>
      ${POPCORN}
      <ul>${d.dishes.map((x) => `<li>${I.star}<span>${h.esc(x)}</span></li>`).join('')}</ul>
      <p>Ada camilan & kue untuk semua, ayo bergembira bersama ${h.esc(nick)}!</p>
    </article>
  </section>` : ''}

  ${d.story.length ? `
  <section class="sc-sec sc-sec--cream">
    ${head('story', 'Cerita Si Kecil', 'Atraksi Istimewa')}
    <ol class="sc-story">${d.story.map((s, i) => `
      <li class="sc-card" data-reveal><span class="sc-story__no" aria-hidden="true">Atraksi ${i + 1}</span><small>${h.esc(s.date)}</small><h3>${h.esc(s.title)}</h3><p>${h.esc(s.text)}</p></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length ? `
  <section class="sc-sec sc-sec--teal">
    ${head('gallery', 'Galeri', 'Momen Si Kecil')}
    <div class="sc-gallery">${d.gallery.map((u, i) => `
      <button class="sc-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <section class="sc-sec sc-sec--red sc-rsvp" id="sc-rsvp">
    ${head('rsvp', 'Loket Tiket', 'Konfirmasi Kehadiran')}
    <form class="sc-form sc-card" data-rsvp data-reveal>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name"></label>
      <fieldset class="sc-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Tidak Hadir</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah Tamu<select name="jumlah"><option>1</option><option>2</option><option>3</option><option>4</option><option>5</option></select></label>
      <label>Ucapan &amp; Doa<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis ucapan selamat untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="sc-btn sc-btn--red">${I.send}<span>Kirim</span></button>
      <p class="sc-form__done" data-rsvp-done hidden>Terima kasih! Sampai jumpa di pesta ${h.esc(nick)}!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="sc-sec sc-sec--teal sc-gifts">
    ${head('gift', 'Tanda Kasih', 'Kado untuk Si Kecil')}
    ${GIFTBOX}
    <p class="sc-lead" data-reveal>Kehadiran dan doa Anda sudah menjadi kado terindah bagi ${h.esc(nick)}. Bila ingin memberikan tanda kasih, dapat melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="sc-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim Kado', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <section class="sc-sec sc-sec--navy sc-wishes-sec">
    ${LIGHTS(13, 16, 2)}
    ${head('wishes', 'Dari Para Tamu', 'Ucapan &amp; Doa')}
    <div class="sc-wishes" data-wishes></div>
  </section>

  <footer class="sc-footer">
    ${BUNTING(11, 16, 2)}
    <p class="sc-thanks" data-reveal><span>Terima Kasih!</span></p>
    <p class="sc-closing" data-reveal>Kehadiran dan doa Bapak/Ibu/Saudara/i serta adik-adik akan membuat pesta ${h.esc(nick)} semakin meriah. Sampai jumpa di bawah tenda!</p>
    <small class="sc-footer__cap">Kami yang berbahagia</small>
    ${parents.length ? `<p class="sc-footer__host">${parents.join(' &amp; ')}</p>` : ''}
    <p class="sc-footer__nick">beserta ${h.esc(nick)}</p>
    <div class="sc-parade" aria-hidden="true">${ANIMAL.ele()}${ANIMAL.lion()}${ANIMAL.seal()}</div>
    ${d.photoCredit ? `<small class="sc-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="sc-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="sc-lightbox" hidden><button class="sc-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="sc-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="sc-wish"><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.sc-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // tirai tenda menutup → terayun terbuka sambil konfeti meledak → isi undangan tampak dari balik tirai
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-reveal'), 900);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 2300);
      });
    },
  };
})();
