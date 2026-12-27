// Track geometry and driving model. No rendering here, so it also runs under node (see test.mjs).
export const HALF = 10.8;     // half width of the driving surface, metres
export const RAIL = 12.8;     // lateral position of the guard rails
export const LAPS = 3;
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const wrapAngle = a => Math.atan2(Math.sin(a), Math.cos(a));

// Each circuit: centre-line control points plus the scenery theme that world.js builds around it.
export const MAPS = {
  'Alpine lake': { theme: 'alpine', skies: ['Golden hour', 'Cloudy dawn'], points: [[-150, -250], [60, -255], [250, -245], [385, -195], [425, -70], [345, 40], [335, 160], [405, 280], [330, 395], [170, 385], [80, 265],
    [-40, 195], [-155, 255], [-215, 385], [-360, 405], [-455, 285], [-435, 110], [-455, -60], [-400, -205], [-290, -248]] },
  'Red canyon': { theme: 'canyon', skies: ['Golden hour', 'Cloudy dawn'], points: [[-300, -310], [-80, -325], [160, -305], [360, -320], [500, -220], [480, -50], [350, 60], [360, 210], [480, 330], [390, 470], [190, 450], [60, 310],
    [-90, 245], [-230, 330], [-400, 380], [-515, 250], [-440, 90], [-515, -70], [-450, -240]] },
  'City night': { theme: 'city', skies: ['City night', 'Cloudy dawn'], points: [[-200, -260], [0, -262], [200, -260], [335, -230], [390, -110], [375, 30], [285, 120], [170, 170], [130, 280], [50, 385], [-90, 410], [-225, 350], [-275, 220],
    [-365, 110], [-410, -30], [-395, -165], [-315, -245]] },
  // free: drive and walk anywhere. The loop only says where cars start; the streets come from makeCity.
  'Open city': { theme: 'city', free: true, skies: ['City night', 'Cloudy dawn'], points: [[0, -120], [60, -120], [120, -120], [120, 0], [120, 120], [0, 120], [-120, 120], [-120, 0], [-120, -120], [-60, -120]] },
};
export const makeMap = m => { const T = makeTrack(m.points); if (m.free) T.free = makeCity(); return T; };

export const CRASH = 20; // speed into something solid, m/s, that wrecks the car
export const PITCH = 120, STREETS = 4, BLOCK = PITCH - 2 * RAIL; // streets run every 120 m from -4 to 4 both ways; BLOCK is the side of the ground between them

