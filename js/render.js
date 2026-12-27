// Frame pipeline: planar reflection > HDR scene > volumetric fog (half res) > bloom > colour grading.
import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { SUN, NO_REFLECT, uni } from './world.js';

// ---- soft shadows: replaces three's PCF kernel with percentage-closer soft shadows (blocker search, then a
// penumbra that widens with distance from the caster). shadowRadius 0 falls back to one hard tap.
{
  const src = THREE.ShaderChunk.shadowmap_pars_fragment, a = src.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'), b = src.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');
  if (a < 0 || b < 0) throw new Error('three.js shadow chunk changed; PCSS patch needs updating');
  THREE.ShaderChunk.shadowmap_pars_fragment = src.slice(0, a) + /* glsl */`#if defined( SHADOWMAP_TYPE_PCF )
    if (shadowRadius < .5) { shadow = texture2DCompare(shadowMap, shadowCoord.xy, shadowCoord.z); }
    else {
      const float WORLD = 150., DEPTH = 500.; // shadow camera width and depth range in metres
      float phi = 6.2831853 * fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))), sum = 0., cnt = 0.;
      for (int i = 0; i < 8; i++) { float r = sqrt((float(i) + .5) / 8.), t = float(i) * 2.3999632 + phi; float d = unpackRGBAToDepth(texture2D(shadowMap, shadowCoord.xy + vec2(cos(t), sin(t)) * r * 1.3 / WORLD)); if (d < shadowCoord.z - .0012) { sum += d; cnt += 1.; } }
      if (cnt > 0.) {
        float pen = clamp((shadowCoord.z - sum / cnt) * DEPTH * .035, .05, 1.3) * shadowRadius / WORLD; shadow = 0.;
        for (int i = 0; i < 16; i++) { float r = sqrt((float(i) + .5) / 16.), t = float(i) * 2.3999632 + phi; shadow += texture2DCompare(shadowMap, shadowCoord.xy + vec2(cos(t), sin(t)) * r * pen, shadowCoord.z); }
        shadow /= 16.;
      }
    }
  ` + src.slice(b);
}
export const SHADOW_W = 150, SHADOW_D = 500;

const VERT = 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy, 1., 1.); }';
const pass = (uniforms, fragmentShader) => new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: Object.fromEntries(Object.entries(uniforms).map(([k, v]) => [k, { value: v }])), vertexShader: VERT, fragmentShader: 'varying vec2 u;\n' + fragmentShader, depthTest: false, depthWrite: false }));
const target = (o = {}) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, depthBuffer: false, ...o });

export const GRADES = {
  Golden: { lift: [.012, .004, .012], gamma: [1.02, 1, .97], gain: [1.08, 1.0, .9], sat: 1.12, con: 1.1, exp: 1 },
  'Teal and orange': { lift: [-.004, .012, .022], gamma: [.97, 1.01, 1.04], gain: [1.14, .99, .84], sat: 1.2, con: 1.18, exp: 1 },
  Clean: { lift: [0, 0, 0], gamma: [1, 1, 1], gain: [1, 1, 1], sat: 1.02, con: 1.03, exp: 1.02 },
  Noir: { lift: [.004, .004, .008], gamma: [1, 1, 1], gain: [1.03, 1, .97], sat: .08, con: 1.32, exp: 1.05 },
};

