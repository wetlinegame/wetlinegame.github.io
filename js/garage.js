// The cars a player can pick. Four are bodies reshaped from the same model with their own parts; the Arrow is built from scratch.
import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { clamp } from './physics.js';
// top: top speed, pull: acceleration, grip: how sharply it turns, slide: how tightly it drifts. 1 is the Apex.
export const CARS = {
  Apex: { top: 1, pull: 1, grip: 1, slide: 1, about: 'Good at everything' },
  Vortex: { top: .965, pull: 1.02, grip: 1.12, slide: 1.02, about: 'Big wing, sharp in corners' },
  Comet: { top: 1.06, pull: .95, grip: .94, slide: 1, about: 'Long tail, highest top speed' },
  Dune: { top: .955, pull: 1.12, grip: 1, slide: 1.12, about: 'Rally car, quick away and easy to drift' },
  Arrow: { top: 1.03, pull: 1.07, grip: 1.08, slide: .85, about: 'Open wheels, fast but hard to drift' },
};
export const stats = id => { const { top, pull, grip, slide } = CARS[id]; return { top, pull, grip, slide }; };

const step = (x, a, b) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const mats = {}, mat = (name, o) => mats[name] ??= Object.assign(new THREE.MeshPhysicalMaterial(o), { name });
const carbon = () => mat('Carbon', { color: 0x0d0e10, roughness: .42, metalness: .3, clearcoat: .6, clearcoatRoughness: .2 }), white = () => mat('White', { color: 0xe9e6df, roughness: .4, clearcoat: 1 }), metal = () => mat('Metal', { color: 0x9a9da2, roughness: .3, metalness: .9 });
const box = (w, h, d, x, y, z, rx = 0) => new THREE.BoxGeometry(w, h, d).rotateX(rx).translate(x, y, z), plain = g => { g = g.index ? g.toNonIndexed() : g; g.deleteAttribute('uv'); return g; };
const both = f => [f(-1), f(1)], rod = (a, b, r) => { const p = new THREE.Vector3(...a), q = new THREE.Vector3(...b), d = q.clone().sub(p); return new THREE.CylinderGeometry(r, r, d.length(), 8).applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())).translate((p.x + q.x) / 2, (p.y + q.y) / 2, (p.z + q.z) / 2); };
const part = (to, m, ...g) => { const o = new THREE.Mesh(mergeGeometries(g.flat().map(plain)), m); to.add(o); return o; };
const side = (pts, w, x) => new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(q => new THREE.Vector2(...q))), { depth: w, bevelEnabled: false }).translate(0, 0, -w / 2).rotateY(-Math.PI / 2).translate(x, 0, 0); // a plate seen from the side: [z, y]
function foil(w, chord, thick, x, y, z, tilt, bow = 0) { // wing section; bow lowers or raises the middle
  const s = new THREE.Shape(), n = 14; for (let i = 0; i <= n; i++) { const t = i / n; s[i ? 'lineTo' : 'moveTo'](chord * (.5 - t), thick * 2.6 * Math.sqrt(t) * (1 - t)); } s.lineTo(chord * .5, 0);
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false, steps: 12 }).translate(0, 0, -w / 2).rotateY(-Math.PI / 2).rotateX(tilt), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + bow * (1 - (2 * p.getX(i) / w) ** 2)); return toCreasedNormals(plain(g.translate(x, y, z)), .6);
}
function loft(rings, n = 28) { // rings: [z, centre x, centre y, half width, half height, squareness]
  const P = [], I = []; for (const [z, x, y, w, h, q = 2.4] of rings) for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); P.push(x + Math.sign(c) * Math.abs(c) ** (2 / q) * w, y + Math.sign(s) * Math.abs(s) ** (2 / q) * h, z); }
  for (let r = 0; r < rings.length - 1; r++) for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n, c = a + n, d = b + n; I.push(a, c, b, b, c, d); }
  for (const [r, f] of [[0, 1], [rings.length - 1, 0]]) { const m = P.length / 3; P.push(rings[r][1], rings[r][2], rings[r][0]); for (let i = 0; i < n; i++) { const a = r * n + i, b = r * n + (i + 1) % n; f ? I.push(m, a, b) : I.push(m, b, a); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return toCreasedNormals(g, .7);
}

// Per car: move(x, y, z) reshapes the body; wheels scales them; parts(body) adds bodywork.
const KITS = {
  Apex: { move: (x, y, z) => [x, y, z], parts() {} },
  Vortex: {
    move: (x, y, z) => [x * (1 + .05 * step(Math.abs(z), .7, 1.5) * step(.95 - y, 0, .3)), y - .035, z], stripe: 1,
    parts: b => {
      part(b, carbon(), foil(1.86, .4, .05, 0, 1.27, -1.93, .16, .03), foil(1.7, .15, .025, 0, 1.36, -2.12, .5, .03), both(s => side([[-1.68, 1.16], [-2.24, 1.14], [-2.26, 1.42], [-1.76, 1.36]], .022, s * .94)), both(s => side([[-1.55, .86], [-1.72, .86], [-1.98, 1.27], [-1.84, 1.29]], .03, s * .46)),
        box(1.86, .03, .34, 0, .115, 2.12), both(s => side([[1.95, .1], [2.3, .1], [2.24, .27], [2, .24]], .02, s * .93)), both(s => box(.09, .035, 1.95, s * 1.0, .13, .08)), both(s => foil(.26, .16, .03, s * .9, .36, 2.12, .35)), [-.5, -.25, 0, .25, .5].map(x => side([[-1.72, .13], [-2.24, .2], [-2.24, .36], [-1.8, .22]], .018, x)));
    },
  },
  Comet: {
    move: (x, y, z) => { const t = step(-z, 1.62, 2.02), n = step(z, 1.9, 2.3); return [x * (1 - .14 * t), y - .03 - .05 * t * step(y, .6, 1), z - .52 * t + .16 * n]; },
    parts: b => {
      part(b, carbon(), side([[-.5, 1.17], [-1.2, 1.0], [-2.35, .8], [-2.46, 1.2], [-2.2, 1.22], [-1.1, 1.14]], .03, 0), both(s => side([[-1.75, .13], [-2.5, .22], [-2.52, .4], [-1.9, .26]], .02, s * .55)), box(1.7, .025, .2, 0, .11, 2.3)); part(b, white(), side([[-2.3, 1.0], [-2.405, 1.0], [-2.46, 1.2], [-2.2, 1.22]], .034, 0));
      part(b, metal(), both(s => new THREE.CylinderGeometry(.045, .045, .12, 18).rotateX(Math.PI / 2).translate(s * .12, .36, -2.47)));
    },
  },
  Dune: {
    move: (x, y, z) => [x * (1 + .03 * step(.95 - y, 0, .3)), y + .15 + .1 * step(y, .8, 1.15), z * .985], wheels: 1.13, stripe: 2,
    parts: b => {
      const L = [-.48, -.16, .16, .48]; part(b, carbon(), box(1.36, .03, .06, 0, 1.375, .3), L.map(x => new THREE.CylinderGeometry(.115, .1, .1, 24).rotateX(Math.PI / 2).translate(x, 1.47, .3)), rod([-.66, 1.38, .3], [-.66, 1.36, -.62], .018), rod([.66, 1.38, .3], [.66, 1.36, -.62], .018), rod([-.66, 1.37, -.62], [.66, 1.37, -.62], .018),
        both(s => box(.3, .34, .02, s * .88, .34, -1.83, -.12)), both(s => box(.26, .24, .02, s * .9, .3, .98, -.12)), loft([[.12, 0, 1.4, .17, .05], [.02, 0, 1.43, .19, .075], [-.35, 0, 1.4, .17, .04]], 20));
      part(b, metal(), rod([-.5, .34, 2.3], [.5, .34, 2.3], .03), rod([-.42, .62, 2.27], [.42, .62, 2.27], .028), both(s => rod([s * .5, .34, 2.3], [s * .42, .62, 2.27], .028)), both(s => rod([s * .3, .34, 2.3], [s * .3, .3, 2], .025)), box(.8, .025, .34, 0, .27, 2.1, .5)); part(b, mat('Headlight', { color: 0xffffff }), L.map(x => new THREE.CircleGeometry(.092, 22).translate(x, 1.47, .352)));
    },
  },
};

function reshape(src, kit) { // bakes every body part into car space, moves the points and adds the kit
  const root = src.clone(true), v = new THREE.Vector3(), q = new THREE.Vector3(), body = root.getObjectByName('Body'); root.updateMatrixWorld(true); const inv = body.matrixWorld.clone().invert(), list = []; body.traverse(o => o.isMesh && list.push(o));
  for (const o of list) {
    const g = new THREE.BufferGeometry(), M = inv.clone().multiply(o.matrixWorld), N = new THREE.Matrix3().getNormalMatrix(M), p = o.geometry.attributes.position, n = o.geometry.attributes.normal, A = new Float32Array(p.count * 3), B = new Float32Array(p.count * 3), e = .004;
    for (let i = 0; i < p.count; i++) { // normals follow the bend: carried through its slope at that point
      v.fromBufferAttribute(p, i).applyMatrix4(M); const a = kit.move(v.x, v.y, v.z), X = kit.move(v.x + e, v.y, v.z), Y = kit.move(v.x, v.y + e, v.z), Z = kit.move(v.x, v.y, v.z + e), J = new THREE.Matrix3().set(...[0, 1, 2].flatMap(k => [X[k] - a[k], Y[k] - a[k], Z[k] - a[k]].map(d => d / e))).invert().transpose();
      A.set(a, i * 3); q.fromBufferAttribute(n, i).applyMatrix3(N).applyMatrix3(J).normalize().toArray(B, i * 3); }
    g.setAttribute('position', new THREE.BufferAttribute(A, 3)); g.setAttribute('normal', new THREE.BufferAttribute(B, 3)); for (const k of ['uv', 'uv1']) if (o.geometry.attributes[k]) g.setAttribute(k, o.geometry.attributes[k]); g.setIndex(o.geometry.index);
    const m = new THREE.Mesh(g, o.material); m.name = o.name; if (kit.stripe && /^Paint 1/.test(o.material.name)) m.userData.stripe = kit.stripe; o.removeFromParent(); body.add(m);
  }
  for (const o of [...body.children]) if (!o.isMesh) o.removeFromParent();
  if (kit.wheels) root.traverse(o => { if (/^Wheel(Front|Rear)[LR]$/.test(o.name)) { o.scale.setScalar(kit.wheels); o.position.y *= kit.wheels; o.position.x *= 1.02; } }); kit.parts(body); return root;
}

function formula() { // open wheels, wings front and back, driver under a halo
  const root = new THREE.Group(), b = new THREE.Group(); b.name = 'Body'; root.add(b); root.userData.slim = .5; // hits land on the narrow body, not in the gap beside it
  const paint = mat('Paint 1', { color: 0xffffff }), rubber = mat('Tyre', { color: 0x0b0b0c, roughness: .85 }), band = mat('Band', { color: 0xd9b21a, roughness: .7 });
  part(b, paint, loft([[2.5, 0, .27, .05, .035], [2.42, 0, .28, .1, .06], [2.05, 0, .33, .135, .09], [1.5, 0, .4, .19, .14, 2.8], [.95, 0, .44, .27, .19, 3], [.5, 0, .44, .35, .21, 3.2], [0, 0, .42, .38, .22, 3.4], [-.6, 0, .42, .36, .24, 3], [-1.2, 0, .4, .24, .22], [-1.9, 0, .38, .11, .12], [-2.08, 0, .38, .07, .08]]),
    loft([[-.28, 0, .84, .1, .13], [-.42, 0, .82, .15, .19], [-.8, 0, .7, .15, .24], [-1.3, 0, .56, .1, .2], [-1.85, 0, .46, .04, .1]]), both(s => loft([[.38, s * .56, .4, .2, .16, 3.4], [.1, s * .57, .4, .235, .18, 3.4], [-.45, s * .53, .37, .22, .17, 3], [-1, s * .4, .33, .16, .13, 2.6], [-1.45, s * .24, .3, .07, .08]])), side([[-.75, .85], [-1.72, .52], [-1.8, .86], [-1, .93]], .018, 0), foil(1.86, .34, .03, 0, .15, 2.36, .06, .02));
  part(b, white(), foil(1.8, .17, .022, 0, .215, 2.17, .3, -.01), both(s => side([[2.1, .1], [2.58, .1], [2.56, .22], [2.12, .33]], .02, s * .94)), foil(1.0, .2, .03, 0, .93, -2.17, .55), both(s => box(.012, .035, .7, s * .39, .52, .15)));
  part(b, carbon(), foil(1.0, .34, .04, 0, .82, -1.97, .2), both(s => side([[-1.72, .4], [-2.3, .5], [-2.32, 1.03], [-1.8, 1.0]], .02, s * .52)), both(s => rod([s * .06, .42, -1.9], [s * .06, .82, -2], .02)), box(1.34, .025, 2.5, 0, .1, -.42), [-.36, -.18, 0, .18, .36].map(x => side([[-1.6, .1], [-2.2, .16], [-2.2, .3], [-1.7, .16]], .014, x)),
    loft([[.46, 0, .635, .15, .01], [.3, 0, .64, .22, .035], [-.2, 0, .64, .22, .05], [-.3, 0, .64, .16, .02]]), both(s => rod([s * .22, .66, -.22], [s * .2, .87, .12], .026)), both(s => rod([s * .2, .87, .12], [0, .86, .42], .026)), rod([0, .86, .42], [0, .6, .56], .022), both(s => loft([[.395, s * .56, .4, .19, .15, 3.4], [.3, s * .56, .4, .203, .163, 3.4]])), loft([[-.262, 0, .84, .09, .12], [-.3, 0, .84, .104, .134]]),
    both(s => [rod([s * .16, .36, 1.62], [s * .7, .3, 1.55], .016), rod([s * .2, .36, 1.3], [s * .7, .3, 1.55], .016), rod([s * .17, .5, 1.6], [s * .7, .46, 1.55], .014), rod([s * .2, .5, 1.36], [s * .7, .46, 1.55], .014), rod([s * .16, .3, -1.55], [s * .7, .3, -1.4], .018), rod([s * .24, .3, -1.1], [s * .7, .3, -1.4], .018), rod([s * .15, .46, -1.5], [s * .7, .47, -1.4], .016)]).flat(), both(s => [rod([s * .3, .6, .62], [s * .52, .7, .62], .01), box(.16, .08, .05, s * .57, .72, .62)]).flat());
  part(b, white(), new THREE.SphereGeometry(.135, 24, 18).scale(.95, 1.05, 1.12).translate(0, .77, -.02)); part(b, mat('Visor', { color: 0x050607, roughness: .05, clearcoat: 1 }), new THREE.SphereGeometry(.137, 24, 8, 0, Math.PI, 1.2, .62).scale(.96, 1.05, 1.15).translate(0, .77, -.018));
  part(b, mat('Headlight', { color: 0xffffff }), both(s => box(.09, .025, .02, s * .87, .27, 2.29))); part(b, mat('Brakelight', { color: 0x300000 }), box(.09, .16, .03, 0, .4, -2.1), both(s => box(.02, .3, .02, s * .52, .74, -2.32)));
  for (const [name, z, w, y] of [['Front', 1.55, .32, .355], ['Rear', -1.4, .42, .37]]) for (const [tag, s] of [['L', 1], ['R', -1]]) {
    const h = new THREE.Group(), spin = new THREE.Group(), r = y; h.name = `Wheel${name}${tag}`; spin.name = h.name + 'Spin'; h.position.set(s * (.95 - w / 2), y, z); h.add(spin); root.add(h);
    const tyre = new THREE.LatheGeometry([[.2, -w / 2 + .02], [.27, -w / 2], [r - .03, -w / 2 + .012], [r, -w / 2 + .05], [r, w / 2 - .05], [r - .03, w / 2 - .012], [.27, w / 2], [.2, w / 2 - .02]].map(q => new THREE.Vector2(...q)), 40).rotateZ(Math.PI / 2); part(spin, rubber, toCreasedNormals(plain(tyre), .6)); part(spin, band, both(q => new THREE.TorusGeometry(.295, .007, 6, 40).rotateY(Math.PI / 2).translate(q * w / 2, 0, 0)));
    part(spin, carbon(), new THREE.CylinderGeometry(.205, .205, w - .08, 28).rotateZ(Math.PI / 2)); part(spin, metal(), [0, 1, 2, 3, 4].map(k => new THREE.BoxGeometry(.02, .035, .38).rotateX(k * Math.PI / 5).translate(s * (w / 2 - .03), 0, 0)), new THREE.CylinderGeometry(.04, .04, .05, 12).rotateZ(Math.PI / 2).translate(s * (w / 2 - .02), 0, 0));
  }
  return root;
}
const made = {};
export function model(id, base, tag) { return made[id + tag] ??= id === 'Arrow' ? (made.Arrow ??= formula()) : reshape(base, KITS[id]); } // tag: 'full' or 'lod', which base this is
// stripes painted in the shader, so their edges stay sharp; see damage.js for where this goes
export const stripes = kind => !kind ? '' : `{ float a, w; ${kind === 1 ? 'a = abs(abs(vCar.x) - .2) - .085; w = fwidth(vCar.x); a = smoothstep(w, -w, a) * smoothstep(.15, .3, vCarN.y);' : 'float d = vCar.z * .8 + vCar.y; w = fwidth(d); a = max(smoothstep(w, -w, abs(d - .5) - .13), smoothstep(w, -w, abs(d - .14) - .06)) * smoothstep(.3, .5, abs(vCarN.x));'} diffuseColor.rgb = mix(diffuseColor.rgb, ${kind === 1 ? 'vec3(.82, .8, .76)' : 'vec3(.9, .62, .05)'}, a); }`;