// Open city: a street grid with solid buildings, trees and lamp posts, plus jump ramps. Shared by the driving model and
// the scenery, and built from fixed numbers so that every player in an online room gets the same city.
function makeCity() {
  let seed = 23; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, end = STREETS * PITCH, boxes = [], trees = [], lamps = [], parks = [], round = [], segs = [];
  const PARKS = new Set(['-2,0', '1,1', '2,-3', '-4,2', '-3,-3', '-1,-3', '3,-1']), PLAZAS = new Set(['0,-1', '-1,2', '3,3', '-4,-2', '1,-4']), house = (x, z, w, d, h) => boxes.push({ x, z, w, d, h });
  for (let bx = -STREETS - 1; bx <= STREETS; bx++) for (let bz = -STREETS - 1; bz <= STREETS; bz++) {
    const cx = (bx + .5) * PITCH, cz = (bz + .5) * PITCH, key = bx + ',' + bz, park = PARKS.has(key);
    if (park || PLAZAS.has(key)) {
      if (park) parks.push({ x: cx, z: cz });
      for (let k = 0; k < (park ? 26 : 12); k++) { const a = k / 12 * 6.283, x = cx + (park ? (rnd() - .5) * 78 : Math.cos(a) * 38), z = cz + (park ? (rnd() - .5) * 78 : Math.sin(a) * 38), t = { x, y: 0, z, s: 7 + rnd() * 6, r: rnd() * 6.3, k: rnd(), rad: .45 }; if (trees.every(q => Math.hypot(q.x - x, q.z - z) > 7)) { trees.push(t); round.push(t); } }
      continue;
    }
    for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) { // eight lots around a yard, fronts in line with the pavement; no alleys on the rim, so nobody drives out of town
      const rim = Math.min(bx, bz) < -STREETS || Math.max(bx, bz) === STREETS, w = rim ? 28.6 : 23 + rnd() * 5, d = rim ? 28.6 : 23 + rnd() * 5, x = cx + i * (43 - w / 2), z = cz + j * (43 - d / 2), tall = rnd(), low = rnd(); if ((!i && !j) || Math.max(Math.abs(x), Math.abs(z)) > end + 45) continue;
      house(x, z, w, d, 12 + low ** 2 * 34 + Math.max(0, 1 - Math.hypot(x, z) / 380) * tall * 100);
    }
  }
  for (let i = -STREETS; i <= STREETS; i++) for (const s of [-1, 1]) { house(i * PITCH, s * (end + 29), 34, 24, 18 + rnd() * 26); house(s * (end + 29), i * PITCH, 24, 34, 18 + rnd() * 26); } // close the ends of the streets
  // one entry per stretch of street between two crossings: middle, heading, and a helper from (along, across) to the world
  for (let i = -STREETS; i <= STREETS; i++) for (let j = -STREETS; j < STREETS; j++) for (const yaw of [0, Math.PI / 2]) { const m = (j + .5) * PITCH, x = yaw ? m : i * PITCH, z = yaw ? i * PITCH : m; segs.push({ x, z, yaw, i, j, at: (a, b) => yaw ? { x: x + a, z: z + b } : { x: x - b, z: z + a } }); }
  for (const g of segs) for (const k of [-1, 0, 1]) for (const s of [-1, 1]) { const p = g.at(k * BLOCK / 3, s * (RAIL + .7)), h = g.at(k * BLOCK / 3, s * (RAIL - 2.6)); lamps.push({ ...p, hx: h.x, hz: h.z, r: g.yaw + (s > 0 ? 0 : Math.PI) }); round.push({ ...p, rad: .15 }); }
  const signals = []; for (let i = -STREETS; i <= STREETS; i++) for (let j = -STREETS; j <= STREETS; j++) for (const [dx, dz] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { // far right-hand corner of each approach, arm over the lane
    if (Math.abs(i - dx) > STREETS || Math.abs(j - dz) > STREETS) continue; const d = RAIL + .6, x = i * PITCH + dx * (d + 1.2) - dz * d, z = j * PITCH + dz * (d + 1.2) + dx * d; signals.push({ x, z, r: Math.atan2(dz, -dx), alongZ: dz !== 0 }); round.push({ x, z, rad: .12 }); }
  const ramps = [[0, -3, 0, 1], [3, 1, 0, -1], [-3, 0, 0, 1], [-1, 2, 1, -1], [2, -2, 1, 1], [-4, -3, 1, 1], [4, -1, 0, 1], [1, 2, 1, 1], [-2, -4, 0, 1], [0, 1, 1, -1]].map(([i, j, turn, dir]) => { const g = segs.find(q => q.i === i && q.j === j && !!q.yaw === !!turn), p = g.at(-dir * 10, dir * 7); return { ...p, yaw: g.yaw + (dir > 0 ? 0 : Math.PI), w: 6, l: 14, h: 3.2 }; });
  const height = (x, z) => { let y = 0; for (const p of ramps) { const dx = x - p.x, dz = z - p.z, a = dx * Math.sin(p.yaw) + dz * Math.cos(p.yaw), b = dx * Math.cos(p.yaw) - dz * Math.sin(p.yaw); if (Math.abs(a) < p.l / 2 && Math.abs(b) < p.w / 2) y = Math.max(y, (a / p.l + .5) * p.h); } return y; };
  const cells = new Map(), C = 40, put = (o, w, d) => { for (let i = Math.floor((o.x - w) / C); i <= Math.floor((o.x + w) / C); i++) for (let j = Math.floor((o.z - d) / C); j <= Math.floor((o.z + d) / C); j++) { const k = i * 1000 + j; (cells.get(k) ?? cells.set(k, []).get(k)).push(o); } };
  for (const b of boxes) put(b, b.w / 2 + 3, b.d / 2 + 3); for (const t of round) put(t, 4, 4);
  const hit = (x, z, r) => { // deepest overlap of a circle with anything solid: outward normal and depth
    let best = null; for (const o of cells.get(Math.floor(x / C) * 1000 + Math.floor(z / C)) ?? []) {
      const dx = x - o.x, dz = z - o.z; let h; if (o.rad) { const q = Math.hypot(dx, dz) || .01, depth = o.rad + r - q; if (depth > 0) h = { nx: dx / q, nz: dz / q, depth }; }
      else { const px = o.w / 2 + r - Math.abs(dx), pz = o.d / 2 + r - Math.abs(dz); if (px > 0 && pz > 0) h = px < pz ? { nx: Math.sign(dx) || 1, nz: 0, depth: px, wall: true } : { nx: 0, nz: Math.sign(dz) || 1, depth: pz, wall: true }; }
      if (h && (!best || h.depth > best.depth)) best = h;
    } return best; };
  const road = (x, z, yaw) => { const gx = clamp(Math.round(x / PITCH), -STREETS, STREETS) * PITCH, gz = clamp(Math.round(z / PITCH), -STREETS, STREETS) * PITCH; return Math.abs(x - gx) < Math.abs(z - gz) ? { x: gx, z: clamp(z, -end, end), yaw: Math.cos(yaw) < 0 ? Math.PI : 0 } : { x: clamp(x, -end, end), z: gz, yaw: Math.sin(yaw) < 0 ? -Math.PI / 2 : Math.PI / 2 }; }; // nearest street
  return { end, boxes, trees, lamps, signals, parks, segs, ramps, height, hit, road };
}

