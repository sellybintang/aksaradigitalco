/* Tema 77 — Lilin Advent (Perayaan Natal)
 * Undangan Natal modern-minimalis yang tenang untuk Natal kantor, oikumene & korporat: latar krem/linen, hijau zaitun,
 * terakota redup & emas lembut. Motif pusat: empat lilin Advent + satu lilin Kristus di tengah, berdiri di atas karangan
 * daun hijau (line-art + bentuk datar lembut). Banyak ruang kosong, tipografi editorial, garis tipis & bagian bernomor.
 * Semua ilustrasi digambar orisinal sebagai SVG/CSS di file ini (tanpa logo / merek / nama gereja apa pun).
 * Sampul: karangan lilin menyala, "Selamat Natal", nama penyelenggara, blok "Kepada Yth." untuk tamu.
 * "Buka Undangan": ruangan meredup, empat lilin menyala satu per satu (api berkedip masuk, cahaya membesar) dengan label
 * Pengharapan · Damai · Sukacita · Kasih, lalu lilin Kristus di tengah bersinar dan judul muncul.
 *
 * Kolom data (tab Natal):
 *   anak_nama = penyelenggara (mis. "Persekutuan Oikumene PT …") · anak_panggilan = nama singkat
 *   anak_angkatan = "Natal 2027" · anak_keterangan = tema Natal · subtema = sub-tema (opsional) · anak_arti = sambutan (opsional)
 *   pria_nama = ketua panitia · pengkhotbah = pelayan firman · narahubung · dress_code · foto_sampul / anak_foto (semua opsional)
 *   akad_* = acara 1 (bawaan "Ibadah Natal") · resepsi_* = acara 2 (opsional, bawaan "Ramah Tamah") · susunan_acara = tata ibadah
 *   kutipan / kutipan_sumber = ayat Alkitab · jamuan · cerita · galeri · rekening / alamat_kado = Kasih / Donasi (hanya bila diisi)
 */
