// Turns the text banks into questions and generates the endless ones (math, flags, counting).
// A question travels between phones as a short id such as "c:geo:12"; every phone resolves it
// in its own language, so Turkish and German speakers can share a room.
(function (root) {
  'use strict';

  function rng(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const int = (r, lo, hi) => lo + Math.floor(r() * (hi - lo + 1));
  const pick = (r, list) => list[Math.floor(r() * list.length)];
  function shuffle(list, r) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }

  const CATS = {
    geo: { tr: 'Coğrafya', de: 'Geografie', color: '#17456b' },
    his: { tr: 'Tarih', de: 'Geschichte', color: '#66391f' },
    sci: { tr: 'Bilim', de: 'Wissenschaft', color: '#0e5156' },
    nat: { tr: 'Doğa ve hayvanlar', de: 'Natur und Tiere', color: '#2f5426' },
    mat: { tr: 'Matematik', de: 'Mathematik', color: '#443c74' },
    log: { tr: 'Mantık ve bilmece', de: 'Logik und Rätsel', color: '#4b356f' },
    spo: { tr: 'Spor', de: 'Sport', color: '#783320' },
    fut: { tr: 'Futbol', de: 'Fußball', color: '#1b5a35' },
    rel: { tr: 'Din', de: 'Religion', color: '#3d4a5e' },
    film: { tr: 'Film ve dizi', de: 'Film und Serie', color: '#6d2340' },
    mus: { tr: 'Müzik', de: 'Musik', color: '#5f2a63' },
    art: { tr: 'Sanat ve edebiyat', de: 'Kunst und Literatur', color: '#73362c' },
    food: { tr: 'Yemek', de: 'Essen und Trinken', color: '#60450f' },
    tec: { tr: 'Teknoloji', de: 'Technik', color: '#2a3f73' },
    lan: { tr: 'Dil', de: 'Sprache', color: '#4a4a1c' },
    trd: { tr: 'Türkiye ve Almanya', de: 'Türkei und Deutschland', color: '#7a2630' }
  };

  const FORMATS = {
    classic: { tr: 'Klasik', de: 'Klassiker', n: 4, dur: 20, color: '#123f37', local: 1,
      rtr: 'Dört seçenek, bir doğru. Hızlı olan daha çok puan alır.', rde: 'Vier Antworten, eine stimmt. Wer schnell ist, bekommt mehr Punkte.' },
    blitz: { tr: 'Şimşek', de: 'Blitz', n: 5, dur: 9, color: '#783320', local: 1,
      rtr: 'Doğru mu, yanlış mı? Karar için dokuz saniye.', rde: 'Wahr oder falsch? Neun Sekunden für die Entscheidung.' },
    guess: { tr: 'Tahmin', de: 'Schätzen', n: 3, dur: 25, color: '#0e5156',
      rtr: 'Kesin bilmen gerekmez. Gerçeğe en yakın olan kazanır.', rde: 'Du musst es nicht genau wissen. Wer am nächsten dran ist, gewinnt.' },
    order: { tr: 'Sıraya diz', de: 'Sortieren', n: 3, dur: 32, color: '#2a3f73',
      rtr: 'Dört şeyi doğru sırayla tıkla. Her doğru yer puan getirir.', rde: 'Tippe vier Dinge in der richtigen Reihenfolge an. Jeder richtige Platz zählt.' },
    who: { tr: 'Ben kimim?', de: 'Wer bin ich?', n: 3, dur: 28, color: '#4b356f', local: 1,
      rtr: 'İpuçları birer birer açılır. Erken bilen çok kazanır, ama tek hakkın var.', rde: 'Die Hinweise kommen nacheinander. Früh raten lohnt sich, aber du hast nur einen Versuch.' },
    emoji: { tr: 'Simge bulmacası', de: 'Bilderrätsel', n: 4, dur: 18, color: '#6d2340', local: 1,
      rtr: 'Bir film, bir eser, bir olay: Simgelerin ardında ne var?', rde: 'Ein Film, ein Werk, ein Ereignis: Was steckt hinter den Symbolen?' },
    word: { tr: 'Anagram', de: 'Anagramm', n: 3, dur: 35, color: '#60450f',
      rtr: 'Harfleri sırayla tıklayıp kelimeyi kur. Herkes kendi dilinde oynar.', rde: 'Tippe die Buchstaben an und bilde das Wort. Jeder spielt in seiner Sprache.' },
    flag: { tr: 'Bayraklar', de: 'Flaggen', n: 5, dur: 12, color: '#17456b', local: 1,
      rtr: 'Bu bayrak hangi ülkenin?', rde: 'Zu welchem Land gehört die Flagge?' },
    math: { tr: 'Zihinden hesap', de: 'Kopfrechnen', n: 4, dur: 22, color: '#443c74', local: 1,
      rtr: 'Hesap makinesi yok, yalnızca kafan.', rde: 'Ohne Taschenrechner und ohne Papier.' },
    count: { tr: 'Göz kararı', de: 'Augenmaß', n: 3, dur: 18, color: '#2f5426',
      rtr: 'Noktalar üç saniye görünür. Sonra kaç tane olduğunu tahmin et.', rde: 'Drei Sekunden lang siehst du Punkte. Schätze dann, wie viele es waren.' },
    custom: { tr: 'Bizden sorular', de: 'Fragen von uns', n: 4, dur: 22, color: '#5f2a63', local: 1,
      rtr: 'Bu soruları ev sahibi hazırladı.', rde: 'Diese Fragen kommen vom Gastgeber.' },
    final: { tr: 'Final', de: 'Finale', n: 1, dur: 25, color: '#7a2630',
      rtr: 'Son soru. Puanının ne kadarını ortaya koyuyorsun?', rde: 'Die letzte Frage. Wie viel von deinen Punkten setzt du?' }
  };

  const rows = (s) => s.trim().split('\n').map((x) => x.trim()).filter(Boolean);
  const say = (s, lang) => { const p = s.split('~'); return lang === 'de' && p.length > 1 ? p[1] : p[0]; };

  const choice = {}, share = new Map();
  for (const bank of [root.BANK_CHOICE, root.BANK_EXTRA]) {
    let cat = '';
    for (const line of rows(bank)) {
      if (line[0] === '#') { cat = line.slice(2); choice[cat] = choice[cat] || []; } else choice[cat].push(line.split('|'));
    }
  }

  // Fact tables: one question text, many rows. Wrong answers come from the same table, close ones
  // first (same group letter, or nearby years). Every phone computes the same ones.
  (function () {
    const tables = [];
    for (const line of rows(root.BANK_FACTS)) {
      if (line.startsWith('## ')) { const [cat, diff, tr, de, how] = line.slice(3).split('|'); tables.push({ cat, diff, tr, de, how, list: [] }); continue; }
      const eq = line.lastIndexOf('='), [ans, group] = line.slice(eq + 1).split('/');
      tables[tables.length - 1].list.push({ x: line.slice(0, eq), ans, group: group || '' });
    }
    const count = {};
    for (const T of tables) count[T.cat] = (count[T.cat] || 0) + 1;
    tables.forEach((T, n) => T.list.forEach((row, i) => {
      const r = rng(n * 1000 + i + 7), wrong = [], taken = [row.ans];
      const clash = (a) => taken.some((b) => a === b || say(a, 'tr') === say(b, 'tr') || say(a, 'de') === say(b, 'de'));
      const add = (a) => { if (wrong.length < 3 && !clash(a)) { wrong.push(a); taken.push(a); } };
      if (T.how === 'year') {
        const y = +row.ans, gap = y > 1900 ? 9 : y > 1500 ? 28 : 60;
        while (wrong.length < 3) { const w = y + (r() < .5 ? -1 : 1) * int(r, y > 1900 ? 1 : 4, gap); if (w > 0 && w < 2026) add(String(w)); }
      } else {
        const others = shuffle(T.list.filter((o) => o !== row), r);
        others.filter((o) => o.group === row.group).forEach((o) => add(o.ans));
        others.forEach((o) => add(o.ans));
      }
      const q = [T.diff, T.tr.replace('{x}', () => say(row.x, 'tr')), T.de.replace('{x}', () => say(row.x, 'de')), row.ans, ...wrong];
      // Tables are long and alike, so together they weigh about as much as the handwritten questions.
      share.set(q, Math.min(16, T.list.length, 45 / count[T.cat]) / T.list.length);
      choice[T.cat].push(q);
    }));
  })();
  const cut = (s) => rows(s).map((x) => x.split('|'));
  const TF = cut(root.BANK_TF), GUESS = cut(root.BANK_GUESS), ORDER = cut(root.BANK_ORDER);
  const WHO = cut(root.BANK_WHO), EMOJI = cut(root.BANK_EMOJI), WORD = cut(root.BANK_WORD);

  // ---- flags, drawn on a 30 x 20 field ----
  const box = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
  const hs = (cols, w) => { w = w || cols.map(() => 1); const sum = w.reduce((a, b) => a + b); let y = 0; return cols.map((c, i) => { const h = 20 * w[i] / sum, r = box(0, y, 30, h + .05, c); y += h; return r; }).join(''); };
  const vs = (cols) => cols.map((c, i) => box(30 * i / cols.length, 0, 30 / cols.length + .05, 20, c)).join('');
  const nordic = (bg, c1, c2) => box(0, 0, 30, 20, bg) + (c2
    ? box(8, 0, 5, 20, c1) + box(0, 7.5, 30, 5, c1) + box(9.25, 0, 2.5, 20, c2) + box(0, 8.75, 30, 2.5, c2)
    : box(8.5, 0, 4, 20, c1) + box(0, 8, 30, 4, c1));
  const disc = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  const tri = (w, c) => `<path d="M0 0L${w} 10L0 20Z" fill="${c}"/>`;
  const star = (x, y, r, c, rot) => {
    let d = '';
    for (let i = 0; i < 10; i++) {
      const a = (rot || 0) - Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .382 : r;
      d += (i ? 'L' : 'M') + (x + q * Math.cos(a)).toFixed(2) + ' ' + (y + q * Math.sin(a)).toFixed(2);
    }
    return `<path d="${d}Z" fill="${c}"/>`;
  };
  const FLAGS = [
    ['Almanya', 'Deutschland', 'h', hs(['#111', '#d00', '#ffce00'])],
    ['Fransa', 'Frankreich', 'v', vs(['#0055a4', '#fff', '#ef4135'])],
    ['İtalya', 'Italien', 'v', vs(['#009246', '#fff', '#ce2b37'])],
    ['İrlanda', 'Irland', 'v', vs(['#169b62', '#fff', '#ff883e'])],
    ['Belçika', 'Belgien', 'v', vs(['#111', '#fae042', '#ed2939'])],
    ['Romanya', 'Rumänien', 'v', vs(['#002b7f', '#fcd116', '#ce1126'])],
    ['Peru', 'Peru', 'v', vs(['#d91023', '#fff', '#d91023'])],
    ['Nijerya', 'Nigeria', 'v', vs(['#008751', '#fff', '#008751'])],
    ['Mali', 'Mali', 'v', vs(['#14b53a', '#fcd116', '#ce1126'])],
    ['Gine', 'Guinea', 'v', vs(['#ce1126', '#fcd116', '#009460'])],
    ['Fildişi Sahili', 'Elfenbeinküste', 'v', vs(['#f77f00', '#fff', '#009e60'])],
    ['Hollanda', 'Niederlande', 'h', hs(['#ae1c28', '#fff', '#21468b'])],
    ['Avusturya', 'Österreich', 'h', hs(['#ed2939', '#fff', '#ed2939'])],
    ['Letonya', 'Lettland', 'h', hs(['#9e3039', '#fff', '#9e3039'], [2, 1, 2])],
    ['Polonya', 'Polen', 'h', hs(['#fff', '#dc143c'])],
    ['Endonezya', 'Indonesien', 'h', hs(['#e70011', '#fff'])],
    ['Ukrayna', 'Ukraine', 'h', hs(['#0057b7', '#ffd700'])],
    ['Macaristan', 'Ungarn', 'h', hs(['#cd2a3e', '#fff', '#436f4d'])],
    ['Bulgaristan', 'Bulgarien', 'h', hs(['#fff', '#00966e', '#d62612'])],
    ['Rusya', 'Russland', 'h', hs(['#fff', '#0039a6', '#d52b1e'])],
    ['Estonya', 'Estland', 'h', hs(['#0072ce', '#111', '#fff'])],
    ['Litvanya', 'Litauen', 'h', hs(['#fdb913', '#006a44', '#c1272d'])],
    ['Ermenistan', 'Armenien', 'h', hs(['#d90012', '#0033a0', '#f2a800'])],
    ['Kolombiya', 'Kolumbien', 'h', hs(['#fcd116', '#003893', '#ce1126'], [2, 1, 1])],
    ['Yemen', 'Jemen', 'h', hs(['#ce1126', '#fff', '#111'])],
    ['Gabon', 'Gabun', 'h', hs(['#009e60', '#fcd116', '#3a75c4'])],
    ['Mauritius', 'Mauritius', 'h', hs(['#ea2839', '#1a206d', '#ffd500', '#00a551'])],
    ['Tayland', 'Thailand', 'h', hs(['#a51931', '#f4f5f8', '#2d2a4a', '#f4f5f8', '#a51931'], [1, 1, 2, 1, 1])],
    ['Kosta Rika', 'Costa Rica', 'h', hs(['#002b7f', '#fff', '#ce1126', '#fff', '#002b7f'], [1, 1, 2, 1, 1])],
    ['Botsvana', 'Botswana', 'h', hs(['#75aadb', '#fff', '#111', '#fff', '#75aadb'], [9, 1, 4, 1, 9])],
    ['İsveç', 'Schweden', 'n', nordic('#006aa7', '#fecc00')],
    ['Danimarka', 'Dänemark', 'n', nordic('#c8102e', '#fff')],
    ['Finlandiya', 'Finnland', 'n', nordic('#fff', '#003580')],
    ['Norveç', 'Norwegen', 'n', nordic('#ba0c2f', '#fff', '#00205b')],
    ['İzlanda', 'Island', 'n', nordic('#02529c', '#fff', '#dc1e35')],
    ['İsviçre', 'Schweiz', 'n', box(0, 0, 30, 20, '#da291c') + box(13, 4, 4, 12, '#fff') + box(9, 8, 12, 4, '#fff')],
    ['Japonya', 'Japan', 'd', box(0, 0, 30, 20, '#fff') + disc(15, 10, 6, '#bc002d')],
    ['Bangladeş', 'Bangladesch', 'd', box(0, 0, 30, 20, '#006a4e') + disc(13.5, 10, 6.6, '#f42a41')],
    ['Palau', 'Palau', 'd', box(0, 0, 30, 20, '#4aadd6') + disc(13, 10, 6, '#ffde00')],
    ['Laos', 'Laos', 'd', hs(['#ce1126', '#002868', '#ce1126'], [1, 2, 1]) + disc(15, 10, 4, '#fff')],
    ['Arjantin', 'Argentinien', 'd', hs(['#74acdf', '#fff', '#74acdf']) + disc(15, 10, 2.4, '#f6b40e')],
    ['Hindistan', 'Indien', 'd', hs(['#ff9933', '#fff', '#138808']) + '<circle cx="15" cy="10" r="2.6" fill="none" stroke="#000080" stroke-width=".5"/><path d="M15 7.4V12.6M12.4 10H17.6M13.2 8.2L16.8 11.8M16.8 8.2L13.2 11.8" stroke="#000080" stroke-width=".3"/>'],
    ['Türkiye', 'Türkei', 's', box(0, 0, 30, 20, '#e30a17') + disc(10, 10, 5, '#fff') + disc(11.25, 10, 4, '#e30a17') + star(16.4, 10, 2.5, '#fff', -Math.PI / 2)],
    ['Azerbaycan', 'Aserbaidschan', 's', hs(['#0092bc', '#e4002b', '#00af66']) + disc(14.2, 10, 3, '#fff') + disc(15, 10, 2.5, '#e4002b') + star(17.6, 10, 1.5, '#fff')],
    ['Vietnam', 'Vietnam', 's', box(0, 0, 30, 20, '#da251d') + star(15, 10.4, 6, '#ffff00')],
    ['Çin', 'China', 's', box(0, 0, 30, 20, '#de2910') + star(5, 5, 3, '#ffde00') + star(10, 2, 1, '#ffde00', .4) + star(12, 4, 1, '#ffde00', .8) + star(12, 7, 1, '#ffde00') + star(10, 9, 1, '#ffde00', .4)],
    ['Somali', 'Somalia', 's', box(0, 0, 30, 20, '#4189dd') + star(15, 10.3, 5, '#fff')],
    ['Gana', 'Ghana', 's', hs(['#ce1126', '#fcd116', '#006b3f']) + star(15, 10.2, 3.4, '#111')],
    ['Senegal', 'Senegal', 's', vs(['#00853f', '#fdef42', '#e31b23']) + star(15, 10.2, 3, '#00853f')],
    ['Kamerun', 'Kamerun', 's', vs(['#007a5e', '#ce1126', '#fcd116']) + star(15, 10.2, 3, '#fcd116')],
    ['Şili', 'Chile', 's', hs(['#fff', '#d52b1e']) + box(0, 0, 10, 10, '#0039a6') + star(5, 5.2, 2.6, '#fff')],
    ['Küba', 'Kuba', 's', hs(['#002a8f', '#fff', '#002a8f', '#fff', '#002a8f']) + tri(16, '#cf142b') + star(5.4, 10, 3, '#fff')],
    ['Çekya', 'Tschechien', 't', hs(['#fff', '#d7141a']) + tri(15, '#11457e')],
    ['Bahamalar', 'Bahamas', 't', hs(['#00778b', '#ffc72c', '#00778b']) + tri(14, '#111')],
    ['Jamaika', 'Jamaika', 't', box(0, 0, 30, 20, '#009b3a') + '<path d="M0 0L15 10L0 20ZM30 0L15 10L30 20Z" fill="#111"/><path d="M0 0L30 20M30 0L0 20" stroke="#fed100" stroke-width="3.4"/>'],
    ['Birleşik Arap Emirlikleri', 'Vereinigte Arabische Emirate', 't', hs(['#00732f', '#fff', '#111']) + box(0, 0, 7.5, 20, '#ff0000')],
    ['Madagaskar', 'Madagaskar', 't', hs(['#fc3d32', '#007e3a']) + box(0, 0, 10, 20, '#fff')],
    ['Benin', 'Benin', 't', hs(['#fcd116', '#e8112d']) + box(0, 0, 12, 20, '#008751')],
    ['Yunanistan', 'Griechenland', 't', hs(['#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf', '#fff', '#0d5eaf']) + box(0, 0, 11.1, 11.1, '#0d5eaf') + box(4.45, 0, 2.22, 11.1, '#fff') + box(0, 4.45, 11.1, 2.22, '#fff')]
  ];

  // ---- mental arithmetic: level 1 to 3 ----
  function math(seed, level) {
    const r = rng(seed);
    let text, val, near = [1, 2, 10];
    const kind = int(r, 1, 4);
    if (level <= 1) {
      if (kind === 1) { const a = int(r, 13, 68), b = int(r, 14, 49); text = `${a} + ${b}`; val = a + b; }
      else if (kind === 2) { const a = int(r, 52, 99), b = int(r, 13, 47); text = `${a} − ${b}`; val = a - b; }
      else if (kind === 3) { const a = int(r, 3, 9), b = int(r, 6, 12); text = `${a} × ${b}`; val = a * b; near = [a, b, 1]; }
      else { const b = int(r, 3, 9), v = int(r, 4, 12); text = `${b * v} ÷ ${b}`; val = v; near = [1, 2, 3]; }
    } else if (level === 2) {
      if (kind === 1) { const a = int(r, 4, 9), b = int(r, 12, 19), c = int(r, 11, 39); text = `${a} × ${b} + ${c}`; val = a * b + c; near = [a, 10, b]; }
      else if (kind === 2) { const p = pick(r, [5, 15, 20, 25, 40, 75]), n = int(r, 3, 12) * 20; text = `% ${p} · ${n}`; val = p * n / 100; near = [n / 20, 2, 5]; }
      else if (kind === 3) { const a = int(r, 11, 19); text = `${a}²`; val = a * a; near = [a, 10, 2 * a + 1]; }
      else { const a = int(r, 6, 15), s = int(r, 3, 9); text = `${a}, ${a + s}, ${a + 3 * s}, ${a + 6 * s}, ?`; val = a + 10 * s; near = [s, 2 * s, 1]; }
    } else {
      if (kind === 1) { const a = int(r, 12, 24), b = int(r, 13, 29); text = `${a} × ${b}`; val = a * b; near = [10, a, b]; }
      else if (kind === 2) { const x = int(r, 4, 14), a = int(r, 3, 8), b = int(r, 5, 30); text = `${a}x + ${b} = ${a * x + b},  x = ?`; val = x; near = [1, 2, 3]; }
      else if (kind === 3) { const a = int(r, 3, 9), b = int(r, 2, 6), c = int(r, 3, 8); text = `${a * b * c} ÷ ${a} − ${b} × ${c - 2}`; val = b * c - b * (c - 2); near = [1, b, 2]; }
      else { const a = int(r, 2, 5), s = int(r, 1, 4); const q = [a]; for (let i = 0; i < 4; i++) q.push(q[i] * 2 + s); text = `${q.slice(0, 4).join(', ')}, ?`; val = q[4]; near = [s, 2, q[1]]; }
    }
    const wrong = new Set(); let guard = 0;
    while (wrong.size < 3 && guard++ < 99) {
      const w = val + (r() < .5 ? -1 : 1) * near[wrong.size % 3] * (guard > 12 ? int(r, 1, 5) : 1);
      if (w !== val && w >= 0) wrong.add(w);
    }
    return { text, opts: [val, ...wrong].map(String) };
  }

  function crowd(seed) {
    const r = rng(seed), n = int(r, 12, 58), cols = 11, rowsN = 7, cells = [];
    for (let i = 0; i < cols * rowsN; i++) cells.push(i);
    const spots = shuffle(cells, r).slice(0, n).map((c) => ({
      x: (c % cols) * 9 + 5 + (r() - .5) * 2.6, y: Math.floor(c / cols) * 9 + 5 + (r() - .5) * 2.6, c: int(r, 0, 4), s: .85 + r() * .3
    }));
    return { n, spots };
  }

  const ends = (list, lang) => list.map((x) => say(x, lang));

  // id -> the question in one language. The right option is always index 0; the screen shuffles.
  function resolve(id, lang, extra) {
    const [f, a, b] = id.split(':'), de = lang === 'de';
    if (f === 'c') {
      const q = choice[a][+b];
      return { kind: 'choice', cat: a, diff: +q[0], text: de ? q[2] : q[1], opts: ends(q.slice(3, 7), lang), fact: (de ? q[8] : q[7]) || '' };
    }
    if (f === 't') { const q = TF[+a]; return { kind: 'tf', cat: q[0], diff: 1, text: de ? q[3] : q[2], right: +q[1], fact: de ? q[5] : q[4] }; }
    if (f === 'g') { const q = GUESS[+a]; return { kind: 'guess', cat: q[0], diff: 2, text: de ? q[2] : q[1], value: +q[3], lo: +q[4], hi: +q[5], step: +q[6], unit: say(q[7] || '', lang), fact: (de ? q[9] : q[8]) || '' }; }
    if (f === 'o') { const q = ORDER[+a]; return { kind: 'order', cat: q[0], diff: 2, text: de ? q[2] : q[1], opts: ends(q.slice(3, 7), lang), marks: ends(q.slice(7, 11), lang), fact: '' }; }
    if (f === 'w') { const q = WHO[+a]; return { kind: 'who', cat: q[0], diff: 2, text: '', opts: ends(q.slice(1, 5), lang), clues: [0, 1, 2, 3].map((i) => q[5 + i * 2 + (de ? 1 : 0)]), fact: '' }; }
    if (f === 'e') { const q = EMOJI[+a]; return { kind: 'choice', look: 'emoji', cat: q[0], diff: 1, text: q[1], opts: ends(q.slice(2, 6), lang), fact: '' }; }
    if (f === 'l') { const q = WORD[+a]; return { kind: 'word', cat: q[0], diff: 1, word: de ? q[2] : q[1], text: de ? q[4] : q[3], fact: '' }; }
    if (f === 'f') {
      const i = +a, r = rng(+b), me = FLAGS[i], other = FLAGS.map((x, k) => k).filter((k) => k !== i);
      const kin = shuffle(other.filter((k) => FLAGS[k][2] === me[2]), r).slice(0, 2);
      const rest = shuffle(other.filter((k) => !kin.includes(k)), r).slice(0, 3 - kin.length);
      return { kind: 'choice', look: 'flag', cat: 'geo', diff: 1, svg: me[3], text: de ? 'Welches Land?' : 'Hangi ülke?', opts: [i, ...kin, ...rest].map((k) => FLAGS[k][de ? 1 : 0]), fact: '' };
    }
    if (f === 'm') { const q = math(+a, +b); return { kind: 'choice', look: 'math', cat: 'mat', diff: +b, text: q.text, opts: q.opts, fact: '' }; }
    if (f === 'n') { const q = crowd(+a); return { kind: 'guess', look: 'count', cat: 'mat', diff: 1, text: de ? 'Wie viele Punkte waren es?' : 'Kaç nokta vardı?', value: q.n, lo: 0, hi: 80, step: 1, unit: '', spots: q.spots, fact: '' }; }
    if (f === 'x') { const q = (extra && (extra[lang] || extra.x || extra.tr || extra.de)) || ['?', '1', '2', '3', '4']; return { kind: 'choice', custom: 1, diff: 1, text: q[0], opts: q.slice(1, 5), fact: '' }; }
    throw new Error('unknown question ' + id);
  }

  // Every format belongs to categories: flags are geography, sums and counting are maths, the
  // other banks carry the category in their first field.
  const BANKS = { blitz: ['t', TF], guess: ['g', GUESS], order: ['o', ORDER], who: ['w', WHO], emoji: ['e', EMOJI], word: ['l', WORD] };
  function pool(format, cats) {
    if (format === 'flag') return cats.includes('geo') ? FLAGS.map((q, i) => 'f:' + i) : [];
    const [key, bank] = BANKS[format], ids = [];
    bank.forEach((q, i) => { if (cats.includes(q[0])) ids.push(key + ':' + i); });
    return ids;
  }
  // How many rounds of a format the chosen categories can fill without repeating a question.
  function supply(format, cats) {
    if (format === 'math' || format === 'count') return cats.includes('mat') ? 99 : 0;
    if (format === 'flag' || BANKS[format]) return Math.floor(pool(format, cats).length / FORMATS[format].n);
    return 99;
  }

  // Picks an unseen question for a format. seen is a Set of ids already used on this device,
  // used holds those of the running game.
  function draw(format, opt) {
    const { cat, cats, level, seen, used, rand } = opt, seed = () => 1 + Math.floor(rand() * 1e9);
    let ids = [], weight = () => 1;
    if (format === 'classic' || format === 'final') {
      const from = cat ? [cat] : cats;
      for (const c of from) choice[c].forEach((q, i) => {
        const d = +q[0];
        if (format === 'final' ? d >= 2 : level === 'easy' ? d <= 2 : level === 'hard' ? d >= 2 : true) ids.push(`c:${c}:${i}`);
      });
      const tilt = format === 'final' || level === 'hard' ? [0, 0, 1, 3] : level === 'easy' ? [0, 3, 1, 0] : [0, .5, 1, 1.2];
      weight = (id) => { const [, c, i] = id.split(':'), q = choice[c][+i]; return tilt[+q[0]] * (share.get(q) || 1); };
    } else if (format === 'math') return `m:${seed()}:${level === 'easy' ? 1 : level === 'hard' ? 2 + Math.floor(rand() * 2) : 1 + Math.floor(rand() * 3)}`;
    else if (format === 'count') return 'n:' + seed();
    else ids = pool(format, cats);
    const now = used || new Set();
    let open = ids.filter((id) => !seen.has(id) && !now.has(id));
    if (!open.length) { ids.forEach((id) => seen.delete(id)); open = ids.filter((id) => !now.has(id)); }
    if (!open.length) open = ids;
    const w = open.map(weight);
    let at = rand() * w.reduce((a, b) => a + b, 0), k = 0;
    while (k < open.length - 1 && (at -= w[k]) > 0) k++;
    const id = open[k];
    seen.add(id); if (used) used.add(id);
    return format === 'flag' ? `${id}:${seed()}` : id;
  }

  const size = Object.values(choice).reduce((n, l) => n + l.length, 0) + TF.length + GUESS.length + ORDER.length + WHO.length + EMOJI.length + WORD.length + FLAGS.length;
  root.Quiz = { CATS, FORMATS, rng, shuffle, resolve, draw, supply, size, choice, FLAGS };
})(typeof window === 'undefined' ? globalThis : window);
