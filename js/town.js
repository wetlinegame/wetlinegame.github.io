// Life in the Open city: traffic, people on the pavements, and the police. Simulation only, nothing is drawn here.
import { PITCH, STREETS, clamp, wrapAngle, shunt } from './physics.js';
export const KINDS = { super: { perf: 1 }, sedan: { perf: .72, name: 'car' }, taxi: { perf: .74, name: 'taxi' }, suv: { perf: .68, name: 'SUV' }, van: { perf: .58, name: 'van' }, police: { perf: .9, name: 'police car' } };
const COLORS = [0xb8bcc0, 0x1b1d20, 0x7a1016, 0x1c3f73, 0xe8e6e0, 0x3c4a3f, 0x6d6f73, 0x8a5a1c, 0x20555e], CLOTHES = [0x2b3a55, 0x7d2430, 0xd8d2c4, 0x2f4a38, 0x1d1f23, 0xb98a2f, 0x55607a, 0x8c4a6a], SKIN = [0xe0ac86, 0xc68a5e, 0x8d5a3a, 0x5c3a26, 0xf0c5a4], HAIR = [0x15110f, 0x2e1d12, 0x5a3a1e, 0xa9854c, 0x77736e];
const DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]], LANE = 7.2, pick = a => a[Math.random() * a.length | 0], dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const corner = n => Math.floor(n / 2) * PITCH + (n & 1 ? 15 : -15), LO = -2 * STREETS, HI = 2 * STREETS + 1; // street corners people walk between: even to odd crosses a street, odd to even follows a pavement
export const CYCLE = 32, green = (alongZ, t) => { t %= CYCLE; return alongZ ? t < 14 : t >= 16 && t < 30; };

export class Town {
  constructor(T, { cars = 30, people = 36, body = () => null } = {}) { this.T = T; this.F = T.free; this.want = cars; this.crowd = people; this.body = body; this.t = 0; this.clear(); }
  clear() { this.cars = []; this.people = []; this.events = []; this.heat = 0; this.unseen = 0; this.arrest = 0; this.call = 0; this.last = null; }
  get stars() { return Math.floor(this.heat); }
  crime(n, first = 0) { this.heat = Math.min(5, Math.max(this.heat + n, first)); this.unseen = 0; }
  reset(focus) { this.clear(); for (let k = 0; k < this.want; k++) this.cars.push(this.newCar(focus, 22)); for (let k = 0; k < this.crowd; k++) this.people.push(this.newPerson(focus, 8)); }

  // ---------- arriving out of sight ----------
  hidden(p, f, near) { const d = dist(p, f); return d > near && d < 185 && (near < 60 || d > 150 || (Math.abs(p.x - f.x) > 24 && Math.abs(p.z - f.z) > 24)); }
  newCar(f, near = 75, kind) {
    let c; for (let n = 0; n < 60; n++) {
      const d = Math.random() * 4 | 0, [dx, dz] = DIRS[d], e = STREETS, i = clamp(Math.round(f.x / PITCH + (Math.random() - .5) * 3.4), dx > 0 ? 1 - e : -e, dx < 0 ? e - 1 : e), j = clamp(Math.round(f.z / PITCH + (Math.random() - .5) * 3.4), dz > 0 ? 1 - e : -e, dz < 0 ? e - 1 : e), back = 28 + Math.random() * 70;
      c = { x: i * PITCH - dx * back - dz * LANE, z: j * PITCH - dz * back + dx * LANE, d, i, j }; if (this.hidden(c, f, near) && this.cars.every(o => dist(o, c) > 11) && this.F.height(c.x, c.z) === 0) break;
    }
    kind ??= pick(['sedan', 'sedan', 'sedan', 'taxi', 'taxi', 'suv', 'suv', 'van']); const color = kind === 'taxi' ? 0xe0a010 : kind === 'police' ? 0xe9ebee : pick(COLORS), cruise = 10 + Math.random() * 4;
    return this.carState({ ...c, kind, color, cruise, v: cruise * .7, yaw: Math.atan2(...DIRS[c.d]), driver: true, chase: kind === 'police' });
  }
  carState(c) { return { y: 0, off: LANE, kx: 0, kz: 0, kw: 0, daze: 0, hurt: 0, ghost: 0, stuck: 0, pass: 0, honk: 0, steer: 0, braking: false, acc: 0, age: 0, body: this.body(c.kind, c.color), ...c }; }
  newPerson(f, near = 45) {
    let p; for (let n = 0; n < 60; n++) { const a = clamp(Math.round(f.x / 60 + (Math.random() - .5) * 5), LO, HI), b = clamp(Math.round(f.z / 60 + (Math.random() - .5) * 5), LO, HI), k = Math.random(), alongX = Math.random() < .5, a2 = a & 1 ? a + 1 : a - 1, b2 = b & 1 ? b + 1 : b - 1; if (alongX ? a2 < LO || a2 > HI : b2 < LO || b2 > HI) continue; p = { x: corner(a) + (alongX ? (corner(a2) - corner(a)) * k : 0), z: corner(b) + (alongX ? 0 : (corner(b2) - corner(b)) * k), a: alongX ? a2 : a, b: alongX ? b : b2 }; if (this.hidden(p, f, near) && !this.F.hit(p.x, p.z, .4)) break; }
    return this.look({ ...p });
  }
  look(p) { return { y: 0, yaw: Math.random() * 6, v: 0, pace: 1.2 + Math.random() * .5, ox: (Math.random() - .5) * 1.8, oz: (Math.random() - .5) * 1.8, hp: 2, mode: 'walk', t: 0, phase: Math.random() * 6, k: 0, size: .93 + Math.random() * .12, long: Math.random() < .45, shirt: pick(CLOTHES), legs: pick([0x1c2230, 0x2a2a2c, 0x4a4032, 0x33425c]), skin: pick(SKIN), hair: pick(HAIR), from: -1, ...p }; }