export class Pipeline {
  constructor(renderer, scene, camera, light) {
    Object.assign(this, { r: renderer, scene, camera, light });
    this.fx = { shadows: true, reflections: true, fog: true, particles: true, bloom: true, grade: true };
    this.q = { samples: 4, refl: .5, steps: 22 };
    this.refCam = new THREE.PerspectiveCamera(); this.reflRT = target({ depthBuffer: true, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter });
    uni.tRefl.value = this.reflRT.texture;
    this.fogRT = target(); this.compRT = target(); this.bloomRT = [0, 1, 2, 3, 4].map(() => [target(), target()]);
    this.fog = pass({ tDepth: null, tShadow: null, tNoise: uni.tNoise.value, uInv: new THREE.Matrix4(), uSM: null, uCam: new THREE.Vector3(), uSun: SUN, uSunCol: new THREE.Vector3(), uAmb: new THREE.Vector3(), uDen: 1, uTime: 0, uHasS: 0, uFrame: 0 }, `
      #include <packing>
      uniform sampler2D tDepth, tShadow, tNoise; uniform mat4 uInv, uSM; uniform vec3 uCam, uSun, uSunCol, uAmb; uniform float uDen, uTime, uHasS, uFrame;
      float density(vec3 p){
        float h = max(p.y, 0.), n = texture2D(tNoise, p.xz * .0045 + vec2(uTime * .004, h * .004)).r * .65 + texture2D(tNoise, p.xz * .019 - vec2(uTime * .007, h * .012)).g * .35;
        return uDen * (.00075 * exp(-h / 90.) + .0042 * exp(-h / 11.) * smoothstep(.36, .72, n) + .0016 * exp(-h / 9.));
      }
      float lit(vec3 p){ if (uHasS < .5) return 1.; vec3 s = (uSM * vec4(p, 1.)).xyz; if (min(s.x, s.y) < 0. || max(s.x, s.y) > 1. || s.z > 1.) return 1.; return step(s.z - .0015, unpackRGBAToDepth(texture2D(tShadow, s.xy))); }
      float hg(float c, float g){ return (1. - g * g) / pow(1. + g * g - 2. * g * c, 1.5) * .0796; }
      void main(){
        float z = texture2D(tDepth, u).r; vec4 w = uInv * vec4(vec3(u, z) * 2. - 1., 1.); vec3 ray = w.xyz / w.w - uCam; float far = z >= 1. ? 2600. : length(ray); ray = normalize(ray);
        float c = dot(ray, uSun), ph = hg(c, .72) * .8 + hg(c, .2) * .5, T = 1., tm = min(far, 170.), j = fract(52.9829189 * fract(dot(gl_FragCoord.xy + uFrame, vec2(.06711056, .00583715)))), pt = 0.; vec3 S = vec3(0.);
        for (int i = 0; i < STEPS; i++) {
          float e = (float(i) + 1.) / float(STEPS), t1 = tm * pow(e, 1.6), t = mix(pt, t1, j); vec3 p = uCam + ray * t; float d = density(p) * (t1 - pt), a = 1. - exp(-d);
          S += T * a * (uSunCol * ph * lit(p) + uAmb); T *= 1. - a; pt = t1;
        }
        if (far > tm) { // beyond the shadowed range: closed-form height fog
          float y0 = uCam.y + ray.y * tm, L = far - tm, od = 0.; vec3 H = vec3(90., 11., 9.), D = vec3(.00075, .0014, .0016) * uDen;
          for (int i = 0; i < 3; i++) { float k = ray.y / H[i], x = k * L; od += D[i] * exp(-max(y0, 0.) / H[i]) * (abs(x) < .001 ? L : (1. - exp(-clamp(x, -30., 60.))) / k); }
          float a = 1. - exp(-max(od, 0.)); a *= z >= 1. ? .55 : 1.; S += T * a * (uSunCol * ph + uAmb); T *= 1. - a;
        }
        gl_FragColor = vec4(S, T);
      }`);
    this.fog.material.defines = { STEPS: 22 };
    this.comp = pass({ tScene: null, tFog: null, uPx: new THREE.Vector2(), uFog: 1 }, `uniform sampler2D tScene, tFog; uniform vec2 uPx; uniform float uFog;
      void main(){ vec3 c = min(texture2D(tScene, u).rgb, vec3(80.)); if (uFog > .5) { vec4 f = vec4(0.); for (int i = 0; i < 4; i++) f += texture2D(tFog, u + uPx * vec2(i < 2 ? -1. : 1., i % 2 == 0 ? -1. : 1.)); f *= .25; c = c * f.a + f.rgb; } gl_FragColor = vec4(c, 1.); }`);
    this.down = pass({ t: null, uPx: new THREE.Vector2(), uFirst: 0 }, `uniform sampler2D t; uniform vec2 uPx; uniform float uFirst;
      vec3 s(float x, float y){ vec3 c = texture2D(t, u + uPx * vec2(x, y)).rgb; if (uFirst > .5) { float l = max(c.r, max(c.g, c.b)); c *= max(l - .95, 0.) / max(l, 1e-4); c /= 1. + l * .12; } return c; }
      void main(){ gl_FragColor = vec4(s(0., 0.) * .25 + (s(-1., -1.) + s(1., -1.) + s(-1., 1.) + s(1., 1.)) * .125 + (s(-2., 0.) + s(2., 0.) + s(0., -2.) + s(0., 2.)) * .0625, 1.); }`);
    this.up = pass({ t: null, tHi: null, uPx: new THREE.Vector2() }, `uniform sampler2D t, tHi; uniform vec2 uPx;
      void main(){ vec3 c = vec3(0.); for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(t, u + uPx * vec2(x, y)).rgb * (x == 0 ? 2. : 1.) * (y == 0 ? 2. : 1.); gl_FragColor = vec4(texture2D(tHi, u).rgb + c / 16. * .85, 1.); }`);
    this.final = pass({ t: null, tBloom: null, uBloom: .16, uExp: 1, uSat: 1, uCon: 1, uLift: new THREE.Vector3(), uGamma: new THREE.Vector3(1, 1, 1), uGain: new THREE.Vector3(1, 1, 1), uGrade: 1, uSpeed: 0, uTime: 0, uFade: 0 }, `
      uniform sampler2D t, tBloom; uniform float uBloom, uExp, uSat, uCon, uGrade, uSpeed, uTime, uFade; uniform vec3 uLift, uGamma, uGain;
      vec3 aces(vec3 c){ c = mat3(.59719, .07600, .02840, .35458, .90834, .13383, .04823, .01566, .83777) * c; c = (c * (c + .0245786) - .000090537) / (c * (.983729 * c + .4329510) + .238081); return clamp(mat3(1.60475, -.10208, -.00327, -.53108, 1.10813, -.07276, -.07367, -.00605, 1.07602) * c, 0., 1.); }
      void main(){
        vec2 d = u - vec2(.5, .46); float r2 = dot(d, d), n = fract(52.9829189 * fract(dot(gl_FragCoord.xy + mod(uTime * 60., 64.), vec2(.06711056, .00583715)))); vec3 c = vec3(0.);
        float amt = uSpeed * smoothstep(.03, .45, r2) * .16;                       // radial speed blur at the edges
        for (int i = 0; i < 8; i++) { float k = 1. - amt * (float(i) + n) / 8.; vec2 q = .5 - vec2(0., .04) + d * k, ca = d * r2 * (.006 + uSpeed * .02); c += vec3(texture2D(t, q + ca).r, texture2D(t, q).g, texture2D(t, q - ca).b); }
        c /= 8.; c += texture2D(tBloom, u).rgb * uBloom; c *= uExp;
        c = aces(c * 1.35); c = pow(c, vec3(1. / 2.2));
        if (uGrade > .5) {                                                         // lift, gamma, gain, contrast, saturation
          c = pow(max(c * uGain + uLift * (1. - c), 0.), 1. / uGamma); c = mix(c, c * c * (3. - 2. * c), clamp((uCon - 1.) * 2., 0., 1.));
          float l = dot(c, vec3(.2126, .7152, .0722)); c = mix(vec3(l), c, uSat); c *= 1. - r2 * .75; c += (n - .5) * .018;
        }
        gl_FragColor = vec4(clamp(c, 0., 1.) * (1. - uFade), 1.);
      }`);
    this.setGrade('Golden');
  }
  setGrade(name) { const g = GRADES[name] ?? GRADES.Golden, u = this.final.material.uniforms; u.uLift.value.fromArray(g.lift); u.uGamma.value.fromArray(g.gamma); u.uGain.value.fromArray(g.gain); u.uSat.value = g.sat; u.uCon.value = g.con; this.gradeExp = g.exp; }
  setQuality(q) { Object.assign(this.q, q); this.fog.material.defines.STEPS = this.q.steps; this.fog.material.needsUpdate = true; this.sceneRT?.dispose(); this.sceneRT?.depthTexture.dispose(); this.sceneRT = null; if (this.w) this.resize(this.w, this.h); }
  resize(w, h) {
    w = Math.max(2, Math.round(w)); h = Math.max(2, Math.round(h)); this.w = w; this.h = h;
    if (!this.sceneRT) { this.sceneRT = target({ depthBuffer: true, samples: this.q.samples }); this.sceneRT.depthTexture = new THREE.DepthTexture(w, h); }
    this.sceneRT.setSize(w, h); this.compRT.setSize(w, h); this.reflRT.setSize(Math.ceil(w * this.q.refl), Math.ceil(h * this.q.refl)); this.fogRT.setSize(w >> 1, h >> 1);
    this.bloomRT.forEach((p, i) => p.forEach(t => t.setSize(Math.max(2, w >> (i + 1)), Math.max(2, h >> (i + 1)))));
  }
  // Mirrors the camera in the road plane (y = 0) and clips everything below it with an oblique near plane.
  reflect() {
    const c = this.camera, v = this.refCam, up = new THREE.Vector3(0, 1, 0).applyQuaternion(c.quaternion), look = new THREE.Vector3(0, 0, -1).applyQuaternion(c.quaternion);
    v.position.set(c.position.x, -c.position.y, c.position.z); v.up.set(up.x, -up.y, up.z); v.lookAt(v.position.x + look.x, v.position.y - look.y, v.position.z + look.z);
    v.updateMatrixWorld(); v.projectionMatrix.copy(c.projectionMatrix);
    uni.uReflMat.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const p = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0).applyMatrix4(v.matrixWorldInverse), k = new THREE.Vector4(p.normal.x, p.normal.y, p.normal.z, p.constant + .01), e = v.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(k.x) + e[8]) / e[0], (Math.sign(k.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); k.multiplyScalar(2 / k.dot(q)); e[2] = k.x; e[6] = k.y; e[10] = k.z + 1; e[14] = k.w;
    this.r.setRenderTarget(this.reflRT); this.r.clear(); this.r.render(this.scene, v);
  }
  render(time, speed) {
    const { r, fx } = this, f = this.fog.material.uniforms, sm = this.light.shadow, u = this.final.material.uniforms;
    this.camera.updateMatrixWorld(); sm.radius = fx.shadows ? 1 : 0; uni.uReflOn.value = +fx.reflections; uni.uTime.value = time;
    r.shadowMap.needsUpdate = true;
    if (fx.reflections) this.reflect();
    r.setRenderTarget(this.sceneRT); r.clear(); r.render(this.scene, this.camera);
    if (fx.fog) {
      f.tDepth.value = this.sceneRT.depthTexture; f.tShadow.value = sm.map?.texture ?? null; f.uHasS.value = sm.map ? 1 : 0; f.uSM.value = sm.matrix; f.tNoise.value = uni.tNoise.value;
      f.uInv.value.multiplyMatrices(this.camera.matrixWorld, this.camera.projectionMatrixInverse); f.uCam.value.setFromMatrixPosition(this.camera.matrixWorld); f.uTime.value = time;
      r.setRenderTarget(this.fogRT); this.fog.render(r);
    }
    const c = this.comp.material.uniforms; c.tScene.value = this.sceneRT.texture; c.tFog.value = this.fogRT.texture; c.uFog.value = +fx.fog; c.uPx.value.set(1 / this.fogRT.width, 1 / this.fogRT.height); r.setRenderTarget(this.compRT); this.comp.render(r);
    if (fx.bloom) {
      const d = this.down.material.uniforms, p = this.up.material.uniforms, B = this.bloomRT; let src = this.compRT;
      B.forEach(([a], i) => { d.t.value = src.texture; d.uPx.value.set(1 / src.width, 1 / src.height); d.uFirst.value = i ? 0 : 1; r.setRenderTarget(a); this.down.render(r); src = a; });
      for (let i = B.length - 2; i >= 0; i--) { p.t.value = src.texture; p.tHi.value = B[i][0].texture; p.uPx.value.set(1 / src.width, 1 / src.height); r.setRenderTarget(B[i][1]); this.up.render(r); src = B[i][1]; }
      u.tBloom.value = src.texture;
    }
    u.t.value = this.compRT.texture; u.uBloom.value = fx.bloom ? .16 : 0; u.uGrade.value = +fx.grade; u.uExp.value = this.exposure * (fx.grade ? this.gradeExp : 1); u.uSpeed.value = speed; u.uTime.value = time;
    r.setRenderTarget(null); this.final.render(r);
  }
}