(function () {
  const svg = (p, vb = '0 0 24 24') => `<svg viewBox="${vb}" aria-hidden="true">${p}</svg>`;
  const I = {
    pin: svg('<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
    cal: svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>'),
    send: svg('<path d="M4 12l16-8-6 16-3-6z"/><path d="M11 14l9-10"/>'),
    chat: svg('<path d="M20 12.5a7.5 7.5 0 0 1-11 6.6L4 20l1.1-4.5A7.5 7.5 0 1 1 20 12.5z"/><path d="M9 10.5c.3 1.8 2 3.6 4 4"/>'),
    note: svg('<path fill="currentColor" stroke="none" d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3z"/>'),
    flame: svg('<path d="M12 2.5c3.2 3.6 5 6.4 5 9.5a5 5 0 0 1-10 0c0-3.1 1.8-5.9 5-9.5z"/>'),
    candle: svg('<path d="M9 21V11h6v10z"/><path d="M12 8.5c-1.4-1.2-1.4-3 0-5 1.4 2 1.4 3.8 0 5z"/><path d="M7 21h10"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  };
  const C = { olive: '#5d6a3a', oliveD: '#3c4627', sage: '#8f9a6a', sageL: '#b9c19a', terra: '#b86a4b', gold: '#c6a15b', goldL: '#ead39f', cream: '#fbf7ee', linen: '#f3ece0', ink: '#2f2b22' };
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

  // karangan daun (elips cx 200, cy 248) — daun belakang & depan dipisah agar lilin "tertanam" di karangan
  const LEAVES = (() => {
    const r = rng(77), back = [], front = [];
    const leaf = 'M0 0C6-5.5 15-6 23 0C15 6 6 5.5 0 0Z';
    const rings = [[166, 30, 40, 0], [150, 24, 34, .4], [180, 38, 30, .9]];
    rings.forEach(([rx, ry, n, off], ri) => {
      for (let i = 0; i < n; i++) {
        const a = ((i + off) / n) * Math.PI * 2;
        const x = 200 + Math.cos(a) * rx, y = 248 + Math.sin(a) * ry;
        const tan = Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180 / Math.PI;
        const rot = tan + (i % 2 ? 38 : -38) + (r() - .5) * 24;
        const s = (.72 + .32 * (Math.sin(a) + 1) / 2) * (ri === 2 ? .85 : 1);
        const fill = [C.olive, C.sage, C.oliveD, C.sageL][(i + ri) % 4];
        const el = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(${s.toFixed(2)})"><path d="${leaf}" fill="${fill}"/><path d="M1 0H20" class="la-vein"/></g>`;
        (Math.sin(a) < -.05 ? back : front).push(el);
      }
    });
    // ranting jarum pinus line-art
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + .2, x = 200 + Math.cos(a) * 172, y = 248 + Math.sin(a) * 34;
      const tan = Math.atan2(34 * Math.cos(a), -172 * Math.sin(a)) * 180 / Math.PI;
      const el = `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(tan + (i % 2 ? 20 : -20)).toFixed(0)})" class="la-pine"><path d="M0 0H22M5 0l-3-4M5 0l-3 4M10 0l-3-4M10 0l-3 4M15 0l-3-4M15 0l-3 4M20 0l-3-4M20 0l-3 4"/></g>`;
      (Math.sin(a) < -.05 ? back : front).push(el);
    }
    // buah beri terakota & titik emas
    [[-2.6, 0], [-1.7, 1], [-.9, 0], [-.3, 1], [.5, 0], [1.2, 1], [1.9, 0], [2.6, 1], [3.4, 0], [4.2, 1], [5.1, 0], [5.8, 1]].forEach(([a, k]) => {
      const x = 200 + Math.cos(a) * 160, y = 248 + Math.sin(a) * 30;
      const el = k ? `<g class="la-berry"><circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.4"/><circle cx="${(x + 5).toFixed(1)}" cy="${(y + 2).toFixed(1)}" r="2.8"/><circle cx="${(x + 1).toFixed(1)}" cy="${(y + 5).toFixed(1)}" r="2.4"/></g>`
        : `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="2" fill="${C.gold}"/>`;
      (Math.sin(a) < -.05 ? back : front).push(el);
    });
    return { back: back.join(''), front: front.join('') };
  })();

  const LABELS = [['01', 'Pengharapan'], ['02', 'Damai'], ['03', 'Sukacita'], ['04', 'Kasih']];
  const CANDLES = [
    { x: 74, top: 170, w: 22, fill: C.olive },
    { x: 137, top: 150, w: 22, fill: C.sage },
    { x: 263, top: 150, w: 22, fill: C.terra },
    { x: 326, top: 170, w: 22, fill: C.gold },
  ];

  // karangan lilin Advent: kotak 0 0 400 300 (dengan label) atau 0 96 400 204 (tanpa label)
  const WREATH = ({ id = 'law', cls = '', labels = false } = {}) => {
    const base = 254;
    const flame = (x, top, big) => {
      const f = big ? 1.25 : 1, y = top - 5;
      return `<g class="la-fl" style="transform-origin:${x}px ${y}px">
        <path d="M${x} ${y - 26 * f}C${x + 8 * f} ${y - 14 * f} ${x + 8 * f} ${y - 4 * f} ${x} ${y}C${x - 8 * f} ${y - 4 * f} ${x - 8 * f} ${y - 14 * f} ${x} ${y - 26 * f}Z" fill="url(#${id}-fl)"/>
        <path d="M${x} ${y - 13 * f}C${x + 3.6 * f} ${y - 7 * f} ${x + 3.6 * f} ${y - 2 * f} ${x} ${y - 1}C${x - 3.6 * f} ${y - 2 * f} ${x - 3.6 * f} ${y - 7 * f} ${x} ${y - 13 * f}Z" fill="#fffaf0"/>
      </g>`;
    };
    const body = (x, top, w, fill, k, big) => `
      <g class="la-cdl${big ? ' la-cdl--c' : ''}" style="--k:${k}">
        <circle class="la-glow" style="transform-origin:${x}px ${top - 16}px" cx="${x}" cy="${top - 16}" r="${big ? 46 : 32}" fill="url(#${id}-gl)"/>
        <rect class="la-wax" x="${x - w / 2}" y="${top}" width="${w}" height="${base - top}" rx="3" fill="${fill}"/>
        <path class="la-drip" d="M${x - w / 2 + 2} ${top + 1}h${w - 4}v6c0 3-3 3-3 0v-2c0 2-3 2-3 0v4c0 3-3 3-3 0v-6" fill="#fff" opacity=".18"/>
        <rect x="${x - w / 2 + 3}" y="${top + 8}" width="2.6" height="${base - top - 18}" rx="1.3" fill="#fff" opacity=".22"/>
        <path d="M${x} ${top}v-6" stroke="${C.ink}" stroke-width="1.4" stroke-linecap="round"/>
        ${flame(x, top, big)}
      </g>`;
    const lbl = labels ? CANDLES.map((c, i) => {
      const row = i % 2 ? 50 : 16;
      return `<g class="la-lb" style="--k:${i}">
        <text x="${c.x}" y="${row}" class="la-lb__no">${LABELS[i][0]}</text>
        <text x="${c.x}" y="${row + 15}" class="la-lb__tx">${LABELS[i][1]}</text>
        <path d="M${c.x} ${row + 22}V${c.top - 40}" class="la-lb__ln"/>
      </g>`;
    }).join('') : '';
    return `<svg class="la-wreath ${cls}" viewBox="${labels ? '0 0 400 300' : '0 92 400 208'}" aria-hidden="true">
      <defs>
        <radialGradient id="${id}-gl"><stop offset="0" stop-color="${C.goldL}" stop-opacity=".9"/><stop offset=".45" stop-color="${C.goldL}" stop-opacity=".32"/><stop offset="1" stop-color="${C.goldL}" stop-opacity="0"/></radialGradient>
        <radialGradient id="${id}-halo"><stop offset="0" stop-color="#fff3d2" stop-opacity=".85"/><stop offset=".4" stop-color="${C.goldL}" stop-opacity=".35"/><stop offset="1" stop-color="${C.goldL}" stop-opacity="0"/></radialGradient>
        <linearGradient id="${id}-fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2b25c"/><stop offset=".55" stop-color="#e98b45"/><stop offset="1" stop-color="${C.terra}"/></linearGradient>
      </defs>
      ${lbl}
      <circle class="la-halo" cx="200" cy="112" r="120" fill="url(#${id}-halo)"/>
      <ellipse cx="200" cy="262" rx="186" ry="30" fill="${C.oliveD}" opacity=".1"/>
      <g class="la-leaves">${LEAVES.back}</g>
      ${CANDLES.map((c, i) => body(c.x, c.top, c.w, c.fill, i, false)).join('')}
      ${body(200, 124, 30, C.cream, 4, true)}
      <rect x="185" y="200" width="30" height="5" fill="${C.gold}" opacity=".85"/><rect x="185" y="209" width="30" height="1.5" fill="${C.gold}" opacity=".85"/>
      <g class="la-leaves">${LEAVES.front}</g>
    </svg>`;
  };

  // karangan kecil (tanpa lilin) untuk medali & ornamen
  const RING = (cls = '') => `<svg class="la-ring ${cls}" viewBox="0 0 120 120" aria-hidden="true">${(() => {
    let s = '';
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 2, x = 60 + Math.cos(a) * 44, y = 60 + Math.sin(a) * 44;
      const rot = a * 180 / Math.PI + 90 + (i % 2 ? 34 : -34);
      s += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(0)}) scale(.62)"><path d="M0 0C6-5.5 15-6 23 0C15 6 6 5.5 0 0Z" fill="${[C.olive, C.sage, C.oliveD, C.sageL][i % 4]}"/><path d="M1 0H20" class="la-vein"/></g>`;
    }
    [.6, 2.2, 3.9, 5.3].forEach((a) => { s += `<g class="la-berry"><circle cx="${(60 + Math.cos(a) * 46).toFixed(1)}" cy="${(60 + Math.sin(a) * 46).toFixed(1)}" r="3"/><circle cx="${(64 + Math.cos(a) * 46).toFixed(1)}" cy="${(62 + Math.sin(a) * 46).toFixed(1)}" r="2.4"/></g>`; });
    return s;
  })()}</svg>`;

  window.UndanganTheme = {
    render(d, h) {
      const c = d.child, g = d.groom, e0 = d.events[0] || {};
      const nick = c.nick || (c.name || '').split(' ').slice(0, 2).join(' ') || 'Natal';
      const name = c.name || nick;
      const yearTxt = String(c.year || '').trim() || (h.year(e0.start) ? 'Natal ' + h.year(e0.start) : '');
      const yearNo = yearTxt.replace(/^natal\s*/i, '');
      const theme = String(c.info || '').trim();
      const sub = String(d.subtheme || '').trim();
      const speaker = String(d.speaker || '').trim();
      const program = d.program || [];
      const title = (e) => (!e.title || e.title === 'Akad Nikah' ? 'Ibadah Natal' : e.title === 'Resepsi' ? 'Ramah Tamah' : e.title);
      const t = (s) => h.time(s).replace(':', '.');
      const photo = d.noPhoto ? '' : d.cover || c.photo;
      const dt0 = h.parseDate(e0.start);
      const digits = String(d.contact || '').replace(/\D/g, '');
      const wa = digits.length >= 9 ? 'https://wa.me/' + (digits.startsWith('0') ? '62' + digits.slice(1) : digits) : '';

      // nomor bagian berurutan, hanya bagian yang tampil yang diberi nomor
      let no = 0;
      const head = (shot, tag, text) => `<header class="la-head"${shot ? ` data-shot="${shot}"` : ''}><p class="la-head__top"><span class="la-no">${String(++no).padStart(2, '0')}</span><i></i><span class="la-kick">${tag}</span></p><h2>${text}</h2></header>`;

      const event = (e, i) => {
        const dt = h.parseDate(e.start);
        const full = h.date(e.start);
        return `
        <article class="la-ev" data-reveal>
          <header class="la-ev__top"><span>Acara ${String(i + 1).padStart(2, '0')}</span><span>${h.esc(full)}</span></header>
          <div class="la-ev__main">
            <div class="la-ev__day"><b>${dt ? String(dt.getDate()).padStart(2, '0') : ''}</b><span>${h.esc(full.split(',')[0])}</span></div>
            <h3>${h.esc(title(e))}</h3>
          </div>
          <dl class="la-ev__rows">
            <div><dt>Waktu</dt><dd>Pukul ${h.esc(t(e.start))}${e.end ? '–' + h.esc(t(e.end)) : ' – selesai'} ${h.esc(e.tz || 'WIB')}</dd></div>
            ${e.place || e.address ? `<div><dt>Tempat</dt><dd>${e.place ? `<b>${h.esc(e.place)}</b>` : ''}${e.address ? `<span>${h.esc(e.address)}</span>` : ''}</dd></div>` : ''}
            ${i === 0 && speaker ? `<div class="la-ev__spk"><dt>Pelayan Firman</dt><dd><b>${h.esc(speaker)}</b></dd></div>` : ''}
          </dl>
          <div class="la-ev__btns">
            <a class="la-btn la-btn--sm" href="${h.esc(h.mapsUrl(e))}" target="_blank" rel="noopener">${I.pin}<span>Lihat Lokasi</span></a>
            <a class="la-btn la-btn--sm la-btn--line" href="${h.esc(h.calendarUrl({ ...e, title: title(e) }, d))}" target="_blank" rel="noopener">${I.cal}<span>Simpan Tanggal</span></a>
          </div>
        </article>`;
      };
      const cell = (k, label, i) => `<div class="la-cd__cell" style="--k:${i}"><i class="la-cd__fl" aria-hidden="true"></i><span class="la-cd__wax"><b data-cd="${k}">00</b></span><small>${label}</small></div>`;
      const gift = (label, main, sub2, copy) => `
        <article class="la-gift" data-reveal>
          <div><small>${label}</small>${main}${sub2 ? `<span>${sub2}</span>` : ''}</div>
          <button type="button" class="la-btn la-btn--sm la-btn--copy" data-copy="${h.esc(copy)}" data-copied="Tersalin">Salin</button>
        </article>`;
      const themeBlock = (cls) => theme || sub ? `<div class="${cls}">${theme ? `<p class="la-theme">“${h.esc(theme)}”</p>` : ''}${sub ? `<p class="la-sub">${h.esc(sub)}</p>` : ''}</div>` : '';

      return `
