// Scratches and dents. Each car remembers a few hits as (x, y, z in the car, strength 0..1); the shader bends the panels and strips the paint there.
import * as THREE from 'three';
export const newHits = n => Array.from({ length: n }, () => new THREE.Vector4());
export function addHit(hits, x, y, z, s) { // a hit close to an old one makes that one worse, otherwise the weakest is replaced
  let near = null, weak = hits[0]; for (const h of hits) { if (h.w && Math.hypot(h.x - x, h.z - z) < .6) near = h; if (h.w < weak.w) weak = h; }
  if (near) near.w = Math.min(1, near.w + s * .6); else if (s > weak.w) weak.set(x, y, z, Math.min(1, s));
}
// n: hits per car. hits: this car's list, or null when they come per instance as attributes aHit0.. look: 'paint', 'plain' (bends only) or 'basic' (unlit)
export function damageable(m, n, hits, look, stripe = '') {
  const each = body => Array.from({ length: n }, (_, i) => `{ vec4 h = ${hits ? `uHit[${i}]` : `vHit${i}`}; ${body} }`).join('\n'), decl = hits ? `uniform vec4 uHit[${n}];` : Array.from({ length: n }, (_, i) => `flat varying vec4 vHit${i};`).join(' ');
  m.onBeforeCompile = s => {
    if (hits) s.uniforms.uHit = { value: hits };
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nvarying vec3 vCar, vCarN; ${decl} ${hits ? '' : Array.from({ length: n }, (_, i) => `attribute vec4 aHit${i};`).join(' ')}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\nvCar = position; vCarN = ${look === 'basic' ? 'vec3(0.)' : 'normal'}; ${hits ? '' : Array.from({ length: n }, (_, i) => `vHit${i} = aHit${i};`).join(' ')}
        ${each('vec3 q = position - h.xyz; transformed += normalize(vec3(-h.x, -.12, -h.z * .6) + 1e-4) * h.w * exp(-dot(q, q) / .2) * (.18 + .08 * sin(position.z * 17. + position.y * 23.));')}`);
    if (look === 'basic') return;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vCar, vCarN; ${decl}
      float dHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float dNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f *= f * (3. - 2. * f); return mix(mix(dHash(i), dHash(i + vec2(1., 0.)), f.x), mix(dHash(i + vec2(0., 1.)), dHash(i + 1.), f.x), f.y); }`)
      .replace('#include <color_fragment>', `#include <color_fragment>\n${stripe}\nfloat dm = 0., dh = 0.; ${each('vec3 q = vCar - h.xyz; float d2 = dot(q, q); dm += h.w * exp(-d2 / .42); dh -= h.w * exp(-d2 / .16);')} dm = min(dm, 1.);
        ${look === 'paint' ? `if (dm > .02) { vec3 an = abs(vCarN); vec2 g = an.y > max(an.x, an.z) ? vec2(vCar.z, vCar.x) : an.x > an.z ? vec2(vCar.z, vCar.y) : vec2(vCar.x, vCar.y); g.y += .05 * g.x + .02 * sin(g.x * 5.); /* along the panel */ float t = 1. - pow(dm, .55) * .5, gap = smoothstep(.3, .55, dNoise(vec2(g.x * 4.5, g.y * 11.) + 3.)), deep = gap * smoothstep(t, t + .1, dNoise(vec2(g.x * 2.8, g.y * 70.))), fine = gap * smoothstep(t + .02, t + .1, dNoise(vec2(g.x * 6. + 9., g.y * 170.))), chip = smoothstep(t + .12, t + .16, dNoise(g * 19.) * .6 + dNoise(g * 47.) * .4);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42, .43, .44), max(deep, fine * .7)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.035), chip); }` : ''}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, .7, dm * .55);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nif (dm > .02) { float H = dh * .13 + dm * .022 * dNoise(vec2(vCar.z * 7. + vCar.x * 3., vCar.y * 9. + vCar.x * 4.)); vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), r1 = cross(sy, normal), r2 = cross(normal, sx); float det = dot(sx, r1); normal = normalize(abs(det) * normal - sign(det) * (dFdx(H) * r1 + dFdy(H) * r2)); }`)
      .replace('#include <clearcoat_normal_fragment_begin>', '#include <clearcoat_normal_fragment_begin>\n#ifdef USE_CLEARCOAT\nclearcoatNormal = normal;\n#endif')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1. - dm * .8;\n#endif');
  };
  m.customProgramCacheKey = () => `damage${n}${!!hits}${look}${stripe.length}`; return m;
}