export function makeTrack(points) {
  const raw = [], n = points.length;
  for (let i = 0; i < n; i++) {
    const [a, b, c, d] = [-1, 0, 1, 2].map(k => points[(i + k + n) % n]);
    for (let j = 0; j < 60; j++) {
      const t = j / 60, f = k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      raw.push([f(0), f(1)]);
    }
  }
  const cum = [0];
  for (let i = 0; i < raw.length; i++) { const q = raw[(i + 1) % raw.length]; cum.push(cum[i] + Math.hypot(q[0] - raw[i][0], q[1] - raw[i][1])); }
  const length = cum.at(-1), N = Math.round(length / 2), step = length / N;
  const x = new Float32Array(N), z = new Float32Array(N), tx = new Float32Array(N), tz = new Float32Array(N), k = new Float32Array(N);
  for (let i = 0, j = 0; i < N; i++) {
    const s = i * step; while (cum[j + 1] < s) j++;
    const t = (s - cum[j]) / (cum[j + 1] - cum[j]), p = raw[j], q = raw[(j + 1) % raw.length];
    x[i] = lerp(p[0], q[0], t); z[i] = lerp(p[1], q[1], t);
  }
  for (let i = 0; i < N; i++) { const a = (i + N - 2) % N, b = (i + 2) % N, l = Math.hypot(x[b] - x[a], z[b] - z[a]); tx[i] = (x[b] - x[a]) / l; tz[i] = (z[b] - z[a]) / l; }
  // Signed curvature, positive for right-hand bends, averaged over about 30 m.
  for (let i = 0; i < N; i++) { const a = (i + N - 7) % N, b = (i + 7) % N; k[i] = Math.asin(clamp(tx[a] * tz[b] - tz[a] * tx[b], -1, 1)) / (14 * step); }
  const T = { N, step, length, x, z, tx, tz, k };
  T.idx = s => ((Math.round(s / step) % N) + N) % N;
  T.at = (s, lat = 0) => { // interpolated pose
    const f = (((s / step) % N) + N) % N, i = Math.floor(f) % N, j = (i + 1) % N, t = f - Math.floor(f);
    const ax = lerp(tx[i], tx[j], t), az = lerp(tz[i], tz[j], t);
    return { x: lerp(x[i], x[j], t) - az * lat, z: lerp(z[i], z[j], t) + ax * lat, tx: ax, tz: az, yaw: Math.atan2(ax, az), k: lerp(k[i], k[j], t) };
  };
  T.locate = (px, pz, hint) => { // nearest point; hint keeps the search local
    let best = 1e9, bi = 0;
    const from = hint === undefined ? 0 : hint - 30, to = hint === undefined ? N : hint + 31;
    for (let q = from; q < to; q++) { const i = (q + N) % N, d = (x[i] - px) ** 2 + (z[i] - pz) ** 2; if (d < best) { best = d; bi = i; } }
    const dx = px - x[bi], dz = pz - z[bi];
    return { i: bi, s: bi * step + dx * tx[bi] + dz * tz[bi], lat: -dx * tz[bi] + dz * tx[bi], dist: Math.sqrt(best) };
  };
  return T;
}

export function makePlayer(T, s, lat) {
  const p = T.at(s, lat), l = T.locate(p.x, p.z);
  return { x: p.x, z: p.z, yaw: p.yaw, vx: 0, vz: 0, w: 0, steer: 0, vf: 0, vr: 0, nitro: .5, boosting: false, drifting: false, driftDir: 0, counter: 0, i: l.i, s: l.s, lat: l.lat,
    prog: s, hit: 0, braking: false, acc: 0, driftTime: 0, wreck: null, ghost: 0, y: T.free ? T.free.height(p.x, p.z) : 0, vy: 0, air: false, gx: 0, gz: 0, land: 0, jumped: 0, jx: 0, jz: 0 };
}

