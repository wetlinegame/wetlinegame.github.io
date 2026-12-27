// Scenery: the wet road, rails and gantry every circuit shares, plus three themes (alpine, canyon, city).
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { HALF, RAIL, PITCH, STREETS, BLOCK, clamp, lerp } from './physics.js';

export const SUN = new THREE.Vector3(Math.cos(.62832) * .945, .326, Math.sin(.62832) * .945).normalize(); // lines up with the sun in both HDRIs, a little higher so shadows stay readable
export const NO_REFLECT = 1; // layer for things the planar reflection must skip

// ---------- helpers ----------
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const smooth = (x, a, b) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function tileNoise(size, cells, r = rnd) { // tileable value noise, 0..1
  const g = Array.from({ length: cells * cells }, r), o = new Float32Array(size * size), f = t => t * t * (3 - 2 * t);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size * cells, v = y / size * cells, i = u | 0, j = v | 0, a = f(u - i), b = f(v - j), i1 = (i + 1) % cells, j1 = (j + 1) % cells;
    o[y * size + x] = lerp(lerp(g[j * cells + i], g[j * cells + i1], a), lerp(g[j1 * cells + i], g[j1 * cells + i1], a), b);
  }
  return o;
}
function sumNoise(size, list) { const o = new Float32Array(size * size); for (const [c, w] of list) { const n = tileNoise(size, c); for (let i = 0; i < o.length; i++) o[i] += n[i] * w; } return o; }
function dataTexture(size, fn) {
  const d = new Uint8Array(size * size * 4); for (let i = 0; i < size * size; i++) { const c = fn(i % size, i / size | 0, i); for (let k = 0; k < 4; k++) d[i * 4 + k] = clamp(c[k], 0, 1) * 255; }
  const t = new THREE.DataTexture(d, size, size); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
// xy = surface slope, z = height, w = stone tint
function asphaltTexture() {
  const S = 512, h = sumNoise(S, [[170, .55], [96, .3], [12, .25]]), tint = sumNoise(S, [[128, .6], [40, .4]]), at = (x, y) => h[((y + S) % S) * S + (x + S) % S];
  return dataTexture(S, (x, y, i) => [.5 + (at(x + 1, y) - at(x - 1, y)) * 1.1, .5 + (at(x, y + 1) - at(x, y - 1)) * 1.1, h[i], tint[i]]);
}
// four independent fields: broad fbm, fine fbm, puddle shape, blade streaks
function noiseTexture() {
  const S = 256, a = sumNoise(S, [[4, .5], [8, .25], [16, .15], [32, .1]]), b = sumNoise(S, [[16, .4], [32, .3], [64, .2], [128, .1]]), c = sumNoise(S, [[6, .55], [13, .3], [40, .15]]), d = sumNoise(S, [[128, .6], [64, .4]]);
  return dataTexture(S, (x, y, i) => [a[i], b[i], c[i], d[i]]);
}
const canvasTexture = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };

export const uni = { // uniforms shared by the patched PBR materials
  tNoise: { value: null }, tAsphalt: { value: null }, tRefl: { value: null }, uReflMat: { value: new THREE.Matrix4() }, uReflOn: { value: 1 },
  uTime: { value: 0 }, uGallery: { value: new THREE.Vector2() },
  uWet: { value: 1 }, uLamp: { value: new THREE.Vector4(30, 0, RAIL - 2.6, 8.4) }, // lamp: spacing, brightness, lateral position, height
};

const PLANAR = /* glsl */`
uniform sampler2D tRefl; uniform mat4 uReflMat; uniform float uReflOn;
vec3 planar(vec3 wp, vec2 slope, float rough){
  vec4 q = uReflMat * vec4(wp, 1.); vec2 uv = q.xy / q.w + slope * .09;
  float j = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), l = rough * 7.; vec3 c = vec3(0.);
  // rough wet surfaces smear reflections vertically, so take taps along the screen's y axis
  for (int i = 0; i < 6; i++) { float t = (float(i) + j) / 6.; c += min(textureLod(tRefl, uv + vec2(0., (t - .35) * rough * .22), l * .72).rgb, vec3(24.)); }
  return c / 6.;
}
`;
function patch(mat, { vert = '', vertMain = '', frag = '', albedo = '', rough = '', normal = '', light = '' }) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vW;${vert}`)
      .replace('#include <fog_vertex>', `#include <fog_vertex>\nvec4 wp4 = vec4(transformed, 1.);\n#ifdef USE_INSTANCING\nwp4 = instanceMatrix * wp4;\n#endif\nvW = (modelMatrix * wp4).xyz;${vertMain}`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; uniform sampler2D tNoise, tAsphalt; uniform float uTime; uniform vec2 uGallery; uniform float uWet; uniform vec4 uLamp;${frag}`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n${albedo}`).replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${rough}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${normal}`).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${light}`);
  };
  mat.customProgramCacheKey = () => albedo + rough + normal + light + frag;
  return mat;
}