// ---- particle system: one instanced draw, premultiplied so smoke, spray, sparks and flames share a blend mode
export class Particles {
  constructor(max) {
    this.max = max; this.p = []; this.next = 0;
    for (let i = 0; i < max; i++) this.p.push({ life: 0 });
    const q = new THREE.PlaneGeometry(1, 1), g = new THREE.InstancedBufferGeometry(); g.index = q.index; g.setAttribute('position', q.attributes.position);
    const at = n => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(n, a); return a; };
    this.a = at('aPos'); this.b = at('aCol'); this.c = at('aDir'); this.g = g;
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, uniforms: { tNoise: uni.tNoise },
      vertexShader: `attribute vec4 aPos, aCol, aDir; varying vec2 q; varying vec4 c; varying float add, wy, sd; void main(){ q = position.xy; c = aCol; add = step(0., -aDir.w); sd = aPos.x * .37 + aPos.w;
        vec4 m = viewMatrix * vec4(aPos.xyz, 1.); vec3 d = mat3(viewMatrix) * aDir.xyz; vec2 o = position.xy * aPos.w;
        if (add > .5) { vec2 ax = normalize(d.xy + vec2(1e-5)); float l = length(d.xy) * .022; o = ax * position.x * (aPos.w + l) + vec2(-ax.y, ax.x) * position.y * aPos.w; } else { float s = sin(aDir.w), k = cos(aDir.w); o = mat2(k, s, -s, k) * o; }
        m.xy += o; wy = (inverse(viewMatrix) * m).y; gl_Position = projectionMatrix * m; }`,
      fragmentShader: `uniform sampler2D tNoise; varying vec2 q; varying vec4 c; varying float add, wy, sd; void main(){ float r = length(q) * 2., a = smoothstep(1., 0., r); if (add > .5) { gl_FragColor = vec4(c.rgb * a * a * c.a, 0.); return; }
        a *= smoothstep(.25, .75, texture2D(tNoise, q * .22 + sd).r + .25 * (1. - r)) * smoothstep(-.05, .45, wy); a *= c.a; gl_FragColor = vec4(c.rgb * a, a); }` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 20; g.instanceCount = 0;
  }
  // kind: additive when glow is true. grow is metres per second of size, drag slows velocity.
  emit(o) { const p = this.p[this.next]; this.next = (this.next + 1) % this.max; Object.assign(p, { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, size: 1, grow: 0, g: 0, drag: 0, r: 1, gr: 1, b: 1, a: 1, glow: false, rot: .01 + Math.random() * 6.2, max: o.life }, o); }
  update(dt) {
    let n = 0; const A = this.a.array, B = this.b.array, C = this.c.array;
    for (const p of this.p) {
      if (p.life <= 0) continue; p.life -= dt; if (p.life <= 0) continue;
      const k = Math.exp(-p.drag * dt); p.vx *= k; p.vz *= k; p.vy = p.vy * k - p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.size += p.grow * dt;
      if (p.y < .03 && p.g > 0) { p.y = .03; p.vy *= -.4; }
      const t = p.life / p.max, a = p.a * Math.min(1, (1 - t) * 8) * t, i = n * 4; A[i] = p.x; A[i + 1] = p.y; A[i + 2] = p.z; A[i + 3] = p.size; B[i] = p.r; B[i + 1] = p.gr; B[i + 2] = p.b; B[i + 3] = a; C[i] = p.vx; C[i + 1] = p.vy; C[i + 2] = p.vz; C[i + 3] = p.glow ? -1 : p.rot; n++;
    }
    this.g.instanceCount = n; this.count = n; for (const a of [this.a, this.b, this.c]) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; }
  }
}