<!-- Sampul: empat lilin Advent & lilin Kristus di atas karangan daun -->
<section class="la-cover" id="cover" data-shot="cover">
  <div class="la-c-bar"><span>Ibadah &amp; Perayaan Natal</span>${yearNo ? `<span>No. ${h.esc(yearNo)}</span>` : ''}</div>
  <div class="la-c-scene">${WREATH({ id: 'lacv' })}</div>
  <div class="la-c-name">
    <p class="la-c-hello">Selamat Natal</p>
    <h1>${h.esc(nick)}</h1>
    ${name !== nick ? `<p class="la-c-full">${h.esc(name)}</p>` : ''}
    ${themeBlock('la-c-theme')}
  </div>
  <div class="la-c-guest">
    <small>Kepada Yth.</small>
    <b>${h.esc(h.guest || 'Bapak/Ibu/Saudara/i')}</b>
    <span>beserta keluarga terkasih</span>
  </div>
  ${dt0 ? `<p class="la-c-date"><span>${h.esc(h.date(e0.start))}</span>${e0.place ? `<i></i><span>${h.esc(e0.place)}</span>` : ''}</p>` : ''}
  <div class="la-c-actions"><button type="button" class="la-btn la-btn--big" data-open>${I.flame}<span>Buka Undangan</span></button></div>

  <!-- animasi buka: ruangan meredup → 4 lilin menyala satu per satu → lilin Kristus bersinar → judul -->
  <div class="la-op" aria-hidden="true">
    <div class="la-op__scene">${WREATH({ id: 'laop', labels: true })}</div>
    <div class="la-op__txt">
      <p class="la-op__kick">Terang Kristus telah datang</p>
      <p class="la-op__big">Selamat Natal</p>
      <p class="la-op__name">${h.esc(name)}</p>
      ${theme || yearTxt ? `<p class="la-op__tag">${h.esc(theme ? '“' + theme + '”' : yearTxt)}</p>` : ''}
    </div>
  </div>