// One fixed step. input: {throttle 0..1, brake 0..1, steer -1..1 (right positive), drift, nitro}
export function stepPlayer(c, input, T, dt) {
  c.hit = c.land = 0; const F = T.free, x0 = c.x, z0 = c.z;
  if (c.wreck) { if (stepWreck(c, T, dt)) respawn(c, T); else { c.vx = c.wreck.vx; c.vz = c.wreck.vz; c.vf = c.v; c.vr = 0; } return; }
  c.ghost = Math.max(0, c.ghost - dt);
  if (c.air) { c.yaw += c.w * dt; c.w *= Math.exp(-dt); c.drifting = c.boosting = c.braking = false; c.acc = 0; c.x += c.vx * dt; c.z += c.vz * dt; stepGround(c, T, dt, x0, z0); return; }
  c.steer += clamp(input.steer - c.steer, -dt * 5.5, dt * 5.5);
  const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), rx = -fz, rz = fx;
  let vf = c.vx * fx + c.vz * fz, vr = c.vx * rx + c.vz * rz;
  c.boosting = input.nitro && c.nitro > 0 && vf > 3 && input.brake < .1;
  c.nitro = clamp(c.nitro + dt * (c.boosting ? -.28 : c.drifting ? .17 : .035), 0, 1);
  const perf = c.perf ?? 1, vmax = (c.boosting ? 95 : 79) * perf * (c.top ?? 1); // perf: slower cars taken in the Open city. top, pull, grip and slide come from the chosen car, see garage.js
  let a = input.throttle * 15 * perf * (c.pull ?? 1) * Math.max(0, 1 - (Math.max(vf, 0) / vmax) ** 1.8) + (c.boosting ? 13 * Math.max(0, 1 - vf / vmax) : 0);
  if (vf > vmax) a -= (vf - vmax) * 1.5;
  c.braking = input.brake > .05 && vf > 1;
  if (input.brake > .05) a -= vf > 1 ? 27 * input.brake : vf > -9 ? 8 * input.brake : 0;
  a -= vf * .025 + Math.sign(vf) * Math.min(Math.abs(vf) / dt, input.throttle || input.brake ? .2 : 2.5);
  if (F) a -= 9.8 * (c.gx * fx + c.gz * fz);
  vf += a * dt; c.acc = a;

  const v = Math.abs(vf), wasDrift = c.drifting, slipNow = Math.abs(Math.atan2(vr, vf));
  if (!c.drifting && input.drift && vf > 14 && Math.abs(c.steer) > .12) { c.drifting = true; c.driftDir = Math.sign(c.steer); c.counter = 0; }
  if (c.drifting && (vf < 9 || (!input.drift && slipNow < .07))) c.drifting = false;
  if (c.drifting) {
    // The travel direction is steered directly and the body hangs out at an angle to it, so a slide follows the bend
    // instead of washing wide. Steering in tightens it, counter-steering opens it, and counter-steering into a bend
    // that goes the other way swaps sides. Letting go of drift swings the nose back to the direction of travel.
    c.driftTime += dt; const into = c.steer * c.driftDir; c.counter = into < -.7 ? c.counter + dt : 0;
    if (F ? c.counter > .3 : c.counter > .15 && T.at(c.s + 25).k * -c.driftDir > .002) { c.driftDir *= -1; c.counter = 0; }
    const d = c.driftDir, tight = .5 + .5 * c.steer * d, here = T.at(c.s), wide = -c.lat * d / RAIL; // wide: 1 at the outer rail, -1 at the inner
    let sp = Math.hypot(vf, vr), dir = Math.atan2(fx * vf + rx * vr, fz * vf + rz * vr);
    const off = wrapAngle(here.yaw - dir) * -d; // how much further the road still has to turn
    let turn = (input.drift ? .06 + tight : into * .65) * Math.min(46 / Math.max(sp, 16), 1.7) * (c.slide ?? 1);
    if (!F) {
    turn += clamp(wide - .35, 0, .6) * Math.max(0, off + .12) * 9;               // assist: pull away from the outer rail
    turn *= 1 - clamp(-wide - .3, 0, .5) * 2 * clamp(-off * 5 + .5, 0, 1);       // assist: ease off before the inner rail
    }
    dir -= d * turn * dt; sp -= sp * .02 * dt;
    c.yaw += wrapAngle(dir - (input.drift ? d * (.26 + .5 * tight) : 0) - c.yaw) * (1 - Math.exp(-dt * (input.drift ? 5.5 : 9))); c.w = -d * turn;
    c.vx = Math.sin(dir) * sp; c.vz = Math.cos(dir) * sp;
  } else {
    if (wasDrift && c.driftTime > .8) vf += Math.min(4.5, c.driftTime * 2); // clean exit gives a small kick
    c.driftTime = 0;
    let w = -c.steer * Math.min(v / 5, 1) * Math.min(29 / Math.max(v, 13), 1.9) * (c.grip ?? 1) * Math.sign(vf || 1);
    if (!F && Math.abs(input.steer) < .05 && vf > 10) w += clamp(wrapAngle(T.at(c.s).yaw - c.yaw), -.5, .5) * 1.1; // gentle lane-keeping
    c.w = lerp(c.w, w, 1 - Math.exp(-dt * 10));
    const keep = Math.exp(-dt * 7), lost = Math.abs(vr) * (1 - keep);
    vr *= keep; vf += lost * .3 * Math.sign(vf);
    c.vx = fx * vf + rx * vr; c.vz = fz * vf + rz * vr; c.yaw += c.w * dt;
  }
  c.x += c.vx * dt; c.z += c.vz * dt;
  if (F) { stepGround(c, T, dt, x0, z0); return; }

  let l = T.locate(c.x, c.z, c.i);
  const lim = RAIL - 1.15;
  if (Math.abs(l.lat) > lim) {
    const side = Math.sign(l.lat), nx = -T.tz[l.i] * side, nz = T.tx[l.i] * side, vn = c.vx * nx + c.vz * nz;
    c.x -= nx * (Math.abs(l.lat) - lim); c.z -= nz * (Math.abs(l.lat) - lim);
    if (vn > 0) {
      c.hit = vn; const drag = 1 - clamp(vn * .012, .002, .25);
      c.vx = (c.vx - nx * vn * 1.3) * drag; c.vz = (c.vz - nz * vn * 1.3) * drag;
      const along = c.vx * T.tx[l.i] + c.vz * T.tz[l.i] >= 0 ? 0 : Math.PI;
      c.yaw += wrapAngle(Math.atan2(T.tx[l.i], T.tz[l.i]) + along - c.yaw) * Math.min(1, vn * .05);
      if (vn > 7) c.drifting = false;
      if (vn > CRASH && !c.ghost) { wreckCar(c, T, -side, Math.hypot(c.vx, c.vz) * .7); return; }
    }
    l = T.locate(c.x, c.z, c.i);
  }
  settle(c, T, l);
}
function settle(c, T, l) { // refresh what is derived from position and velocity
  let ds = l.s - c.s; if (ds > T.length / 2) ds -= T.length; if (ds < -T.length / 2) ds += T.length;
  c.prog += ds; c.s = l.s; c.i = l.i; c.lat = l.lat;
  const f2x = Math.sin(c.yaw), f2z = Math.cos(c.yaw);
  c.vf = c.vx * f2x + c.vz * f2z; c.vr = -c.vx * f2z + c.vz * f2x;
}

