// Draws the town. Every car of a kind and every person share the same few meshes (instancing), so a busy street stays cheap.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp } from './physics.js';
import { NO_REFLECT } from './world.js';
import { pose } from './walker.js';
import { newHits, addHit, damageable } from './damage.js';
const V2 = a => a.map(q => new THREE.Vector2(...q)), damp = (a, b, r, dt) => a + (b - a) * (1 - Math.exp(-r * dt)), smooth = (x, a, b) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const plain = g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g; }, tint = (g, hex) => { g = plain(g); const c = new THREE.Color(hex), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); return g.setAttribute('color', new THREE.BufferAttribute(a, 3)); };
const box = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z), both = f => [-1, 1].map(f);

// Side profiles in metres, front to the right: [z, y].
const SPECS = {
  sedan: { w: 1.84, r: .33, f: 1.42, b: -1.36, low: .27, body: [[-2.1, .27], [-2.27, .5], [-2.28, .82], [-2.18, 1], [-1.45, 1.03], [.95, .98], [1.7, .92], [2.14, .82], [2.27, .62], [2.28, .42], [2.2, .27]], glass: [[-1.72, 1], [-.95, 1.42], [.12, 1.44], [1.08, .95]], roof: [[-1.08, 1.385], [-.92, 1.45], [.08, 1.47], [.26, 1.4]], pillars: [[[1.12, .95], [.98, .95], [.06, 1.42], [.22, 1.42]], [[-.24, .95], [-.36, .95], [-.36, 1.43], [-.24, 1.43]], [[-1.28, .98], [-1.78, .98], [-1.06, 1.42], [-.86, 1.42]]], lamp: .7, tail: .84 },
  suv: { w: 1.94, r: .39, f: 1.45, b: -1.4, low: .36, body: [[-2.16, .36], [-2.3, .6], [-2.3, 1.02], [-2.24, 1.14], [-1.5, 1.15], [1, 1.12], [1.8, 1.04], [2.2, .9], [2.3, .62], [2.22, .36]], glass: [[-2.14, 1.12], [-1.86, 1.68], [.02, 1.7], [.98, 1.1]], roof: [[-1.98, 1.64], [-1.86, 1.73], [0, 1.75], [.2, 1.66]], pillars: [[[1.02, 1.1], [.88, 1.1], [-.04, 1.68], [.12, 1.68]], [[-.3, 1.1], [-.44, 1.1], [-.44, 1.69], [-.3, 1.69]], [[-1.66, 1.1], [-2.2, 1.1], [-1.92, 1.68], [-1.5, 1.68]]], lamp: .92, tail: 1 },
  van: { w: 1.98, r: .37, f: 1.6, b: -1.5, low: .34, body: [[-2.45, .34], [-2.5, .6], [-2.48, 2.05], [-2.36, 2.2], [.5, 2.22], [.86, 2.1], [1.62, 1.26], [2.3, 1.06], [2.44, .86], [2.46, .5], [2.36, .34]], glass: [[.66, 1.24], [.66, 2], [.92, 2.02], [1.64, 1.22]], roof: null, pillars: [], lamp: .86, tail: 1.2 },
};
function carParts(S) {
  const slab = (pts, w, bevel, arches) => { // a side profile given width
    const s = new THREE.Shape(); if (arches) { const R = S.r + .07, dy = S.r - S.low, a = Math.asin(clamp(-dy / R, -1, 1)), half = R * Math.cos(a); s.moveTo(...pts[0]); for (const q of pts.slice(1)) s.lineTo(...q); for (const z of [S.f, S.b]) { s.lineTo(z + half, S.low); s.absarc(z, S.r, R, a, Math.PI - a, false); } } else s.setFromPoints(V2(pts));
    return new THREE.ExtrudeGeometry(s, { depth: w - 2 * bevel, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 3, curveSegments: 9 }).translate(0, 0, bevel - w / 2).rotateY(-Math.PI / 2); };
  const belt = S.glass ? Math.min(...S.glass.map(q => q[1])) : 9, form = g => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), z = p.getZ(i); p.setX(i, p.getX(i) * (1 - .13 * smooth(Math.abs(z), 1.5, 2.45) ** 2) * (1 - .3 * Math.max(0, y - belt) * (S.roof ? 1 : .22))); } return g; }, fin = (g, a = .5) => toCreasedNormals(plain(form(g)), a);
  const W = S.w, front = S.body.reduce((m, q) => Math.max(m, q[0]), 0), rear = S.body.reduce((m, q) => Math.min(m, q[0]), 0), paint = [slab(S.body, W, .08, true)], cab = W - .2;
  if (S.roof) paint.push(slab(S.roof, cab + .01, .02)); for (const q of S.pillars) for (const s of [-1, 1]) paint.push(slab(q, .05, 0).translate(s * (cab / 2 - .015), 0, 0)); both(s => paint.push(box(.2, .13, .1, s * (W / 2 + .06), belt + .1, S.roof ? .82 : 1.2)));
  const glass = [slab(S.glass, S.roof ? cab : W + .012, .015), ...(S.roof ? [] : [slab([[.93, 2.06], [.97, 2.07], [1.69, 1.27], [1.63, 1.25]], W - .3, .01), slab([[-2.52, 1.35], [-2.52, 1.95], [-2.49, 1.95], [-2.5, 1.35]], W - .5, 0)])], dark = [box(W - .36, .16, .06, 0, S.lamp - .3, front - .02), box(W - .3, .14, .06, 0, S.low + .13, rear + .02), box(W - .5, .1, 3.9, 0, S.low, 0)]; // grille, bumper, floor
  both(s => { for (const z of S.roof ? [.86, -.3, -1.22] : [.55, -.55]) dark.push(box(.012, S.roof ? .5 : 1.2, .014, s * (W / 2 - .002), S.low + (S.roof ? .42 : .95), z)); for (const z of S.roof ? [-.12, -1.02] : [-.35]) dark.push(box(.03, .03, .16, s * (W / 2 + .004), belt - .13, z)); });
  const spot = (z, y, h, w) => both(s => box(w, h, .07, s * (W / 2 - .13 - w / 2), y, z)), plate = box(.5, .11, .02, 0, S.low + .28, rear - .012);
  return { paint: fin(mergeGeometries(paint.map(plain)), .55), glass: fin(mergeGeometries(glass.map(plain))), dark: form(mergeGeometries([...dark.map(g => tint(g, 0x0b0c0d)), tint(plate, 0xd8d8d0)])), lamp: form(mergeGeometries(spot(front - .075, S.lamp, .11, .4).map(plain))), tail: form(mergeGeometries(spot(rear + .025, S.tail, .13, .34).map(plain))) };
}