// ---- rubber left on the road by the rear wheels while sliding: a ring buffer of quads
export class TyreMarks {
  constructor(n = 700) {
    this.n = n; this.i = 0; this.last = null; const g = this.g = new THREE.BufferGeometry(), ix = []; this.p = new THREE.BufferAttribute(new Float32Array(n * 24), 3); g.setAttribute('position', this.p);
    for (let q = 0; q < n * 2; q++) ix.push(q * 4, q * 4 + 1, q * 4 + 2, q * 4 + 1, q * 4 + 3, q * 4 + 2); g.setIndex(ix);
    this.mesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x040405, transparent: true, opacity: .5, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.mesh.frustumCulled = false; this.mesh.layers.set(NO_REFLECT); this.mesh.renderOrder = 1;
  }
  cut() { this.last = null; }
  lay(c) { // c: player state; adds a segment once the car has moved far enough
    if (!c.drifting) { this.last = null; return; } const fx = Math.sin(c.yaw), fz = Math.cos(c.yaw), v = Math.hypot(c.vx, c.vz) || 1, nx = -c.vz / v * .15, nz = c.vx / v * .15;
    const e = [-1, 1].flatMap(s => { const x = c.x - fz * s * .98 - fx * 1.31, z = c.z + fx * s * .98 - fz * 1.31; return [x - nx, .012, z - nz, x + nx, .012, z + nz]; }), l = this.last;
    if (l && Math.hypot(e[0] - l[0], e[2] - l[2]) < .5) return;
    if (l) { const o = this.i * 24; for (const s of [0, 6]) { this.p.array.set(l.slice(s, s + 6), o + s * 2); this.p.array.set(e.slice(s, s + 6), o + s * 2 + 6); } this.p.clearUpdateRanges(); this.p.addUpdateRange(o, 24); this.p.needsUpdate = true; this.i = (this.i + 1) % this.n; } this.last = e;
  }
}
