// Ten portraits, drawn as SVG. mood: ok, happy, sad, think, shock. look: -1 left, 0 ahead, 1 right.
(function () {
  'use strict';
  const INK = '#1d2422';
  // c: backdrop, d: the same tone dark enough for white text.
  const HEADS = [
    { tr: 'Kaptan', de: 'Kapitän', c: '#8db4d1', d: '#2c5d82' },
    { tr: 'Profesör', de: 'Professorin', c: '#d9b75f', d: '#7a5c10' },
    { tr: 'Müzisyen', de: 'Musiker', c: '#c795b4', d: '#83396a' },
    { tr: 'Mimar', de: 'Architektin', c: '#e08e78', d: '#9c3b23' },
    { tr: 'Şef', de: 'Küchenchef', c: '#a7c08a', d: '#4a6d28' },
    { tr: 'Doktor', de: 'Ärztin', c: '#86c4bd', d: '#1d6963' },
    { tr: 'Dedektif', de: 'Detektiv', c: '#b7a58f', d: '#6a5138' },
    { tr: 'Gazeteci', de: 'Reporterin', c: '#aea2d8', d: '#58499a' },
    { tr: 'Gezgin', de: 'Weltenbummler', c: '#e2a566', d: '#8f5210' },
    { tr: 'Hâkim', de: 'Richterin', c: '#a3b1bd', d: '#46586a' }
  ];
  let uid = 0, scope = '';

  // s: skin, t: skin in shadow, b: brow colour, w: clothing. back, body, under, front, over: parts from back to front.
  const LOOKS = [
    { s: '#e9b996', t: '#d59f7a', b: '#8d9394', w: '#1f3448',
      body: '<path d="M42 76L50 92L58 76L66 80L54 101H46L34 80Z" fill="#fff"/><path d="M50 86L47 90L48 101H52L53 90Z" fill="#141d26"/><g fill="#e2c065"><circle cx="38" cy="95" r="1.6"/><circle cx="62" cy="95" r="1.6"/></g>',
      under: '<path d="M32 47Q32 74 50 77Q68 74 68 47Q66 57 60 57Q50 53 40 57Q34 57 32 47Z" fill="#c9cdcb"/>',
      over: '<path d="M27 32Q24 18 50 15Q76 18 73 32Q62 28 50 28T27 32Z" fill="#f7f7f3"/><path d="M29 38Q29 29 50 28T71 38Q61 34 50 34T29 38Z" fill="#16222e"/><path d="M31 38Q50 30 69 38Q60 42 50 42T31 38Z" fill="#0d151d"/><circle cx="50" cy="27" r="3.4" fill="#e2c065"/>' },
    { s: '#f0c8ab', t: '#dcae8e', b: '#8f8f93', w: '#5b2f45',
      back: '<circle cx="50" cy="16" r="9" fill="#d3d4d6"/><path d="M29 50Q26 22 50 21T71 50L68 58H32Z" fill="#d3d4d6"/>',
      body: '<path d="M40 77Q50 88 60 77L62 81Q50 95 38 81Z" fill="#fff"/><g fill="#fff"><circle cx="37" cy="83" r="1.8"/><circle cx="41" cy="88" r="1.8"/><circle cx="47" cy="91" r="1.8"/><circle cx="53" cy="91" r="1.8"/><circle cx="59" cy="88" r="1.8"/><circle cx="63" cy="83" r="1.8"/></g>',
      front: '<path d="M31 45Q30 25 50 24T69 45Q66 33 52 31Q38 33 31 45Z" fill="#e4e5e6"/>',
      over: '<g fill="none" stroke="#3a2a33" stroke-width="1.9"><circle cx="42" cy="47" r="6.6"/><circle cx="58" cy="47" r="6.6"/><path d="M48.6 46.4Q50 45.2 51.4 46.4"/></g>' },
    { s: '#8a5a3c', t: '#74492f', b: '#1c1512', w: '#e9dfcf',
      back: '<path d="M25 44Q18 14 50 12T75 44Q77 55 68 57H32Q23 55 25 44Z" fill="#231a17"/>',
      body: '<path d="M38 76Q50 90 62 76L66 79Q52 97 34 79Z" fill="#a8412c"/>',
      under: '<path d="M32.5 50Q34 74 50 74.5T67.5 50Q65 60 59 60Q50 56 41 60Q35 60 32.5 50Z" fill="#231a17"/>',
      front: '<path d="M31 44Q31 27 50 26T69 44Q64 33 50 33T31 44Z" fill="#231a17"/>' },
    { s: '#f1cdb4', t: '#ddb296', b: '#1f1a1c', w: '#20262b',
      back: '<path d="M26 60Q22 20 50 19T74 60Q72 66 65 66H35Q28 66 26 60Z" fill="#1f1a1c"/>',
      body: '<path d="M40 70Q50 77 60 70L62 82Q50 88 38 82Z" fill="#2d353b"/>',
      front: '<path d="M30 48V34Q34 22 50 22T70 34V48Q69 41 67 39H33Q31 41 30 48Z" fill="#1f1a1c"/>' },
    { s: '#e3ab84', t: '#cc926b', b: '#4a2f20', w: '#fbfaf6',
      body: '<path d="M50 80V101" stroke="#d5d3ca" stroke-width="1.6"/><g fill="#8f9893"><circle cx="43" cy="88" r="1.7"/><circle cx="57" cy="88" r="1.7"/><circle cx="43" cy="96" r="1.7"/><circle cx="57" cy="96" r="1.7"/></g><path d="M39 76Q50 84 61 76L62 80Q50 90 38 80Z" fill="#b23a2c"/>',
      back: '<path d="M30 40H70V52H30Z" fill="#4a2f20"/>',
      lip: '<path d="M50 56.4Q43 54.6 39 60Q45 61.4 50 59.2Q55 61.4 61 60Q57 54.6 50 56.4Z" fill="#4a2f20"/>',
      over: '<path d="M31 37Q22 34 24 24Q27 15 36 17Q41 8 50 9T64 17Q73 15 76 24Q78 34 69 37Z" fill="#fff"/><path d="M31 31H69V39Q50 35 31 39Z" fill="#e7e8e2"/><path d="M42 20V29M50 17V29M58 20V29" stroke="#dcddd6" stroke-width="1.6" stroke-linecap="round"/>' },
    { s: '#dba27c', t: '#c48a64', b: '#33211a', w: '#f7f9f8',
      back: '<path d="M22 60Q20 17 50 16T78 60Q80 78 70 88H30Q20 78 22 60Z" fill="#a13b4e"/>',
      body: '<path d="M27 78Q38 72 50 72T73 78Q66 92 50 93T27 78Z" fill="#b8475b"/><path d="M36 87Q38 97 44 99M64 87Q62 97 57 98" stroke="#33414a" stroke-width="2.2" fill="none"/><circle cx="56" cy="97.5" r="3" fill="#33414a"/>',
      front: '<path d="M29 58Q26 23 50 22T71 58Q71 70 62 75Q69 64 68 48Q66 32 50 31T32 48Q31 64 38 75Q29 70 29 58Z" fill="#b8475b"/>' },
    { s: '#e6b48f', t: '#d19b74', b: '#3b2a20', w: '#a5865c',
      back: '<path d="M31 36H69V54H31Z" fill="#3b2a20"/>',
      body: '<path d="M40 75L50 90L60 75L72 82L60 101H40L28 82Z" fill="#8b6d45"/><path d="M42 76L50 88L58 76L56 101H44Z" fill="#f3f0e8"/><path d="M50 86L46.5 90L48 101H52L53.5 90Z" fill="#6c2333"/>',
      under: '<path d="M33 54Q36 71 50 71.6T67 54Q64 62 58 62Q50 58.6 42 62Q36 62 33 54Z" fill="#a8876f" opacity=".6"/>',
      over: '<path d="M32 34Q31 13 43 13Q50 17 57 13Q69 13 68 34Z" fill="#5b4736"/><path d="M31.6 29H68.4V36H31.6Z" fill="#2b2019"/><path d="M17 37Q50 28 83 37Q70 43 50 42T17 37Z" fill="#6b5441"/>' },
    { s: '#f3cdb5', t: '#e0b196', b: '#8c3f1f', w: '#2f5a53',
      back: '<g fill="#a94e27"><circle cx="50" cy="24" r="14"/><circle cx="35" cy="28" r="11"/><circle cx="65" cy="28" r="11"/><circle cx="27" cy="41" r="10"/><circle cx="73" cy="41" r="10"/><circle cx="26" cy="55" r="9.5"/><circle cx="74" cy="55" r="9.5"/><circle cx="30" cy="66" r="8"/><circle cx="70" cy="66" r="8"/></g>',
      body: '<path d="M40 76L50 90L60 76L68 79L54 101H46L32 79Z" fill="#f4efe4"/>',
      front: '<path d="M31 47Q28 26 50 24Q72 26 69 47Q66 34 57 33Q47 40 36 36Q32 40 31 47Z" fill="#c05f31"/>' },
    { s: '#d9a57f', t: '#c28c66', b: '#e6e5e0', w: '#55703f',
      body: '<path d="M41 76L50 86L59 76L66 80L57 101H43L34 80Z" fill="#e9e1cf"/><path d="M26 82L31 101M74 82L69 101" stroke="#3c5129" stroke-width="4"/>',
      under: '<path d="M31.5 46Q30 80 50 86Q70 80 68.5 46Q66 57 60 57Q50 52.6 40 57Q34 57 31.5 46Z" fill="#f2f1ec"/>',
      lip: '<path d="M50 56.6Q43 55 39.6 59.6Q45 61 50 59Q55 61 60.4 59.6Q57 55 50 56.6Z" fill="#f2f1ec"/>',
      front: '<path d="M39 30Q46 26 55 28" stroke="#ecc7a8" stroke-width="2.4" stroke-linecap="round" fill="none"/>' },
    { s: '#c98f68', t: '#b27a55', b: '#4a4442', w: '#191c1f',
      back: '<path d="M28 56Q23 21 50 19T72 56Q73 64 67 67H33Q27 64 28 56Z" fill="#6f6865"/>',
      body: '<path d="M43 76L50 81L57 76L61 101H52L50 88L48 101H39Z" fill="#fff"/><path d="M32 78L41 101M68 78L59 101" stroke="#8e2a34" stroke-width="3.4"/>',
      front: '<path d="M31 50Q27 25 46 23Q72 22 69 50Q68 38 60 32Q46 41 35 37Q31 42 31 50Z" fill="#8a8380"/>' }
  ];

  function face(p, mood, look) {
    const dx = look * 2.6 + (mood === 'think' ? 1.4 : 0), up = mood === 'think' ? -1.2 : 0, wide = mood === 'shock', smile = mood === 'happy';
    const eye = (x) => smile ? `<path d="M${x - 3.4} 47.6Q${x} 43.8 ${x + 3.4} 47.6" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round"/>`
      : `<ellipse cx="${x}" cy="47" rx="${wide ? 3.7 : 3.4}" ry="${wide ? 3.5 : 2.6}" fill="#fff"/><circle cx="${x + dx * .55}" cy="${47 + up * .6}" r="2.1" fill="${INK}"/>`;
    const [bl, br] = { sad: ['M38 41.6L45.4 39.6', 'M54.6 39.6L62 41.6'], think: ['M38 41.4H45.4', 'M54.6 37.8Q58.4 36 62 38.6'], shock: ['M38 38.6Q41.6 36.4 45.4 38', 'M54.6 38Q58.4 36.4 62 38.6'] }[mood] || ['M38 41.2Q41.6 39.2 45.4 40.6', 'M54.6 40.6Q58.4 39.2 62 41.2'];
    const mouth = {
      ok: '<path d="M44 62.6Q50 65.4 56 62.6" fill="none" stroke="#7c2f27" stroke-width="2" stroke-linecap="round"/>',
      happy: '<path d="M42 61.4H58Q56.4 68 50 68T42 61.4Z" fill="#7c2f27"/><path d="M43.4 61.6H56.6L55.8 63.8H44.2Z" fill="#fff"/>',
      sad: '<path d="M44.4 65Q50 61.6 55.6 65" fill="none" stroke="#7c2f27" stroke-width="2" stroke-linecap="round"/>',
      think: '<path d="M45 63.8L55 62.8" fill="none" stroke="#7c2f27" stroke-width="2" stroke-linecap="round"/>',
      shock: '<ellipse cx="50" cy="64.2" rx="2.8" ry="3.2" fill="#7c2f27"/>'
    }[mood];
    return `<g transform="translate(${dx * .5} 0)">${eye(42)}${eye(58)}<path d="${bl}${br}" fill="none" stroke="${p.b}" stroke-width="2.2" stroke-linecap="round"/><path d="M50.6 48L48.4 55.4Q50 56.8 52 55.8" fill="none" stroke="${p.t}" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>${mouth}${p.lip || ''}</g>`;
  }

  function head(i, mood, look, cls) {
    const h = HEADS[i] || HEADS[0], p = LOOKS[i] || LOOKS[0], id = 'hd' + scope + (++uid);
    return `<svg class="head ${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}"><circle cx="50" cy="50" r="49"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="100" fill="${h.c}"/>${p.back || ''}`
      + `<path d="M8 101Q10 81 39 76H61Q90 81 92 101Z" fill="${p.w}"/><path d="M42 62H58V76Q50 86 42 76Z" fill="${p.t}"/>${p.body}`
      + `<ellipse cx="31.4" cy="50" rx="3.4" ry="5" fill="${p.t}"/><ellipse cx="68.6" cy="50" rx="3.4" ry="5" fill="${p.t}"/><path d="M32 42Q32 25 50 25T68 42V52Q67 63 59 69Q50 75 41 69Q33 63 32 52Z" fill="${p.s}"/>`
      + `${p.under || ''}${p.front || ''}${face(p, mood || 'ok', look || 0)}${p.over || ''}</g></svg>`;
  }
  // Ids restart per screen region, so an unchanged region renders to the same text.
  window.Heads = { list: HEADS, head, scope(x) { scope = x; uid = 0; } };
})();
