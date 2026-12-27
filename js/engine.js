// The game itself. One device (the host) runs it; everyone else only sees the state it publishes.
// No drawing and no networking here, so it can be tested on its own.
(function (root) {
  'use strict';
  const { CATS, FORMATS, resolve, draw } = root.Quiz;
  const MAX = 8, HEADS = 10;
  const GUESS_PTS = [1000, 700, 500, 350, 250, 180, 120, 80];
  const PACE = { fast: .7, normal: 1, slow: 1.5 };
  const ROUNDS = { short: 3, normal: 5, long: 8 };

  const DEFAULTS = {
    teams: 0, len: 'normal', pace: 'normal', level: 'mix', jokers: 1, final: 1, custom: 0, tv: 0,
    cats: Object.keys(CATS), forms: Object.keys(FORMATS).filter((f) => f !== 'final' && f !== 'custom')
  };

  class Engine {
    constructor({ code, host, settings, onState, local, seen, custom, now }) {
      this.now = now || (() => Date.now());
      this.onState = onState || (() => {});
      this.seen = seen || new Set();
      this.custom = custom || [];
      this.lastT = {}; this.lastA = {}; this.shoutAt = {}; this.stats = {}; this.bots = []; this.ans = {}; this.late = 0;
      this.S = {
        code, host, local: local ? 1 : 0, ph: 'lobby', key: 1, left: 0, dur: 0, pa: 0,
        set: Object.assign({}, DEFAULTS, settings), pl: [], ri: -1, rn: 0, f: '', cat: '', qi: 0, qn: 0, qt: 0,
        q: null, an: [], fx: [], sh: []
      };
    }

    static load(saved, opts) {
      const e = new Engine(Object.assign({ code: saved.S.code, host: saved.S.host }, opts));
      Object.assign(e, { S: saved.S, stats: saved.stats, plan: saved.plan, ans: saved.ans || {}, bets: saved.bets || {}, held: saved.held });
      e.shoutN = saved.S.sh.reduce((n, x) => Math.max(n, x.n), 0);
      e.end = e.now() + (saved.S.left || 0);
      return e;
    }
    save() { this.stamp(); return { S: this.S, stats: this.stats, plan: this.plan, ans: this.ans, bets: this.bets, held: this.held }; }

    // ---- publishing ----
    stamp() { const S = this.S; if (!S.pa) S.left = S.dur ? Math.max(0, Math.round(this.end - this.now())) : 0; }
    push() { this.stamp(); this.pushed = this.now(); this.onState(this.S); }
    phase(ph, seconds) {
      const S = this.S;
      S.ph = ph; S.key++; S.dur = Math.round(seconds * 1000); S.pa = 0; this.end = this.now() + S.dur; this.late = 0; this.early = 0;
      this.push();
    }

    // ---- people ----
    find(u) { return this.S.pl.find((p) => p.u === u); }
    live() { return this.S.pl.filter((p) => p.on); }
    freeHead(want) {
      const used = new Set(this.S.pl.map((p) => p.a));
      if (want != null && want >= 0 && want < HEADS && !used.has(want)) return want;
      for (let i = 0; i < HEADS; i++) if (!used.has(i)) return i;
      return 0;
    }
    smallTeam() {
      const n = this.S.set.teams; if (!n) return 0;
      const c = Array(n).fill(0); this.S.pl.forEach((p) => { if (p.t < n) c[p.t]++; });
      return c.indexOf(Math.min(...c));
    }
    add(u, name, head, bot) {
      if (this.S.pl.length >= MAX) return null;
      const p = { u, n: String(name || '').slice(0, 14), a: this.freeHead(head), t: this.smallTeam(), s: 0, st: 0, j: '', on: 1 };
      if (bot) p.b = 1;
      this.S.pl.push(p);
      return p;
    }
    drop(u) { this.S.pl = this.S.pl.filter((p) => p.u !== u); this.S.an = this.S.an.filter((x) => x !== u); }

    // What one phone says about itself. P is a whole, repeatable statement, never a delta.
    receive(u, P) {
      const S = this.S; if (!P || !u || (this.kicked && this.kicked[u])) return;
      let p = this.find(u), dirty = false;
      if (!p) {
        if (u === S.host && S.set.tv) return;
        if (P.watch) return;
        p = this.add(u, P.n, P.a); if (!p) return;
        this.lastT[u] = P.t; this.lastA[u] = P.a; dirty = true;
      }
      if (!p.on) { p.on = 1; dirty = true; }
      const name = String(P.n || '').slice(0, 14);
      if (name && name !== p.n) { p.n = name; dirty = true; }
      if (S.ph === 'lobby' || S.ph === 'end') {
        if (P.t != null && P.t !== this.lastT[u] && P.t < S.set.teams) { p.t = P.t; dirty = true; }
        if (P.a != null && P.a !== this.lastA[u]) { const h = p.a; p.a = -1; p.a = this.freeHead(P.a) === P.a ? P.a : h; dirty = true; }
      }
      this.lastT[u] = P.t; this.lastA[u] = P.a;
      const j = P.jk;
      if (j && j.k === S.key && S.ph === 'q' && !S.fi && S.set.jokers && 'hdi'.includes(j.j) && !p.j.includes(j.j) && !S.fx.some((f) => f.u === u)) {
        p.j += j.j; S.fx.push({ u, j: j.j }); this.stat(u).jk++; dirty = true;
      }
      if (P.k === S.key && P.v != null && !this.ans[u]) { this.take(u, P.v, P.ms); dirty = true; }
      // The first statement only sets the mark, so a reload does not repeat an old shout.
      const n = P.sh ? P.sh.n : 0;
      if (this.shoutAt[u] !== undefined && n && n !== this.shoutAt[u] && P.sh.i >= 0 && P.sh.i < 8) {
        this.shoutN = (this.shoutN || 0) + 1; S.sh = S.sh.concat({ u, i: P.sh.i, n: this.shoutN }).slice(-4); dirty = true;
      }
      this.shoutAt[u] = n;
      if (dirty) this.push();
    }
    online(uids) {
      let dirty = false;
      for (const p of this.S.pl) {
        if (p.b || p.u === this.S.host) continue;
        const on = uids.has(p.u) ? 1 : 0;
        if (!on && this.S.ph === 'lobby') { this.drop(p.u); dirty = true; } else if (on !== p.on) { p.on = on; dirty = true; }
      }
      if (dirty) this.push();
    }
    stat(u) { return this.stats[u] || (this.stats[u] = { c: 0, a: 0, fast: 0, bs: 0, g: 0, bet: 0, jk: 0 }); }

    // ---- host buttons ----
    act(name, arg) {
      const S = this.S, lobby = S.ph === 'lobby';
      if (name === 'set' && lobby) {
        Object.assign(S.set, arg);
        if ('teams' in arg) this.deal();
        if ('tv' in arg && arg.tv) this.drop(S.host);
      } else if (name === 'bot' && lobby) { this.add('b' + S.key + '-' + Math.floor(Math.random() * 1e6), '', null, 1); }
      else if (name === 'kick') { this.kicked = this.kicked || {}; this.kicked[arg] = 1; this.drop(arg); }
      else if (name === 'deal' && lobby) this.deal(true);
      else if (name === 'team' && lobby) { const p = this.find(arg); if (p) p.t = (p.t + 1) % Math.max(1, S.set.teams); }
      else if (name === 'start' && (lobby || S.ph === 'end')) return this.start();
      else if (name === 'lobby') { S.pl.forEach((p) => { p.s = 0; p.st = 0; p.j = ''; }); S.pl = S.pl.filter((p) => p.on); S.q = null; S.rv = null; S.aw = null; return this.phase('lobby', 0); }
      else if (name === 'pause') { if (!S.dur || S.ph === 'end') return; if (S.pa) { S.pa = 0; this.end = this.now() + S.left; } else { this.stamp(); S.pa = 1; } }
      else if (name === 'skip') { if (S.pa) { S.pa = 0; } this.end = this.now(); this.late = 0; return this.next(); }
      else if (name === 'finish') return this.finish();
      this.push();
    }
    deal(random) {
      const S = this.S, n = S.set.teams, l = random ? root.Quiz.shuffle(S.pl, Math.random) : S.pl;
      l.forEach((p, i) => { p.t = n ? i % n : 0; });
    }

    // ---- the running order ----
    start() {
      const S = this.S, set = S.set; if (!S.pl.length) return;
      S.pl.forEach((p) => { p.s = 0; p.ps = 0; p.st = 0; p.j = ''; });
      this.stats = {}; S.aw = null; S.rv = null; S.qi = 0; S.qn = 0; S.ri = -1;
      const forms = set.forms.filter((f) => FORMATS[f] && (!S.local || FORMATS[f].local));
      this.used = new Set();
      // Only formats with enough questions in the chosen categories; classic fills every gap.
      const left = {}; forms.forEach((f) => { left[f] = root.Quiz.supply(f, set.cats); });
      let special = root.Quiz.shuffle(forms.filter((f) => f !== 'classic' && left[f] > 0), Math.random);
      const classic = forms.includes('classic'), plan = [];
      for (let i = 0; i < ROUNDS[set.len]; i++) {
        if (!special.length || (classic && i % 2 === 0)) { plan.push('classic'); continue; }
        const f = special.shift(); plan.push(f); if (--left[f] > 0) special.push(f);
      }
      if (set.custom && this.custom.length) { plan.splice(1, 1, 'custom'); this.pack = root.Quiz.shuffle(this.custom, Math.random); }
      if (set.final) plan.push('final');
      this.plan = plan; S.rn = plan.length;
      S.qt = plan.reduce((n, f) => n + this.many(f), 0);
      this.round();
    }
    many(f) { return f === 'custom' ? Math.min(6, this.custom.length) : FORMATS[f].n; }
    round() {
      const S = this.S; S.ri++; S.qi = 0; S.q = null; S.rv = null; S.an = []; S.fx = [];
      if (S.ri >= this.plan.length) return this.finish();
      S.pl.forEach((p) => { p.ps = p.s; });
      S.f = this.plan[S.ri]; S.cat = ''; S.vo = null; S.fi = S.f === 'final' ? 1 : 0;
      if (S.f === 'final' && !S.local) {
        const id = draw('final', this.opt()); this.held = id; S.cat = id.split(':')[1]; this.bets = {}; this.ans = {};
        this.phase('bet', 16); return this.botsPlay('bet');
      }
      if (S.f === 'classic' && S.set.cats.length > 2) {
        S.vo = root.Quiz.shuffle(S.set.cats, Math.random).slice(0, 3); this.ans = {};
        if (S.local) S.by = root.Quiz.shuffle(S.pl, Math.random).sort((a, b) => a.s - b.s)[0].u;
        this.phase('vote', S.local ? 25 : 11); return this.botsPlay('vote');
      }
      if (S.f === 'classic') S.cat = S.set.cats[Math.floor(Math.random() * S.set.cats.length)];
      this.phase('intro', 3.5);
    }
    opt() { const S = this.S; return { cat: S.f === 'classic' ? S.cat : '', cats: S.set.cats, level: S.set.level, seen: this.seen, used: this.used, rand: Math.random }; }
    ask() {
      const S = this.S, f = S.f; S.qi++; S.qn++; S.rv = null; S.an = []; S.fx = []; S.cq = null; this.ans = {};
      let id;
      if (f === 'custom') { const c = this.pack[(S.qi - 1) % this.pack.length]; S.cq = c; id = 'x:' + S.qi; }
      else if (f === 'final' && this.held) { id = this.held; this.held = null; }
      else id = draw(f, this.opt());
      S.q = { id, sd: 1 + Math.floor(Math.random() * 1e9) };
      this.Q = resolve(id, 'tr', S.cq); S.bz = null; S.out = [];
      this.phase('q', Math.round(FORMATS[f].dur * PACE[S.set.pace] * (S.local ? 1.4 : 1)));
      this.botsPlay('q');
    }
    question() { return this.Q || (this.Q = resolve(this.S.q.id, 'tr', this.S.cq)); }

    take(u, v, ms) {
      const S = this.S, t = Math.max(0, Math.min(S.dur, +ms || 0));
      if (S.ph === 'q' && !S.local) { this.ans[u] = { v, ms: t }; if (!S.an.includes(u)) S.an.push(u); if (S.set.teams) { S.tp = S.tp && S.tp.k === S.key ? S.tp : { k: S.key, p: {} }; S.tp.p[u] = v; } }
      else if (S.ph === 'vote' && S.vo && S.vo.includes(v) && !S.local) { this.ans[u] = { v }; S.an.push(u); S.vt = S.vt && S.vt.k === S.key ? S.vt : { k: S.key, p: {} }; S.vt.p[u] = v; }
      else if (S.ph === 'bet' && [0, 25, 50, 100].includes(v)) { this.ans[u] = { v }; this.bets[u] = v; S.an.push(u); }
      else return;
      if (this.live().every((p) => this.ans[p.u])) this.early = this.now() + 400;
    }

    // ---- one device: buzzers ----
    buzz(u) {
      const S = this.S; if (S.ph !== 'q' || !S.local || S.bz || S.pa) return;
      const p = this.find(u); if (!p || S.out.includes(u)) return;
      this.stamp(); S.bz = { u, rest: S.left }; this.at = S.dur - S.left; this.end = this.now() + 8000; this.push();
    }
    reply(v) {
      const S = this.S; if (!S.bz) return;
      const Q = this.question(), p = this.find(S.bz.u), ok = v === (Q.kind === 'tf' ? Q.right : 0), st = this.stat(p.u);
      st.a++;
      if (ok) {
        const frac = 1 - this.at / S.dur, pts = Math.round((400 + 400 * frac) * (1 + (Q.diff - 1) * .15) * (S.fi ? 2 : 1));
        p.s += pts; p.st++; st.c++; st.bs = Math.max(st.bs, p.st); if (!st.fast || this.at < st.fast) st.fast = this.at;
        S.rv = { u: p.u, ok: 1, v, pts }; return this.reveal(true);
      }
      const pts = -Math.min(p.s, S.fi ? 400 : 200); p.s += pts; p.st = 0; S.last = { u: p.u, v, pts, k: S.key };
      const gone = S.set.teams ? S.pl.filter((x) => x.t === p.t).map((x) => x.u) : [p.u];
      S.out = S.out.concat(gone);
      if (S.out.length >= S.pl.length || Q.kind === 'tf') { S.rv = { u: p.u, ok: 0, v, pts }; return this.reveal(true); }
      const rest = Math.max(4000, S.bz.rest); S.bz = null; this.end = this.now() + rest; this.push();
    }
    choose(cat) { const S = this.S; if (S.ph === 'vote' && S.local && S.vo.includes(cat)) { S.cat = cat; this.phase('intro', 3); } }

    // ---- scoring ----
    reveal(done) {
      const S = this.S, Q = this.question();
      if (!S.local) S.rv = { a: this.score(Q) }; else if (!done) S.rv = { u: '', ok: 0 };
      S.bz = null;
      this.phase('reveal', (Q.fact ? 5.5 : 4) * { fast: .75, normal: 1, slow: 1.5 }[S.set.pace]);
    }
    score(Q) {
      const S = this.S, out = {}, dm = 1 + (Q.diff - 1) * .15;
      const got = S.pl.filter((p) => this.ans[p.u]);
      let rank = null;
      if (Q.kind === 'guess') {
        const d = got.map((p) => Math.abs(+this.ans[p.u].v - Q.value)).sort((a, b) => a - b);
        rank = (v) => d.indexOf(Math.abs(+v - Q.value));
      }
      for (const p of S.pl) {
        const A = this.ans[p.u], st = this.stat(p.u); let pts = 0, ok = 0;
        if (A) {
          const frac = S.dur ? 1 - A.ms / S.dur : 0; st.a++;
          if (Q.kind === 'guess') {
            const r = rank(A.v), err = Math.abs(+A.v - Q.value) / (Q.hi - Q.lo);
            pts = err > .5 ? 0 : GUESS_PTS[r] || 50; if (+A.v === Q.value) pts += 300;
            ok = got.length > 1 ? (r === 0 ? 1 : 0) : (err < .06 ? 1 : 0); if (got.length === 1) pts = Math.round(1000 * Math.max(0, 1 - err * 4));
            if (r === 0 && got.length > 1) st.g++;
          } else if (Q.kind === 'order') {
            const good = [0, 1, 2, 3].filter((i) => String(A.v)[i] === String(i)).length; ok = good === 4 ? 1 : 0;
            pts = good * 150 + (ok ? Math.round(400 * frac) : 0);
          } else if (Q.kind === 'word') { ok = A.v === 1 ? 1 : 0; pts = ok ? 400 + 600 * frac : 0; }
          else if (Q.kind === 'who') { ok = A.v === 0 ? 1 : 0; pts = ok ? 250 + 950 * frac : 0; }
          else if (Q.kind === 'tf') { ok = A.v === Q.right ? 1 : 0; pts = ok ? 300 + 300 * frac : 0; }
          else { ok = A.v === 0 ? 1 : 0; pts = ok ? (500 + 500 * frac) * dm : 0; }
          if (ok) { st.c++; if (Q.kind !== 'guess' && (!st.fast || A.ms < st.fast)) st.fast = A.ms; }
        }
        if (ok) { p.st++; st.bs = Math.max(st.bs, p.st); } else if (Q.kind !== 'guess') p.st = 0;
        if (S.fi) {
          const stake = Math.round(p.s * (this.bets[p.u] || 0) / 100); pts = ok ? stake : -stake; st.bet = pts;
        } else {
          if (ok && p.st > 1) pts += Math.min(p.st - 1, 4) * 50;
          if (S.fx.some((f) => f.u === p.u && f.j === 'd')) pts *= 2;
        }
        pts = Math.round(pts); p.s += pts;
        out[p.u] = [A ? A.v : null, pts, ok];
      }
      return out;
    }
    finish() {
      const S = this.S, aw = [], used = new Set(), list = S.pl.map((p) => Object.assign({ u: p.u }, this.stat(p.u)));
      const best = (k, val, min, low) => {
        const l = list.filter((x) => val(x) > min).sort((a, b) => low ? val(a) - val(b) : val(b) - val(a));
        const w = l.find((x) => !used.has(x.u)) || l[0]; if (w) { used.add(w.u); aw.push([k, w.u, val(w)]); }
      };
      best('fast', (x) => x.fast, 0, true);
      best('streak', (x) => x.bs, 2);
      best('sharp', (x) => x.a > 2 ? Math.round(100 * x.c / x.a) : 0, 39);
      best('guess', (x) => x.g, 0);
      best('bet', (x) => x.bet, 0);
      best('joker', (x) => x.jk, 1);
      S.aw = aw.slice(0, 5); S.q = null; S.rv = null; S.vo = null;
      this.phase('end', 0);
    }

    // ---- computer players ----
    botsPlay(what) {
      const S = this.S, n = this.now(); this.bots = [];
      if (S.local) return;
      for (const p of S.pl.filter((x) => x.b)) {
        let v, at;
        if (what === 'vote') { v = S.vo[Math.floor(Math.random() * 3)]; at = 1200 + Math.random() * 4000; }
        else if (what === 'bet') { v = [0, 25, 50, 50, 100][Math.floor(Math.random() * 5)]; at = 1500 + Math.random() * 5000; }
        else {
          const Q = this.Q, skill = .42 + .04 * p.a, hit = Math.random() < skill;
          at = S.dur * (.22 + Math.random() * .5);
          if (Q.kind === 'tf') v = hit ? Q.right : 1 - Q.right;
          else if (Q.kind === 'guess') { const w = Q.hi - Q.lo, x = Q.value + (Math.random() + Math.random() - 1) * w * .35; v = Math.max(Q.lo, Math.min(Q.hi, Q.lo + Math.round((x - Q.lo) / Q.step) * Q.step)); }
          else if (Q.kind === 'order') v = hit ? '0123' : root.Quiz.shuffle(['0', '1', '2', '3'], Math.random).join('');
          else if (Q.kind === 'word') { if (!hit) continue; v = 1; at = S.dur * (.35 + Math.random() * .5); }
          else v = hit ? 0 : 1 + Math.floor(Math.random() * 3);
        }
        this.bots.push({ u: p.u, v, at: n + at, ms: at });
      }
    }

    // ---- the clock: call a few times a second ----
    tick() {
      const S = this.S, n = this.now();
      if (S.pa) { if (n - (this.pushed || 0) > 1000) this.push(); return; }
      if (this.bots.length) {
        const due = this.bots.filter((b) => b.at <= n);
        if (due.length) { this.bots = this.bots.filter((b) => b.at > n); due.forEach((b) => { if (!this.ans[b.u]) this.take(b.u, b.v, b.ms); }); this.push(); }
      }
      if (S.dur && this.early && n >= this.early) { this.early = 0; return this.next(); }
      if (S.dur && n >= this.end) {
        // Answers sent in the last moment may still be on their way.
        if (S.ph === 'q' && !S.local) { if (!this.late) this.late = n + 900; if (n < this.late) return; }
        return this.next();
      }
      if (n - (this.pushed || 0) > 1000) this.push();
    }
    next() {
      const S = this.S; this.early = 0;
      if (S.ph === 'vote') {
        const c = {}; S.vo.forEach((x) => { c[x] = 0; }); Object.values(this.ans).forEach((a) => { c[a.v]++; });
        const top = Math.max(...Object.values(c)), l = S.vo.filter((x) => c[x] === top);
        S.cat = l[Math.floor(Math.random() * l.length)]; return this.phase('intro', 3);
      }
      if (S.ph === 'bet' || S.ph === 'intro') return this.ask();
      if (S.ph === 'q') { if (S.local && S.bz) return this.reply(-1); return this.reveal(); }
      if (S.ph === 'reveal') {
        if (S.f === 'final') return this.finish();
        if (S.qi < this.many(S.f)) return this.ask();
        return this.phase('board', 5);
      }
      if (S.ph === 'board') return this.round();
    }
  }

  // Team score is the average of its members, so uneven teams stay fair.
  function teams(S, field) {
    const out = [];
    for (let t = 0; t < S.set.teams; t++) {
      const m = S.pl.filter((p) => p.t === t); if (!m.length) continue;
      out.push({ t, m, s: Math.round(m.reduce((n, p) => n + (p[field || 's'] || 0), 0) / m.length) });
    }
    return out.sort((a, b) => b.s - a.s);
  }
  root.Game = { Engine, DEFAULTS, MAX, HEADS, teams };
})(typeof window === 'undefined' ? globalThis : window);
