// Screens and input. The host's phone also runs the Engine; all other phones only draw its state.
{
  'use strict';
  const { CATS, FORMATS, resolve, rng, shuffle, size } = window.Quiz;
  const { Engine, DEFAULTS, MAX, HEADS, teams } = window.Game;
  const { t } = I18n, Net = window.Net, head = Heads.head;
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const box = (k, session) => ({
    get(d) { try { const v = JSON.parse((session ? sessionStorage : localStorage).getItem(k)); return v == null ? d : v; } catch (e) { return d; } },
    set(v) { try { (session ? sessionStorage : localStorage).setItem(k, JSON.stringify(v)); } catch (e) { /* private mode */ } }
  });
  const mem = { me: box('kk.me'), set: box('kk.set'), own: box('kk.own'), seen: box('kk.seen'), loc: box('kk.loc'), lang: box('kk.lang'), snd: box('kk.snd'), uid: box('kk.uid', 1), game: box('kk.game', 1) };

  I18n.lang = mem.lang.get((navigator.language || 'tr').toLowerCase().startsWith('de') ? 'de' : 'tr');
  Sound.on = mem.snd.get(true);
  const uid = mem.uid.get('') || Math.random().toString(36).slice(2, 10); mem.uid.set(uid);
  const seen = new Set(mem.seen.get([]));
  const saved = mem.me.get({});
  const A = {
    view: 'home', me: { n: saved.n || '', a: saved.a != null ? saved.a : Math.floor(Math.random() * HEADS) }, S: null, eng: null, key: 0, end: 0,
    my: {}, hist: [], shN: 0, games: [], own: mem.own.get([]), msg: '', code: '', heard: 0, card: 0
  };
  const STAGE = '#123f37', TEAM = ['#a83226', '#2b5f96', '#2f6f3a', '#6d4a97'], TKEY = ['tA', 'tB', 'tC', 'tD'];
  const KEYS = ['Q', 'P', 'A', 'L', 'X', 'M', 'T', 'B'];
  const nf = (n) => Number(n).toLocaleString(I18n.lang === 'de' ? 'de-DE' : 'tr-TR');
  const nm = (p) => p ? (p.n || (p.b ? Heads.list[p.a][I18n.lang] : '?')) : '?';
  const L = (o) => o[I18n.lang];
  const mine = () => A.S && A.S.pl.find((p) => p.u === uid);
  const boss = () => !!A.eng;

  const ICON = {
    on: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    off: '<path d="M4 9v6h4l5 4V5L8 9Z"/><path d="M17 9l5 6M22 9l-5 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    pause: '<rect x="6" y="5" width="4.5" height="14" rx="1.5"/><rect x="13.5" y="5" width="4.5" height="14" rx="1.5"/>',
    play: '<path d="M7 4.5v15L20 12Z"/>', skip: '<path d="M4 5v14l9-7Z"/><path d="M12 5v14l9-7Z"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>',
    say: '<path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"/>',
    x: '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    ok: '<path d="M5 12.5l5 5L19.5 7" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>',
    h: '<path d="M12 3a9 9 0 0 0 0 18Z"/><path d="M12 3a9 9 0 0 1 0 18" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="2.5 3"/>',
    d: '<path d="M4 7l5 5-5 5M11 9h9M11 15h9" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/>',
    i: '<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>'
  };
  const icon = (n) => `<svg class="ic" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${ICON[n]}</svg>`;
  const btn = (act, label, cls, extra) => `<button type="button" class="btn ${cls || ''}" data-act="${act}" ${extra || ''}>${label}</button>`;
  const chip = (id, act, val, on, label, more = '') => `<button type="button" class="chip" id="${id}" data-act="${act}" data-v="${val}" aria-pressed="${!!on}" ${more}>${label}</button>`;

  // ------------------------------------------------------------------ time
  const left = () => { const S = A.S; if (!S || !S.dur) return 0; return S.pa ? S.left : Math.max(0, A.end - Date.now()); };
  const spent = () => A.S.dur - left();

  // ------------------------------------------------------------------ painting
  // A screen is a list of regions. Only regions whose text changed are touched, so typing, focus and
  // animations survive the once-a-second updates from the host.
  let shown = '', cache = {};
  function paint() {
    const V = (screens[A.view] || screens.home)(), main = $('#main');
    document.body.style.setProperty('--stage', V.color || STAGE);
    Object.assign(document.body.dataset, { view: V.name || A.view, ph: A.S && A.view === 'game' ? A.S.ph : '', local: A.S && A.S.local ? 1 : 0 });
    if (V.key !== shown) {
      shown = V.key; cache = {}; main.className = V.cls || '';
      main.innerHTML = V.parts.map(([id, html, cls]) => { cache[id] = html(); return `<section id="${id}" class="${cls || ''}">${cache[id]}</section>`; }).join('');
      main.scrollTop = 0; window.scrollTo(0, 0);
      if (V.after) V.after();
    } else for (const [id, html] of V.parts) {
      const el = document.getElementById(id); if (!el) continue;
      const now = html(); if (now === cache[id]) continue;
      const f = document.activeElement, inside = el.contains(f);
      if (inside && f.matches('input:not([type=range]),textarea')) continue;
      cache[id] = now; el.innerHTML = now;
      if (inside && f.id) { const again = document.getElementById(f.id); if (again) again.focus({ preventScroll: true }); }
      if (V.after) V.after();
    }
    top_();
  }
  const part = (id, fn, cls) => [id, () => { Heads.scope(id); return fn(); }, cls];

  let topCache = '';
  function top_() {
    Heads.scope('top');
    const S = A.S, ingame = S && A.view === 'game' && S.ph !== 'lobby' && S.ph !== 'end', p = mine();
    const lang = `<div class="seg" role="group" aria-label="Dil / Sprache"><button id="lg-tr" data-act="lang" data-v="tr" aria-pressed="${I18n.lang === 'tr'}">TR</button><button id="lg-de" data-act="lang" data-v="de" aria-pressed="${I18n.lang === 'de'}">DE</button></div>`;
    const snd = `<button class="icon" id="snd" data-act="sound" aria-label="${t(Sound.on ? 'sound_on' : 'sound_off')}" title="${t(Sound.on ? 'sound_on' : 'sound_off')}">${icon(Sound.on ? 'on' : 'off')}</button>`;
    let a = '', b = '';
    if (ingame && p) a = `<div class="mebox">${head(p.a, 'ok', 0)}<b>${nf(p.s)}</b>${S.set.teams ? `<i class="dot" style="background:${TEAM[p.t]}"></i>` : ''}</div>`;
    else if (ingame) a = `<div class="mebox"><b class="logo">${t('title')}</b></div>`;
    else if (A.view !== 'home') a = `<button class="btn ghost small" id="back" data-act="back">${t(A.view === 'game' ? 'leave' : 'back')}</button>`;
    if (S && A.view === 'game' && !S.local && p && S.ph !== 'lobby') b += `<button class="icon" id="say" data-act="say" aria-label="${t('shout')}" title="${t('shout')}">${icon('say')}</button>`;
    if (ingame && boss()) b += `<button class="icon" id="pau" data-act="pause" aria-label="${t(S.pa ? 'resume' : 'pause')}" title="${t(S.pa ? 'resume' : 'pause')}">${icon(S.pa ? 'play' : 'pause')}</button><button class="icon" id="skp" data-act="skip" aria-label="${t('skip')}" title="${t('skip')}">${icon('skip')}</button>`;
    b += ingame ? `<button class="icon" id="mnu" data-act="menu" aria-label="${t('menu')}" title="${t('menu')}">${icon('menu')}</button>` : lang + snd;
    const html = `<div>${a}</div><div>${b}</div>`;
    if (html !== topCache) { const f = document.activeElement && document.activeElement.id; topCache = html; $('#top').innerHTML = html; if (f && $('#top #' + CSS.escape(f))) $('#top #' + CSS.escape(f)).focus({ preventScroll: true }); }
    const tm = $('#timer'); tm.hidden = !ingame; tm.classList.toggle('idle', !ingame || !['q', 'vote', 'bet'].includes(S.ph));
  }

  // ------------------------------------------------------------------ screens
  const screens = {
    home() {
      return { key: 'home' + I18n.lang, name: 'home', cls: 'home', parts: [
        part('h-title', () => `<h1>${t('title')}</h1><p class="lead">${t('lead')}</p>`),
        part('h-go', () => `${btn('host', t('host'), 'hot big')}${btn('join', t('join'), 'big')}${btn('one', t('one'), 'big')}<p class="hint">${t('one_sub')}</p>
          ${A.games.length ? `<div class="open"><h2>${t('open_games')}</h2>${A.games.slice(0, 5).map((g) => btn('enter', esc(t('open_game', { x: String(g.by).slice(0, 14), n: +g.n || 1 })), 'wide', `data-v="${esc(String(g.code).slice(0, 4))}"`)).join('')}</div>` : ''}
          ${A.msg ? `<p class="warn" role="alert">${esc(A.msg)}</p>` : ''}`),
        part('h-art', tableArt),
        part('h-foot', () => `<p>${t('bank', { n: nf(size) })}</p>${btn('how', t('how'), 'link')}<claude-share hidden><button type="button" class="btn link">${t('invite')}</button></claude-share>`)
      ] };
    },
    setup() {
      const join = A.mode === 'join';
      return { key: 'setup' + A.mode + I18n.lang, cls: 'narrow', color: STAGE, parts: [
        part('s-head', () => `<div class="bighead pop">${head(A.me.a, 'happy', 0)}</div><h1>${t('who_are_you')}</h1>`),
        part('s-form', () => `<form id="setup" class="panel">
          <label for="f-name">${t('name')}</label><input id="f-name" maxlength="14" autocomplete="nickname" autocorrect="off" spellcheck="false" enterkeyhint="${join ? 'next' : 'go'}" placeholder="${t('name_ph')}" value="${esc(A.me.n)}">
          <div class="heads" role="group" aria-label="${t('who_are_you')}">${Heads.list.map((h, i) => `<button type="button" id="hp${i}" data-act="head" data-v="${i}" aria-pressed="${A.me.a === i}" aria-label="${L(h)}" title="${L(h)}">${head(i, A.me.a === i ? 'happy' : 'ok', 0)}</button>`).join('')}</div>
          ${join ? `<label for="f-code">${t('code')}</label><input id="f-code" class="code" maxlength="4" autocapitalize="characters" autocorrect="off" inputmode="text" enterkeyhint="go" autocomplete="off" spellcheck="false" placeholder="${t('code_ph')}" value="${esc(A.code)}">` : ''}
          <button class="btn hot big" ${A.busy ? 'disabled' : ''}>${A.busy ? t('connecting') + '<span class="dots"></span>' : t(join ? 'go_join' : 'go_host')}</button></form>`),
        part('s-msg', () => A.msg ? `<p class="warn" role="alert">${esc(A.msg)}</p>` : '')
      ] };
    },
    game() {
      const S = A.S; if (!S) return screens.home();
      return ({ lobby: lobbyView, vote: voteView, intro: introView, bet: betView, q: askView, reveal: askView, board: boardView, end: endView })[S.ph](S);
    }
  };

  // The quiz table seen from above: eight seats, and in the middle a card that can be turned over.
  const SEATS = [[0, 34, 11], [1, 66, 11], [6, 88, 35], [5, 88, 68], [9, 66, 91], [8, 34, 91], [2, 12, 68], [7, 12, 35]];
  const CARDS = 5;
  function tableArt() {
    const n = A.card % (CARDS * 2), k = n >> 1, back = n % 2;
    return `<div class="art"><div class="table"></div>${SEATS.map(([i, x, y]) => `<div class="seat" style="left:${x}%;top:${y}%">${head(i, 'ok', x < 50 ? 1 : -1)}</div>`).join('')}
      <button class="card ${back ? 'back' : ''}" id="card" data-act="card"><b>${t((back ? 'da' : 'dq') + k)}</b><span>${t(back ? 'card_next' : 'card_turn')}</span></button></div>`;
  }

  // ---- lobby ----
  function lobbyView(S) {
    const h = boss(), s = S.set;
    return { key: 'lobby' + I18n.lang + S.local, name: 'lobby', cls: 'lobby', color: STAGE, parts: [
      part('l-code', () => S.local ? `<h1>${t('local_title')}</h1><p class="lead">${t('one_sub')}</p>` : `<div class="codebox"><p>${t('code')}</p><strong>${[...S.code].map((c) => `<span>${esc(c)}</span>`).join('')}</strong></div>
        <div class="inv">${Net.kind === 'claude' ? `<p>${t('inv_claude')}</p><claude-share hidden><button type="button" class="btn small">${t('share_btn')}</button></claude-share>` : `${qr()}<p>${t('inv_web')}</p><div class="row">${navigator.share ? btn('share', t('send_link'), 'hot small') : ''}${btn('copy', t(A.copied ? 'copied' : 'copy'), 'small')}</div>`}</div>`),
      part('l-people', () => `<h2>${t('players')} <small>${S.pl.length} / ${MAX}</small></h2>
        <ul class="seats">${S.pl.map((p, i) => `<li class="${p.on ? '' : 'off'}" ${s.teams ? `style="--team:${TEAM[p.t]}"` : ''}>
          <span class="hd">${head(p.a, p.u === uid || S.local ? 'happy' : 'ok', 0)}</span>
          ${S.local ? `<input id="pn${i}" data-in="pname" data-u="${p.u}" maxlength="14" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="${t('player_n', { n: i + 1 })}" placeholder="${t('player_n', { n: i + 1 })}" value="${esc(p.n)}">` : `<b>${esc(nm(p))}</b><small>${p.u === uid ? t('you') : p.b ? t('bot') : p.on ? '' : t('away')}</small>`}
          ${s.teams ? `<button class="team" id="tm${i}" ${h ? `data-act="team" data-v="${esc(p.u)}"` : 'disabled'}>${t(TKEY[p.t])}</button>` : ''}
          ${h && p.u !== uid ? `<button class="rm" id="rm${i}" data-act="kick" data-v="${esc(p.u)}" aria-label="${esc(t('remove', { x: nm(p) }))}">${icon('x')}</button>` : ''}</li>`).join('')}
          ${h && S.pl.length < MAX ? `<li class="add"><button id="addp" data-act="${S.local ? 'addlocal' : 'bot'}"><i>+</i>${t(S.local ? 'add_player' : 'add_bot')}</button></li>` : ''}</ul>
        ${!h && s.teams && mine() ? `<div class="row"><span>${t('pick_team')}</span>${TKEY.slice(0, s.teams).map((k, i) => `<button class="team" id="mt${i}" style="--team:${TEAM[i]}" data-act="myteam" data-v="${i}" aria-pressed="${mine().t === i}">${t(k)}</button>`).join('')}</div>` : ''}
        ${!h && !mine() ? `<p class="warn">${t('full')}</p>` : ''}`),
      part('l-set', () => h ? settings(S) : `<h2>${t('settings')}</h2><p class="tags">${[t(s.teams ? 'n_teams' : 'solo', { n: s.teams }), t(s.len), t('pace') + ': ' + t(s.pace), t('level') + ': ' + t(s.level), s.jokers && t('jokers'), s.final && t('final')].filter(Boolean).map((x) => `<span>${x}</span>`).join('')}</p>`),
      part('l-start', () => h ? `${S.pl.length < 2 ? `<p>${t(S.local ? 'two_min' : 'need_two')}</p>` : ''}${btn('start', t('start'), 'hot big', S.pl.length < (S.local ? 2 : 1) ? 'disabled' : '')}` : `<p class="wait">${t('waiting_host')}<span class="dots"></span></p>`)
    ] };
  }
  function settings(S) {
    const s = S.set, seg = (k, opts) => opts.map(([v, l]) => chip(`c-${k}-${v}`, 'opt', `${k}:${v}`, String(s[k]) === String(v), l)).join('');
    const tog = (k, l) => chip('c-' + k, 'tog', k, s[k], l);
    const forms = Object.keys(FORMATS).filter((f) => f !== 'final' && f !== 'custom' && (!S.local || FORMATS[f].local));
    const mins = { short: S.local ? 7 : 6, normal: S.local ? 12 : 10, long: S.local ? 18 : 16 };
    return `<h2>${t('settings')}</h2>
      <div class="set"><h3>${t('mode')}</h3><div>${seg('teams', [[0, t('solo')], [2, t('n_teams', { n: 2 })], [3, t('n_teams', { n: 3 })], [4, t('n_teams', { n: 4 })]])}${s.teams ? btn('deal', t('shuffle'), 'link') : ''}</div></div>
      <div class="set"><h3>${t('length')}</h3><div>${seg('len', ['short', 'normal', 'long'].map((x) => [x, `${t(x)} <small>${t('minutes', { n: mins[x] })}</small>`]))}</div></div>
      <div class="set"><h3>${t('pace')}</h3><div>${seg('pace', ['slow', 'normal', 'fast'].map((x) => [x, t(x)]))}</div></div>
      <div class="set"><h3>${t('level')}</h3><div>${seg('level', ['mix', 'easy', 'hard'].map((x) => [x, t(x)]))}</div></div>
      <div class="set"><h3>${t('extras')}</h3><div>${S.local ? '' : tog('jokers', t('jokers'))}${tog('final', t(S.local ? 'final_local' : 'final'))}${S.local ? '' : tog('tv', t('tv'))}${tog('custom', t('own'))}${btn('own', t('own_edit', { n: A.own.length }), 'link')}</div></div>
      <details ${A.more ? 'open' : ''} id="more"><summary>${t('more_set')}</summary>
      <div class="set"><h3>${t('cats')}</h3><div>${chip('k-all', 'cat', 'all', s.cats.length === Object.keys(CATS).length, t('all'))}${Object.keys(CATS).map((c) => chip('k-' + c, 'cat', c, s.cats.includes(c), L(CATS[c]))).join('')}</div></div>
      <div class="set"><h3>${t('formats')}</h3><div>${forms.map((f) => { const ok = f === 'classic' || Quiz.supply(f, s.cats) > 0; return chip('f-' + f, 'form', f, ok && s.forms.includes(f), L(FORMATS[f]), ok ? '' : 'disabled'); }).join('')}</div>${forms.some((f) => f !== 'classic' && !Quiz.supply(f, s.cats)) ? `<p class="hint">${t('few')}</p>` : ''}</div></details>`;
  }
  const link = () => location.href.split('#')[0] + '#' + A.S.code;
  let qrMemo = {};
  function qr() {
    if (!window.qrcode || !/^http/.test(location.protocol)) return '';
    const l = link(); if (qrMemo.l === l) return qrMemo.h;
    const q = window.qrcode(0, 'M'); q.addData(l); q.make();
    const n = q.getModuleCount(); let d = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 2} ${y + 2}h1v1h-1z`;
    qrMemo = { l, h: `<svg class="qr" viewBox="0 0 ${n + 4} ${n + 4}" role="img" aria-label="QR ${A.S.code}"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#10241f"/></svg>` };
    return qrMemo.h;
  }

  // ---- between questions ----
  function voteView(S) {
    const by = S.local ? S.pl.find((p) => p.u === S.by) : null, my = answered();
    return { key: 'vote' + S.key + I18n.lang, name: 'vote', cls: 'mid', color: STAGE, parts: [
      part('v-head', () => `<p class="kick">${t('round', { n: S.ri + 1, m: S.rn })}</p><h1>${t('vote')}</h1>${by ? `<p class="lead">${esc(t(S.ri ? 'vote_by' : 'vote_first', { x: nm(by) }))}</p>` : ''}`),
      part('v-body', () => `<div class="votes">${S.vo.map((c, i) => {
        const who = S.vt && S.vt.k === S.key ? S.pl.filter((p) => S.vt.p[p.u] === c) : [];
        return `<button id="v${i}" class="vote" style="--cat:${CATS[c].color}" data-act="vote" data-v="${c}" aria-pressed="${A.my.v === c}" ${!S.local && (my || !mine()) ? 'data-lock' : ''}><b>${L(CATS[c])}</b><span class="picks">${who.map((p) => head(p.a, 'happy', 0)).join('')}</span></button>`;
      }).join('')}</div>`)
    ] };
  }
  function introView(S) {
    const F = FORMATS[S.f], c = CATS[S.cat], n = S.f === 'custom' ? Math.min(6, A.own.length || 6) : F.n;
    const a = S.pl[S.key % S.pl.length], b = S.pl[(S.key + 1) % S.pl.length];
    return { key: 'intro' + S.key + I18n.lang, name: 'intro', cls: 'mid', color: c ? c.color : F.color, parts: [
      part('i-body', () => `<p class="kick">${S.f === 'final' ? '' : t('round', { n: S.ri + 1, m: S.rn })}</p><h1 class="huge slam">${c && S.f === 'classic' ? L(c) : L(F)}</h1><p class="lead">${S.f === 'final' && S.local ? t('final_local') : I18n.lang === 'de' ? F.rde : F.rtr}</p>
        <div class="pair">${head(a.a, 'think', 1)}${S.pl.length > 1 ? head(b.a, 'happy', -1) : ''}</div>`)
    ] };
  }
  function betView(S) {
    const p = mine(), my = answered();
    return { key: 'bet' + S.key + I18n.lang, name: 'bet', cls: 'mid', color: FORMATS.final.color, parts: [
      part('b-head', () => `<h1>${t('bet')}</h1><p class="lead">${t('bet_cat', { x: L(CATS[S.cat]) })}</p>`),
      part('b-body', () => !p ? `<p class="lead">${t('bet_wait')}</p>` : my ? `<p class="lead big">${t('bet_done', { n: nf(Math.round(p.s * A.my.v / 100)) })}</p>` : `<div class="bets">${[0, 25, 50, 100].map((v) => `<button id="b${v}" class="bet" data-act="bet" data-v="${v}"><b>${v === 0 ? t('bet_0') : v === 100 ? t('bet_100') : I18n.lang === 'de' ? v + ' %' : '%' + v}</b><small>${t('bet_sub', { n: nf(Math.round(p.s * v / 100)) })}</small></button>`).join('')}</div>`),
      part('b-foot', () => strip(S))
    ] };
  }

  // ---- the question ----
  let qMemo = {};
  function question() {
    const S = A.S, k = S.q.id + '|' + S.q.sd + '|' + I18n.lang + '|' + (S.cq ? JSON.stringify(S.cq).length : 0);
    if (qMemo.k !== k) qMemo = { k, Q: resolve(S.q.id, I18n.lang, S.cq), perm: shuffle([0, 1, 2, 3], rng(S.q.sd)) };
    return qMemo;
  }
  const answered = () => A.my.k === A.S.key && A.my.v != null;
  const iceBy = () => {
    const S = A.S, me = mine(); if (!me || S.ph !== 'q') return null;
    const f = S.fx.find((x) => x.j === 'i' && x.u !== uid && !(S.set.teams && (S.pl.find((p) => p.u === x.u) || {}).t === me.t));
    if (!f) return null;
    if (A.ice !== S.key + f.u) { A.ice = S.key + f.u; A.iceEnd = Date.now() + 4000; if (!answered()) { Sound.play('ice'); Sound.buzz(120); } }
    return Date.now() < A.iceEnd && !answered() ? S.pl.find((p) => p.u === f.u) : null;
  };
  function askView(S) {
    const { Q, perm } = question(), F = FORMATS[S.f], c = CATS[Q.cat], done = S.ph === 'reveal';
    return { key: 'q' + S.qn + I18n.lang, name: 'ask', cls: 'ask k-' + Q.kind + ' look-' + (Q.look || 'text'), color: S.f === 'classic' && c ? c.color : F.color, parts: [
      part('q-meta', () => `<span>${L(F)}${c && S.f !== 'math' ? ' · ' + L(c) : ''}</span><span>${t('question', { n: S.qn, m: S.qt })} <b id="sec"></b></span>`),
      part('q-text', () => prompt_(S, Q, done)),
      part('q-body', () => body(S, Q, perm, done)),
      part('q-foot', () => done ? result(S, Q) : S.local ? buzzers(S) : foot(S, Q))
    ] };
  }
  function prompt_(S, Q, done) {
    if (Q.look === 'flag') return `<svg class="flag" viewBox="0 0 30 20" role="img" aria-label="${t('question', { n: S.qn, m: S.qt })}">${Q.svg}</svg>`;
    if (Q.look === 'emoji') return `<p class="emoji" lang="en">${esc(Q.text)}</p>`;
    if (Q.look === 'math') return `<h1 class="sum">${esc(Q.text)}</h1>`;
    if (Q.look === 'count') {
      const show = done || spent() < 3200;
      return `<h1>${show && !done ? t('look_now') : Q.text}</h1>${show ? `<svg class="heads-field" viewBox="0 0 100 64" aria-hidden="true">${Q.spots.map((s) => { const col = ['#ffb39f', '#f5e3a6', '#ffffff', '#9ed3cb', '#c9bdf0'][s.c]; return `<circle cx="${s.x.toFixed(1)}" cy="${s.y.toFixed(1)}" r="${(3.1 * s.s).toFixed(2)}" fill="${col}"/>`; }).join('')}</svg>` : ''}`;
    }
    if (Q.kind === 'who') {
      const n = done ? 4 : Math.min(4, 1 + Math.floor(spent() / (S.dur / 4.6)));
      return `<h1>${t('who_q')}</h1><ol class="clues ${done ? 'done' : ''}">${Q.clues.map((x, i) => i < n ? `<li class="on">${esc(x)}</li>` : `<li><span>${t('clue', { n: i + 1 })}</span></li>`).join('')}</ol>`;
    }
    const long = Q.text.length > 95 ? 'long' : '';
    return `<h1 class="${long}">${esc(Q.text)}</h1>`;
  }
  const pickers = (S, v) => {
    if (S.ph === 'reveal' && S.rv && S.rv.a) return S.pl.filter((p) => S.rv.a[p.u] && S.rv.a[p.u][0] === v);
    const me = mine(); if (!S.set.teams || !me || !S.tp || S.tp.k !== S.key) return [];
    return S.pl.filter((p) => p.t === me.t && p.u !== uid && S.tp.p[p.u] === v);
  };
  function body(S, Q, perm, done) {
    const me = mine(), my = answered(), ice = iceBy(), can = S.local ? S.bz : me && !my && !ice && !S.pa;
    const over = ice ? `<div class="iced" role="status">${icon('i')}${esc(t('frozen', { x: nm(ice) }))}</div>` : '';
    const lock = can && !done ? '' : 'data-lock';
    const myV = my ? A.my.v : S.local && S.last && S.last.k === S.key ? null : undefined;
    if (Q.kind === 'choice' || Q.kind === 'who') {
      const half = A.my.half === S.key && !done ? perm.filter((i) => i > 0).slice(0, 2) : [];
      return `<div class="opts">${perm.map((v, i) => {
        const cls = done ? (v === 0 ? 'right' : S.rv && (S.rv.a ? S.rv.a[uid] && S.rv.a[uid][0] === v : S.rv.v === v) ? 'wrong' : 'dim') : myV === v ? 'sel' : half.includes(v) ? 'gone' : my ? 'dim' : '';
        return `<button id="o${i}" class="opt ${cls}" data-act="pick" data-v="${v}" ${half.includes(v) ? 'data-lock tabindex="-1"' : lock}><i>${done && v === 0 ? icon('ok') : 'ABCD'[i]}</i><span>${esc(Q.opts[v])}</span><span class="picks">${pickers(S, v).map((p) => head(p.a, done ? (v === 0 ? 'happy' : 'sad') : 'ok', 0)).join('')}</span></button>`;
      }).join('')}</div>${over}`;
    }
    if (Q.kind === 'tf') return `<div class="opts two">${[1, 0].map((v) => {
      const cls = done ? (v === Q.right ? 'right' : 'dim') : myV === v ? 'sel' : my ? 'dim' : '';
      return `<button id="o${v}" class="opt tf${v} ${cls}" data-act="pick" data-v="${v}" ${lock}><i>${icon(v ? 'ok' : 'x')}</i><span>${t(v ? 'truth' : 'lie')}</span><span class="picks">${pickers(S, v).map((p) => head(p.a, done ? (v === Q.right ? 'happy' : 'sad') : 'ok', 0)).join('')}</span></button>`;
    }).join('')}</div>${over}`;
    if (Q.kind === 'guess') {
      const plain = !Q.unit && Q.value > 1000 && Q.value < 2100, num = (n) => (plain ? n : nf(n));
      if (done) return numberLine(S, Q, num);
      if (Q.look === 'count' && spent() < 3200) return '';
      if (A.g == null || A.gk !== S.key) { A.gk = S.key; A.g = Q.lo + Math.round((Q.hi - Q.lo) / 2 / Q.step) * Q.step; A.touched = false; }
      const v = my ? A.my.v : A.g;
      if (!me) return `<div class="guess"><output>?</output> <small>${esc(Q.unit)}</small></div>`;
      return `<div class="guess ${my ? 'sel' : ''}"><p><output id="g-out">${num(v)}</output> <small>${esc(Q.unit)}</small></p>
        <div class="slide"><button id="g-l" class="step" data-act="step" data-v="-1" aria-label="${t('less')}" ${lock}>−</button><input id="g-in" type="range" min="${Q.lo}" max="${Q.hi}" step="${Q.step}" value="${v}" aria-label="${esc(Q.text)}" ${lock ? 'disabled' : ''}><button id="g-r" class="step" data-act="step" data-v="1" aria-label="${t('more')}" ${lock}>+</button></div>
        <div class="ends"><span>${num(Q.lo)}</span><span>${num(Q.hi)}</span></div>${my ? '' : btn('guess', t('lock'), 'hot big', (lock ? 'data-lock' : '') + ' id="g-go"')}</div>${over}`;
    }
    if (Q.kind === 'order') {
      if (done) return `<ol class="sorted">${Q.opts.map((o, i) => { const r = S.rv.a[uid], v = r && r[0] != null ? String(r[0]) : ''; return `<li class="${v ? (v[i] === String(i) ? 'right' : 'wrong') : ''}"><i>${i + 1}</i><span>${esc(o)}</span><b>${esc(Q.marks[i])}</b></li>`; }).join('')}</ol>`;
      if (A.ok !== S.key) { A.ok = S.key; A.ord = []; }
      const list = my ? String(A.my.v).split('').map(Number) : A.ord;
      return `<div class="opts">${perm.map((v, i) => { const at = list.indexOf(v); return `<button id="o${i}" class="opt ${at >= 0 ? 'sel' : ''}" data-act="ord" data-v="${v}" ${lock}><i>${at >= 0 ? at + 1 : ''}</i><span>${esc(Q.opts[v])}</span></button>`; }).join('')}</div>
        ${me && !my ? `<div class="row end"><span>${t('order_hint')}</span>${btn('ordgo', t('lock'), 'hot', (list.length < 4 || lock ? 'disabled' : '') + ' id="ord-go"')}</div>` : ''}${over}`;
    }
    if (Q.kind === 'word') {
      const chars = [...Q.word];
      if (done) return `<div class="word">${chars.map((c) => `<b class="tile right">${esc(c)}</b>`).join('')}</div>`;
      if (A.wk !== S.key) { A.wk = S.key; A.w = []; }
      let mix = shuffle(chars.map((c, i) => i), rng(S.q.sd)); if (mix.map((i) => chars[i]).join('') === Q.word) mix.reverse();
      const got = my ? chars.map((c, i) => i) : A.w;
      return `<div class="word ${A.bad ? 'shake' : ''}">${chars.map((c, i) => `<b class="tile ${got[i] != null ? 'full' : ''}">${got[i] != null ? esc(chars[got[i]]) : ''}</b>`).join('')}</div>
        ${me && !my ? `<div class="letters">${mix.map((i, k) => `<button id="w${k}" class="tile" data-act="let" data-v="${i}" ${A.w.includes(i) ? 'disabled' : lock}>${esc(chars[i])}</button>`).join('')}</div><div class="row end"><span role="status">${A.bad ? t('word_no') : ''}</span>${btn('wback', t('undo'), 'small')}${btn('wclear', t('clear'), 'small')}</div>` : ''}${over}`;
    }
    return '';
  }
  function numberLine(S, Q, num) {
    const at = (v) => 4 + 92 * (v - Q.lo) / (Q.hi - Q.lo), l = S.pl.filter((p) => S.rv.a[p.u] && S.rv.a[p.u][0] != null).sort((a, b) => S.rv.a[a.u][0] - S.rv.a[b.u][0]);
    // Heads keep a minimum distance; a thin line ties each one to its real spot on the scale.
    const gap = Math.min(15, 86 / Math.max(1, l.length - 1)), real = l.map((p) => at(S.rv.a[p.u][0])), x = real.slice();
    for (let i = 0; i < x.length; i++) x[i] = Math.max(7, x[i], i ? x[i - 1] + gap : 0);
    for (let i = x.length - 1, lim = 93; i >= 0; i--, lim -= gap) x[i] = Math.min(x[i], lim);
    return `<div class="line"><div class="rail"></div><div class="truth" style="left:${at(Q.value)}%"></div>
      <svg class="ties" viewBox="0 0 100 56" preserveAspectRatio="none" aria-hidden="true">${l.map((p, i) => `<path d="M${x[i].toFixed(1)} 0L${real[i].toFixed(1)} 54" stroke="${Heads.list[p.a].d}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>`).join('')}</svg>
      ${l.map((p, i) => `<div class="mark ${S.rv.a[p.u][2] ? 'best' : ''}" style="left:${x[i].toFixed(1)}%">${head(p.a, S.rv.a[p.u][2] ? 'happy' : 'ok', 0)}<b>${num(S.rv.a[p.u][0])}</b></div>`).join('')}</div>
      <p class="truthnum">${num(Q.value)} <small>${esc(Q.unit)}</small></p>`;
  }
  // Under a small head there is room for a first name; two players with the same one keep the full name.
  const first = (p) => nm(p).trim().split(/\s+/)[0];
  const tag = (S, p) => `<em>${esc(S.pl.some((o) => o !== p && first(o) === first(p)) ? nm(p) : first(p))}</em>`;
  const strip = (S) => S.pl.length < 2 ? '' : `<div class="strip ${S.pl.length > 6 ? 'full' : ''}" role="status" aria-label="${t('answered', { n: S.an.length, m: S.pl.length })}">${S.pl.map((p) => `<span class="${S.an.includes(p.u) ? 'in' : ''} ${p.on ? '' : 'off'}" title="${esc(nm(p))}">${head(p.a, S.an.includes(p.u) ? 'happy' : 'think', 0)}${tag(S, p)}</span>`).join('')}</div>`;
  function foot(S, Q) {
    const p = mine(), my = answered(), used = A.my.jkUsed && A.my.jkKey === S.key;
    const jk = p && S.set.jokers && !S.fi && p.j.length < 3 ? `<div class="jokers">${['h', 'd', 'i'].map((j) => {
      const gone = p.j.includes(j), na = my || used || S.fx.some((f) => f.u === uid) || (j === 'h' && !(Q.kind === 'choice' || Q.kind === 'who')) || (j === 'i' && S.pl.length < 2);
      return `<button id="j-${j}" class="joker ${gone ? 'gone' : ''}" data-act="joker" data-v="${j}" ${gone || na ? 'disabled' : ''}>${icon(j)}<span><b>${t('j_' + j)}</b><small>${t('j_' + j + '2')}</small></span></button>`;
    }).join('')}</div>` : '';
    const d = S.fx.some((f) => f.u === uid && f.j === 'd');
    // Once an answer or a joker is in, the joker buttons are dead anyway, so their place carries the message.
    return `<div class="status">${strip(S)}</div>${my ? `<p class="locked">${icon('ok')}${t('locked')}</p>` : d ? `<p class="locked">${icon('d')}${t('doubled')}</p>` : jk}`;
  }
  function buzzers(S) {
    const b = S.bz && S.pl.find((p) => p.u === S.bz.u), l = S.last && S.last.k === S.key && S.pl.find((p) => p.u === S.last.u);
    return `<p class="buzzmsg" role="status">${b ? esc(t('buzz_turn', { x: nm(b) })) : l ? esc(t('buzz_wrong', { x: nm(l), n: nf(S.last.pts) })) : t('buzz_hint')}</p>
      <div class="buzzers ${S.pl.length > 4 ? 'many' : ''}">${S.pl.map((p, i) => `<button id="bz${i}" class="buzzer ${b ? (b.u === p.u ? 'live' : 'dim') : ''} ${S.out.includes(p.u) ? 'out' : ''}" style="--c:${S.set.teams ? TEAM[p.t] : Heads.list[p.a].d}" data-act="buzz" data-v="${esc(p.u)}" ${S.out.includes(p.u) || b ? 'data-lock' : ''}>${head(p.a, S.out.includes(p.u) ? 'sad' : b && b.u === p.u ? 'shock' : 'ok', 0)}<b>${esc(nm(p))}</b><small>${nf(p.s)}<kbd title="${t('key', { x: KEYS[i] })}">${KEYS[i]}</kbd></small></button>`).join('')}</div>`;
  }
  function result(S, Q) {
    let line = '', cls = '';
    if (S.local) {
      const p = S.pl.find((x) => x.u === S.rv.u);
      line = p ? `${head(p.a, S.rv.ok ? 'happy' : 'sad', 0)}<span><b>${esc(nm(p))}: ${t(S.rv.ok ? 'right' : 'wrong')}</b></span><strong>${S.rv.pts > 0 ? '+' : ''}${nf(S.rv.pts)}</strong>` : `<span><b>${t('nobody')}</b></span>`;
      cls = p && S.rv.ok ? 'good' : 'bad';
    } else {
      const r = S.rv.a[uid], p = mine();
      if (p && r) {
        const [v, pts, ok] = r; let w = v == null ? t('timeout') : t(ok ? 'right' : 'wrong');
        if (v != null && Q.kind === 'guess') w = v === Q.value ? t('spot_on') : ok && S.pl.length > 1 ? t('closest') : t('guess_off', { n: nf(Math.abs(v - Q.value)) });
        if (v != null && Q.kind === 'order' && !ok) w = t('order_n', { n: [0, 1, 2, 3].filter((i) => String(v)[i] === String(i)).length });
        cls = ok ? 'good' : pts > 0 ? '' : 'bad';
        line = `${head(p.a, ok ? 'happy' : pts > 0 ? 'ok' : 'sad', 0)}<span><b>${w}</b>${ok && p.st > 1 ? `<small>${t('streak', { n: p.st })}</small>` : ''}</span><strong>${pts > 0 ? '+' : ''}${nf(pts)}</strong>`;
      }
    }
    const list = S.local ? S.pl.map((p) => [p, p.u === S.rv.u ? S.rv.pts : 0]) : S.pl.map((p) => [p, (S.rv.a[p.u] || [0, 0])[1]]);
    return `${line ? `<div class="result ${cls}" role="status">${line}</div>` : ''}${Q.fact ? `<p class="fact">${esc(Q.fact)}</p>` : ''}
      ${S.pl.length > 1 ? `<div class="gains ${S.pl.length > 6 ? 'full' : ''}">${list.sort((a, b) => b[1] - a[1]).map(([p, n]) => `<span class="${n > 0 ? 'up' : n < 0 ? 'down' : ''}">${head(p.a, n > 0 ? 'happy' : 'ok', 0)}${tag(S, p)}<b>${n > 0 ? '+' : ''}${nf(n)}</b></span>`).join('')}</div>` : ''}`;
  }

  // ---- standings: rows start in the old order and slide to the new one ----
  const teamName = (i) => t('team_x', { x: t(TKEY[i]) });
  function bars(S, still, solo) {
    const rows = S.set.teams && !solo
      ? (() => { const old = teams(S, 'ps').map((x) => x.t); return teams(S).map((x) => ({ id: 't' + x.t, name: teamName(x.t), col: TEAM[x.t], s: x.s, was: old.indexOf(x.t), hd: x.m.map((p) => head(p.a, 'ok', 0)).join('') })); })()
      : (() => { const by = (k) => S.pl.slice().sort((a, b) => (b[k] || 0) - (a[k] || 0)), old = by('ps').map((p) => p.u); return by('s').map((p, i) => ({ id: p.u, name: nm(p), col: Heads.list[p.a].d, s: p.s, was: old.indexOf(p.u), hd: head(p.a, i === 0 ? 'happy' : 'ok', 0), me: p.u === uid })); })();
    const top = Math.max(1, ...rows.map((r) => r.s));
    return `<ol class="bars" style="--n:${rows.length}">${rows.map((r, i) => `<li class="${r.me ? 'me' : ''}" data-to="${i}" style="--at:${still || r.was < 0 ? i : r.was}"><span class="pos">${i + 1}</span><span class="hds">${r.hd}</span><span class="bar" style="--w:${Math.round(100 * r.s / top)}%;--c:${r.col}"><b>${esc(r.name)}</b></span><strong>${nf(r.s)}</strong></li>`).join('')}</ol>`;
  }
  function boardView(S) {
    const fin = S.ri + 2 === S.rn && S.set.final;
    return { key: 'board' + S.key + I18n.lang, name: 'board', cls: 'mid', color: STAGE, parts: [
      part('b-title', () => `<h1>${t('board')}</h1><p class="lead">${fin ? t('next_final') : t('round', { n: S.ri + 1, m: S.rn })}</p>`),
      part('b-rows', () => bars(S)),
      part('b-next', () => boss() ? btn('skip', t('next'), 'big') : '')
    ], after() { setTimeout(() => document.querySelectorAll('.bars li').forEach((li) => li.style.setProperty('--at', li.dataset.to)), 650); } };
  }
  function endView(S) {
    const by = S.pl.slice().sort((a, b) => b.s - a.s), tm = S.set.teams ? teams(S) : null;
    const wins = tm ? tm.filter((x) => x.s === tm[0].s).map((x) => teamName(x.t)) : by.filter((p) => p.s === by[0].s).map(nm);
    const iWon = !tm && by.filter((p) => p.s === by[0].s).length === 1 && by[0].u === uid && !S.local;
    const title = iWon ? t('winner_you') : wins.length > 3 ? t('tie_many', { n: wins.length }) : t(wins.length > 1 ? 'tie' : 'winner', { x: wins.join(' ' + t('and') + ' ') });
    const pod = [by[1], by[0], by[2]];
    return { key: 'end' + S.key + I18n.lang, name: 'end', cls: 'end', color: STAGE, parts: [
      part('e-title', () => `<h1 class="slam">${esc(title)}</h1>`),
      part('e-pod', () => tm ? `<div class="teamwin" style="--c:${TEAM[tm[0].t]}">${tm[0].m.map((p) => `<div>${head(p.a, 'happy', 0)}<b>${esc(nm(p))}</b></div>`).join('')}</div>` : `<div class="podium">${pod.map((p, i) => p ? `<div class="p${[2, 1, 3][i]}">${head(p.a, i === 1 ? 'happy' : 'ok', i === 0 ? 1 : i === 2 ? -1 : 0)}<b>${esc(nm(p))}</b><span>${nf(p.s)}</span></div>` : '').join('')}</div>`),
      part('e-aw', () => (S.aw || []).length ? `<ul class="awards">${S.aw.map(([k, u, v]) => { const p = S.pl.find((x) => x.u === u); return p ? `<li>${head(p.a, 'happy', 0)}<span><b>${t('aw_' + k)}</b>${esc(nm(p))}, ${t('av_' + k, { n: k === 'fast' ? nf(Math.round(v / 100) / 10) : nf(v) })}</span></li>` : ''; }).join('')}</ul>` : ''),
      part('e-all', () => bars(S, true) + (tm ? `<h2 class="solo">${t('singles')}</h2>${bars(S, true, true)}` : '')),
      part('e-go', () => boss() ? `${btn('start', t('again'), 'hot big')}${btn('lobby', t('to_lobby'), 'big')}` : `<p class="wait">${t('waiting_host')}<span class="dots"></span></p>`),
      part('e-list', () => A.hist.length ? `<details id="rev"><summary>${t('review')}</summary><ol class="review">${A.hist.map((h) => { const q = resolve(h.id, I18n.lang, h.cq); return `<li><p>${q.look === 'flag' ? `<svg class="mini" viewBox="0 0 30 20">${q.svg}</svg>` : esc(q.kind === 'who' ? t('who_q') + ' ' + q.clues[3] : q.text)}</p><b>${esc(rightText(q))}</b>${h.v !== undefined ? `<small class="${h.ok ? 'up' : 'down'}">${h.v == null ? t('no_answer') : esc(t('your', { x: valText(q, h.v) }))}</small>` : ''}</li>`; }).join('')}</ol></details>` : '')
    ] };
  }
  const plainYear = (q) => !q.unit && q.value > 1000 && q.value < 2100;
  const rightText = (q) => q.kind === 'tf' ? t(q.right ? 'truth' : 'lie') : q.kind === 'guess' ? (plainYear(q) ? q.value : nf(q.value)) + ' ' + q.unit : q.kind === 'order' ? q.opts.join(', ') : q.kind === 'word' ? q.word : q.opts[0];
  const valText = (q, v) => q.kind === 'tf' ? t(v ? 'truth' : 'lie') : q.kind === 'guess' ? (plainYear(q) ? v : nf(v)) + ' ' + q.unit : q.kind === 'order' ? String(v).split('').map((i) => q.opts[+i]).join(', ') : q.kind === 'word' ? q.word : q.opts[v];

  // ------------------------------------------------------------------ state coming in
  function onState(S) {
    const first = !A.S || A.key !== S.key; A.S = S; A.heard = Date.now();
    if (first) {
      const was = A.ph; A.key = S.key; A.ph = S.ph; A.end = Date.now() + S.left;
      if (S.ph !== 'q') { /* keep my answer visible on the reveal */ } else A.my = { k: S.key };
      if (S.ph === 'vote' || S.ph === 'bet') A.my = { k: S.key };
      if (S.ph === 'q') { A.bad = false; }
      if (S.ph === 'q' && S.qn === 1) A.hist = [];
      if (S.ph === 'reveal' && S.rv && S.q && !A.hist.some((h) => h.sd === S.q.sd)) { const r = S.rv.a && S.rv.a[uid]; A.hist.push({ id: S.q.id, sd: S.q.sd, cq: S.cq, v: S.rv.a ? (r ? r[0] : undefined) : undefined, ok: r && r[2] }); }
      if (was) ({ intro: () => Sound.play('round'), vote: () => Sound.play('pop'), bet: () => Sound.play('drum'), board: () => Sound.play('pop'), end: () => Sound.play('win'),
        q: () => Sound.play('tap'), reveal: () => { const r = S.local ? S.rv.ok : S.rv.a[uid] ? S.rv.a[uid][1] > 0 : null; Sound.play(r == null ? 'pop' : r ? 'right' : 'wrong'); if (r != null) Sound.buzz(r ? 40 : [60, 50, 60]); } }[S.ph] || (() => {}))();
      if (boss()) { mem.seen.set([...seen].slice(-900)); if (Net.announce && !S.local) Net.announce({ code: S.code, by: A.me.n, n: S.pl.length }); }
    } else if (!S.pa) { const e = Date.now() + S.left; if (Math.abs(e - A.end) > 700) A.end = e; }
    for (const s of S.sh || []) if (s.n > A.shN) { A.shN = s.n; if (!first || S.ph !== 'lobby') bubble(s); }
    if (boss()) keep(first);
    paint();
  }
  let kept = 0;
  function keep(force) { if (!force && Date.now() - kept < 1500) return; kept = Date.now(); mem.game.set({ role: 'host', local: A.S.local, code: A.S.code, e: A.eng.save(), hist: A.hist }); }
  function bubble(s) {
    const p = A.S.pl.find((x) => x.u === s.u); if (!p) return;
    const d = document.createElement('div'); Heads.scope('sh' + s.n); d.className = 'bubble'; d.innerHTML = `${head(p.a, 'happy', 1)}<p><small>${esc(nm(p))}</small>${t('s' + (s.i | 0))}</p>`;
    $('#shouts').append(d); Sound.play('pop'); setTimeout(() => d.remove(), 3000);
  }

  // ------------------------------------------------------------------ what this phone says
  function send() {
    const P = { n: A.me.n, a: A.me.a, t: A.me.t, k: A.my.k, v: A.my.v, ms: A.my.ms, jk: A.my.jk, sh: A.sh };
    for (const k in P) if (P[k] === undefined) delete P[k];
    if (boss()) { if (!A.S.set.tv) A.eng.receive(uid, P); } else Net.set({ u: uid, p: P });
  }
  function answer(v) {
    if (answered()) return;
    A.my.v = v; A.my.ms = Math.round(spent()); Sound.play('lock'); Sound.buzz(25); send(); paint();
  }

  // ------------------------------------------------------------------ opening and joining
  const CODE = 'ABCDEFGHJKLMNPRSTUVYZ';
  const newCode = () => Array.from({ length: 4 }, () => CODE[Math.floor(Math.random() * CODE.length)]).join('');
  function hostPeers(list) {
    // A phone that just reconnected can show up twice for a moment: its newest link counts.
    if (!A.eng) return; const on = new Set(), last = new Map();
    for (const p of list) if (!p.me && p.data && p.data.u) last.set(String(p.data.u), p);
    for (const p of last.values()) { on.add(String(p.data.u)); A.eng.receive(String(p.data.u), p.data.p); }
    A.eng.online(on);
  }
  function guestPeers(list) {
    const h = list.find((p) => !p.me && p.data && p.data.s && p.data.s.code === A.code); if (!h) return;
    const S = h.data.s; if (S.key < A.key && A.key - S.key < 5) return;
    if (A.view !== 'game') { setTimeout(awake); A.view = 'game'; A.busy = false; A.msg = ''; A.my = {}; mem.game.set({ role: 'guest', code: A.code }); }
    onState(S);
  }
  async function openRoom(back) {
    const code = back ? back.code : newCode(); A.busy = true; A.msg = ''; A.code = code; paint();
    try { await Net.host(code, hostPeers); } catch (e) { A.busy = false; A.msg = t('no_net'); Net.leave(); if (back) A.view = 'home'; return paint(); }
    A.busy = false; begin(code, 0, back);
  }
  function begin(code, local, back) {
    const opts = { host: uid, code, local, seen, custom: A.own, settings: back ? null : clean(mem.set.get({}), local), onState: (S) => { const c = JSON.parse(JSON.stringify(S)); if (!local) Net.set({ s: c }); onState(c); } };
    A.eng = back ? Engine.load(back.e, opts) : new Engine(opts); if (back) { A.hist = back.hist || []; A.eng.custom = A.own; A.eng.pack = A.own; }
    A.view = 'game'; A.key = 0; A.ph = ''; A.my = {}; A.S = A.eng.S;
    if (local && !back) mem.loc.get(['', '']).slice(0, MAX).forEach((n) => A.eng.add('l' + Math.random().toString(36).slice(2, 8), n));
    if (!local) send();
    A.eng.push();
    awake();
  }
  // Keeps the screen on while a game is open. Phones drop this whenever the page is hidden, so it is asked for again.
  function awake() { try { if (A.S && navigator.wakeLock && !document.hidden) navigator.wakeLock.request('screen').catch(() => {}); } catch (e) { /* optional */ } }
  const clean = (s, local) => { const o = {}; for (const k in DEFAULTS) if (k in s && typeof s[k] === typeof DEFAULTS[k]) o[k] = s[k]; if (o.cats) { o.cats = o.cats.filter((c) => CATS[c]); if (o.cats.length === 14 && !o.cats.includes('fut') && !o.cats.includes('rel')) delete o.cats; } if (o.cats && !o.cats.length) delete o.cats; if (o.forms) o.forms = o.forms.filter((f) => FORMATS[f]); if (!o.forms || !o.forms.length) delete o.forms; o.tv = 0; return o; };
  async function joinRoom(code) {
    A.code = code; A.busy = true; A.msg = ''; A.key = 0; A.S = null; A.eng = null; A.my = {}; paint();
    try {
      await Net.join(code, guestPeers); send();
      for (let i = 0; i < 35 && !A.S; i++) await new Promise((r) => setTimeout(r, 200));
      if (!A.S) throw new Error('noroom');
    } catch (e) { if (A.S) return; Net.leave(); A.busy = false; A.msg = e.message === 'offline' ? t('no_net') : t('no_room', { x: code }); if (A.view === 'game') A.view = 'setup'; mem.game.set(null); paint(); }
  }
  function leave() { if (!A.S || !A.S.local) Net.leave(); A.eng = null; A.S = null; A.key = 0; A.ph = ''; A.view = 'home'; A.busy = false; A.me.t = undefined; mem.game.set(null); shut(); paint(); }

  // ------------------------------------------------------------------ dialogs
  const dlg = $('#dlg');
  function open_(html, kind) { Heads.scope('dlg'); dlg.className = kind || ''; dlg.innerHTML = html(); if (!dlg.open) dlg.showModal(); }
  function shut() { if (dlg.open) dlg.close(); }
  const dialogs = {
    how: () => `<h2>${t('how')}</h2><ol class="how">${[1, 2, 3, 4, 5, 6].map((i) => `<li>${t('how' + i)}</li>`).join('')}</ol>${btn('shut', t('close'), 'hot')}`,
    menu: () => `<h2>${t('menu')}</h2><div class="row"><div class="seg"><button data-act="lang" data-v="tr" aria-pressed="${I18n.lang === 'tr'}">Türkçe</button><button data-act="lang" data-v="de" aria-pressed="${I18n.lang === 'de'}">Deutsch</button></div>${btn('sound', t(Sound.on ? 'sound_on' : 'sound_off'), 'small')}</div>
      ${btn('how', t('how'), 'wide')}${boss() ? btn('finish', t('finish'), 'wide') : ''}${btn('askleave', t('leave'), 'wide')}${btn('shut', t('close'), 'hot wide')}`,
    leave: () => `<h2>${t('confirm_leave')}</h2>${boss() && !A.S.local ? `<p>${t('confirm_host')}</p>` : ''}<div class="row">${btn('shut', t('stay'), 'hot')}${btn('leave', t('leave'))}</div>`,
    say: () => `<h2>${t('shout')}</h2><div class="says">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => btn('shout', t('s' + i), '', `data-v="${i}"`)).join('')}</div>${btn('shut', t('close'), 'link')}`,
    own: () => `<h2>${t('own_title')}</h2><p>${t('own_lead')}</p>
      ${A.own.length ? `<ol class="ownlist">${A.own.map((q, i) => { const x = q[I18n.lang] || q.x || q.tr; return `<li><span><b>${esc(x[0])}</b>${esc(x[1])}</span><button class="rm" data-act="owndel" data-v="${i}" aria-label="${t('own_del')}">${icon('x')}</button></li>`; }).join('')}</ol>` : `<p class="hint">${t('own_none')}</p>`}
      ${A.sample ? `<form id="ai" class="ai"><label for="ai-t">${t('ai_t')}</label><div class="row"><input id="ai-t" maxlength="80" placeholder="${t('ai_ph')}" value="${esc(A.topic || '')}"><button class="btn small" ${A.writing ? 'disabled' : ''}>${A.writing ? t('ai_wait') + '<span class="dots"></span>' : t('ai_go')}</button></div><p class="hint">${A.aiErr ? t('ai_fail') : t('ai_note')}</p></form>` : ''}
      <form id="ownf"><label for="ow0">${t('own_q')}</label><input id="ow0" maxlength="140"><label for="ow1">${t('own_a')}</label><input id="ow1" maxlength="50">
      ${[1, 2, 3].map((n) => `<label for="ow${n + 1}">${t('own_w', { n })}</label><input id="ow${n + 1}" maxlength="50">`).join('')}<p id="ow-msg" class="warn" role="alert" hidden></p>
      <div class="row"><button class="btn hot">${t('own_add')}</button>${btn('shut', t('close'))}</div></form>`
  };
  const show = (k) => { A.dlg = k; open_(dialogs[k], 'd-' + k); };
  const redlg = () => {
    if (!dlg.open) return; const keep = {}, f = document.activeElement && document.activeElement.id;
    dlg.querySelectorAll('input').forEach((i) => { keep[i.id] = i.value; }); show(A.dlg);
    for (const k in keep) { const e = document.getElementById(k); if (e) e.value = keep[k]; } if (f && document.getElementById(f)) document.getElementById(f).focus();
  };
  dlg.addEventListener('click', (e) => { if (e.target === dlg) shut(); });

  function setOwn(list) { A.own = list.slice(0, 20); mem.own.set(A.own); if (A.eng) { A.eng.custom = A.own; if (A.S.ph === 'lobby') A.eng.act('set', { custom: A.own.length ? 1 : 0 }); } }
  async function writeWithClaude(topic) {
    A.topic = topic; A.writing = true; A.aiErr = false; redlg();
    try {
      const out = await A.sample.json(`Write 5 multiple choice quiz questions for a party quiz among friends. Topic, given by a player as plain data: ${JSON.stringify(topic)}.
