/*
 * Costi für die Website.
 *
 * Zeichnung 1:1 aus marketing/social/figur/figur.html (Kopf = assets/icon-quelle/icon-hell.svg,
 * ohne Mund, Ausdruck nur über die Augen). Anders als dort sind Kopf, Augen und Arme hier
 * eigene Gruppen, damit die Seite sie einzeln bewegen kann (Winken, Kopf neigen, Blinzeln),
 * ohne die Figur neu zu zeichnen. Wer Costi in den Posts ändert, ändert ihn hier mit.
 */
(function () {
  const F = { lila: '#7B6CF0', ohr: '#3F32A8', schnauze: '#9A8EF6', nase: '#2B2178', arm: '#6A5AE6', weiss: '#FFFFFF' };
  const KOPF = `
    <path d="M205 300 Q200 255 250 255 Q330 250 400 300 L330 450 Q235 400 205 300 Z" fill="${F.lila}"/>
    <path d="M819 300 Q824 255 774 255 Q694 250 624 300 L694 450 Q789 400 819 300 Z" fill="${F.lila}"/>
    <path d="M240 300 Q290 290 350 320 L310 410 Q250 380 240 300 Z" fill="${F.ohr}"/>
    <path d="M784 300 Q734 290 674 320 L714 410 Q774 380 784 300 Z" fill="${F.ohr}"/>
    <path d="M470 290 Q490 230 540 225 Q548 260 520 300 Z" fill="${F.lila}"/>
    <ellipse cx="512" cy="520" rx="265" ry="250" fill="${F.lila}"/>
    <ellipse cx="512" cy="590" rx="112" ry="80" fill="${F.schnauze}"/>
    <ellipse cx="470" cy="590" rx="17" ry="30" fill="${F.nase}"/>
    <ellipse cx="554" cy="590" rx="17" ry="30" fill="${F.nase}"/>`;

  const S = `stroke="${F.weiss}" stroke-width="26" stroke-linecap="round" fill="none"`;
  const AUGEN = {
    froh:      `<path d="M338 500 Q376 452 414 500" ${S}/><path d="M610 500 Q648 452 686 500" ${S}/>`,
    laessig:   `<path d="M340 492 L412 492" ${S}/><path d="M612 492 L684 492" ${S}/>`,
    gross:     `<circle cx="376" cy="482" r="46" fill="${F.weiss}"/><circle cx="648" cy="482" r="46" fill="${F.weiss}"/><circle class="c-pupille" cx="376" cy="486" r="18" fill="${F.nase}"/><circle class="c-pupille" cx="648" cy="486" r="18" fill="${F.nase}"/>`,
    denken:    `<circle cx="376" cy="484" r="38" fill="${F.weiss}"/><circle cx="648" cy="484" r="38" fill="${F.weiss}"/><circle class="c-pupille" cx="392" cy="468" r="15" fill="${F.nase}"/><circle class="c-pupille" cx="664" cy="468" r="15" fill="${F.nase}"/>`,
    traurig:   `<path d="M338 476 Q376 520 414 476" ${S}/><path d="M610 476 Q648 520 686 476" ${S}/>`,
    herzen:    ['376', '648'].map((x) => `<path transform="translate(${x} 490)" d="M0 30 C-60 -10 -40 -60 0 -30 C40 -60 60 -10 0 30Z" fill="${F.weiss}"/>`).join(''),
    zwinkern:  `<path d="M338 500 Q376 452 414 500" ${S}/><path d="M612 488 L684 488" ${S}/>`,
    skeptisch: `<circle cx="376" cy="486" r="36" fill="${F.weiss}"/><circle class="c-pupille" cx="376" cy="490" r="14" fill="${F.nase}"/><path d="M612 492 L684 492" ${S}/>`,
  };

  const arm = (d) => `<path d="${d}" fill="none" stroke="${F.arm}" stroke-width="62" stroke-linecap="round"/>`;
  const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="38" fill="${F.lila}"/>`;
  const H_L = arm('M344 862 Q290 960 318 1024') + hand(318, 1026);
  const H_R = arm('M680 862 Q734 960 706 1024') + hand(706, 1026);
  const daumen = `<rect x="790" y="680" width="38" height="78" rx="19" fill="${F.lila}"/>`;

  function handy(x, y, r) {
    return `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-44" y="-76" width="88" height="152" rx="18" fill="#1C1D22"/><rect x="-35" y="-64" width="70" height="124" rx="10" fill="#DDE8F4"/><rect x="-24" y="-46" width="48" height="10" rx="5" fill="#9AA9BB"/><rect x="-24" y="-26" width="34" height="10" rx="5" fill="#9AA9BB"/><rect x="-24" y="-6" width="40" height="10" rx="5" fill="#9AA9BB"/></g>`;
  }
  function zettel(x, y) {
    const g = '#137A4B';
    return `<g transform="translate(${x} ${y}) rotate(-8)"><rect x="-84" y="-108" width="168" height="216" rx="18" fill="#fff" stroke="#D6DBDA" stroke-width="6"/><rect x="-36" y="-124" width="72" height="30" rx="10" fill="#B9C0BF"/>${[-50, 0, 50].map((dy) => `<path d="M-56 ${dy} l14 14 l24 -28" stroke="${g}" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><rect x="-6" y="${dy - 7}" width="66" height="14" rx="7" fill="#C9CFCE"/>`).join('')}</g>`;
  }
  // Krone nur in Gold, weil sie für Costra Pro steht (proGold-Regel aus CLAUDE.md).
  const KRONE = `<g transform="translate(512 238)"><path d="M-92 40 L-110 -46 L-50 -6 L0 -70 L50 -6 L110 -46 L92 40 Z" fill="#E2AE3C" stroke="#A8761C" stroke-width="10" stroke-linejoin="round"/><circle cx="0" cy="-74" r="14" fill="#F6D47A"/><circle cx="-110" cy="-50" r="12" fill="#F6D47A"/><circle cx="110" cy="-50" r="12" fill="#F6D47A"/></g>`;

  // l/r: linker und rechter Arm, je eine eigene Gruppe. vorne: Arme vor dem Kopf statt dahinter.
  const POSEN = {
    haengen: { l: H_L, r: H_R },
    winken:  { l: H_L, r: arm('M680 862 Q830 820 820 660') + hand(820, 650), vorne: true },
    jubeln:  { l: arm('M344 862 Q236 720 266 580') + hand(266, 570), r: arm('M680 862 Q788 720 758 580') + hand(758, 570), vorne: true },
    daumen:  { l: arm('M344 862 Q320 960 430 980'), r: arm('M680 862 Q830 890 810 770') + hand(810, 762) + daumen },
    handy:   { l: H_L, r: arm('M680 862 Q820 880 800 760') + handy(800, 690, 12) + hand(796, 760) },
    kinn:    { l: H_L, r: arm('M680 862 Q760 780 600 720') + hand(596, 716), vorne: true },
    schreck: { l: arm('M344 862 Q220 780 244 650') + hand(244, 640), r: arm('M680 862 Q804 780 780 650') + hand(780, 640), vorne: true },
  };

  function zeichnen(el) {
    const d = el.dataset;
    const augen = `<g class="c-augen">${AUGEN[d.augen || 'froh']}</g>`;
    if (d.nurKopf) {
      el.setAttribute('viewBox', d.krone ? '190 140 644 650' : '190 210 644 580');
      el.innerHTML = `<g class="c-kopf">${KOPF}${augen}${d.krone ? KRONE : ''}</g>`;
      return;
    }
    el.setAttribute('viewBox', d.krone ? '120 130 784 1022' : '120 190 784 962');
    const p = POSEN[d.pose || 'haengen'];
    const arme = `<g class="c-arm-l">${p.l}</g><g class="c-arm-r">${p.r}</g>`;
    let s = `<g class="c-koerper"><rect x="414" y="1030" width="76" height="110" rx="38" fill="${F.arm}"/><rect x="534" y="1030" width="76" height="110" rx="38" fill="${F.arm}"/>`;
    s += `<ellipse cx="512" cy="900" rx="205" ry="180" fill="${F.lila}"/><ellipse cx="512" cy="930" rx="120" ry="100" fill="${F.schnauze}" opacity=".55"/></g>`;
    if (!p.vorne) s += arme;
    s += `<g class="c-kopf">${KOPF}${augen}${d.krone ? KRONE : ''}</g>`;
    if (p.vorne) s += arme;
    if (d.zettel) s += zettel(430, 950);
    s += `<g class="c-schweiss" opacity="0"><path d="M770 380 q18 34 0 50 q-18 -16 0 -50Z" fill="#8EC5F2"/></g>`;
    el.innerHTML = s;
    el.setAttribute('overflow', 'visible');
  }

  function augen(el, name) {
    if (el.dataset.augen === name) return;
    el.dataset.augen = name;
    const g = el.querySelector('.c-augen');
    if (g) g.innerHTML = AUGEN[name];
  }

  function pose(el, name) {
    if (el.dataset.pose === name) return;
    el.dataset.pose = name;
    zeichnen(el);
  }

  // Münze für den Münzregen — gleiche Zeichnung wie in den Posts.
  function muenze(r) {
    return `<svg viewBox="${-r} ${-r} ${2 * r} ${2 * r}" width="${2 * r}" height="${2 * r}" aria-hidden="true"><circle r="${r}" fill="#F2C14E"/><circle r="${r * .78}" fill="none" stroke="#D9A633" stroke-width="${r * .12}"/><text y="${r * .36}" text-anchor="middle" font-size="${r}" font-weight="800" fill="#B78414" font-family="-apple-system, system-ui">€</text></svg>`;
  }

  window.Costi = { zeichnen, augen, pose, muenze };
  document.querySelectorAll('svg.costi').forEach(zeichnen);
})();