// Open city only: ramps, solid things, and leaving and meeting the ground.
function stepGround(c, T, dt, x0, z0) {
  const F = T.free, g0 = F.height(x0, z0); let g = F.height(c.x, c.z);
  if (g - c.y > .9) { c.hit = Math.hypot(c.vx, c.vz); c.hx = -c.vx / (c.hit || 1); c.hz = -c.vz / (c.hit || 1); c.x = x0; c.z = z0; c.vx *= -.3; c.vz *= -.3; g = g0; } // the side or back of a ramp
  for (const o of [1.25, -1.25]) { // the car is two circles, nose and tail
    const h = F.hit(c.x + Math.sin(c.yaw) * o, c.z + Math.cos(c.yaw) * o, 1.05); if (!h) continue; c.x += h.nx * h.depth; c.z += h.nz * h.depth;
    const vn = -(c.vx * h.nx + c.vz * h.nz); if (vn <= 0) continue; if (vn > c.hit) { c.hit = vn; c.hx = h.nx; c.hz = h.nz; } c.vx += h.nx * vn * 1.3; c.vz += h.nz * vn * 1.3;
    if (h.wall && Math.hypot(c.vx, c.vz) > 6) c.yaw += wrapAngle(Math.atan2(c.vx, c.vz) + (c.vf < 0 ? Math.PI : 0) - c.yaw) * Math.min(1, vn * .05); // turn along the wall
  }
  if (c.hit > 7) c.drifting = false;
  const e = 1.2; c.gx = clamp((F.height(c.x + e, c.z) - F.height(c.x - e, c.z)) / (2 * e), -.6, .6); c.gz = clamp((F.height(c.x, c.z + e) - F.height(c.x, c.z - e)) / (2 * e), -.6, .6);
  const was = c.air; c.vy -= 17 * dt; c.y += c.vy * dt;
  if (c.y <= g) { const rate = c.hit ? 0 : Math.min((g - g0) / dt, Math.hypot(c.vx, c.vz) * .3); /* no steeper than a ramp, so clipping its side is not a launch */ if (was) { c.land = Math.max(0, rate - c.vy); c.jumped = Math.hypot(c.x - c.jx, c.z - c.jz); } c.vy = rate; c.y = g; }
  c.air = c.y > g && (was || c.y - g > .35); if (c.air && !was) { c.jx = c.x; c.jz = c.z; }
  settle(c, T, T.locate(c.x, c.z)); // no wrecks here: main.js turns hits into damage
}
function respawn(c, T) {
  c.wreck = null; c.ghost = GHOST_TIME; if (!T.free) { const lat = clamp(c.lat, -6, 6), p = T.at(c.s, lat); c.x = p.x; c.z = p.z; c.yaw = p.yaw; } else c.y = T.free.height(c.x, c.z);
  const v = T.free ? 8 : 24; Object.assign(c, { vx: Math.sin(c.yaw) * v, vz: Math.cos(c.yaw) * v, vy: 0, w: 0, vr: 0, vf: v, steer: 0, drifting: false, boosting: false, air: false, driftTime: 0 }); settle(c, T, T.locate(c.x, c.z));
}