  // ---------- one step. who: {x, z, v, foot} is the player, on foot or driving; solid: other things traffic must stop for ----------
  step(dt, who, solid = [], live = true) {
    this.t += dt; this.who = who; const F = this.F;
    for (const c of this.cars) this.stepCar(c, dt, who, solid);
    for (let a = 0; a < this.cars.length; a++) for (let b = a + 1; b < this.cars.length; b++) { // cars never overlap for long
      const p = this.cars[a], q = this.cars[b], dx = p.x - q.x, dz = p.z - q.z, d = Math.hypot(dx, dz); if (d > 2.7 || d < .01) continue; const k = (2.7 - d) / d * .5; p.x += dx * k; p.z += dz * k; q.x -= dx * k; q.z -= dz * k;
      const v = ((q.kx - p.kx) * dx + (q.kz - p.kz) * dz) / d; if (v > 2) { const j = v * .55 / d; p.kx += dx * j; p.kz += dz * j; q.kx -= dx * j; q.kz -= dz * j; p.daze = Math.max(p.daze, .8); this.events.push({ type: 'crash', a: p, b: q, x: (p.x + q.x) / 2, z: (p.z + q.z) / 2, v }); } } // a car knocked into another passes it on
    for (const p of this.people) this.stepPerson(p, dt, who);
    if (live) this.police(dt, who);
    this.cars = this.cars.filter(c => c.keep || !(dist(c, who) > 200 || (!c.driver && dist(c, who) > 150) || (c.driver && c.stuck > 25 && dist(c, who) > 60)));
    this.people = this.people.filter(p => !(dist(p, who) > 170 || (p.mode === 'down' && p.t > 12 && dist(p, who) > 35) || p.t > 40));
    const civil = this.cars.filter(c => c.driver && !c.chase).length; if (civil < this.want) this.cars.push(this.newCar(who)); if (this.people.length < this.crowd) this.people.push(this.newPerson(who));
  }
  stepCar(c, dt, who, solid) {
    const F = this.F; c.age += dt; c.ghost = Math.max(0, c.ghost - dt);
    const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw); let want = 0, aim = c.yaw;
    if (c.daze > 0) { c.daze -= dt; if (c.daze <= 0 && c.driver) this.rejoin(c); } // just been hit: stands on the brakes for a moment
    else if (c.driver) ({ want, aim } = (c.chase && this.hunt(c, who)) || this.lane(c, dt, who, solid));
    const v0 = c.v; c.v += clamp(want - c.v, -(c.chase ? 20 : 11) * dt, (c.chase ? 11 : 4.5) * dt); c.acc = (c.v - v0) / dt; c.braking = c.acc < -1.5 || (c.driver && c.v < .3);
    const rate = clamp(wrapAngle(aim - c.yaw) * 2.6, -1, 1) * Math.min(Math.abs(c.v) / 4.6, c.chase ? 2 : 1.5); c.yaw += rate * dt; c.steer = clamp(-rate * 5 / Math.max(c.v, 4), -1, 1);
    c.x += (fx * c.v + c.kx) * dt; c.z += (fz * c.v + c.kz) * dt; c.yaw += c.kw * dt; const slow = Math.exp(-dt * 1.9); c.kx *= slow; c.kz *= slow; c.kw *= Math.exp(-dt * 2.6);
    for (const o of [1.25, -1.25]) { const h = F.hit(c.x + Math.sin(c.yaw) * o, c.z + Math.cos(c.yaw) * o, 1); if (h) { c.x += h.nx * h.depth; c.z += h.nz * h.depth; const vn = c.kx * h.nx + c.kz * h.nz; if (vn < 0) { c.kx -= h.nx * vn * 1.3; c.kz -= h.nz * vn * 1.3; } if (o > 0) c.v *= Math.exp(-dt * 4); } }
    c.y = F.height(c.x, c.z);
    for (const p of this.people) if (c.v > 5 && !p.cop) this.knock(c, p, c.v, false);
  }
  // keeps to the right-hand lane, obeys the lights, stops for whatever is ahead, and turns at crossings
  lane(c, dt, who, solid) {
    let [dx, dz] = DIRS[c.d], rem = (c.i * PITCH - c.x) * dx + (c.j * PITCH - c.z) * dz; if (c.nd === undefined) c.nd = this.choose(c);
    let [nx, nz] = DIRS[c.nd]; const turn = c.nd !== c.d; let want = c.chase ? 24 : c.cruise;
    if (turn && rem < (c.chase ? 45 : 30)) want = Math.min(want, 6.5);
    if (!c.chase && rem > 20 && !green(dz !== 0, this.t)) want = Math.min(want, Math.sqrt(10 * Math.max(0, rem - 22)));
    if ((turn ? rem + (nx * dz - nz * dx) * c.off < 7 : rem < 0)) { c.d = c.nd; c.i += nx; c.j += nz; c.nd = undefined; [dx, dz] = [nx, nz]; }
    const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), look = 7 + c.v * 1.3; let blocker = null; c.pass = Math.max(0, c.pass - dt);
    const see = (o, half, len, kind) => { const ax = o.x - c.x, az = o.z - c.z, along = ax * fx + az * fz; if (along < .5 || along > look + len || Math.abs(ax * -fz + az * fx) > half) return; const w = Math.sqrt(12 * Math.max(0, along - len)); if (w < want) { want = w; blocker = kind; } };
    if (!(c.pass > 2)) for (const o of this.cars) if (o !== c) see(o, 1.9, 5.6, 'car'); for (const p of this.people) if (p.mode !== 'down') see(p, 1.6, 3.6, 'person'); for (const o of solid) see(o, 1.9, 5.8, 'player'); if (who.foot) see(who, 1.6, 3.8, 'player');
    c.stuck = blocker && c.v < .6 ? c.stuck + dt : Math.max(0, c.stuck - dt * 2); c.honk -= dt; // blocked for a while: sound the horn, then pull out around it
    if (blocker === 'player' && c.stuck > 1.5 && c.honk < 0) { c.honk = 3 + Math.random() * 3; this.events.push({ type: 'horn', at: c }); } if (c.stuck > 4) { c.pass = 5; c.stuck = 0; } if (c.pass > 0 && blocker !== 'person') want = Math.max(want, blocker === 'player' ? 1.5 : 4);
    const ramp = this.F.ramps.some(r => Math.abs(r.x - c.x) < 26 && Math.abs(r.z - c.z) < 26 && Math.abs((r.x - c.x) * -dz + (r.z - c.z) * dx) < 9 && (r.x - c.x) * dx + (r.z - c.z) * dz > -9 && r.x * -dz + r.z * dx - (c.i * PITCH * -dz + c.j * PITCH * dx) > 0);
    c.off += clamp((ramp || c.pass ? 1.7 : LANE) - c.off, -4 * dt, 4 * dt);
    const e = clamp((c.i * PITCH - c.x) * -dz + (c.j * PITCH - c.z) * dx + c.off, -14, 14), L = 6 + c.v * .35;
    return { want, aim: Math.atan2(dx * L - dz * e, dz * L + dx * e) };
  }
  choose(c) {
    const ok = [0, 1, 3].map(k => (c.d + k) % 4).filter(d => Math.abs(c.i + DIRS[d][0]) <= STREETS && Math.abs(c.j + DIRS[d][1]) <= STREETS);
    if (c.chase && this.last) return ok.sort((a, b) => Math.hypot((c.i + DIRS[a][0] * .6) * PITCH - this.last.x, (c.j + DIRS[a][1] * .6) * PITCH - this.last.z) - Math.hypot((c.i + DIRS[b][0] * .6) * PITCH - this.last.x, (c.j + DIRS[b][1] * .6) * PITCH - this.last.z))[0];
    return ok.includes(c.d) && Math.random() < .5 ? c.d : pick(ok);
  }
  rejoin(c) { // back to lane driving from anywhere: the nearest street, in the direction the car roughly faces
    const g = q => clamp(Math.round(q / PITCH), -STREETS, STREETS), i = g(c.x), j = g(c.z), alongZ = Math.abs(c.x - i * PITCH) < Math.abs(c.z - j * PITCH), up = alongZ ? Math.cos(c.yaw) >= 0 : Math.sin(c.yaw) >= 0, n = clamp((up ? Math.ceil : Math.floor)((alongZ ? c.z : c.x) / PITCH), -STREETS, STREETS);
    Object.assign(c, alongZ ? { d: up ? 0 : 2, i, j: n } : { d: up ? 1 : 3, i: n, j }, { nd: undefined, off: 3, direct: false });
  }

  // ---------- police ----------
  sees(c, w, far) { const d = dist(c, w); if (d > far) return false; for (let q = 4; q < d - 2; q += 3) if (this.F.hit(c.x + (w.x - c.x) * q / d, c.z + (w.z - c.z) * q / d, .3)?.wall) return false; return true; }
  hunt(c, who) { // straight at the player once in view, otherwise null: keep to the streets
    const w = who, d = dist(c, w); if (!this.last || d > 70 || !this.sees(c, w, 70)) { if (c.direct) this.rejoin(c); return null; } c.direct = true;
    const lead = who.foot ? 0 : Math.min(d / 30, 1), aim = Math.atan2(w.x + (w.vx ?? 0) * lead - c.x, w.z + (w.vz ?? 0) * lead - c.z), turn = Math.abs(wrapAngle(aim - c.yaw)); let want = (26 + this.stars * 3) * Math.max(.22, Math.cos(Math.min(turn, 1.5)));
    if (who.foot) { want = Math.min(want, Math.sqrt(16 * Math.max(0, d - 9))); if (d < 16 && c.v < 3) this.stepOut(c); } else if (w.v < 6) want = Math.min(want, Math.sqrt(16 * Math.max(0, d - 6)));
    return { want, aim };
  }
  stepOut(c) { c.driver = false; c.chase = false; c.lit = !c.dead; const f = this.door(c); this.people.push(this.look({ ...f, yaw: c.yaw, cop: true, mode: 'chase', shirt: 0x16233f, legs: 0x10151f, hair: 0x10182a, long: false, hp: 3 })); }
  door(c) { const a = Math.sin(c.yaw), b = Math.cos(c.yaw); for (const s of [1.6, -1.6]) { const x = c.x + b * s, z = c.z - a * s; if (!this.F.hit(x, z, .4)) return { x, z }; } return { x: c.x - a * 3, z: c.z - b * 3 }; }
  police(dt, who) {
    const cars = this.cars.filter(c => c.kind === 'police' && c.driver), cops = this.people.filter(p => p.cop && p.mode !== 'down'), all = [...cars.filter(c => c.chase), ...cops];
    if (!this.stars) { this.last = null; this.spotted = false; for (const c of cars) if (c.chase) { c.chase = false; this.rejoin(c); } for (const p of cops) { p.cop = false; p.mode = 'flee'; p.t = 0; p.yaw += Math.PI; } this.arrest = 0; return; }
    const seen = all.some(c => this.sees(c, who, 95)); if (seen || !this.last) this.last = { x: who.x, z: who.z }; // out of sight they only know where you were last
    this.spotted ||= seen; this.unseen = seen ? 0 : this.unseen + dt; if (this.unseen > (this.spotted ? 9 : 30)) { this.unseen = 0; this.heat = this.stars - 1; this.last = { x: who.x, z: who.z }; if (!this.stars) this.events.push({ type: 'lost' }); }
    this.call -= dt; if (this.call < 0 && all.length < this.stars) { this.call = 5; this.cars.push(this.newCar(who, 75, 'police')); }
    const grab = who.foot ? cops.some(p => dist(p, who) < 1.5) : who.v < 2.5 && all.some(c => dist(c, who) < 9.5); this.arrest = grab ? this.arrest + dt : Math.max(0, this.arrest - dt * 2); if (this.arrest > (who.foot ? .7 : 2.4)) { this.arrest = 0; this.events.push({ type: 'busted' }); }
  }

  // ---------- people ----------
  stepPerson(p, dt, who) {
    const F = this.F; p.t += dt;
    if (p.mode === 'down') { if (p.air) { p.vy -= 14 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.y <= 0) { p.y = 0; p.air = false; } } else { const k = Math.exp(-dt * 4); p.vx *= k; p.vz *= k; p.x += p.vx * dt; p.z += p.vz * dt; } this.wall(p); if (p.hp > 0 && p.t > 2) { p.mode = p.cop ? 'chase' : 'flee'; p.t = 0; } return; }
    let want = p.pace, aim;
    if (p.mode === 'chase') { const to = this.last ?? who, d = dist(p, who); aim = Math.atan2((who.foot ? who : to).x - p.x, (who.foot ? who : to).z - p.z); want = who.foot ? (d < 1 ? 0 : 5.7) : d < 5 ? 0 : 4; if (!who.foot && d > 70) p.t = 99; else p.t = Math.min(p.t, 20); }
    else if (p.mode === 'flee') { aim = p.yaw; want = 5 + p.pace * .5; if (p.t > 5) { p.mode = 'walk'; p.t = 0; const g = q => clamp(Math.round(q / PITCH), -STREETS, STREETS), n = q => { const k = g(q); return clamp(2 * k + +(q > k * PITCH), LO, HI); }; p.a = n(p.x); p.b = n(p.z); p.from = -1; } }
    else {
      p.t = 0; const tx = corner(p.a) + p.ox, tz = corner(p.b) + p.oz; if (Math.hypot(tx - p.x, tz - p.z) < 1.2) this.nextCorner(p); aim = Math.atan2(corner(p.a) + p.ox - p.x, corner(p.b) + p.oz - p.z);
      if (p.cross !== undefined) { const start = p.v < .1 || p.wait; if (start && !(green(!p.cross, this.t) && green(!p.cross, this.t + 8))) { want = 0; p.wait = true; } else { p.wait = false; want = 2.3; } } // waits at the kerb for the traffic to have red
    }
    p.v += clamp(want - p.v, -10 * dt, 9 * dt); p.yaw += clamp(wrapAngle(aim - p.yaw), -5 * dt, 5 * dt); p.x += Math.sin(p.yaw) * p.v * dt; p.z += Math.cos(p.yaw) * p.v * dt; const h = this.wall(p); if (h && p.mode === 'flee') p.yaw += wrapAngle(Math.atan2(h.nx, h.nz) + (p.ox > 0 ? 1.35 : -1.35) - p.yaw) * .3;
    p.y = F.height(p.x, p.z); if (p.y > 1) p.y = 0;
    if (!p.cop && p.mode !== 'flee' && !who.foot && who.v > 9) { const dx = p.x - who.x, dz = p.z - who.z, along = (dx * who.vx + dz * who.vz) / who.v, side = (dx * -who.vz + dz * who.vx) / who.v; if (along > 0 && along < who.v * .9 && Math.abs(side) < 2.4) { p.mode = 'flee'; p.t = 3; p.yaw = Math.atan2(-who.vz * (side || 1), who.vx * (side || 1)); p.v = Math.max(p.v, 3); } } // jumps out of the way
  }
  wall(p) { const h = this.F.hit(p.x, p.z, .35); if (h) { p.x += h.nx * h.depth; p.z += h.nz * h.depth; } return h; }
  nextCorner(p) {
    const opts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([x, z], k) => ({ a: p.a + x, b: p.b + z, k })).filter(o => o.a >= LO && o.a <= HI && o.b >= LO && o.b <= HI && o.k !== (p.from ^ 1)), o = pick(opts); if (!o) { p.from = -1; return; }
    const alongX = o.k < 2, low = alongX ? Math.min(o.a, p.a) : Math.min(o.b, p.b); p.cross = low & 1 ? undefined : alongX; p.wait = p.cross !== undefined; Object.assign(p, { a: o.a, b: o.b, from: o.k }); // cross: true when the crossing runs along x, over a street along z
  }
  scare(at, r = 22) { for (const p of this.people) if (!p.cop && p.mode !== 'down' && dist(p, at) < r) { p.mode = 'flee'; p.t = Math.random(); p.yaw = Math.atan2(p.x - at.x, p.z - at.z) + (Math.random() - .5); p.wait = false; } }
  drop(p, vx, vz, up, hp) { Object.assign(p, { mode: 'down', t: 0, hp, vx, vz, vy: up, air: true, v: 0, spin: Math.random() < .5 ? 1 : -1 }); }
  knock(c, p, v, mine) { // a car against a person
    if (p.mode === 'down') return false; const dx = p.x - c.x, dz = p.z - c.z, a = Math.sin(c.yaw), b = Math.cos(c.yaw), l = dx * a + dz * b, s = dx * b - dz * a; if (Math.abs(l) > 2.5 || Math.abs(s) > 1.25 || (c.y ?? 0) > 1.5) return false;
    if (v < 3.5) { const q = Math.sign(s) || 1; p.x += b * q * (1.3 - Math.abs(s)); p.z -= a * q * (1.3 - Math.abs(s)); return false; }
    const m = Math.sign(c.vf ?? 1) || 1; this.drop(p, a * m * v * .75 + b * s * 2, b * m * v * .75 - a * s * 2, 2.5 + Math.min(v * .13, 5), 0); this.scare(p); if (mine) { this.crime(p.cop ? 1 : .5, p.cop ? 2 : 1); this.events.push({ type: 'hit', at: p, v }); } return true;
  }
  // ---------- what the player does ----------
  drive(c) { // the player's car against traffic and people; call every physics step
    for (const r of this.cars) {
      const h = shunt(c, r); if (!h || h.v < 1.2) continue; const mine = -(c.vx * h.nx + c.vz * h.nz) + h.v * .6 > 4, cop = r.kind === 'police'; // mine: driven into, rather than being hit by it
      this.events.push({ type: 'crash', a: null, b: r, ...h }); r.hurt += Math.max(0, h.v - 4) / 60; if (h.v > 9) this.scare(r); if (mine && r.driver && h.v > 6) this.crime(cop ? .5 : .25, cop ? 1 : 0);
      if (r.hurt >= 1 && !r.dead) { r.dead = true; r.lit = false; this.events.push({ type: 'broken', at: r }); if (r.driver) { r.driver = false; if (cop) this.stepOut(r); else { this.people.push(this.look({ ...this.door(r), yaw: r.yaw, mode: 'flee' })); this.crime(.25); } } } // beaten beyond driving: they get out
    }
    for (const p of this.people) if (Math.abs(p.x - c.x) < 4 && Math.abs(p.z - c.z) < 4) this.knock(c, p, Math.hypot(c.vx, c.vz), true);
  }
  punch(f) { // whoever stands just in front of a fist
    let best = null, near = 1.7; for (const p of this.people) { const d = dist(p, f); if (p.mode !== 'down' && d < near && Math.abs(wrapAngle(Math.atan2(p.x - f.x, p.z - f.z) - f.yaw)) < .9) { near = d; best = p; } } if (!best) return null;
    const p = best, a = Math.sin(f.yaw), b = Math.cos(f.yaw); p.hp--; if (p.hp <= 0) this.drop(p, a * 3, b * 3, 2, 0); else { p.x += a * .4; p.z += b * .4; p.v = 0; } this.scare(f, 16); this.crime(p.cop ? .7 : p.hp <= 0 ? .5 : .25, p.cop ? 2 : p.hp <= 0 ? 1 : 0); return p;
  }
  take(c) { // the player pulls the driver out and gets in
    this.cars.splice(this.cars.indexOf(c), 1); if (!c.driver) return; const p = this.look({ ...this.door(c), yaw: c.yaw }), a = Math.sin(c.yaw), b = Math.cos(c.yaw), s = Math.sign((p.x - c.x) * b - (p.z - c.z) * a) || 1; this.drop(p, b * s * 2.5, -a * s * 2.5, 1.5, 1); this.people.push(p); this.crime(c.kind === 'police' ? 1 : .5, c.kind === 'police' ? 2 : 1); this.scare(c, 14);
  }
  park(c) { c = this.carState({ v: 0, driver: false, ...c }); this.cars.push(c); return c; } // a car the player left
  runOver(f) { return f.air ? undefined : this.cars.find(c => { if (c.v < 6) return false; const dx = f.x - c.x, dz = f.z - c.z, a = Math.sin(c.yaw), b = Math.cos(c.yaw); return Math.abs(dx * a + dz * b) < 2.7 && Math.abs(dx * b - dz * a) < 1.4; }); }
}
