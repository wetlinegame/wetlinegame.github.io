// Online rooms over WebRTC. One player hosts and relays; the others connect to the host. A public PeerJS server only
// introduces the players to each other, so there is no game server to run.
const PREFIX = 'wetline-v4-', LETTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ', MAX = 6, WAIT = 12000;
const HOST_ONLY = new Set(['list', 'map', 'start']);
const fail = why => Object.assign(new Error(why), { why });

let lib; const load = () => lib ??= new Promise((ok, no) => { const s = document.createElement('script'); s.src = new URL('./vendor/peerjs.min.js', import.meta.url); s.onload = () => ok(window.Peer); s.onerror = () => { lib = null; no(fail('service')); }; document.head.append(s); });
const clean = (t, n) => String(t ?? '').replace(/[^\p{L}\p{N} ._-]/gu, '').trim().slice(0, n);

export class Net {
  // on: { msg(from, type, data), list(players), end(why), room() -> data a newcomer needs }
  constructor(on) { this.on = on; this.reset(); }
  reset() { this.peer = null; this.code = null; this.host = false; this.id = 0; this.players = []; this.conns = new Map(); clearInterval(this.beat); }
  get active() { return !!this.code; }

  async open(id) { // registers with the introduction server
    const Peer = await load(), peer = new Peer(id, { debug: 0, ...window.WETLINE_PEER });
    return new Promise((ok, no) => { const t = setTimeout(() => { peer.destroy(); no(fail('service')); }, WAIT); peer.on('open', () => { clearTimeout(t); ok(peer); }); peer.on('error', e => { clearTimeout(t); if (peer !== this.peer) peer.destroy(); no(fail(e.type === 'unavailable-id' ? 'taken' : 'service')); }); });
  }
  start(peer, code, me) {
    this.peer = peer; this.code = code; this.me = me; peer.on('disconnected', () => { if (this.peer === peer && !peer.destroyed) setTimeout(() => { if (this.peer === peer && peer.disconnected) peer.reconnect(); }, 2000); });
    this.beat = setInterval(() => { this.send('ping'); const now = Date.now(); for (const c of [...this.conns.values()]) if (now - c.seen > 20000) c.close(); }, 3000);
  }

  async create(me, code = Array.from(crypto.getRandomValues(new Uint8Array(5)), v => LETTERS[v % LETTERS.length]).join('')) {
    this.leave(); const peer = await this.open(PREFIX + code); this.start(peer, code, me); this.host = true; this.players = [{ id: 0, ...me }]; let next = 1;
    peer.on('connection', c => {
      let id = 0; c.seen = Date.now();
      c.on('data', m => {
        c.seen = Date.now(); if (!Array.isArray(m) || typeof m[0] !== 'string') return; const [type, , data, to] = m;
        if (!id) { // first message introduces the newcomer
          if (type !== 'hello') return; if (this.players.length >= MAX) { c.send(['full']); setTimeout(() => c.close(), 800); return; }
          id = next++; this.conns.set(id, c); this.players.push({ id, name: clean(data?.name, 20) || 'Driver', paint: clean(data?.paint, 20) }); c.send(['welcome', 0, { id }]); this.share(); c.send(['map', 0, this.on.room()]); return;
        }
        if (HOST_ONLY.has(type) || type === 'ping') return;
        if (to !== undefined && to !== null && to !== 0) { this.conns.get(to)?.send([type, id, data]); return; }
        for (const [k, o] of this.conns) if (k !== id && to !== 0) this.push(o, [type, id, data]); this.on.msg(id, type, data);
      });
      const gone = () => { if (!id || !this.conns.delete(id)) return; this.players = this.players.filter(p => p.id !== id); this.share(); }; c.on('close', gone); c.on('error', gone);
    });
    this.on.list(this.players); return code;
  }
  share() { this.send('list', this.players); this.on.list(this.players); }

  async join(me, code) {
    this.leave(); code = clean(code, 24).toUpperCase(); const peer = await this.open();
    return new Promise((ok, no) => {
      const c = peer.connect(PREFIX + code, { serialization: 'json', reliable: true }); let done = false;
      const bad = why => { if (done) return; done = true; clearTimeout(t); peer.destroy(); no(fail(why)); }, t = setTimeout(() => bad('nobody'), WAIT);
      peer.on('error', e => bad(e.type === 'peer-unavailable' ? 'nobody' : 'service'));
      c.on('open', () => c.send(['hello', 0, me])); c.on('error', () => bad('nobody'));
      c.on('data', m => {
        if (!Array.isArray(m)) return; const [type, from, data] = m; c.seen = Date.now(); if (type === 'full') return bad('full');
        if (type === 'welcome' && !done) { done = true; clearTimeout(t); this.start(peer, code, me); this.id = data.id; this.conns.set(0, c); ok(code); return; }
        if (!done || (HOST_ONLY.has(type) && from !== 0)) return; if (type === 'list') { if (Array.isArray(data)) this.on.list(this.players = data.slice(0, MAX).map(p => ({ id: +p.id, name: clean(p.name, 20), paint: clean(p.paint, 20) }))); } else if (type !== 'ping') this.on.msg(from, type, data);
      });
      c.on('close', () => { if (this.conns.get(0) === c) { this.leave(); this.on.end('host'); } else bad('nobody'); });
    });
  }
  // Public rooms have fixed codes: join the first with space, or open it if nobody is there.
  async quick(me) {
    for (let n = 1, tries = 0; n < 9 && tries < 14; tries++) {
      const code = 'PUBLIC' + n; try { return await this.join(me, code); } catch (e) { if (e.why === 'service') throw e; if (e.why === 'full') { n++; continue; } }
      try { return await this.create(me, code); } catch (e) { if (e.why !== 'taken') throw e; if (tries % 2) n++; } // someone opened it a moment before us, or it is stale: try again, then move on
    }
    throw fail('nobody');
  }
  // shortcut: ordered delivery, so a lost packet delays the next ones a little; use a second unordered channel if lag on poor links becomes a complaint
  push(c, m) { if (c.open && (m[0] !== 's' || (c.dataChannel?.bufferedAmount ?? 0) < 20000)) c.send(m); }
  send(type, data, to) { const m = [type, this.id, data]; if (this.host) { for (const [k, c] of this.conns) if (to === undefined || k === to) this.push(c, m); } else { const c = this.conns.get(0); if (c) this.push(c, [...m, to]); } }
  leave() { const p = this.peer; this.reset(); p?.destroy(); }
}