export function makeRival(T, s, lat, skill) { return { s, prog: s, lat, home: lat, v: 0, skill, k: 0, braking: false, x: 0, z: 0, yaw: 0, bump: 0, y: 0, dl: 0, wreck: null, ghost: 0, attack: 0, mood: 14 + Math.random() * 25, ...T.at(s, lat) }; }

export const WRECK_TIME = 2.3, GHOST_TIME = 2; // seconds tumbling, then seconds untouchable after the respawn

// Direction a car travels along: the road's on a circuit, its own where it can drive anywhere.
const axis = (r, T) => T.free ? { tx: Math.sin(r.yaw), tz: Math.cos(r.yaw) } : T.at(r.s);

// Sends a car tumbling. lat: sideways direction it is knocked (1 right, -1 left, 0 when rammed from behind).
export function wreckCar(r, T, lat, speed) {
  const p = axis(r, T), v = speed * 1.14, out = lat * (5 + Math.random() * 3);
  r.wreck = { t: 0, x: r.x, y: .6 + (r.y ?? 0), z: r.z, vx: p.tx * v - p.tz * out, vz: p.tz * v + p.tx * out, vy: 5.5 + Math.random() * 2.5, yaw: r.yaw, roll: 0, pitch: 0, wyaw: (Math.random() - .5) * 5, wroll: lat * (6 + Math.random() * 3), wpitch: lat ? 0 : 5 + Math.random() * 2, ground: false };
  r.braking = r.drifting = r.boosting = false; r.attack = 0;
}
export function stepWreck(r, T, dt) { // true once it is time to respawn
  const w = r.wreck; w.t += dt; w.vy -= 16 * dt; w.x += w.vx * dt; w.y += w.vy * dt; w.z += w.vz * dt; w.roll += w.wroll * dt; w.pitch += w.wpitch * dt; w.yaw += w.wyaw * dt;
  const F = T.free, low = (F ? F.height(w.x, w.z) : 0) + Math.max(.6 * Math.abs(Math.cos(w.roll)) + 1.15 * Math.abs(Math.sin(w.roll)), 2.1 * Math.abs(Math.sin(w.pitch))); // height of the centre when the body touches the road
  w.ground = w.y <= low;
  if (w.ground) { w.y = low; w.vy = w.vy < -2 ? w.vy * -.35 : 0; const f = Math.exp(-dt * .75), s = Math.exp(-dt * 1.7); w.vx *= f; w.vz *= f; w.wroll *= s; w.wpitch *= s; w.wyaw *= s; }
  const h = F?.hit(w.x, w.z, 1.4); if (h) { w.x += h.nx * h.depth; w.z += h.nz * h.depth; const vn = -(w.vx * h.nx + w.vz * h.nz); if (vn > 0) { w.vx += h.nx * vn * 1.4; w.vz += h.nz * vn * 1.4; } }
  const l = T.locate(w.x, w.z, F ? undefined : T.idx(r.s)), lim = RAIL - 1.6;
  if (!F && Math.abs(l.lat) > lim) { const s = Math.sign(l.lat), nx = -T.tz[l.i] * s, nz = T.tx[l.i] * s, vn = w.vx * nx + w.vz * nz; w.x -= nx * (Math.abs(l.lat) - lim); w.z -= nz * (Math.abs(l.lat) - lim); if (vn > 0) { w.vx -= nx * vn * 1.4; w.vz -= nz * vn * 1.4; } }
  let ds = l.s - ((r.s % T.length) + T.length) % T.length; if (ds > T.length / 2) ds -= T.length; if (ds < -T.length / 2) ds += T.length;
  r.s += ds; r.prog += ds; r.lat = F ? l.lat : clamp(l.lat, -lim, lim); r.i = l.i; r.y = Math.max(0, w.y - .6); r.x = w.x; r.z = w.z; r.v = Math.hypot(w.vx, w.vz);
  return w.t > WRECK_TIME;
}

