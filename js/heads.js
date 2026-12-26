// Ten characters, drawn as SVG. mood: ok, happy, sad, think, shock. look: -1 left, 0 ahead, 1 right.
(function () {
  'use strict';
  const INK = '#241536';
  const HEADS = [
    { tr: 'Tilki', de: 'Fuchs', c: '#ff7a2f', d: '#db5614' },
    { tr: 'Kedi', de: 'Katze', c: '#9a78ff', d: '#7350dd' },
    { tr: 'Robot', de: 'Roboter', c: '#43bfe0', d: '#1f96b8' },
    { tr: 'Kaktüs', de: 'Kaktus', c: '#45b761', d: '#2a9148' },
    { tr: 'Ahtapot', de: 'Krake', c: '#ff6aa6', d: '#dc4484' },
    { tr: 'Hayalet', de: 'Geist', c: '#d3dcf7', d: '#a9b7e2' },
    { tr: 'Baykuş', de: 'Eule', c: '#b3713f', d: '#8c5227' },
    { tr: 'Uzaylı', de: 'Alien', c: '#bfe63f', d: '#98bd1d' },
    { tr: 'Domates', de: 'Tomate', c: '#f0402f', d: '#c7271a' },
    { tr: 'Penguen', de: 'Pinguin', c: '#34477d', d: '#22315c' }
  ];
  let uid = 0, scope = '';

  // body: silhouette path that also clips the shade. back/front: extra parts. x, y, k: face place and size.
  const SHAPE = [
    { body: 'M14 40L18 8L40 24Q50 21 60 24L82 8L86 40Q90 66 50 95Q10 66 14 40Z',
      front: '<path d="M22 17L25 33L35 26Z M78 17L75 33L65 26Z" fill="#ffd9bf"/><path d="M15 50Q30 60 50 95Q70 60 85 50Q86 70 50 95Q14 70 15 50Z" fill="#fff1e4"/><ellipse cx="50" cy="90" rx="6.5" ry="4.6" fill="#241536"/>', x: 50, y: 48, k: 1, m: 14 },
    { body: 'M16 44L16 10L36 25Q50 21 64 25L84 10L84 44Q92 92 50 92Q8 92 16 44Z',
      front: '<path d="M22 21L23 35L32 28Z M78 21L77 35L68 28Z" fill="#ffb3d1"/><path d="M6 60L22 63M6 72L22 70M94 60L78 63M94 72L78 70" stroke="#241536" stroke-width="2.4" stroke-linecap="round"/><path d="M46 62H54L50 66.5Z" fill="#ffb3d1"/>', x: 50, y: 50, k: 1, m: 22 },
    { back: '<path d="M50 22V9" stroke="#241536" stroke-width="4"/><circle cx="50" cy="8" r="6" fill="#ff5a43"/><rect x="4" y="44" width="10" height="22" rx="4" fill="#1f96b8"/><rect x="86" y="44" width="10" height="22" rx="4" fill="#1f96b8"/>',
      body: 'M22 20H78Q90 20 90 32V78Q90 92 76 92H24Q10 92 10 78V32Q10 20 22 20Z',
      front: '<rect x="19" y="34" width="62" height="30" rx="13" fill="#dff6fd"/><circle cx="19" cy="84" r="2.4" fill="#241536"/><circle cx="81" cy="84" r="2.4" fill="#241536"/>', x: 50, y: 49, k: .95, m: 26 },
    { back: '<path d="M22 66H10Q3 66 3 58V46Q3 40 9 40T15 46V54H24Z" fill="#45b761"/><path d="M78 58H90Q97 58 97 50V36Q97 30 91 30T85 36V46H76Z" fill="#2a9148"/>',
      body: 'M20 44Q20 10 50 10T80 44V92H20Z',
      front: '<path d="M34 20V27M50 16V23M66 20V27M27 78V85M50 82V89M73 78V85" stroke="#d8f5d6" stroke-width="3" stroke-linecap="round"/><g fill="#ff6aa6"><circle cx="50" cy="6" r="5"/><circle cx="43" cy="10" r="5"/><circle cx="57" cy="10" r="5"/></g><circle cx="50" cy="10" r="3.4" fill="#ffd02e"/>', x: 50, y: 47, k: .95, m: 20 },
    { body: 'M14 42Q14 8 50 8T86 42V60Q88 78 96 82Q88 92 78 82Q74 96 63 84Q57 98 50 85Q43 98 37 84Q26 96 22 82Q12 92 4 82Q12 78 14 60Z',
      front: '<g fill="#ffc0da"><circle cx="24" cy="26" r="4"/><circle cx="33" cy="17" r="2.6"/><circle cx="76" cy="30" r="3.2"/></g><g fill="#ff9cc5"><circle cx="24" cy="60" r="5.5"/><circle cx="76" cy="60" r="5.5"/></g>', x: 50, y: 45, k: 1, m: 20 },
    { body: 'M14 46Q14 8 50 8T86 46V92L74 82L62 92L50 82L38 92L26 82L14 92Z',
      front: '<g fill="#ffc6dc"><circle cx="25" cy="60" r="6"/><circle cx="75" cy="60" r="6"/></g>', x: 50, y: 45, k: 1, m: 20, dark: 1 },
    { body: 'M12 14Q26 20 34 17Q50 11 66 17Q74 20 88 14Q92 34 88 56Q84 92 50 92T12 56Q8 34 12 14Z',
      front: '<circle cx="33" cy="45" r="20" fill="#f4d9b4"/><circle cx="67" cy="45" r="20" fill="#f4d9b4"/><path d="M43 56H57L50 69Z" fill="#ffb01f"/><path d="M34 80Q38 84 42 80M46 84Q50 88 54 84M58 80Q62 84 66 80" stroke="#f4d9b4" stroke-width="3" fill="none" stroke-linecap="round"/>', x: 50, y: 45, k: 1.1, m: 0 },
    { back: '<path d="M32 22Q26 8 18 7M68 22Q74 8 82 7" stroke="#98bd1d" stroke-width="4" fill="none"/><circle cx="17" cy="7" r="6" fill="#ff6aa6"/><circle cx="83" cy="7" r="6" fill="#ff6aa6"/>',
      body: 'M50 14Q92 14 90 46Q88 70 62 88Q50 96 38 88Q12 70 10 46Q8 14 50 14Z',
      front: '<circle cx="50" cy="27" r="8" fill="#fff"/><circle cx="50" cy="27" r="3.8" fill="#241536"/>', x: 50, y: 49, k: 1.02, m: 20 },
    { body: 'M50 22Q92 14 92 54Q92 92 50 92T8 54Q8 14 50 22Z',
      front: '<path d="M50 27Q40 33 26 27Q36 23 38 17Q28 13 24 8Q42 7 48 15L49 3H55L54 15Q62 7 77 10Q70 15 62 18Q66 24 75 28Q60 33 50 27Z" fill="#2a9148"/><path d="M17 46Q18 37 24 33" stroke="#ff8f80" stroke-width="5" fill="none" stroke-linecap="round"/>', x: 50, y: 53, k: 1, m: 20 },
    { body: 'M12 50Q12 8 50 8T88 50Q88 92 50 92T12 50Z',
      front: '<path d="M50 34Q38 22 27 31Q17 42 21 62Q27 90 50 90T79 62Q83 42 73 31Q62 22 50 34Z" fill="#fff"/><path d="M39 60Q50 52 61 60Q50 73 39 60Z" fill="#ffa51f"/><g fill="#ffc6dc"><circle cx="29" cy="64" r="4.6"/><circle cx="71" cy="64" r="4.6"/></g>', x: 50, y: 47, k: .92, m: 0, dark: 1 }
  ];

  function face(s, mood, look) {
    const g = 17, up = mood === 'think' ? -3.4 : 0, dx = look * 3.6 + (mood === 'think' ? 2.4 : 0);
    const eye = (x) => {
      if (mood === 'happy') return `<path d="M${x - 7} 3Q${x} -8 ${x + 7} 3" fill="none" stroke="${INK}" stroke-width="4.4" stroke-linecap="round"/>`;
      const r = mood === 'shock' ? 10.5 : 9;
      return s.dark ? `<ellipse class="eye" cx="${x + dx}" cy="${up}" rx="5" ry="${mood === 'shock' ? 8.5 : 7}" fill="${INK}"/><circle cx="${x + dx + 1.6}" cy="${up - 2.6}" r="1.7" fill="#fff"/>`
        : `<g class="eye"><circle cx="${x}" cy="0" r="${r}" fill="#fff"/><circle cx="${x + dx}" cy="${up}" r="${mood === 'shock' ? 3.2 : 4.8}" fill="${INK}"/><circle cx="${x + dx + 1.4}" cy="${up - 1.6}" r="1.4" fill="#fff"/></g>`;
    };
    const brow = mood === 'sad' ? `<path d="M-25 -9L-11 -14M25 -9L11 -14" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : mood === 'think' ? `<path d="M-25 -13H-10M10 -16L25 -13" stroke="${INK}" stroke-width="3.4" stroke-linecap="round"/>` : '';
    const y = s.m, mouth = !y ? '' : {
      ok: `<path d="M-8 ${y}Q0 ${y + 7} 8 ${y}" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`,
      happy: `<path d="M-11 ${y - 2}H11Q10 ${y + 12} 0 ${y + 12}T-11 ${y - 2}Z" fill="${INK}"/><path d="M-6 ${y + 8}Q0 ${y + 3} 6 ${y + 8}Q3 ${y + 12} 0 ${y + 12}T-6 ${y + 8}Z" fill="#ff6a5a"/>`,
      sad: `<path d="M-8 ${y + 6}Q0 ${y - 2} 8 ${y + 6}" fill="none" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`,
      think: `<path d="M-6 ${y + 3}L7 ${y}" stroke="${INK}" stroke-width="3.8" stroke-linecap="round"/>`,
      shock: `<ellipse cx="0" cy="${y + 4}" rx="5" ry="6.5" fill="${INK}"/>`
    }[mood];
    return `<g transform="translate(${s.x} ${s.y}) scale(${s.k})">${eye(-g)}${eye(g)}${brow}${mouth}</g>`;
  }

  function head(i, mood, look, cls) {
    const h = HEADS[i] || HEADS[0], s = SHAPE[i] || SHAPE[0], id = 'hd' + scope + (++uid);
    return `<svg class="head ${cls || ''}" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="${id}"><path d="${s.body}"/></clipPath></defs>${s.back || ''}<path d="${s.body}" fill="${h.c}"/><g clip-path="url(#${id})"><path d="M72 0H110V110H20Q84 88 72 0Z" fill="${h.d}"/>${s.front}</g>${i === 3 || i === 8 ? s.front : ''}${face(s, mood || 'ok', look || 0)}</svg>`;
  }
  // Ids restart per screen region, so an unchanged region renders to the same text.
  window.Heads = { list: HEADS, head, scope(x) { scope = x; uid = 0; } };
})();
