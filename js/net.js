// Connects phones to the host. Two carriers with the same behaviour:
//  - on claude.ai: the page's live room (presence)
//  - on any normal website: direct browser to browser links (PeerJS), no account needed
// Everyone keeps publishing one absolute object, so lost messages and late joiners do no harm.
(function () {
  'use strict';
  const inClaude = !!(window.claude && window.claude.use);
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const claudeNet = {
    kind: 'claude', room: null, named: null, lobbyFn: null,
    async ready() {
      if (this.room) return true;
      if (!this.asking) this.asking = window.claude.use('room').then((r) => {
        this.room = r;
        if (r) r.onPeers(({ peers }) => {
          this.games = peers.filter((p) => p.kind === 'viewer' && !p.sameTab && p.presence && p.presence.game).map((p) => p.presence.game);
          if (this.lobbyFn) this.lobbyFn(this.games);
        }, () => { this.dead = true; });
        return r;
      }).catch(() => null);
      await Promise.race([this.asking, wait(9000)]);
      for (let i = 0; i < 25 && this.room && !this.dead && !this.room.connected(); i++) await wait(200);
      return !!this.room && !this.dead && this.room.connected();
    },
    async open(code, fn) {
      if (!await this.ready()) throw new Error('offline');
      this.code = code; this.fn = fn; this.mine = {};
      await this.enter();
    },
    async enter() {
      const code = this.code, r = await this.room.join('kk-' + code.toLowerCase());
      if (this.code !== code) { r.leave(); return; }
      this.named = r;
      const again = () => { if (this.code === code) { this.named = null; setTimeout(() => this.code === code && this.enter().then(() => this.named.presence(this.mine)).catch(again), 2500); } };
      r.onPeers(({ peers }) => this.fn(peers.filter((p) => p.kind === 'viewer').map((p) => ({ id: p.peer, me: p.sameTab, data: p.presence || {} }))), again);
    },
    host(code, fn) { return this.open(code, fn); },
    join(code, fn) { return this.open(code, fn); },
    set(patch) { Object.assign(this.mine, patch); if (this.named) this.named.presence(patch).catch(() => {}); },
    announce(game) { if (this.room) this.room.presence({ game: game || null }).catch(() => {}); },
    leave() { this.code = null; this.announce(null); if (this.named) this.named.leave().catch(() => {}); this.named = null; }
  };

  const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
  const peerNet = {
    kind: 'web', peer: null, links: new Map(), mine: {}, games: [],
    async ready() { if (!window.Peer) await script('vendor/peerjs.min.js').catch(() => {}); return !!window.Peer; },
    make(id) {
      return new Promise((ok, no) => {
        const o = window.KK_PEER || {}, p = id ? new window.Peer(id, o) : new window.Peer(o);
        const t = setTimeout(() => { p.destroy(); no(new Error('offline')); }, 12000);
        p.on('open', () => { clearTimeout(t); ok(p); });
        p.on('error', (e) => { if (!p.open) { clearTimeout(t); p.destroy(); no(e); } else if (this.onError) this.onError(e); });
        p.on('disconnected', () => { if (!p.destroyed) setTimeout(() => { try { if (!p.destroyed && p.disconnected) p.reconnect(); } catch (e) { /* retried on the next drop */ } }, 1500); });
      });
    },
    tell() { if (this.fn) this.fn([...this.links.values()].map((l) => ({ id: l.c.peer, me: false, data: l.d })).concat({ id: 'me', me: true, data: this.mine })); },
    async host(code, fn) {
      if (!await this.ready()) throw new Error('offline');
      this.code = code; this.fn = fn; this.mine = {};
      // After a reload the old name can stay taken for a few seconds.
      for (let i = 0; ; i++) { try { this.peer = await this.make('kafakafaya-' + code.toLowerCase()); break; } catch (e) { if (e.type !== 'unavailable-id') throw new Error('offline'); if (i > 6) throw e; await wait(2500); } }
      this.isHost = true;
      this.peer.on('connection', (c) => {
        const l = { c, d: {}, at: Date.now() }; this.links.set(c.peer, l);
        c.on('open', () => { if (this.mine.s) c.send(this.mine); });
        c.on('data', (d) => { l.at = Date.now(); if (d && typeof d === 'object') { l.d = d; this.tell(); } });
        c.on('close', () => { this.links.delete(c.peer); this.tell(); });
        c.on('error', () => {});
      });
      this.beat = setInterval(() => { let gone = 0; for (const [k, l] of this.links) if (Date.now() - l.at > 12000) { l.c.close(); this.links.delete(k); gone = 1; } if (gone) this.tell(); }, 3000);
    },
    async join(code, fn) {
      if (!await this.ready()) throw new Error('offline');
      this.code = code; this.fn = fn; this.mine = {}; this.isHost = false;
      this.peer = await this.make().catch(() => { throw new Error('offline'); });
      await this.dial();
      this.beat = setInterval(() => {
        const l = this.links.get('host');
        // The host speaks at least once a second, so a long silence means a dead link (locked phone, change of network).
        if (l && l.c.open && Date.now() - l.at < 7000) l.c.send(this.mine);
        else if (!this.dialing) { if (l) { this.links.delete('host'); l.c.close(); } this.redial().catch(() => {}); }
      }, 2500);
    },
    async redial() {
      this.dialing = true;
      try { if (!this.peer || this.peer.destroyed || this.peer.disconnected) { const old = this.peer; this.peer = await this.make(); if (old) old.destroy(); if (!this.fn) return this.peer.destroy(); } } catch (e) { this.dialing = false; throw e; }
      return this.dial();
    },
    wake() { const l = this.links.get('host'); if (l) l.at = Math.max(l.at, Date.now() - 4000); if (this.isHost) for (const x of this.links.values()) x.at = Date.now(); },
    dial() {
      this.dialing = true;
      return new Promise((ok, no) => {
        const c = this.peer.connect('kafakafaya-' + this.code.toLowerCase(), { reliable: true });
        const end = (f, x) => { clearTimeout(t); this.dialing = false; this.onError = null; f(x); };
        const t = setTimeout(() => end(no, new Error('noroom')), 9000);
        this.onError = () => end(no, new Error('noroom'));
        c.on('open', () => { this.links.set('host', { c, d: {}, at: Date.now() }); c.send(this.mine); end(ok); });
        c.on('data', (d) => { const l = this.links.get('host'); if (l && l.c === c) { l.d = d; l.at = Date.now(); this.tell(); } });
        c.on('close', () => { const l = this.links.get('host'); if (l && l.c === c) this.links.delete('host'); });
        c.on('error', () => {});
      });
    },
    set(patch) { Object.assign(this.mine, patch); for (const l of this.links.values()) if (l.c.open) l.c.send(this.mine); },
    announce() {},
    leave() { this.fn = null; clearInterval(this.beat); this.links.clear(); if (this.peer) this.peer.destroy(); this.peer = null; }
  };
  window.Net = inClaude ? claudeNet : peerNet;
})();