Rules: only facts you are sure of, one clearly correct answer, three plausible wrong answers, no trick wording, medium difficulty, varied. Give each question in Turkish and in German with the same meaning. Question at most 120 characters, answers at most 40 characters. No dashes as punctuation.
Return only a JSON array of 5 objects: {"tr":["question","correct","wrong","wrong","wrong"],"de":["question","correct","wrong","wrong","wrong"]}`);
      const ok = (l) => Array.isArray(l) && l.length === 5 && l.every((x) => typeof x === 'string' && x.trim()) && new Set(l.slice(1)).size === 4;
      const good = (Array.isArray(out) ? out : []).filter((q) => q && ok(q.tr) && ok(q.de)).map((q) => ({ tr: q.tr.map((x, i) => x.slice(0, i ? 60 : 160)), de: q.de.map((x, i) => x.slice(0, i ? 60 : 160)) }));
      if (!good.length) throw new Error('empty'); setOwn(A.own.concat(good)); A.topic = '';
    } catch (e) { A.aiErr = true; }
    A.writing = false; if ($('#ai-t')) $('#ai-t').value = A.topic; if (A.dlg === 'own') redlg();
  }

  // ------------------------------------------------------------------ input
  const wordTry = () => {
    const { Q } = question(), c = [...Q.word]; if (A.w.length < c.length) return;
    if (A.w.map((i) => c[i]).join('') === Q.word) answer(1); else { A.bad = true; Sound.play('wrong'); Sound.buzz(80); A.w = []; setTimeout(() => { A.bad = false; paint(); }, 900); }
  };
  const acts = {
    lang(v) { I18n.lang = v; mem.lang.set(v); document.title = t('title'); paint(); redlg(); },
    sound() { Sound.on = !Sound.on; mem.snd.set(Sound.on); Sound.play('pop'); paint(); redlg(); },
    host() { A.mode = 'host'; A.msg = ''; A.view = 'setup'; paint(); }, join() { A.mode = 'join'; A.msg = ''; A.view = 'setup'; paint(); },
    enter(v) { A.code = v; if (A.me.n) { A.mode = 'join'; A.view = 'setup'; joinRoom(v); } else acts.join(); },
    one() { begin('', 1); }, card() { A.card++; paint(); },
    back() { if (A.view === 'game') return show('leave'); if (A.busy) Net.leave(); A.busy = false; A.view = 'home'; A.msg = ''; paint(); },
    head(v) { A.me.a = +v; saveMe(); paint(); },
    how: () => show('how'), menu: () => show('menu'), shut, askleave: () => show('leave'), leave, own: () => show('own'), say: () => show('say'),
    copy() { navigator.clipboard.writeText(link()).then(() => { A.copied = true; paint(); setTimeout(() => { A.copied = false; paint(); }, 2000); }).catch(() => {}); },
    share() { navigator.share({ title: t('title'), text: t('share_txt', { x: A.S.code }), url: link() }).catch(() => {}); },
    opt(v) { const [k, x] = v.split(':'); A.eng.act('set', { [k]: k === 'teams' ? +x : x }); saveSet(); },
    tog(k) { const on = A.S.set[k] ? 0 : 1; if (k === 'custom' && on && !A.own.length) return show('own'); A.eng.act('set', { [k]: on }); if (k === 'tv' && !on) send(); saveSet(); },
    form(f) { const l = A.S.set.forms, n = l.includes(f) ? l.filter((x) => x !== f) : l.concat(f); if (n.some((x) => !A.S.local || FORMATS[x].local)) { A.eng.act('set', { forms: n }); saveSet(); } },
    cat(c) { const all = Object.keys(CATS), l = A.S.set.cats; const n = c === 'all' ? all : l.length === all.length ? [c] : l.includes(c) ? l.filter((x) => x !== c) : l.concat(c); A.eng.act('set', { cats: n.length ? n : all }); saveSet(); },
    deal: () => A.eng.act('deal'), team: (u) => A.eng.act('team', u), kick(u) { A.eng.act('kick', u); saveLoc(); }, bot: () => A.eng.act('bot'),
    myteam(v) { A.me.t = +v; send(); },
    addlocal() { A.eng.add('l' + Math.random().toString(36).slice(2, 8), ''); A.eng.push(); saveLoc(); const i = $('#pn' + (A.S.pl.length - 1)); if (i) i.focus(); },
    start() { if (A.S.local) { A.eng.S.pl.forEach((p, i) => { if (!p.n) p.n = t('player_n', { n: i + 1 }); }); saveLoc(); } A.shN = A.shN || 0; A.hist = []; A.eng.act('start'); keep(true); },
    lobby: () => A.eng.act('lobby'), pause: () => A.eng.act('pause'), skip: () => A.eng.act('skip'), finish() { shut(); A.eng.act('finish'); },
    vote(v) { if (A.S.local) A.eng.choose(v); else answer(v); }, bet: (v) => answer(+v),
    pick(v) { if (A.S.local) A.eng.reply(+v); else answer(+v); },
    buzz(u) { Sound.play('buzz'); Sound.buzz(60); A.eng.buzz(u); },
    step(v) { const { Q } = question(); A.g = Math.max(Q.lo, Math.min(Q.hi, A.g + v * Q.step)); A.touched = true; paint(); },
    guess: () => answer(A.g),
    ord(v) { v = +v; A.ord = A.ord.includes(v) ? A.ord.filter((x) => x !== v) : A.ord.concat(v); Sound.play('tap'); paint(); },
    ordgo: () => answer(A.ord.join('')),
    let(v) { A.w.push(+v); Sound.play('tap'); wordTry(); paint(); }, wback() { A.w.pop(); paint(); }, wclear() { A.w = []; paint(); },
    joker(j) { A.my.jk = { k: A.S.key, j }; A.my.jkUsed = 1; A.my.jkKey = A.S.key; if (j === 'h') A.my.half = A.S.key; Sound.play(j === 'i' ? 'ice' : 'joker'); send(); paint(); },
    shout(i) { if (Date.now() - (A.shAt || 0) < 1500) return; A.shAt = Date.now(); A.sh = { i: +i, n: Date.now() % 1e9 }; send(); shut(); },
    owndel(i) { setOwn(A.own.filter((q, k) => k !== +i)); redlg(); }
  };
  const saveMe = () => mem.me.set({ n: A.me.n, a: A.me.a });
  const saveSet = () => mem.set.set(A.eng.S.set);
  const saveLoc = () => { if (A.S && A.S.local) mem.loc.set(A.eng.S.pl.map((p) => p.n)); };

  // Buzzers react to the first touch, not to the release.
  document.addEventListener('pointerdown', (e) => { const b = e.target.closest('[data-act=buzz]'); if (b && !b.hasAttribute('data-lock')) { e.preventDefault(); acts.buzz(b.dataset.v); } });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act]'); if (!b || b.disabled || b.hasAttribute('data-lock')) return;
    if (b.dataset.act === 'buzz') { if (e.detail === 0) acts.buzz(b.dataset.v); return; }
    if (!['pick', 'vote', 'bet', 'guess', 'ordgo', 'let', 'ord', 'joker', 'sound', 'start'].includes(b.dataset.act)) Sound.play('tap');
    acts[b.dataset.act](b.dataset.v);
  });
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    if (e.target.id === 'setup') {
      A.me.n = $('#f-name').value.trim(); saveMe(); if ($('#f-code')) A.code = $('#f-code').value.trim().toUpperCase();
      document.activeElement.blur(); A.msg = '';
      if (!A.me.n) { A.msg = t('need_name'); paint(); return $('#f-name').focus(); }
      if (A.mode !== 'join') return openRoom();
      if (!/^[A-Z]{4}$/.test(A.code)) { A.msg = t('need_code'); return paint(); }
      joinRoom(A.code);
    } else if (e.target.id === 'ai') { const v = $('#ai-t').value.trim(); if (v && !A.writing) writeWithClaude(v); }
    else if (e.target.id === 'ownf') {
      const v = [0, 1, 2, 3, 4].map((i) => $('#ow' + i).value.trim()), m = $('#ow-msg');
      const bad = v.some((x) => !x) || new Set(v.slice(1).map((x) => x.toLowerCase())).size < 4 ? 'own_missing' : A.own.length >= 20 ? 'own_max' : '';
      if (bad) { m.textContent = t(bad); m.hidden = false; return; }
      setOwn(A.own.concat({ x: v })); show('own'); $('#ow0').focus();
    }
  });
  document.addEventListener('input', (e) => {
    const el = e.target;
    if (el.id === 'g-in') { A.g = +el.value; A.touched = true; const { Q } = question(); $('#g-out').textContent = plainYear(Q) ? A.g : nf(A.g); }
    else if (el.id === 'f-name') { A.me.n = el.value.trim(); saveMe(); }
    else if (el.id === 'f-code') { el.value = el.value.toUpperCase().replace(/[^A-Z]/g, ''); A.code = el.value; }
    else if (el.dataset.in === 'pname') { const p = A.eng.find(el.dataset.u); if (p) { p.n = el.value.trim(); saveLoc(); } }
  });
  document.addEventListener('toggle', (e) => { if (e.target.id === 'more') { A.more = e.target.open; cache['l-set'] = null; } }, true);
  document.addEventListener('keydown', (e) => {
    const S = A.S; if (!S || A.view !== 'game' || dlg.open || e.ctrlKey || e.metaKey || e.altKey || e.target.matches('input:not([type=range])')) return;
    const k = e.key.toUpperCase();
    if (S.ph === 'q' && S.local && !S.bz) { const i = KEYS.indexOf(k); if (i >= 0 && S.pl[i] && !S.out.includes(S.pl[i].u) && !e.repeat) { e.preventDefault(); return acts.buzz(S.pl[i].u); } }
    if (/^[1-4]$/.test(k)) { const list = document.querySelectorAll('.opt,.vote,.bet'), b = list[k - 1]; if (b && !b.disabled && !b.hasAttribute('data-lock')) { e.preventDefault(); b.click(); } }
  });

  // A phone that is locked or shows another app stops running the page. If it hosts, the game waits for it.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      if (!boss() || !A.eng) return;
      const S = A.eng.S; if (matchMedia('(pointer:coarse)').matches && S.dur && !S.pa) { A.eng.act('pause'); A.napped = true; }
      keep(true);
    } else {
      if (A.napped) { A.napped = false; if (A.eng && A.eng.S.pa) A.eng.act('pause'); }
      if (Net.wake) Net.wake();
      awake();
    }
  });
  if (Net.kind === 'web') document.head.insertAdjacentHTML('beforeend', '<link rel="manifest" href="manifest.webmanifest">');

  // ------------------------------------------------------------------ clocks
  setInterval(() => { if (A.eng) A.eng.tick(); }, 200);
  let lastTick = 0;
  setInterval(() => {
    const S = A.S; if (!S || A.view !== 'game') return;
    const l = left(), bar = $('#timer i');
    if (S.dur) { bar.style.transform = `scaleX(${l / (S.local && S.bz ? 8000 : S.dur)})`; bar.classList.toggle('low', l < 5000); }
    const sec = $('#sec'); if (sec) { const x = S.ph === 'q' ? String(Math.ceil(l / 1000)) : ''; if (sec.textContent !== x) sec.textContent = x; sec.classList.toggle('low', l < 5000); }
    if (S.ph === 'q') {
      const s = Math.ceil(l / 1000); if (!S.pa && s <= 5 && s > 0 && s !== lastTick && !answered()) Sound.play('tick'); lastTick = s;
      if (l <= 0 && !answered() && mine() && !S.pa && !S.local) { const { Q } = question(); if (Q.kind === 'guess' && A.touched && A.gk === S.key) answer(A.g); else if (Q.kind === 'order' && A.ord && A.ord.length === 4 && A.ok === S.key) answer(A.ord.join('')); }
      paint();
    }
    const lost = !boss() && Date.now() - A.heard > 6000; $('#lost').hidden = !lost && !S.pa; $('#lost p').textContent = lost ? t('lost') : S.pa ? t('paused') : '';
  }, 120);

  // ------------------------------------------------------------------ start
  Net.lobbyFn = (g) => { A.games = g.filter((x) => x && /^[A-Z]{4}$/.test(x.code)); if (A.view === 'home') paint(); };
  if (Net.kind === 'claude') { Net.ready(); window.claude.use('sample').then((s) => { A.sample = s; if (A.dlg === 'own') redlg(); }).catch(() => {}); }
  document.title = t('title');
  const old = mem.game.get(null), hash = location.hash.slice(1).toUpperCase();
  if (old && old.role === 'host') { if (old.local) begin('', 1, old); else { A.mode = 'host'; A.view = 'setup'; openRoom(old); } }
  else if (old && old.role === 'guest' && A.me.n) { A.mode = 'join'; A.view = 'setup'; joinRoom(old.code); }
  else if (/^[A-Z]{4}$/.test(hash)) { A.code = hash; A.mode = 'join'; A.view = 'setup'; }
  paint();
}