// One car's place and movement; TownView draws it. The same methods as the player's own car in main.js.
export class CityCar {
  constructor(kind, color) { this.kind = kind; this.color = new THREE.Color(color); this.root = new THREE.Group(); this.root.rotation.order = 'YXZ'; this.shadow = { visible: true }; this.spin = this.steer = this.roll = this.pitch = 0; this.brake = false; this.hits = newHits(3); }
  hit(x, y, z, s) { addHit(this.hits, x, y, z, s); }
  mend() { for (const h of this.hits) h.w = 0; }
  pose(x, z, yaw, v, steer, acc, lat, braking, dt) { this.root.position.set(x, 0, z); this.root.rotation.set(0, yaw, 0); this.roll = damp(this.roll, clamp(lat * .004, -.08, .08), 7, dt); this.pitch = damp(this.pitch, clamp(-acc * .003, -.04, .04), 7, dt); this.spin += v * dt / .36; this.steer = -steer * .42; this.brake = braking; }
  tumble(w) { this.root.rotation.set(w.pitch, w.yaw, w.roll); this.root.position.set(0, -.7, 0).applyEuler(this.root.rotation); this.root.position.x += w.x; this.root.position.y += w.y; this.root.position.z += w.z; this.brake = false; }
  lean(y, pitch, roll, air, dt) { this.lx = damp(this.lx ?? 0, pitch, air ? 2.5 : 12, dt); this.lz = damp(this.lz ?? 0, roll, air ? 2 : 12, dt); this.root.position.y = y; this.root.rotation.x = this.lx; this.root.rotation.z = this.lz; this.shadow.visible = !air; }
  env() {}
  dispose() { this.root.removeFromParent(); }
}