export function stepRival(r, all, player, T, dt) {
  if (r.wreck) { if (stepWreck(r, T, dt)) Object.assign(r, { wreck: null, ghost: GHOST_TIME, v: 30, lat: r.home, bump: 0, y: 0 }); return; }
  r.ghost = Math.max(0, r.ghost - dt);
  let target = 76 * r.skill;
  for (let d = 0; d < 110; d += 10) { // brake early enough for each bend ahead
    const k = Math.abs(T.k[T.idx(r.s + d)]), corner = Math.sqrt(33 * r.skill / Math.max(k, .0008));
    target = Math.min(target, Math.sqrt(corner * corner + 2 * 15 * d));
  }
  target *= clamp(1 - (r.prog - player.prog) * .0011, .95, 1.1); // rubber band
  let want = r.home + clamp(T.at(r.s + 25).k * 420, -5, 5);       // drift to the inside of bends
  for (const o of [...all, player]) {
    if (o === r || o.wreck || o.ghost > 0) continue; const gap = o.prog - r.prog;
    if (gap > -1 && gap < 14 && Math.abs(o.lat - r.lat) < 2.6) { want = o.lat + (r.lat >= o.lat ? 3.2 : -3.2); if (Math.abs(want) > RAIL - 3) want = o.lat - Math.sign(want) * 3.2; if (gap < 7 && gap > 0) target = Math.min(target, (o.v ?? o.vf) * .97); }
  }
  // Now and then a rival running alongside lunges at the player. Steering into it wins the clash, see collide.
  const beside = player.lat - r.lat; r.mood -= dt; r.attack = Math.max(0, r.attack - dt);
  if (r.mood < 0 && !player.wreck && !player.ghost && player.vf > 25 && Math.abs(player.prog - r.prog) < 4 && Math.abs(beside) > 2.4 && Math.abs(beside) < 7) { r.attack = 1.2; r.mood = 25 + Math.random() * 25; }
  if (r.attack) { want = player.lat; target = Math.max(target, player.vf); }
  r.braking = target < r.v - 1.5;
  r.v += clamp(target - r.v, -24 * dt, 13.5 * Math.max(.1, 1 - (r.v / 88) ** 2) * dt);
  r.bump *= Math.exp(-dt * 3);
  const push = r.attack ? 7 : 4, dl = r.dl = clamp((clamp(want, 3 - RAIL, RAIL - 3) - r.lat) * (r.attack ? 4 : 1.3), -push, push) * Math.min(1, r.v / 12) + r.bump;
  r.lat = clamp(r.lat + dl * dt, 1.4 - RAIL, RAIL - 1.4);
  r.s += r.v * dt; r.prog += r.v * dt;
  const p = T.at(r.s, r.lat); r.x = p.x; r.z = p.z; r.k = p.k;
  r.yaw = p.yaw - clamp(dl / Math.max(r.v, 8), -.25, .25);
}

// Contact between the player and a rival. Returns impact speed. A hard enough hit wrecks the rival: a swerve into its
// side, a fast ram from behind, or nearly any deliberate contact while on nitro or drifting. The player is wrecked by a
// rival's lunge that they do not steer into, and by a head-on.
export function collide(c, r, T) {
  if (r.wreck || r.ghost > 0 || c.wreck || c.ghost > 0 || Math.abs((c.y ?? 0) - (r.y ?? 0)) > 1.5) return 0;
  const dx = c.x - r.x, dz = c.z - r.z; if (dx * dx + dz * dz > 30) return 0;
  const p = axis(r, T), along = dx * p.tx + dz * p.tz, side = -dx * p.tz + dz * p.tx;
  const ox = 4.35 - Math.abs(along), oz = 2.15 - Math.abs(side); if (ox <= 0 || oz <= 0) return 0;
  const cv = c.vx * p.tx + c.vz * p.tz;
  const hot = c.boosting || c.drifting;
  if (oz < ox) {
    const s = Math.sign(side) || 1, closing = (c.vx * p.tz - c.vz * p.tx) * s; // sideways speed towards the rival
    if (closing > (hot ? 1.5 : 3.5)) { wreckCar(r, T, -s, Math.max(cv, r.v)); return 6 + closing; }
    if (r.attack && r.dl * s > 3) { r.attack = 0; wreckCar(c, T, s, c.vf); return 10; }
    const push = oz * .6; c.x += -p.tz * s * push; c.z += p.tx * s * push; r.lat -= s * oz * .4; r.bump = -s * 2.5; const imp = 1.2; c.vx += -p.tz * s * imp; c.vz += p.tx * s * imp; return 1.5;
  }
  const s = Math.sign(along), dv = cv - r.v;
  if (s > 0 && cv < -8 && r.v > 10 && dv < -30) { wreckCar(r, T, 0, r.v * .5); wreckCar(c, T, 0, 12); return 20; }
  if (s < 0 && dv > (hot ? 2.5 : 8)) { wreckCar(r, T, 0, cv); c.vx *= .92; c.vz *= .92; return 6 + dv; }
  c.x += p.tx * s * ox; c.z += p.tz * s * ox;
  if (dv * s < 0) { c.vx -= p.tx * dv * .55; c.vz -= p.tz * dv * .55; r.v += dv * .5; }
  return Math.abs(dv);
}