</section>

<main id="main">
  <!-- Salam + penyelenggara -->
  <section class="la-sec la-sec--cream la-hello-sec" data-shot="couple">
    ${head('', 'Salam Damai Natal', 'Dengan sukacita kami mengundang')}
    <p class="la-lead" data-reveal>Bapak/Ibu/Saudara/i beserta keluarga terkasih untuk bersama-sama merayakan kelahiran Tuhan Yesus Kristus dalam Ibadah &amp; Perayaan Natal yang kami selenggarakan.</p>
    <article class="la-host" data-reveal>
      <div class="la-host__pic">
        ${photo ? `<figure class="la-photo">${h.img(photo, 'Foto ' + name)}</figure>`
          : `<div class="la-medal">${RING()}<span class="la-medal__c">${I.flame}</span>${yearNo ? `<b>${h.esc(yearNo)}</b>` : ''}</div>`}
      </div>
      <div class="la-host__body">
        <small>Penyelenggara</small>
        <h3>${h.esc(name)}</h3>
        ${yearTxt ? `<span class="la-badge">${h.esc(yearTxt)}</span>` : ''}
      </div>
      ${theme || sub ? `<div class="la-host__theme"><small>Tema Natal</small>${theme ? `<p class="la-theme">“${h.esc(theme)}”</p>` : ''}${sub ? `<p class="la-sub">${h.esc(sub)}</p>` : ''}</div>` : ''}
      ${g.name || d.contact ? `<dl class="la-host__facts">
        ${g.name ? `<div><dt>Ketua Panitia</dt><dd>${h.esc(g.name)}</dd></div>` : ''}
        ${d.contact ? `<div><dt>Narahubung</dt><dd>${h.esc(d.contact)}</dd></div>` : ''}
      </dl>` : ''}
    </article>
    ${c.meaning ? `<figure class="la-letter" data-reveal><small>Kata Sambutan</small><p>${h.esc(c.meaning)}</p>${g.name ? `<figcaption>${h.esc(g.name)}<span>Ketua Panitia</span></figcaption>` : ''}</figure>` : ''}
  </section>

  ${d.quote ? `
  <section class="la-sec la-sec--olive la-verse-sec">
    ${head('', 'Firman Tuhan', 'Kabar Sukacita')}
    <figure class="la-verse" data-reveal><span class="la-verse__q" aria-hidden="true">“</span><blockquote>${h.esc(d.quote)}</blockquote>${d.quoteSource ? `<figcaption>${h.esc(d.quoteSource)}</figcaption>` : ''}</figure>
  </section>` : ''}

  <!-- Acara (gaya rundown) + hitung mundur empat lilin -->
  <section class="la-sec la-sec--linen la-events">
    ${head('events', 'Waktu &amp; Tempat', 'Rangkaian Acara')}
    <div class="la-events__list">${d.events.map(event).join('')}</div>
    ${d.dress || d.contact ? `<dl class="la-notes" data-reveal>
      ${d.dress ? `<div><dt>Dress Code</dt><dd>${h.esc(d.dress)}</dd></div>` : ''}
      ${d.contact ? `<div><dt>Narahubung</dt><dd>${h.esc(d.contact)}</dd></div>` : ''}
      ${wa ? `<a class="la-btn la-btn--sm la-btn--wa" href="${h.esc(wa)}" target="_blank" rel="noopener">${I.chat}<span>Chat Narahubung</span></a>` : ''}
    </dl>` : ''}
    ${e0.start ? `<div class="la-cd" data-countdown="${h.esc(e0.start)}" data-shot="countdown" data-reveal>
      <p class="la-cd__cap">Menanti Hari Natal</p>
      <div class="la-cd__grid">${cell('d', 'Hari', 0)}${cell('h', 'Jam', 1)}${cell('m', 'Menit', 2)}${cell('s', 'Detik', 3)}</div>
      <p class="la-cd__foot">Imanuel · Allah beserta kita</p>
    </div>` : ''}
  </section>

  ${program.length ? `
  <section class="la-sec la-sec--cream la-prog-sec">
    ${head('', 'Tata Ibadah', 'Susunan Ibadah')}
    <ol class="la-prog" data-reveal>${program.map((p, i) => `
      <li><span class="la-prog__t">${p.time ? h.esc(p.time) : String(i + 1).padStart(2, '0')}</span><i aria-hidden="true"></i><b>${h.esc(p.title)}</b></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.dishes.length ? `
  <section class="la-sec la-sec--linen la-menu">
    ${head('', 'Kebersamaan', 'Jamuan Kasih')}
    <ol class="la-dish" data-reveal>${d.dishes.map((x, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span><b>${h.esc(x)}</b></li>`).join('')}</ol>
    <p class="la-dish__f" data-reveal>Disiapkan dengan sukacita untuk dinikmati bersama.</p>
  </section>` : ''}

  ${d.story.length ? `
  <section class="la-sec la-sec--cream la-story-sec">
    ${head('story', 'Perjalanan Kasih', 'Cerita Natal Kami')}
    <ol class="la-story">${d.story.map((s) => `
      <li data-reveal><b class="la-story__yr">${h.esc(s.date)}</b><div><h3>${h.esc(s.title)}</h3>${s.text ? `<p>${h.esc(s.text)}</p>` : ''}</div></li>`).join('')}
    </ol>
  </section>` : ''}

  ${d.gallery.length && !d.noPhoto ? `
  <section class="la-sec la-sec--linen">
    ${head('gallery', 'Kenangan', 'Galeri Kebersamaan')}
    <div class="la-gallery">${d.gallery.map((u, i) => `
      <button class="la-shot" data-reveal data-zoom="${h.esc(u)}" aria-label="Perbesar foto ${i + 1}">${h.img(u, 'Foto ' + (i + 1))}</button>`).join('')}
    </div>
  </section>` : ''}

  <!-- RSVP -->
  <section class="la-sec la-sec--cream la-rsvp">
    ${head('rsvp', 'Konfirmasi Kehadiran', 'Hadir dalam Sukacita')}
    <form class="la-form" data-rsvp data-reveal>
      <p class="la-form__h">${I.candle}<span>Daftar Hadir · ${h.esc(nick)}</span></p>
      <label>Nama<input name="nama" maxlength="60" required autocomplete="name" placeholder="mis. Keluarga Andi"></label>
      <fieldset class="la-choice"><legend>Kehadiran</legend>
        <label><input type="radio" name="hadir" value="Hadir" checked><span>Hadir</span></label>
        <label><input type="radio" name="hadir" value="Tidak Hadir"><span>Berhalangan</span></label>
        <label><input type="radio" name="hadir" value="Masih Ragu"><span>Ragu</span></label>
      </fieldset>
      <label>Jumlah yang hadir<select name="jumlah">${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => `<option value="${n}">${n} orang</option>`).join('')}</select></label>
      <label>Salam &amp; doa Natal<textarea name="ucapan" rows="3" maxlength="500" placeholder="Tulis salam Natal untuk ${h.esc(nick)}"></textarea></label>
      <button type="submit" class="la-btn">${I.send}<span>Kirim Konfirmasi</span></button>
      <p class="la-form__done" data-rsvp-done hidden>Terima kasih, konfirmasi Anda sudah kami terima. Tuhan Yesus memberkati!</p>
    </form>
  </section>

  ${d.gifts.length || d.giftAddress ? `
  <section class="la-sec la-sec--olive la-gifts" data-shot="gift">
    ${head('', 'Kasih / Donasi', 'Berbagi Kasih Natal')}
    <p class="la-lead la-lead--light" data-reveal>Bagi Bapak/Ibu/Saudara/i yang terbeban untuk mendukung perayaan Natal dan aksi kasih, donasi dapat disalurkan melalui:</p>
    ${d.gifts.map((x) => gift(h.esc(x.bank), `<b class="la-num">${h.esc(x.number)}</b>`, x.name ? 'a.n. ' + h.esc(x.name) : '', x.number)).join('')}
    ${d.giftAddress ? gift('Kirim ke', '', h.esc(d.giftAddress), d.giftAddress) : ''}
  </section>` : ''}

  <!-- Ucapan -->
  <section class="la-sec la-sec--linen la-wishes-sec">
    ${head('wishes', 'Salam &amp; Doa', 'Ucapan Natal')}
    <div class="la-wishes" data-wishes data-reveal></div>
  </section>

  <footer class="la-footer">
    <div class="la-footer__scene">${WREATH({ id: 'laft' })}</div>
    <p class="la-footer__big">Selamat Natal</p>
    ${themeBlock('la-footer__theme')}
    <p class="la-closing" data-reveal>Kehadiran Bapak/Ibu/Saudara/i akan menambah sukacita perayaan kelahiran Sang Juru Selamat. Kiranya terang dan damai Natal menyertai keluarga dan pekerjaan kita semua.</p>
    <i class="la-footer__rule" aria-hidden="true"></i>
    <small class="la-footer__cap">Tuhan Yesus memberkati</small>
    <p class="la-footer__host">${h.esc(name)}</p>
    ${yearTxt || g.name ? `<p class="la-footer__nick">${[yearTxt ? h.esc(yearTxt) : '', g.name ? 'Ketua Panitia: ' + h.esc(g.name) : ''].filter(Boolean).join(' · ')}</p>` : ''}
    ${d.photoCredit ? `<small class="la-footer__fine">Foto: ${h.esc(d.photoCredit)}</small>` : ''}
    ${h.brand ? `<small class="la-footer__fine">Undangan digital oleh ${h.esc(h.brand)}</small>` : ''}
  </footer>
</main>

<div class="la-lightbox" hidden><button class="la-lightbox__close" aria-label="Tutup">×</button><img alt=""></div>
<button class="la-music" data-music aria-label="Putar/hentikan musik">${I.note}</button>`;
    },

    renderWish(w, h) {
      return `<article class="la-wish"><span class="la-wish__ico">${I.flame}</span><div><header><b>${h.esc(w.nama)}</b>${w.kehadiran ? `<span>${h.esc(w.kehadiran)}</span>` : ''}</header><p>${h.esc(w.ucapan)}</p></div></article>`;
    },

    mount(root) {
      const lb = root.querySelector('.la-lightbox'), img = lb.querySelector('img');
      const close = () => { lb.hidden = true; img.src = ''; };
      root.querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => { if (!b.dataset.zoom) return; img.src = b.dataset.zoom; lb.hidden = false; }));
      lb.addEventListener('click', close);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    },

    onOpen(root) {
      // isi sampul memudar → ruangan meredup → lilin 1–4 menyala bergantian (api berkedip masuk, cahaya membesar,
      // label Pengharapan · Damai · Sukacita · Kasih muncul) → lilin Kristus di tengah bersinar → judul muncul
      const cover = root.querySelector('#cover');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { cover.classList.add('is-gone'); return Promise.resolve(); }
      cover.classList.add('is-opening');
      return new Promise((ok) => {
        setTimeout(() => cover.classList.add('is-leaving'), 5300);
        setTimeout(() => cover.classList.add('is-reveal'), 5600);
        setTimeout(() => { if (!document.body.classList.contains('u-slide')) cover.classList.add('is-gone'); ok(); }, 6000);
      });
    },
  };
})();