export class TownView {
  constructor(T, blob, max = 72, crowd = 90) {
    this.group = new THREE.Group(); this.sets = {}; this.mats = []; this.max = max; const mat = (C, o) => { const m = new C(o); this.mats.push(m); return m; };
    const paint = mat(THREE.MeshPhysicalMaterial, { metalness: .25, roughness: .38, clearcoat: 1, clearcoatRoughness: .06 }), glass = mat(THREE.MeshStandardMaterial, { color: 0x06080a, roughness: .06, metalness: .1 }), dark = mat(THREE.MeshStandardMaterial, { vertexColors: true, roughness: .65 }), glow = mat(THREE.MeshBasicMaterial, {}), trim = mat(THREE.MeshStandardMaterial, { vertexColors: true, roughness: .65 }), beam = mat(THREE.MeshBasicMaterial, {}), cloth = mat(THREE.MeshStandardMaterial, { roughness: .8 }), face = mat(THREE.MeshStandardMaterial, { roughness: .6, vertexColors: true });
    const set = (name, geo, m, n, o = {}) => { const q = new THREE.InstancedMesh(geo, m, n); q.count = 0; q.frustumCulled = false; q.castShadow = o.cast ?? true; q.receiveShadow = o.cast ?? true; q.instanceMatrix.setUsage(THREE.DynamicDrawUsage); q.setColorAt(0, new THREE.Color(1, 1, 1)); q.instanceColor.setUsage(THREE.DynamicDrawUsage); if (o.layer) q.layers.set(o.layer); this.group.add(q); this.sets[name] = q; return q; };
    damageable(paint, 3, null, 'paint'); damageable(glass, 3, null, 'plain'); damageable(trim, 3, null, 'plain'); damageable(beam, 3, null, 'basic'); this.hits = {};
    for (const [k, S] of Object.entries(SPECS)) { const g = carParts(S); set(k + 'paint', g.paint, paint, max); set(k + 'glass', g.glass, glass, max, { cast: false }); set(k + 'dark', g.dark, trim, max); set(k + 'lamp', g.lamp, beam, max, { cast: false }); set(k + 'tail', g.tail, beam, max, { cast: false });
      this.hits[k] = [0, 1, 2].map(i => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(THREE.DynamicDrawUsage); for (const q of Object.values(g)) q.setAttribute('aHit' + i, a); return a; }); }
    const rim = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) rim.push(tint(new THREE.BoxGeometry(.012, .045, .42).rotateX(i * Math.PI / 5).translate(s * .104, 0, 0), 0x8d9196)); for (const s of [-1, 1]) rim.push(tint(new THREE.TorusGeometry(.225, .018, 6, 24).rotateY(Math.PI / 2).translate(s * .1, 0, 0), 0x9da1a6));
    set('wheel', mergeGeometries([tint(new THREE.CylinderGeometry(.33, .33, .2, 22).rotateZ(Math.PI / 2), 0x0c0c0d), tint(new THREE.CylinderGeometry(.245, .245, .206, 18).rotateZ(Math.PI / 2), 0x303338), ...rim]), dark, max * 4);
    const label = (t, w, h, bg, fg) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); g.fillStyle = bg; g.fillRect(0, 0, w, h); g.fillStyle = fg; g.font = `900 ${h * .86}px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, w / 2, h * .54); const m = new THREE.CanvasTexture(c); m.colorSpace = THREE.SRGBColorSpace; m.anisotropy = 4; return m; };
    set('sign', new THREE.BoxGeometry(.62, .17, .2).translate(0, 1.57, -.4), mat(THREE.MeshBasicMaterial, { map: label('TAXI', 128, 36, '#f4c542', '#16181a') }), max, { cast: false });
    set('bar', new THREE.BoxGeometry(.5, .12, .24).translate(0, 1.545, -.4), glow, max * 2, { cast: false });
    const side = mergeGeometries(both(s => new THREE.PlaneGeometry(2.1, .42).rotateY(s * Math.PI / 2).translate(s * .926, .68, -.24))); set('police', side, mat(THREE.MeshStandardMaterial, { map: label('POLICE', 320, 64, '#12264d', '#f4f2ee'), roughness: .5 }), max, { cast: false });
    set('blob', new THREE.PlaneGeometry(3.4, 6.4).rotateX(-Math.PI / 2).translate(0, .02, 0), blob, max, { cast: false, layer: NO_REFLECT });
    const pool = new THREE.PlaneGeometry(6, 13, 1, 1).rotateX(-Math.PI / 2).translate(0, .05, 9), pc = document.createElement('canvas'); pc.width = pc.height = 64; const pg = pc.getContext('2d'), gr = pg.createRadialGradient(32, 40, 2, 32, 34, 31); gr.addColorStop(0, '#fff'); gr.addColorStop(.4, '#666'); gr.addColorStop(1, '#000'); pg.fillStyle = gr; pg.fillRect(0, 0, 64, 64);
    set('pool', pool, mat(THREE.MeshBasicMaterial, { map: new THREE.CanvasTexture(pc), color: new THREE.Color(.5, .45, .36), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }), max, { cast: false, layer: NO_REFLECT });
    // traffic lights: two heads on each post, facing the cars that must stop at it
    const S = T.free.signals, post = mergeGeometries([new THREE.CylinderGeometry(.07, .1, 5.2, 8).translate(0, 2.6, 0), new THREE.BoxGeometry(.12, .12, 4.4).translate(0, 5.15, 2.1), new THREE.BoxGeometry(.34, .98, .26).translate(0, 4.95, 4.2)].map(g => tint(g, 0x1b1d20)));
    const posts = set('post', post, dark, S.length), bulb = new THREE.CircleGeometry(.12, 14), m = new THREE.Matrix4(), e = new THREE.Euler(), q = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1); posts.count = S.length; set('bulb', bulb, glow, S.length * 3, { cast: false }).count = S.length * 3; this.lights = [];
    S.forEach((s, i) => { posts.setMatrixAt(i, m.compose(new THREE.Vector3(s.x, 0, s.z), q.setFromEuler(e.set(0, s.r, 0)), one)); const base = m.clone(); for (let k = 0; k < 3; k++) { this.sets.bulb.setMatrixAt(i * 3 + k, m.copy(base).multiply(new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(.14, 5.25 - k * .3, 4.2))); } this.lights.push(s.alongZ); });
    // people: one jointed figure is posed for each person in turn and its parts copied into the shared meshes
    const cap = (r, l, x = 0, y = 0, z = 0) => new THREE.CapsuleGeometry(r, l, 3, 8).translate(x, y, z), bar = (r, l, y) => new THREE.CapsuleGeometry(r, l, 3, 8).rotateZ(Math.PI / 2).translate(0, y, 0), join = (...g) => mergeGeometries(g.map(plain)), n = crowd, half = (r, a, b) => new THREE.SphereGeometry(r, 14, 8, 0, Math.PI * 2, a, b);
    const head = mergeGeometries([tint(new THREE.SphereGeometry(.115, 18, 14).scale(.88, 1.16, 1).translate(0, .77, .01), 0xffffff), tint(cap(.05, .08, 0, .61), 0xffffff), tint(new THREE.SphereGeometry(.022, 8, 6).scale(.8, 1.3, 1).translate(0, .755, .124), 0xf0d8c8), ...both(s => tint(new THREE.SphereGeometry(.0145, 8, 6).translate(s * .041, .79, .107), 0x0a0a0a)), tint(new THREE.BoxGeometry(.05, .009, .01).translate(0, .705, .11), 0x9a5048)]);
    this.parts = [ // name, joint, geometry, colour key
      ['torso', 'body', join(cap(.15, .24, 0, .32).scale(1.1, 1, .78), bar(.085, .25, .49), bar(.14, .1, .14)), 'shirt'], ['hips', 'body', bar(.145, .1, .01), 'legs'], ['head', 'body', head, 'skin'],
      ['hair', 'body', join(half(.125, 0, 1.75).scale(.93, 1.16, 1.05).rotateX(-.62).translate(0, .785, -.008)), 'hair'], ['long', 'body', join(cap(.085, .14, 0, .68, -.055).scale(1.05, 1, 1)), 'hair'],
      ['arm', 'arm', cap(.054, .23, 0, -.135), 'shirt'], ['fore', 'fore', join(cap(.04, .22, 0, -.12), new THREE.SphereGeometry(.047, 10, 8).scale(.8, 1.2, 1).translate(0, -.29, 0)), 'skin'], ['thigh', 'thigh', cap(.08, .33, 0, -.18), 'legs'], ['shin', 'shin', cap(.06, .34, 0, -.18), 'legs'], ['shoe', 'shin', new THREE.CapsuleGeometry(.048, .15, 4, 10).rotateX(Math.PI / 2).translate(0, -.42, .05), 'shoe'],
    ]; for (const [name, , geo] of this.parts) set('p' + name, geo, name === 'head' ? face : cloth, n * 2);
    const J = (p, x, y) => { const o = new THREE.Object3D(); o.position.set(x, y, 0); p?.add(o); return o; }, root = J(null, 0, 0), body = J(root, 0, .92); this.rig = { root, body, phase: 0, k: 0, legs: both(s => { const a = J(root, s * .095, .9); return [a, J(a, 0, -.39)]; }), arms: both(s => { const a = J(body, s * .215, .49); return [a, J(a, 0, -.28)]; }) };
    this.on = { body: [body], arm: this.rig.arms.map(a => a[0]), fore: this.rig.arms.map(a => a[1]), thigh: this.rig.legs.map(a => a[0]), shin: this.rig.legs.map(a => a[1]) };
  }
  // cars: CityCar list; people: from town.js; t: town clock; night: whether lamps show
  draw(cars, people, t, night, green, dt, cam, menu) {
    const e = cam.matrixWorld.elements, h = Math.hypot(e[8], e[10]) || 1, far = (o, max) => { const x = o.x - e[12], z = o.z - e[14]; const d = Math.hypot(x, z); return d > max || (menu && d < 5) || (x * e[8] + z * e[10]) / h > 22; }; // too far off, well behind the camera, or about to drive through it in the menu
    const S = this.sets, n = {}, v = this.v ??= new THREE.Vector3(), M = new THREE.Matrix4(), B = new THREE.Matrix4(), W = new THREE.Matrix4(), E = new THREE.Euler(), C = this.c ??= new THREE.Color(), one = [1, 1, 1], put = (k, m, r, g, b) => { const q = S[k], i = n[k] ?? 0; if (i >= q.instanceMatrix.count) return; n[k] = i + 1; m.toArray(q.instanceMatrix.array, i * 16); q.instanceColor.array.set([r, g, b], i * 3); }, putC = (k, m, c) => put(k, m, c.r, c.g, c.b);
    for (const c of cars) {
      if (!c.root.visible || c.kind === 'super' || far(c.root.position, 190)) continue; const spec = SPECS[c.kind] ? c.kind : 'sedan', P = SPECS[spec], R = c.root; R.updateMatrix(); M.copy(R.matrix); B.makeRotationFromEuler(E.set(c.pitch, 0, c.roll)).premultiply(M);
      const at = (n[spec + 'paint'] ?? 0) * 4; if (at < this.max * 4) this.hits[spec].forEach((a, i) => c.hits[i].toArray(a.array, at)); putC(spec + 'paint', B, c.color); put(spec + 'glass', B, ...one); put(spec + 'dark', B, ...one); const L = night && !c.dead ? 6 : 1.2, D = c.brake ? 9 : night && !c.dead ? 1.6 : .35; put(spec + 'lamp', B, L, L * .93, L * .8); put(spec + 'tail', B, D, D * .03, D * .03);
      if (c.kind === 'taxi') { const g = night ? 1.8 : 1; put('sign', B, g, g, g); }
      if (c.kind === 'police') { put('police', B, ...one); const f = Math.floor(t * 5) % 2; for (const s of [0, 1]) { const o = c.siren ? (f === s ? 14 : .4) : .5; W.makeTranslation(s ? .27 : -.27, 0, 0).premultiply(B); s ? put('bar', W, o, o * .04, o * .04) : put('bar', W, o * .05, o * .16, o); } }
      for (const z of [P.f, P.b]) for (const s of [-1, 1]) { const k = P.r / .33; W.makeRotationFromEuler(E.set(c.spin, z > 0 ? c.steer : 0, 0, 'YXZ')).scale(v.set(1.05, k, k)).setPosition(s * (P.w / 2 - .12), P.r, z); E.order = 'XYZ'; put('wheel', W.premultiply(M), ...one); }
      if (c.shadow.visible && !c.dead) { put('blob', M, ...one); if (night) put('pool', M, ...one); }
    }
    const rig = this.rig; for (const p of people) {
      if (far(p, 110)) continue;
      rig.phase = p.phase; rig.k = p.k; p.down = p.mode === 'down'; pose(rig, p, dt); p.phase = rig.phase; p.k = rig.k; rig.root.scale.setScalar(p.size); rig.root.updateMatrixWorld(true);
      for (const [name, joint, , key] of this.parts) { if (name === 'long' && !p.long) continue; C.set(p[key] ?? 0x111214); for (const j of this.on[joint]) putC('p' + name, j.matrixWorld, C); }
    }
    this.lights.forEach((z, i) => { const go = green(z, t), soon = go && !green(z, t + 2); for (let k = 0; k < 3; k++) { const on = k === (soon ? 1 : go ? 2 : 0); C.setRGB(...(on ? [[9, .3, .2], [9, 4.5, .3], [.3, 8, 2.2]][k] : [.03, .03, .03])); C.toArray(S.bulb.instanceColor.array, (i * 3 + k) * 3); } }); S.bulb.instanceColor.needsUpdate = true;
    for (const l of Object.values(this.hits)) for (const a of l) a.needsUpdate = true;
    for (const k in S) if (k !== 'post' && k !== 'bulb') { const q = S[k]; q.count = n[k] ?? 0; q.instanceMatrix.needsUpdate = q.instanceColor.needsUpdate = true; }
  }
  dispose() { this.group.removeFromParent(); for (const q of Object.values(this.sets)) { q.geometry.dispose(); q.dispose(); } for (const m of this.mats) { m.map?.dispose(); m.dispose(); } }
}