// Open city: two cars free to be shoved about, each three circles long. Pushes them apart, trades speed and spin, and returns
// {v: impact speed, nx, nz: from r to c, x, z: where} or null. r is traffic (kx, kz, kw: how it is being knocked) or a remote
// player (r.net), whose own browser moves it.
export function shunt(c, r) {
  if (c.ghost > 0 || r.ghost > 0 || Math.abs(c.y - r.y) > 1.4 || Math.abs(c.x - r.x) > 5 || Math.abs(c.z - r.z) > 5) return null;
  const a = Math.sin(c.yaw), b = Math.cos(c.yaw), p = Math.sin(r.yaw), q = Math.cos(r.yaw); let best = null, depth = 0;
  for (const i of [1.3, 0, -1.3]) for (const j of [1.3, 0, -1.3]) { const dx = c.x + a * i - r.x - p * j, dz = c.z + b * i - r.z - q * j, d = Math.hypot(dx, dz) || .01; if (2.04 - d > depth) { depth = 2.04 - d; best = { nx: dx / d, nz: dz / d, x: c.x + a * i - dx / 2, z: c.z + b * i - dz / 2 }; } }
  if (!best) return null; const { nx, nz, x, z } = best, rx = r.net ? r.net.vx : p * r.v + r.kx, rz = r.net ? r.net.vz : q * r.v + r.kz, v = -((c.vx - rx) * nx + (c.vz - rz) * nz);
  c.x += nx * depth * .5; c.z += nz * depth * .5; if (!r.net) { r.x -= nx * depth * .5; r.z -= nz * depth * .5; } best.v = Math.max(0, v); if (v <= 0) return best;
  const push = v * .6; c.vx += nx * push; c.vz += nz * push; c.yaw += clamp(((z - c.z) * nx - (x - c.x) * nz) * push * .006, -.12, .12); if (v > 8) c.drifting = false;
  if (!r.net) { r.kx -= nx * push; r.kz -= nz * push; r.kw = clamp(r.kw - ((z - r.z) * nx - (x - r.x) * nz) * push * .11, -4, 4); r.daze = Math.max(r.daze, Math.min(2.2, v * .1)); } return best;
}

// ---------- on foot ----------
export function leaveCar(c, T) { // beside the driver's door, or wherever there is room
  const f = { x: c.x, z: c.z, y: 0, yaw: c.yaw, v: 0, vy: 0, air: false }, a = Math.sin(c.yaw), b = Math.cos(c.yaw);
  for (const [side, along] of [[1.7, 0], [-1.7, 0], [0, -3], [0, 3]]) { const x = c.x + b * side + a * along, z = c.z - a * side + b * along; if (!T.free.hit(x, z, .4)) return Object.assign(f, { x, z, y: T.free.height(x, z) }); } return null;
}
// input: {turn -1..1 (right positive), walk -1..1, run, jump}; cars: solid cars nearby
export function stepWalker(f, input, T, dt, cars) {
  const F = T.free, x0 = f.x, z0 = f.z; f.yaw -= input.turn * 2.7 * dt; const want = input.walk > 0 ? input.walk * (input.run ? 6.4 : 2.3) : input.walk * 1.5; f.v += clamp(want - f.v, -16 * dt, 12 * dt);
  f.x += Math.sin(f.yaw) * f.v * dt; f.z += Math.cos(f.yaw) * f.v * dt;
  for (const c of cars) { const dx = f.x - c.x, dz = f.z - c.z, a = Math.sin(c.yaw), b = Math.cos(c.yaw), l = dx * a + dz * b, s = dx * b - dz * a, pl = 2.6 - Math.abs(l), ps = 1.35 - Math.abs(s); if (pl <= 0 || ps <= 0 || f.y > 1.3 || c.wreck) continue; if (ps < pl) { const q = Math.sign(s) || 1; f.x += b * q * ps; f.z -= a * q * ps; } else { const q = Math.sign(l) || 1; f.x += a * q * pl; f.z += b * q * pl; } }
  for (let k = 0; k < 2; k++) { const h = F.hit(f.x, f.z, .35); if (h) { f.x += h.nx * h.depth; f.z += h.nz * h.depth; } }
  let g = F.height(f.x, f.z); if (g - f.y > .6) { f.x = x0; f.z = z0; f.v = 0; g = F.height(x0, z0); }
  if (input.jump && !f.air) { f.vy = 5; f.air = true; } if (f.air || f.y > g + .3) { f.vy -= 14 * dt; f.y += f.vy * dt; f.air = f.y > g; } if (!f.air) { f.y = g; f.vy = 0; }
}