export function buildWorld(T, { detail, theme, title }) {
  seed = 7; const alpine = theme === 'alpine', canyon = theme === 'canyon', city = theme === 'city', F = T.free; uni.uWet.value = canyon ? .3 : 1;
  const CLEAR = RAIL + 5; // nothing solid stands closer to the centre line than this
  uni.tNoise.value ??= noiseTexture(); uni.tAsphalt.value ??= asphaltTexture();
  const world = new THREE.Group(), dummy = new THREE.Object3D(), add = (g, m, o = {}) => { const me = new THREE.Mesh(g, m); Object.assign(me, o); world.add(me); return me; };

  // Extrudes a cross-section [[lateral, height], ...] along the circuit from sample i0 for n steps.
  function ribbon(section, i0 = 0, n = T.N, side = 1) {
    const P = [], U = [], I = [], w = section.length;
    for (let r = 0; r <= n; r++) { const i = (i0 + r + T.N) % T.N; for (const [lat, y] of section) { P.push(T.x[i] - T.tz[i] * lat * side, y, T.z[i] + T.tx[i] * lat * side); U.push(lat * side, (i0 + r) * T.step, T.k[i]); } }
    for (let r = 0; r < n; r++) for (let c = 0; c < w - 1; c++) { const a = r * w + c, b = a + w; side > 0 ? I.push(a, a + 1, b, a + 1, b + 1, b) : I.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aRoad', new THREE.Float32BufferAttribute(U, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }
  const gN = 76; // rock gallery length in samples; placed on the straightest stretch whose right side faces the sun
  let gal = 0; { let best = 1e9; for (let i = 0; i < T.N; i++) { let c = 0; for (let j = 0; j < gN; j++) c = Math.max(c, Math.abs(T.k[(i + j) % T.N])); const facing = -T.tz[i] * SUN.x + T.tx[i] * SUN.z, s = i * T.step; if (s > 300 && s < T.length - 300 && facing > .45 && c - facing * .004 < best) { best = c - facing * .004; gal = i; } } }
  uni.uGallery.value.set(...(alpine ? [gal * T.step, (gal + gN) * T.step] : [-9999, -9998]));

  // ---- road: one PBR material with aggregate, puddles, paint and kerbs, mixed with the planar reflection
  const road = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 }), {
    vert: 'attribute vec3 aRoad; varying vec3 vRoad;', vertMain: 'vRoad = aRoad;',
    frag: 'varying vec3 vRoad;' + PLANAR + `
      float line(float x, float c, float w){ float f = fwidth(x); return smoothstep(w + f, w - f, abs(x - c)); }`,
    albedo: `
      vec4 as = texture2D(tAsphalt, vW.xz * .42), mac = texture2D(tNoise, vW.xz * .006), fine = texture2D(tNoise, vW.xz * .05);
      float lat = vRoad.x, al = abs(lat);
      float lane = smoothstep(1.1, .2, abs(mod(al, 7.2) - 3.6)) * .12;                       // polished wheel tracks
      float puddle = smoothstep(.53, .64, texture2D(tNoise, vW.xz * .021).b + (mac.r - .5) * .55 + lane * .5 + smoothstep(8.5, 11., al) * .06 - (1. - uWet) * .11);
      float wet = clamp((.45 + mac.g * .3 + lane) * uWet + puddle, 0., 1.);
      vec3 alb = mix(vec3(.052, .054, .058), vec3(.12, .117, .112), as.w * .6 + as.z * .3) * (.8 + fine.g * .4);
      float paint = 0.;
      paint += line(al, ${(HALF - .45).toFixed(2)}, .09);
      ${F ? `float run = mod(vRoad.y, ${BLOCK.toFixed(2)}), ends = min(run, ${BLOCK.toFixed(2)} - run); // zebra crossing and stop line where the street meets a junction
      paint = max(paint * step(6.5, ends), step(1.2, ends) * step(ends, 4.4) * step(.5, fract(lat / 1.3)) * step(al, 10.4)); paint = max(paint, step(5.6, ends) * step(ends, 6.1) * step(al, 10.4));` : ''}
      paint += line(al, 3.6, .07) * step(fract(vRoad.y / 12.), .4)${F ? ' * step(6.5, ends)' : ''};
      paint *= smoothstep(.2, .5, fine.g + as.z * .35);
      alb = mix(alb, vec3(.62), paint * .85);
      float bend = smoothstep(.0045, .0065, abs(vRoad.z)), kerb = bend * smoothstep(${(HALF - .02).toFixed(2)}, ${(HALF + .02).toFixed(2)}, al) * step(al, ${(HALF + 1.1).toFixed(2)});
      alb = mix(alb, mix(vec3(.6), vec3(.5, .012, .015), step(.5, fract(vRoad.y / 3.))), kerb * .92);
      float sl = step(abs(vRoad.y - 1.), 1.) * step(al, ${HALF.toFixed(2)});       // start line
      alb = mix(alb, vec3(mod(floor(vRoad.y) + floor(lat / 1.), 2.) * .7 + .02), sl * .9);
      diffuseColor.rgb = alb * mix(1., .55, wet * (1. - paint * .6));`,
    rough: `roughnessFactor = mix(mix(.68, .3, wet), .035, puddle); roughnessFactor = mix(roughnessFactor, .34, max(paint, kerb) * (1. - puddle));`,
    normal: `
      vec2 slope = (as.xy - .5) * mix(.75, .025, puddle) * smoothstep(90., 8., length(vViewPosition));
      float rip = uTime * 1.6; vec2 rq = vW.xz * 1.3;
      slope += puddle * .006 * vec2(sin(rq.x * 5. + rip * 3.) + sin(rq.y * 7. - rip * 4.), cos(rq.y * 6. + rip * 3.5) + cos(rq.x * 8. + rip * 2.));
      normal = normalize((viewMatrix * vec4(-slope.x, 1., -slope.y, 0.)).xyz);`,
    light: `
      float inG = smoothstep(uGallery.x, uGallery.x + 12., vRoad.y) * smoothstep(uGallery.y, uGallery.y - 12., vRoad.y);
      reflectedLight.indirectDiffuse *= 1. - .5 * inG;
      float nv = saturate(dot(geometryNormal, geometryViewDir));
      float fr = .025 + .975 * pow(1. - nv, 5.); fr *= mix(.34 * mix(.25, 1., wet), 1., smoothstep(.45, .04, roughnessFactor));
      vec2 lq = vec2(al - uLamp.z, (fract(vRoad.y / uLamp.x) - .5) * uLamp.x); float lh = uLamp.w * uLamp.w; // street-light pools
      reflectedLight.directDiffuse += diffuseColor.rgb * uLamp.y * pow(lh / (lh + dot(lq, lq)), 2.) * vec3(1., .74, .48);
      vec3 mir = planar(vW, slope, roughnessFactor) * fr;
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular * (1. - .5 * inG), mir, uReflOn);`,
  });
  const roadMesh = add(F ? streets() : ribbon([[-RAIL - .3, -.02], [-HALF - 1.1, 0], [-HALF, 0], [0, 0], [HALF, 0], [HALF + 1.1, 0], [RAIL + .3, -.02]]), road, { receiveShadow: true, frustumCulled: false }); roadMesh.layers.set(NO_REFLECT);

  function streets() { // one quad per stretch of street and one per crossing; the shader paints them from (across, along)
    const P = [], U = [], I = [], W = RAIL + .3, L = BLOCK, quad = (pts, uv) => { const b = P.length / 3; pts.forEach(([x, z], i) => { P.push(x, 0, z); U.push(...uv[i], 0); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    for (const g of F.segs) { const c = [[-L / 2, -W], [L / 2, -W], [L / 2, W], [-L / 2, W]]; quad(c.map(([a, b]) => { const p = g.at(a, b); return [p.x, p.z]; }), c.map(([a, b]) => [b, L * 20.5 + a])); }
    for (let i = -STREETS; i <= STREETS; i++) for (let j = -STREETS; j <= STREETS; j++) { const x = i * PITCH, z = j * PITCH; quad([[x - RAIL, z - RAIL], [x + RAIL, z - RAIL], [x + RAIL, z + RAIL], [x - RAIL, z + RAIL]], [[.4, L * 20.5], [.6, L * 20.5], [.6, L * 20.5 + .1], [.4, L * 20.5 + .1]]); }
    for (let k = 0; k < I.length; k += 3) { const [a, b, c] = [I[k], I[k + 1], I[k + 2]].map(q => q * 3); if ((P[b] - P[a]) * (P[c + 2] - P[a + 2]) - (P[b + 2] - P[a + 2]) * (P[c] - P[a]) > 0) [I[k + 1], I[k + 2]] = [I[k + 2], I[k + 1]]; } // face up
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('aRoad', new THREE.Float32BufferAttribute(U, 3)); g.setIndex(I); g.computeVertexNormals(); return g;
  }

  // ---- terrain
  let area = 0; for (let i = 0; i < T.N; i++) { const j = (i + 1) % T.N; area += T.x[i] * T.z[j] - T.x[j] * T.z[i]; }
  const nz = uni.tNoise.value.image.data, noise = (x, z, k) => { // bilinear lookup in the shared noise texture
    const u = ((x % 256) + 256) % 256, v = ((z % 256) + 256) % 256, i = u | 0, j = v | 0, a = u - i, b = v - j, g = (p, q) => nz[((q & 255) * 256 + (p & 255)) * 4 + k] / 255;
    return lerp(lerp(g(i, j), g(i + 1, j), a), lerp(g(i, j + 1), g(i + 1, j + 1), a), b);
  };
  const near = (x, z) => { let b = 1e9, bi = 0; for (let i = 0; i < T.N; i += 6) { const d = (T.x[i] - x) ** 2 + (T.z[i] - z) ** 2; if (d < b) { b = d; bi = i; } } const side = -(x - T.x[bi]) * T.tz[bi] + (z - T.z[bi]) * T.tx[bi]; return [Math.sqrt(b), side * area > 0]; };
  const height = (x, z) => {
    const [d, inside] = near(x, z), lake = Math.hypot((x + 60) / 215, (z + 45) / 125), r = Math.hypot(x, z) || 1;
    const toSun = (x * SUN.x + z * SUN.z) / r / Math.hypot(SUN.x, SUN.z), valley = lerp(1, .16, smooth(toSun, .72, .95)); // the range opens towards the sun
    const ridge = 1 - Math.abs(noise(x * .075 + 31, z * .075 + 7, 0) * 2 - 1) * 1.6, fine = noise(x * .35, z * .35, 1) - .5;
    if (city) return -.07;
    if (canyon) { // stepped mesas: flat tops and sheer faces, lower towards the sun
      const m = noise(x * .11 + 90, z * .11 + 40, 0) * .75 + noise(x * .45, z * .45, 1) * .25, reach = smooth(d, 26, 80), step1 = smooth(m, .47, .51), step2 = smooth(m, .56, .6), step3 = smooth(m, .65, .69);
      return smooth(d, CLEAR, 45) * noise(x * .4, z * .4, 1) * 4 + reach * (step1 * 26 + step2 * 34 + step3 * 38) * (inside ? .8 : 1.15) * lerp(valley, 1, .25) + smooth(d, 330, 700) * 120 * valley - .07;
    }
    let h = smooth(d, CLEAR, 65) * (noise(x * .3, z * .3, 0) - .28) * 9;
    h += smooth(d, 40, 520) ** 1.25 * (120 + ridge * 170 + fine * 60) * valley * (inside ? .22 : 1);
    h = lerp(h, -9, smooth(lake, 1.18, .8) * smooth(d, CLEAR - 1, 44));
    return h - .07;
  };
  const S = 2800, G = F ? 60 : (canyon ? 1.3 : 1) * (detail > .6 ? 300 : 200) | 0, tg = new THREE.PlaneGeometry(S, S, G, G).rotateX(-Math.PI / 2), tp = tg.attributes.position;
  for (let i = 0; i < tp.count; i++) { // denser vertices towards the middle, where the player is
    const f = v => { const u = v / (S / 2); return (u * .55 + u ** 3 * .45) * S / 2; }, x = f(tp.getX(i)), z = f(tp.getZ(i)); tp.setXYZ(i, x, height(x, z), z);
  }
  tg.computeVertexNormals(); tg.computeBoundingSphere();
  const land = patch(new THREE.MeshStandardMaterial({ roughness: .95, metalness: 0 }), {
    vert: 'varying vec3 vN;', vertMain: 'vN = normal;', frag: 'varying vec3 vN;',
    albedo: `
      vec4 n1 = texture2D(tNoise, vW.xz * .012), n2 = texture2D(tNoise, vW.xz * .11), n3 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 1.7) * .021), n4 = texture2D(tNoise, vW.xz * .7);
      float up = normalize(vN).y, rk = smoothstep(.86, .7, up + (n1.g - .5) * .25), sn = 0.; vec3 alb;` + (alpine ? `
      vec3 grass = mix(vec3(.055, .075, .02), vec3(.17, .135, .042), smoothstep(.35, .65, n1.r)) * (.55 + n2.g * .55 + n4.g * .5);
      vec3 rock = mix(vec3(.085, .082, .085), vec3(.23, .215, .2), n3.g * .7 + n2.g * .3) * (.7 + n3.r * .6);
      vec3 soil = vec3(.09, .068, .046) * (.6 + n2.g * .8);
      sn = smoothstep(95., 150., vW.y + (n1.r - .5) * 120.) * smoothstep(.55, .78, up + (n2.g - .5) * .3);
      alb = mix(grass, rock, rk); alb = mix(alb, soil, smoothstep(1.1, -.4, vW.y + (n2.r - .5) * 1.6) * smoothstep(-.02, -.3, vW.y) * .9 + smoothstep(.62, .75, n2.g) * .35 * (1. - rk));
      alb = mix(alb, vec3(.72, .76, .82), sn);` : canyon ? `
      vec3 sand = mix(vec3(.33, .155, .07), vec3(.47, .27, .14), n1.r) * (.65 + n2.g * .4 + n4.g * .25);
      float y = vW.y + (n1.g - .5) * 7. + (n2.r - .5) * 1.5, band = texture2D(tNoise, vec2(.37, y * .021)).g, thin = texture2D(tNoise, vec2(.71, y * .075)).g;
      vec3 strata = mix(vec3(.22, .062, .028), vec3(.52, .23, .1), smoothstep(.35, .65, band)); strata = mix(strata, vec3(.62, .4, .24), smoothstep(.6, .7, thin) * .7) * (.55 + n3.g * .75);
      alb = mix(sand, strata, rk);` : `
      alb = vec3(.06, .061, .065) * (.7 + n2.g * .6); vec2 tile = abs(fract(vW.xz / 2.4) - .5); alb *= 1. - .4 * smoothstep(.475, .49, max(tile.x, tile.y));`) + ' diffuseColor.rgb = alb;',
    rough: city ? 'roughnessFactor = .32;' : 'roughnessFactor = mix(.95, .55, sn);',
    normal: `{ vec2 e = (vec2(texture2D(tNoise, vW.xz * .11 + vec2(.004, 0.)).g, texture2D(tNoise, vW.xz * .11 + vec2(0., .004)).g) - n2.g) * mix(${city ? '.35' : '3.'}, 7., rk) * smoothstep(400., 20., length(vViewPosition));
      vec3 wn = normalize(normalize(vN) + vec3(-e.x, 0., -e.y)); normal = normalize((viewMatrix * vec4(wn, 0.)).xyz); }`,
  });
  add(tg, land, { receiveShadow: true });

  // ---- lake, shares the road's planar reflection
  if (alpine) {
  const lakeMat = patch(new THREE.MeshStandardMaterial({ color: 0x05161a, roughness: .06, metalness: 0 }), {
    frag: PLANAR,
    normal: `vec2 slope = (texture2D(tNoise, vW.xz * .03 + uTime * .006).rg + texture2D(tNoise, vW.zx * .047 - uTime * .008).gr - 1.) * .11 * smoothstep(700., 60., length(vViewPosition));
      normal = normalize((viewMatrix * vec4(-slope.x, 1., -slope.y, 0.)).xyz);`,
    light: `float fr = .02 + .98 * pow(1. - saturate(dot(geometryNormal, geometryViewDir)), 5.);
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, planar(vW, slope * .8, .1) * fr, uReflOn);`,
  });
  const lake = add(new THREE.PlaneGeometry(620, 420).rotateX(-Math.PI / 2), lakeMat); lake.position.set(-60, -1.1, -45); lake.layers.set(NO_REFLECT);
  }

  // ---- instancing helper: splits items into cells so frustum culling works
  function scatter(geo, mat, items, cell, o = {}) {
    const cells = new Map(); for (const it of items) { const k = Math.floor(it.x / cell) + ',' + Math.floor(it.z / cell); (cells.get(k) ?? cells.set(k, []).get(k)).push(it); }
    for (const list of cells.values()) {
      const m = new THREE.InstancedMesh(geo, mat, list.length);
      list.forEach((it, i) => { dummy.position.set(it.x, it.y, it.z); dummy.rotation.set(it.tilt ?? 0, it.r ?? 0, 0); dummy.scale.set(it.s ?? 1, it.h ?? it.s ?? 1, it.s ?? 1); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); if (it.c) m.setColorAt(i, it.c); });
      m.computeBoundingSphere(); m.castShadow = o.cast ?? true; m.receiveShadow = true; if (o.layer) m.layers.set(o.layer); world.add(m);
    }
  }

  // ---- conifers: tiers of drooping branch cards around a trunk
  const branch = canvasTexture(512, 512, (c, w, h) => {
    c.lineCap = 'round';
    const twig = (x, y, a, len, wd, nl) => { const X = x + Math.cos(a) * len, Y = y + Math.sin(a) * len; c.strokeStyle = '#33271a'; c.lineWidth = wd; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
      for (let t = .04; t < 1; t += 3.4 / len) for (const s of [-1, 1]) { const q = a + s * (.55 + Math.random() * .35), l = nl * (.75 + Math.random() * .5) * (1.15 - t * .5), g = 62 + Math.random() * 62; c.strokeStyle = `rgb(${g * .62 | 0},${g | 0},${g * .58 | 0})`; c.lineWidth = 2.6; c.beginPath(); c.moveTo(x + (X - x) * t, y + (Y - y) * t); c.lineTo(x + (X - x) * t + Math.cos(q) * l, y + (Y - y) * t + Math.sin(q) * l); c.stroke(); } };
    twig(w / 2, 4, Math.PI / 2, h - 34, 7, 26);
    for (let i = 0; i < 11; i++) for (const s of [-1, 1]) { const l = (1 - i / 12) * 165 + 34, a = Math.PI / 2 - s * (.82 - i * .02), y = 16 + i * 40; twig(w / 2, y, a, l, 4, 22); if (l > 90) twig(w / 2 + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5, a - s * .5, l * .4, 3, 18); }
  });
  const treeGeo = (() => {
    const P = [], N = [], U = [], C = [], I = [], quad = (pts, nr, uv, col) => { const b = P.length / 3; pts.forEach((p, i) => { P.push(...p); N.push(...nr[i]); U.push(...uv[i]); C.push(...col[i]); }); I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const tiers = 11;
    for (let t = 0; t < tiers; t++) {
      const y = .13 + t / tiers * .8, R = (1 - t / tiers) ** .85 * .27 + .035, n = t > 8 ? 5 : 8;
      for (let i = 0; i < n; i++) {
        const a = (i + t * .37 + rnd() * .3) / n * Math.PI * 2, r = R * (.8 + rnd() * .4), wd = r * .5, cx = Math.cos(a), cz = Math.sin(a), top = y + .055, low = y - r * (.28 + rnd() * .2);
        const o = [cx * .35, .75, cz * .35], e = [cx * .85, .4, cz * .85], dark = .35 + t * .03;
        quad([[-cz * wd, top, cx * wd], [cz * wd, top, -cx * wd], [cx * r + cz * wd, low, cz * r - cx * wd], [cx * r - cz * wd, low, cz * r + cx * wd]], [o, o, e, e], [[0, 1], [1, 1], [1, 0], [0, 0]], [[dark, dark, dark], [dark, dark, dark], [1, 1, 1], [1, 1, 1]]);
      }
    }
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283, b = (i + 1) / 5 * 6.283, p = (q, y, r) => [Math.cos(q) * r, y, Math.sin(q) * r], u = [[.497, .6], [.503, .6], [.503, .62], [.497, .62]], k = [.6, .5, .4]; quad([p(b, -.03, .017), p(a, -.03, .017), p(a, .9, .002), p(b, .9, .002)], [p(b, 0, 1), p(a, 0, 1), p(a, 0, 1), p(b, 0, 1)], u, [k, k, k, k]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setIndex(I); return g;
  })();
  const treeMat = new THREE.MeshStandardMaterial({ map: branch, vertexColors: true, alphaTest: .33, side: THREE.DoubleSide, roughness: .9 });
  treeMat.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')); }; // keep the authored soft normals on both faces
  const trees = [], inGallery = i => { const q = (i - gal + T.N) % T.N; return alpine && (q < gN + 4 || q > T.N - 4); };
  if (alpine) for (let tries = 0; trees.length < 2600 * detail && tries < 40000; tries++) {
    const i = rnd() * T.N | 0, inner = rnd() < .5 ? 1 : -1, d = CLEAR + rnd() ** 2 * 170, x = T.x[i] - T.tz[i] * inner * d, z = T.z[i] + T.tx[i] * inner * d, dd = near(x, z)[0];
    if (dd < CLEAR - 1 || (dd < CLEAR + 8 && inGallery(i))) continue;
    if (noise(x * .55, z * .55, 0) < .47 + (dd < 30 ? .05 : 0)) continue;
    const y = height(x, z); if (y < -.35 || y > 130) continue;
    const s = 8 + rnd() * 9, v = .75 + rnd() * .5; trees.push({ x, y, z, s, h: s * (1 + rnd() * .35), r: rnd() * 6.3, c: new THREE.Color(v * (1 + rnd() * .25), v, v * .85) });
  }
  if (F) for (const t of F.trees) { const v = .75 + t.k * .5; trees.push({ ...t, y: -.1, h: t.s * (1 + t.k * .35), c: new THREE.Color(v * 1.1, v, v * .85) }); }
  scatter(treeGeo, treeMat, trees, 130);

  // ---- roadside grass
  if (detail > .5 && !city) {
    const blade = canvasTexture(128, 64, (c, w, h) => { for (let i = 0; i < 95; i++) { const x = Math.random() * w, l = h * (.35 + Math.random() * .6), g = 80 + Math.random() * 90; c.strokeStyle = `rgb(${g * 1.02 | 0},${g * .88 | 0},${g * .38 | 0})`; c.lineWidth = 1 + Math.random() * 1.4; c.beginPath(); c.moveTo(x, h); c.quadraticCurveTo(x, h - l * .6, x + (Math.random() - .5) * 26, h - l); c.stroke(); } });
    const a = new THREE.PlaneGeometry(1.3, .6).translate(0, .28, 0), b = a.clone().rotateY(Math.PI / 2), g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute([...a.attributes.position.array, ...b.attributes.position.array], 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute([...a.attributes.uv.array, ...b.attributes.uv.array], 2));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(Array(8).fill([0, 1, 0]).flat(), 3)); g.setIndex([...a.index.array, ...[...b.index.array].map(v => v + 4)]);
    const m = new THREE.MeshStandardMaterial({ map: blade, alphaTest: .35, side: THREE.DoubleSide, roughness: .95 }); m.onBeforeCompile = treeMat.onBeforeCompile;
    const tufts = []; for (let k = 0; k < (canyon ? 4500 : 15000) * detail; k++) { const i = rnd() * T.N | 0, sd = rnd() < .5 ? 1 : -1, d = RAIL + .5 + rnd() ** 1.7 * 16, x = T.x[i] - T.tz[i] * sd * d, z = T.z[i] + T.tx[i] * sd * d; if (inGallery(i) || near(x, z)[0] < RAIL) continue; const y = height(x, z); if (y < -.8) continue; const v = .6 + rnd() * .7; tufts.push({ x, y, z, s: .7 + rnd() * .9, r: rnd() * 3.1, c: new THREE.Color(v, v, v) }); }
    scatter(g, m, tufts, 110, { cast: false, layer: NO_REFLECT });
  }

  // ---- guard rails and corner signs, on the circuits only
  if (!F) {
  const steel = new THREE.MeshStandardMaterial({ color: 0xa9adb0, metalness: .9, roughness: .42, side: THREE.DoubleSide });
  const beam = [[RAIL, .42], [RAIL + .05, .46], [RAIL + .05, .52], [RAIL - .03, .57], [RAIL - .03, .6], [RAIL + .05, .65], [RAIL + .05, .71], [RAIL, .75]];
  for (const s of [1, -1]) for (let i = 0; i < T.N; i += 60) add(ribbon(beam, i, Math.min(60, T.N - i), s), steel, { castShadow: true, receiveShadow: true });
  const posts = []; for (let i = 0; i < T.N; i += 2) for (const s of [1, -1]) posts.push({ x: T.x[i] - T.tz[i] * s * (RAIL + .12), y: .33, z: T.z[i] + T.tx[i] * s * (RAIL + .12), r: Math.atan2(T.tx[i], T.tz[i]) });
  scatter(new THREE.BoxGeometry(.12, .8, .16), steel, posts, 150);

  // ---- corner chevrons
  const chev = canvasTexture(256, 128, (c, w, h) => { c.fillStyle = '#d5121e'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f2ee'; for (let i = 0; i < 2; i++) { const x = 34 + i * 105; c.beginPath(); c.moveTo(x, 12); c.lineTo(x + 40, 12); c.lineTo(x + 88, 64); c.lineTo(x + 40, 116); c.lineTo(x, 116); c.lineTo(x + 48, 64); c.fill(); } });
  const signMat = new THREE.MeshStandardMaterial({ map: chev, roughness: .5 }), back = new THREE.MeshStandardMaterial({ color: 0x3a3c3e, roughness: .6, metalness: .5 });
  for (let i = 0; i < T.N; i += 8) { const k = T.k[i]; if (Math.abs(k) < .0075 || inGallery(i)) continue; const s = -Math.sign(k), m = add(new THREE.BoxGeometry(2.2, 1.1, .06), [back, back, back, back, signMat, back], { castShadow: true });
    const lat = s * (RAIL + .9); m.position.set(T.x[i] - T.tz[i] * lat, 1.45, T.z[i] + T.tx[i] * lat); m.rotation.y = Math.atan2(T.tz[i] * s - T.tx[i] * .8, -T.tx[i] * s - T.tz[i] * .8); if (k < 0) m.rotation.z = Math.PI; }
  }

  if (alpine) {
  // ---- rock gallery: roof, back wall, columns on the sunny side, ceiling lights
  const conc = patch(new THREE.MeshStandardMaterial({ color: 0x9a958c, roughness: .85, side: THREE.DoubleSide, envMapIntensity: .55 }), {
    albedo: 'vec4 cn = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * .4) * .05), cf = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .3); diffuseColor.rgb *= .45 + cn.g * .55 + (cf.g - .5) * .35; diffuseColor.rgb *= mix(.55, 1., smoothstep(0., 1.4, vW.y + cn.r));' });
  const W = RAIL + 1.1, H = 5.6;
  add(ribbon([[-W, -.1], [-W, H], [W, H]], gal, gN), conc, { castShadow: true, receiveShadow: true });
  add(ribbon([[-W - 1.4, H - .4], [-W - 1.4, H + .9], [W + .9, H + .9], [W + .9, H - .1], [W, H - .1]], gal, gN), conc, { castShadow: true, receiveShadow: true });
  const cols = []; for (let j = 0; j <= gN; j += 4) { const i = (gal + j) % T.N; cols.push({ x: T.x[i] - T.tz[i] * (W + .1), y: H / 2, z: T.z[i] + T.tx[i] * (W + .1), r: Math.atan2(T.tx[i], T.tz[i]) }); }
  scatter(new THREE.BoxGeometry(.9, H, .9), conc, cols, 999);
  const lamps = []; for (let j = 2; j < gN; j += 5) { const i = (gal + j) % T.N; lamps.push({ x: T.x[i] + T.tz[i] * 4, y: H - .12, z: T.z[i] - T.tx[i] * 4, r: Math.atan2(T.tx[i], T.tz[i]) }); }
  scatter(new THREE.BoxGeometry(.35, .1, 3), new THREE.MeshBasicMaterial({ color: new THREE.Color(9, 6.4, 3.6) }), lamps, 999, { cast: false });
  }
  if (canyon) buildCanyon(); if (city) buildCity();

  // ---- start gantry
  const gate = new THREE.Group(), p0 = T.at(0), dark = new THREE.MeshStandardMaterial({ color: 0x1b1d1f, roughness: .45, metalness: .6 });
  const banner = canvasTexture(2048, 192, (c, w, h) => { c.fillStyle = '#d5121e'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f2ee'; for (let i = 0; i < 16; i++) for (let j = 0; j < 4; j++) if ((i + j) % 2) { c.fillRect(i * 24, j * 48, 24, 48); c.fillRect(w - 384 + i * 24, j * 48, 24, 48); } c.font = 'italic 900 150px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('WETLINE  ' + title.toUpperCase(), w / 2, h / 2 + 8); });
  const bm = new THREE.MeshStandardMaterial({ map: banner, roughness: .55 }), bar = new THREE.Mesh(new THREE.BoxGeometry(RAIL * 2 + 3.4, 1.9, .7), [dark, dark, dark, dark, bm, bm]); bar.position.y = 7; gate.add(bar);
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(.8, 8, .8), dark); m.position.set(s * (RAIL + 1.3), 3.9, 0); gate.add(m); }
  for (let i = -2; i <= 2; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(.27, .27, .1, 20).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x220404 })); l.position.set(i * .8, 5.6, -.4); l.name = 'lamp'; gate.add(l); }
  { const m = new THREE.Mesh(new THREE.BoxGeometry(4.2, .8, .5), dark); m.position.y = 5.6; gate.add(m); }
  gate.traverse(m => { m.castShadow = true; m.receiveShadow = true; }); gate.position.set(p0.x, 0, p0.z); gate.rotation.y = p0.yaw; gate.visible = !F; world.add(gate);
  world.userData = { lamps: gate.children.filter(c => c.name === 'lamp'), gallery: uni.uGallery.value.toArray(), lamp: uni.uLamp.value.toArray() };
  return world;

  function buildCanyon() {
    // boulders, saguaros and natural arches that span the road
    const stone = patch(new THREE.MeshStandardMaterial({ roughness: .92 }), { vert: 'varying vec3 vN;', vertMain: 'vN = normal;', frag: 'varying vec3 vN;',
      albedo: `vec4 q = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 1.7) * .05), e = texture2D(tNoise, vec2(.37, vW.y * .06 + q.r * .1)); diffuseColor.rgb = mix(vec3(.24, .075, .035), vec3(.52, .25, .115), smoothstep(.35, .65, e.g)) * (.5 + q.g * .85);`,
      normal: `vec4 b1 = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * .12); normal = normalize(normal + (b1.rgb - .5) * .7);` });
    const lump = (g, amp, f) => { const p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const n = noise(v.x * f + v.y * f * 1.7 + 50, v.z * f + v.y * f + 50, 1) - .5; v.multiplyScalar(1 + n * amp); p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
    const rocks = [], cacti = [], spot = (min, spread) => { const i = rnd() * T.N | 0, sd = rnd() < .5 ? 1 : -1, d = min + rnd() ** 1.8 * spread, x = T.x[i] - T.tz[i] * sd * d, z = T.z[i] + T.tx[i] * sd * d; return near(x, z)[0] < min - 1 ? null : { x, z, y: height(x, z), r: rnd() * 6.3 }; };
    for (let k = 0; k < 900 * detail; k++) { const p = spot(CLEAR + 1, 90); if (p && p.y < 4.5) { p.s = .5 + rnd() ** 3 * 3.6; p.h = p.s * (.6 + rnd() * .4); p.y += p.h * .15; rocks.push(p); } }
    scatter(lump(new THREE.IcosahedronGeometry(1, 3), 1.1, 9), stone, rocks, 140);
    const limb = (x, y, h, r) => new THREE.CapsuleGeometry(r, h, 5, 12).translate(x, y + h / 2, 0), parts = [limb(0, 0, 5, .33), limb(.95, 2.7, 1.5, .2), limb(-.85, 2, 1.9, .21), new THREE.CapsuleGeometry(.2, .75, 4, 10).rotateZ(Math.PI / 2).translate(.5, 2.65, 0), new THREE.CapsuleGeometry(.2, .65, 4, 10).rotateZ(Math.PI / 2).translate(-.45, 1.95, 0)];
    const cactus = mergeGeometries(parts), green = patch(new THREE.MeshStandardMaterial({ color: 0x4d6b35, roughness: .8 }), { vert: 'varying float vA;', vertMain: 'vA = atan(normal.z, normal.x);', frag: 'varying float vA;', albedo: 'diffuseColor.rgb *= .55 + .45 * abs(sin(vA * 6.));' });
    for (let k = 0; k < 420 * detail; k++) { const p = spot(CLEAR + 1, 110); if (p && p.y < 6) { p.s = .7 + rnd() * .8; cacti.push(p); } } scatter(cactus, green, cacti, 140);
    const spans = []; for (let i = 60; i < T.N - 60 && spans.length < 3; i += 10) if (Math.abs(T.k[i]) < .0035 && (!spans.length || i - spans.at(-1) > T.N / 4)) spans.push(i);
    for (const i of spans) { // half torus, squashed and roughened; the legs stand outside the rails
      const g = new THREE.TorusGeometry(RAIL + 9, 5.2, 18, 60, Math.PI), p = g.attributes.position; for (let v = 0; v < p.count; v++) { const x = p.getX(v), y = p.getY(v), z = p.getZ(v), n = noise(x * 2.2 + 60 + i, y * 2.2 + z * 2.6 + 60, 1) - .5, r = Math.hypot(x, y), k = 1 + n * .22; p.setXYZ(v, x * k, y * .72 * k - 1, z * (1.15 + n * 1.3) * (1 + (1 - y / r) * .5)); }
      g.computeVertexNormals(); const m = add(g, stone, { castShadow: true, receiveShadow: true }); m.position.set(T.x[i], 0, T.z[i]); m.rotation.y = Math.atan2(T.tx[i], T.tz[i]);
    }
  }

  function buildCity() {
    const lit = uni.uLamp.value, facade = patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .7 }), {
      vert: 'varying vec3 vL, vN; flat varying float vS;', vertMain: 'vec3 is = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vL = (position + vec3(0., .5, 0.)) * is; vN = normal; vS = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5);', frag: 'varying vec3 vL, vN; flat varying float vS; float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1)) + vS * 91.7) * 9871.3); }',
      albedo: `float roof = step(.5, abs(vN.y)); vec2 fu = vec2(abs(vN.x) > .5 ? vL.z : vL.x, vL.y) / vec2(mix(2.6, 4.4, vS), 3.7), id = floor(fu), cel = fract(fu), aw = fwidth(fu);
        vec2 ed = smoothstep(vec2(.1, .16) - aw, vec2(.1, .16) + aw, cel) * smoothstep(vec2(.9, .84) + aw, vec2(.9, .84) - aw, cel); float win = ed.x * ed.y * (1. - roof), far = smoothstep(.35, 1.1, max(aw.x, aw.y)); win = mix(win, .55 * (1. - roof), far);
        float on = step(.6 + .22 * sin(vS * 40.), h21(id + step(.5, abs(vN.x)) * 17.) * .75 + h21(vec2(id.y, 3.)) * .35), flr = step(id.y, 0.) * (1. - roof); on = mix(on, .28, far);
        diffuseColor.rgb = mix(mix(vec3(.13, .12, .115), vec3(.24, .17, .13), step(.6, vS)) * (.7 + .5 * vS), vec3(.012, .016, .022), win);
        vec3 tone = mix(vec3(1., .62, .3), vec3(.72, .86, 1.), step(.72, h21(id.yy + 5.))); totalEmissiveRadiance += win * on * tone * (.35 + h21(id + 9.) * .9) * uLamp.y * .14;
        vec3 shop = .5 + .5 * cos(6.28 * (h21(vec2(floor(fu.x / 3.), 1.)) + vec3(0., .33, .67))); totalEmissiveRadiance += flr * win * mix(vec3(1., .75, .5), shop, .7) * uLamp.y * .34;`,
      rough: 'roughnessFactor = mix(.75, .12, win);' });
    const blocks = [], free = (x, z, r) => near(x, z)[0] > CLEAR + 3 + r && blocks.every(b => Math.hypot(b.x - x, b.z - z) > (b.r0 + r) * .82);
    const place = (i, sd, gap, w, dp, h) => { const lat = sd * (CLEAR + 4 + gap + dp / 2), x = T.x[i] - T.tz[i] * lat, z = T.z[i] + T.tx[i] * lat, r = Math.max(w, dp) * .5; if (free(x, z, r)) blocks.push({ x, z, y: h / 2 - .1, r0: r, w, dp, h, r: Math.atan2(T.tx[i], T.tz[i]) }); };
    if (F) for (const b of F.boxes) blocks.push({ x: b.x, z: b.z, y: b.h / 2 - .1, w: b.d, dp: b.w, h: b.h, r: 0 });
    else {
    for (let i = 0; i < T.N; i += 4) for (const sd of [1, -1]) place(i, sd, 0, 14 + rnd() * 10, 14 + rnd() * 8, 12 + rnd() ** 2 * 46);
    for (let k = 0; k < 2600 && blocks.length < 520; k++) place(rnd() * T.N | 0, rnd() < .5 ? 1 : -1, 22 + rnd() * 230, 16 + rnd() * 16, 16 + rnd() * 16, 24 + rnd() ** 2 * 125);
    }
    const cube = new THREE.BoxGeometry(1, 1, 1), cells = new Map(); for (const b of blocks) { const k = Math.floor(b.x / 160) + ',' + Math.floor(b.z / 160); (cells.get(k) ?? cells.set(k, []).get(k)).push(b); }
    for (const list of cells.values()) { const m = new THREE.InstancedMesh(cube, facade, list.length); list.forEach((b, i) => { dummy.position.set(b.x, b.y, b.z); dummy.rotation.set(0, b.r, 0); dummy.scale.set(b.dp, b.h, b.w); dummy.updateMatrix(); m.setMatrixAt(i, dummy.matrix); }); m.computeBoundingSphere(); m.castShadow = m.receiveShadow = true; world.add(m); }

    const lawn = patch(new THREE.MeshStandardMaterial({ roughness: .95 }), { albedo: 'vec4 q = texture2D(tNoise, vW.xz * .11), e = texture2D(tNoise, vW.xz * .7); diffuseColor.rgb = mix(vec3(.03, .06, .015), vec3(.08, .11, .03), q.g) * (.6 + e.g * .7);' });
    // vertical neon signs on the street fronts
    const words = ['HOTEL', 'RAMEN', 'CINEMA', 'ARCADE', 'BAR', 'JAZZ', 'TYRES', 'NOODLES'], hues = ['#ff3355', '#37d6ff', '#ffb02e', '#ff5ad1', '#6dff9c'];
    const signs = words.map((t, n) => canvasTexture(96, 512, (c, w, h) => { c.fillStyle = '#07080a'; c.fillRect(0, 0, w, h); c.strokeStyle = c.fillStyle = hues[n % 5]; c.lineWidth = 6; c.strokeRect(8, 8, w - 16, h - 16); c.font = '900 66px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; [...t].forEach((l, q) => c.fillText(l, w / 2, h / 2 + (q - (t.length - 1) / 2) * 60)); }));
    const signMats = signs.map(map => new THREE.MeshBasicMaterial({ map, color: new THREE.Color(4.5, 4.5, 4.5) })), signGeo = new THREE.BoxGeometry(1.7, 9, .3);
    if (F) { // on fronts that face a street, sticking out over the pavement
      let n = 0; for (const b of F.boxes) for (const [nx, nz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = b.x + nx * (b.w / 2 + 1), z = b.z + nz * (b.d / 2 + 1), off = v => Math.abs(v - Math.round(v / PITCH) * PITCH), d = nx ? off(x) : off(z); if (d < RAIL || d > RAIL + 4 || Math.max(Math.abs(x), Math.abs(z)) > F.end + 20 || b.h < 14 || rnd() > .3) continue; const m = add(signGeo, signMats[n++ % 8]); m.position.set(x, 8.6, z); m.rotation.y = nx ? 0 : Math.PI / 2; }
      for (const p of F.parks) add(new THREE.PlaneGeometry(BLOCK - 7, BLOCK - 7).rotateX(-Math.PI / 2), lawn, { receiveShadow: true }).position.set(p.x, -.03, p.z);
      const arrows = canvasTexture(256, 512, (c, w, h) => { c.fillStyle = '#d5121e'; c.fillRect(0, 0, w, h); c.fillStyle = '#f4f2ee'; for (let y = 0; y < 4; y++) { const t = y * 128 + 22; c.beginPath(); c.moveTo(28, t); c.lineTo(w / 2, t + 62); c.lineTo(w - 28, t); c.lineTo(w - 28, t + 34); c.lineTo(w / 2, t + 96); c.lineTo(28, t + 34); c.fill(); } });
      const deckMat = new THREE.MeshStandardMaterial({ map: arrows, emissiveMap: arrows, emissive: 0xffffff, emissiveIntensity: .25, roughness: .55 }), side = new THREE.MeshStandardMaterial({ color: 0x2a2d30, roughness: .6, metalness: .4 });
      for (const r of F.ramps) {
        const wedge = new THREE.ExtrudeGeometry(new THREE.Shape([[-r.l / 2, -.3], [r.l / 2, -.3], [r.l / 2, r.h], [-r.l / 2, 0]].map(q => new THREE.Vector2(...q))), { depth: r.w, bevelEnabled: false }).translate(0, 0, -r.w / 2).rotateY(-Math.PI / 2), deck = new THREE.PlaneGeometry(r.w, Math.hypot(r.l, r.h)).rotateX(-Math.PI / 2 - Math.atan(r.h / r.l)).translate(0, r.h / 2 + .03, 0);
        for (const [geo, m] of [[wedge, side], [deck, deckMat]]) { const q = add(geo, m, { castShadow: true, receiveShadow: true }); q.position.set(r.x, 0, r.z); q.rotation.y = r.yaw; }
      }
    } else blocks.filter(b => near(b.x, b.z)[0] < CLEAR + 20 && b.h > 14).forEach((b, n) => { if (n % 2) return; const q = T.locate(b.x, b.z), sd = Math.sign(q.lat), lat = sd * (Math.abs(q.lat) - b.dp / 2 - 1.1), m = add(signGeo, signMats[n / 2 % 8]); m.position.set(T.x[q.i] - T.tz[q.i] * lat, 8.6, T.z[q.i] + T.tx[q.i] * lat); m.rotation.y = Math.atan2(T.tx[q.i], T.tz[q.i]) + Math.PI; });

    // street lights; the road shader paints matching pools of light at the same spacing
    const n = Math.round(T.length / 32), gap = F ? BLOCK / 3 : T.length / n, poles = [], heads = []; lit.x = gap;
    if (F) for (const l of F.lamps) { poles.push({ x: l.x, y: 0, z: l.z, r: l.r }); heads.push({ x: l.hx, y: 8.4, z: l.hz, r: l.r }); }
    else for (let k = 0; k < n; k++) for (const s of [1, -1]) { const p = T.at((k + .5) * gap, s * (RAIL + .7)), q = T.at((k + .5) * gap, s * (RAIL - 2.6)), r = p.yaw + (s > 0 ? 0 : Math.PI); poles.push({ x: p.x, y: 0, z: p.z, r }); heads.push({ x: q.x, y: 8.4, z: q.z, r }); }
    const arm = mergeGeometries([new THREE.CylinderGeometry(.08, .13, 8.6, 8).translate(0, 4.3, 0), new THREE.BoxGeometry(3.4, .12, .14).translate(1.6, 8.56, 0)]);
    scatter(arm, new THREE.MeshStandardMaterial({ color: 0x24272a, roughness: .5, metalness: .7 }), poles, 160); lampHead.value = new THREE.MeshBasicMaterial(); scatter(new THREE.BoxGeometry(1.3, .1, .42), lampHead.value, heads, 160, { cast: false });
    const cone = new THREE.ConeGeometry(4.6, 8.4, 20, 1, true).translate(0, -4.2, 0), cy = cone.attributes.position, cc = []; for (let i = 0; i < cy.count; i++) { const v = (1 + cy.getY(i) / 8.4) ** 2; cc.push(v, v * .68, v * .38); } cone.setAttribute('color', new THREE.Float32BufferAttribute(cc, 3));
    lampCone.value = new THREE.MeshBasicMaterial({ vertexColors: true, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, side: THREE.DoubleSide }); scatter(cone, lampCone.value, heads, 160, { cast: false, layer: NO_REFLECT });
  }
}

const lampHead = {}, lampCone = {}; // materials whose brightness follows the time of day
export function setLamps(v) { // 0 by day, about 1 at night
  uni.uLamp.value.y = v * 6; lampHead.value?.color.setRGB(.3 + 13 * v, .3 + 8.6 * v, .3 + 4.6 * v); lampCone.value?.color.setScalar(.1 * v); if (lampCone.value) lampCone.value.visible = v > 0;
}

// ---------- sky dome: draws the HDRI itself, at infinity ----------
export function makeSky() {
  const m = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 24), new THREE.ShaderMaterial({
    uniforms: { t: { value: null }, uGain: { value: 1 } }, side: THREE.BackSide, depthWrite: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `uniform sampler2D t; uniform float uGain; varying vec3 d; void main(){ vec3 n = normalize(d); n.y = abs(n.y); gl_FragColor = vec4(texture2D(t, vec2(atan(n.z, n.x) * .15915494 + .5, asin(clamp(n.y, -1., 1.)) * .31830989 + .5)).rgb * uGain, 1.); }`,
  }));
  m.frustumCulled = false; m.renderOrder = 10; return m;
}
