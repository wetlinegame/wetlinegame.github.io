import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';
import * as P from './physics.js';
import { buildWorld, makeSky, setLamps, SUN, NO_REFLECT } from './world.js';
import { Pipeline, Particles, TyreMarks, GRADES, SHADOW_W, SHADOW_D } from './render.js';
import { Sound } from './audio.js';
import { Net } from './net.js';
import { portal } from './portal.js';
import { Walker } from './walker.js';
import { Town, KINDS, green } from './town.js';
import { TownView, CityCar } from './townview.js';
import { CARS, stats, model, stripes } from './garage.js';
import { newHits, addHit, damageable } from './damage.js';

const $ = id => document.getElementById(id), { clamp, lerp } = P, damp = (a, b, r, dt) => lerp(a, b, 1 - Math.exp(-r * dt));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('wetline.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('wetline.' + k, JSON.stringify(v)); } catch { /* storage blocked: settings last for this visit only */ } } };
const touch = matchMedia('(pointer:coarse)').matches, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

const PAINTS = { 'Signal red': '#b00712', 'Lake blue': '#0a3f8f', 'Pine green': '#0b4a2c', 'Chalk white': '#d9d8d2', 'Graphite': '#26292d', 'Sunrise orange': '#d1480a' };
const SKIES = {
  'Golden hour': { file: 'golden.hdr', sun: [6.4, 4.5, 2.6], env: 1, amb: [.30, .34, .42], fogSun: [2.9, 2.0, 1.1], exp: 1.35 },
  'Cloudy dawn': { file: 'dawn.hdr', sun: [4.6, 2.7, 1.35], env: .72, amb: [.42, .42, .48], fogSun: [2.5, 1.45, .75], exp: 1.15 },
  'City night': { file: 'night.hdr', sun: [.42, .58, .95], env: 1.5, amb: [.05, .045, .055], fogSun: [.1, .14, .22], exp: 1.5, lamps: 1 },
};
const QUALITY = {
  Low: { cars: 22, people: 26, dpr: .8, shadow: 1024, samples: 0, refl: .3, steps: 10, parts: 500 },
  Medium: { cars: 38, people: 46, dpr: 1, shadow: 2048, samples: 2, refl: .45, steps: 16, parts: 900 },
  High: { cars: 50, people: 64, dpr: 1.5, shadow: 3072, samples: 4, refl: .6, steps: 24, parts: 1400 },
};
const FX = { shadows: 'Soft shadows', reflections: 'Planar reflections', fog: 'Volumetric fog', particles: 'Particles', bloom: 'Bloom', grade: 'Colour grading' };
const RIVALS = [['Moreau', '#c9a400', 1.0, 'Comet'], ['Ishii', '#dcdcdc', .985, 'Arrow'], ['Lindqvist', '#0d5fa8', .965, 'Vortex'], ['Okafor', '#1b7a3d', .945, 'Dune'], ['Vega', '#5c1f7a', .925, 'Apex']];
const pick = (o, k, d) => k in o ? k : d; // ignores stale or unknown saved values
const map0 = pick(P.MAPS, store.get('map'), 'Alpine lake');
const set = { map: map0, car: pick(CARS, store.get('car'), 'Apex'), paint: pick(PAINTS, store.get('paint'), 'Signal red'), sky: store.get('sky'), quality: pick(QUALITY, store.get('quality'), touch ? 'Low' : 'Medium'), grade: pick(GRADES, store.get('grade'), 'Golden'), fx: { ...Object.fromEntries(Object.keys(FX).map(k => [k, true])), ...store.get('fx', {}) } };

const mapSky = () => { const s = P.MAPS[set.map].skies; return s.includes(set.sky) ? set.sky : s[0]; }, bestKey = () => set.map === 'Alpine lake' ? 'best' : 'best.' + set.map; // the first map keeps its original key so old records still load
set.sky = mapSky();

let T = P.makeMap(P.MAPS[set.map]);
const sound = new Sound(), G = { mode: 'load', paused: false, time: 0, raceT: 0, count: 0, cam: 0, shake: 0, blur: 0, scale: 1, results: [] };
let renderer, scene, camera, sun, head, sky, pipe, world, parts, pmrem, player, view, own, town, townView, full, lod, bots = [], rivals = [], foot = null, walker, envMats = new Set(), mixEnv = 1, marks;

// ---------- loading ----------
async function fetchBytes(url, onBytes) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`);
  if (!r.body) { const b = await r.arrayBuffer(); onBytes(b.byteLength); return b; }
  const rd = r.body.getReader(), chunks = []; let n = 0; for (;;) { const { done, value } = await rd.read(); if (done) break; chunks.push(value); n += value.length; onBytes(value.length); }
  const o = new Uint8Array(n); let p = 0; for (const c of chunks) { o.set(c, p); p += c.length; } return o.buffer;
}
const progress = v => { $('bar').style.clipPath = `inset(0 ${100 - clamp(v, 0, 1) * 100}% 0 0)`; };
const frame = () => new Promise(r => setTimeout(r, 20));

const skyCache = {};
async function applySky(name, onBytes = () => {}) {
  const S = SKIES[name]; sky.userData.want = name;
  if (!skyCache[name]) {
    const d = new HDRLoader().parse(await fetchBytes('assets/' + S.file, onBytes)), t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type);
    t.minFilter = t.magFilter = THREE.LinearFilter; t.wrapS = THREE.RepeatWrapping; t.flipY = true; t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true;
    skyCache[name] = { t, env: pmrem.fromEquirectangular(t).texture };
  }
  if (sky.userData.want !== name) return; // a later choice won
  const c = skyCache[name]; sky.material.uniforms.t.value = c.t; sky.material.uniforms.uGain.value = S.env; scene.environment = c.env; scene.environmentIntensity = S.env;
  for (const m of envMats) { m.envMap = c.env; m.needsUpdate = true; }
  setLamps(S.lamps ?? 0); head.visible = !!S.lamps; sun.color.setRGB(...S.sun); pipe.exposure = S.exp; pipe.fog.material.uniforms.uSunCol.value.fromArray(S.fogSun); pipe.fog.material.uniforms.uAmb.value.fromArray(S.amb);
}

function loadWorld() {
  if (world) { scene.remove(world); const seen = new Set(); world.traverse(o => { if (o.isInstancedMesh) o.dispose(); for (const x of [o.geometry, ...[o.material].flat()]) if (x && !seen.has(x)) { seen.add(x); x.map?.dispose(); envMats.delete(x); x.dispose(); } }); }
  const m = P.MAPS[set.map]; T = P.makeMap(m); mapPts = fitMap();
  world = buildWorld(T, { detail: { Low: .4, Medium: .8, High: 1 }[set.quality], theme: m.theme, title: set.map }); scene.add(world); townView?.dispose(); town = townView = null; if (T.free) { town = new Town(T, { body: (kind, color) => new CityCar(kind, color) }); townView = new TownView(T, CarView.blob()); scene.add(townView.group); } world.traverse(o => { if (o.material?.envMapIntensity === .55) envMats.add(o.material); });
}
async function pickMap(name) {
  if (G.busy || name === set.map) return; G.busy = true; $('go').disabled = true; const old = set.map, panel = $('dlg-online').open; say('Building ' + name, true); await frame(); await frame();
  try { set.map = name; loadWorld(); set.sky = mapSky(); skyButtons(); toMenu(); if (panel) $('dlg-online').showModal(); if (net.host) net.send('map', roomInfo()); await applySky(set.sky); store.set('map', name); store.set('sky', set.sky); say(''); }
  catch (e) { console.error(e); if (name !== old) { set.map = old; loadWorld(); set.sky = mapSky(); skyButtons(); toMenu(); await applySky(set.sky).catch(() => {}); } say('That track failed to load', true, 3000); }
  G.busy = false; trackButtons(); lobby();
}

class CarView {
  constructor(src, color) {
    this.root = new THREE.Group(); this.root.rotation.order = 'YXZ'; const m = src.clone(true); this.root.add(m); this.mats = []; this.hits = newHits(6); this.slim = src.userData.slim ?? 1; let stripe = 0;
    const own = new Map(), inBody = o => { for (; o; o = o.parent) if (o.name === 'Body') return true; return false; }; this.wheels = []; this.spins = [];
    m.traverse(o => {
      if (/^Wheel(Front|Rear)[LR]$/.test(o.name)) this.wheels.push(o); if (/Spin$/.test(o.name)) this.spins.push(o); if (o.name === 'Body') this.body = o;
      if (!o.isMesh) return; stripe ||= o.userData.stripe; o.castShadow = !/Glass|light|Dash/i.test(o.material.name); o.receiveShadow = true;
      const body = inBody(o), id = o.material.uuid + body; if (!own.has(id)) { const c = o.material.clone(); c.userData.body = body; own.set(id, c); this.mats.push(c); envMats.add(c); } o.material = own.get(id);
    });
    for (const k of this.mats) {
      const coat = /^Paint/.test(k.name); if (k.userData.body) damageable(k, 6, this.hits, coat ? 'paint' : k.isMeshBasicMaterial ? 'basic' : 'plain', /^Paint 1/.test(k.name) ? stripes(stripe) : '');
      const n = k.name;
      if (/^Paint 1/.test(n)) { this.paint = k; Object.assign(k, { metalness: .55, roughness: .32, clearcoat: 1, clearcoatRoughness: .03 }); }
      else if (/^Paint 2/.test(n)) { k.color.set(0x0b0c0d); Object.assign(k, { metalness: .4, roughness: .35, clearcoat: 1, clearcoatRoughness: .05 }); }
      else if (n === 'Glass') { k.color.set(0x050708); Object.assign(k, { transparent: true, opacity: .62, roughness: .04, metalness: 0, depthWrite: false }); }
      else if (n === 'Headlight') { k.emissive.setRGB(1, .93, .8); k.emissiveIntensity = 7; }
      else if (n === 'Brakelight') { this.brake = k; k.emissive.setRGB(1, .02, .02); }
      else if (n === 'Signallight') k.emissiveIntensity = .4;
    }
    this.setPaint(color);
    this.shadow = new THREE.Mesh(CarView.blobGeo ??= new THREE.PlaneGeometry(3.5, 6).rotateX(-Math.PI / 2), CarView.blob());
    this.shadow.position.set(0, .015, .2); this.shadow.layers.set(NO_REFLECT); this.root.add(this.shadow); this.roll = this.pitch = 0; scene.add(this.root);
  }
  static blob() { return CarView.blobMat ??= new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, color: 0, map: null, alphaMap: blob(), opacity: .8 }); }
  setPaint(c) { this.paint.color.set(c); }
  hit(x, y, z, s) { addHit(this.hits, x * this.slim, y, z, s); }
  mend() { for (const h of this.hits) h.w = 0; }
  pose(x, z, yaw, v, steer, acc, lat, braking, dt) {
    this.root.position.set(x, 0, z); this.root.rotation.set(0, yaw, 0);
    this.roll = damp(this.roll, clamp(lat * .0022, -.05, .05), 7, dt); this.pitch = damp(this.pitch, clamp(-acc * .0016, -.03, .03), 7, dt); this.body.rotation.set(this.pitch, 0, this.roll); this.body.position.y = Math.abs(this.roll) * .3;
    for (const s of this.spins) s.rotation.x += v * dt / .384; for (const w of this.wheels) if (/Front/.test(w.name)) w.rotation.y = -steer * .42;
    this.brake.emissiveIntensity = braking ? 14 : 1.6;
  }
  tumble(w) { // w: wreck state from physics.js; turns about the middle of the body rather than the ground point
    this.root.rotation.set(w.pitch, w.yaw, w.roll); this.root.position.set(0, -.6, 0).applyEuler(this.root.rotation); this.root.position.x += w.x; this.root.position.y += w.y; this.root.position.z += w.z; this.brake.emissiveIntensity = 0;
  }
  lean(y, pitch, roll, air, dt) { // sits the car on sloping ground; call after pose
    this.lx = damp(this.lx ?? 0, pitch, air ? 2.5 : 12, dt); this.lz = damp(this.lz ?? 0, roll, air ? 2 : 12, dt); this.root.position.y = y; this.root.rotation.x = this.lx; this.root.rotation.z = this.lz; this.shadow.visible = !air;
  }
  dispose() { scene.remove(this.root); for (const m of this.mats) { envMats.delete(m); m.dispose(); } }
  env(v) { for (const m of this.mats) m.envMapIntensity = v; }
}
function blob() { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const g = c.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 64, 128); g.filter = 'blur(7px)'; g.fillStyle = '#fff'; g.fillRect(15, 18, 34, 92); if (!('filter' in CanvasRenderingContext2D.prototype)) { g.fillStyle = '#000'; g.fillRect(0, 0, 64, 128); for (let i = 0; i < 14; i++) { g.fillStyle = `rgba(255,255,255,${.02 + i * .012})`; g.fillRect(8 + i, 8 + i, 48 - 2 * i, 112 - 2 * i); } } return new THREE.CanvasTexture(c); }

async function boot() {
  await portal.init();
  window.createImageBitmap = undefined; // makes GLTFLoader decode textures through <img>, which the host page's security policy allows
  renderer = new THREE.WebGLRenderer({ canvas: $('view'), antialias: false, powerPreference: 'high-performance', stencil: false }); renderer.toneMapping = THREE.NoToneMapping; renderer.autoClear = false; renderer.info.autoReset = false;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; renderer.shadowMap.autoUpdate = false;
  $('view').addEventListener('webglcontextlost', e => { e.preventDefault(); fail('The graphics context was lost. Reload the page, then try the Low quality setting.'); });
  scene = new THREE.Scene(); camera = new THREE.PerspectiveCamera(60, 1, .25, 5000); camera.layers.enable(NO_REFLECT);
  sun = new THREE.DirectionalLight(0xffffff, 1); sun.castShadow = true; Object.assign(sun.shadow.camera, { left: -SHADOW_W / 2, right: SHADOW_W / 2, top: SHADOW_W / 2, bottom: -SHADOW_W / 2, near: 0, far: SHADOW_D }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .04; scene.add(sun, sun.target);
  head = new THREE.SpotLight(0xfff0d8, 130, 90, .5, .7, 1.7); scene.add(head, head.target); // the player's headlights, on at night
  sky = makeSky(); scene.add(sky); pmrem = new THREE.PMREMGenerator(renderer);
  let got = 0; const bytes = n => { got += n; progress(got / 6.4e6 * .8); };
  const [big, small] = await Promise.all(['car', 'car-lod'].map(async n => (await new GLTFLoader().parseAsync(await fetchBytes(`assets/${n}.glb`, bytes), '')).scene)); full = big; lod = small;
  $('loadmsg').textContent = 'Growing the forest'; await frame();
  await document.fonts?.load('italic 900 150px "Sofia Sans Extra Condensed"').catch(() => {});
  loadWorld();
  parts = new Particles(1600); scene.add(parts.mesh); marks = new TyreMarks(); scene.add(marks.mesh);
  pipe = new Pipeline(renderer, scene, camera, sun); pipe.exposure = 1; pipe.setGrade(set.grade); Object.assign(pipe.fx, set.fx);
  view = own = new CarView(model(set.car, full, 'full'), PAINTS[set.paint]); walker = new Walker(PAINTS[set.paint]); scene.add(walker.root); rivals = bots = RIVALS.map(([name, color, skill, car]) => ({ name, skill, view: new CarView(model(car, lod, 'lod'), color) }));
  await applySky(set.sky, bytes); progress(.9); $('loadmsg').textContent = 'Warming up'; await frame();
  applyQuality(); resetGrid(); buildUI(); addEventListener('resize', resize); toMenu(true); tick(.016); progress(1);
  show('menu'); last = performance.now(); renderer.setAnimationLoop(loop);
  portal.loaded(); startOnline();
}
function fail(msg) { G.mode = 'dead'; renderer?.setAnimationLoop(null); show('load'); $('loadmsg').textContent = msg; }

// ---------- race flow ----------
function show(s) { document.body.dataset.screen = s; }
const newPlayer = (s, lat) => Object.assign(P.makePlayer(T, s, lat), stats(set.car)); // the chosen car's handling
function pickCar(id) { set.car = id; store.set('car', id); own.dispose(); view = own = new CarView(model(id, full, 'full'), PAINTS[set.paint]); for (const m of own.mats) m.envMap = scene.environment; Object.assign(player, stats(id)); carInfo(); }
function carInfo() { const c = CARS[set.car], bar = (n, v) => { const d = document.createElement('div'), i = document.createElement('i'); i.style.setProperty('--v', clamp((v - .8) / .35, .1, 1)); d.append(n, i); return d; }; $('about').textContent = c.about; $('stats').replaceChildren(bar('Top speed', .8 + (c.top - .94) * 2.7), bar('Acceleration', c.pull), bar('Cornering', c.grip), bar('Drift', c.slide)); }
function resetGrid() {
  if (town) { town.clear(); Object.assign(town, { want: QUALITY[set.quality].cars, crowd: QUALITY[set.quality].people }); } G.out = 0; view = own; own.mend(); foot = null; walker.root.visible = false; document.body.removeAttribute('data-foot'); if (!net.active) { rivals = T.free ? [] : bots; for (const b of bots) b.view.root.visible = false; } // no race cars in free roam
  const spot = i => [-9 - i * 8, i % 2 ? 3.6 : -3.6];
  const ids = net.players.map(p => p.id), slot = (r, i) => net.active ? Math.max(0, ids.indexOf(r.id)) : i;
  rivals.forEach((r, i) => Object.assign(r, P.makeRival(T, ...spot(slot(r, i)), r.skill ?? 1), { finish: 0, net: null, gone: !!r.remote })); player = newPlayer(...spot(net.active ? slot(net) : rivals.length));
  Object.assign(G, { raceT: 0, lapStart: 0, lapNo: 0, bestLap: 0, finished: false, results: [], wrong: 0, drift: 0, blur: 0, shake: 0, auto: false }); camPos = null; marks.cut(); town?.reset(player);
}
function toMenu() { closeAll(); resetGrid(); player = newPlayer(14, 0); town?.reset(player); G.mode = 'menu'; G.paused = false; G.time = 0; sound.hush(); show('menu'); say(''); portal.playing(false); lobby(); }
function startRace(told) { // told: the room's host started it
  if (G.busy || (guest() && !T.free && told !== true)) return; if (net.host) net.send('start', roomInfo());
  closeAll(); resetGrid(); G.mode = T.free ? 'race' : 'count'; G.count = 3.6; G.lastBeep = 4; G.paused = false; document.body.toggleAttribute('data-free', !!T.free); show('race'); sound.start(); lamps(T.free ? 5 : 0, T.free); hud(true); portal.playing(true);
  $('again').textContent = T.free ? 'Back to the start' : 'Restart race'; $('again').hidden = guest() && !T.free; say(T.free ? 'Drive anywhere' : '', true, 2200);
}
function lamps(n, green) { world.userData.lamps.forEach((l, i) => l.material.color.setRGB(...(green ? [.2, 9, .8] : i < n ? [10, .3, .2] : [.12, .015, .015]))); }
let sayT = 0; function say(t, small, ms) { const c = $('call'); c.textContent = t; c.className = small ? 'small' : ''; clearTimeout(sayT); if (ms) sayT = setTimeout(() => c.textContent = '', ms); }
const fmt = t => `${Math.floor(t / 60)}:${(t % 60).toFixed(1).padStart(4, '0')}`;
const place = () => 1 + rivals.filter(r => r.gone && !r.finish ? false : r.finish ? !G.finished || r.finish < G.finished : r.prog > player.prog).length;

function finish() {
  G.finished = G.raceT; G.auto = true; G.mode = 'done'; const pos = place(), L = T.length * P.LAPS; if (net.active) net.send('fin', G.finished); portal.playing(false); if (pos === 1) portal.happy(); say(pos === 1 ? 'You win' : 'Finished', false, 2600); sound.beep(880, .5);
  G.results = [...rivals.filter(r => !r.gone || r.finish).map(r => ({ name: r.name, t: r.finish || G.raceT + Math.max(.1, (L - r.prog) / 55) })), { name: 'You', t: G.finished, me: true }].sort((a, b) => a.t - b.t);
  const rec = store.get(bestKey(), 0); if (G.bestLap && (!rec || G.bestLap < rec)) store.set(bestKey(), G.bestLap);
  setTimeout(() => {
    if (G.mode !== 'done') return; $('endtitle').textContent = pos === 1 ? 'First place' : `Finished ${['', '1st', '2nd', '3rd', '4th', '5th', '6th'][pos]}`;
    $('table').replaceChildren(...G.results.map((r, i) => { const li = document.createElement('li'); if (r.me) li.className = 'me'; for (const s of [i + 1, r.name, fmt(r.t)]) { const e = document.createElement('span'); e.textContent = s; li.append(e); } return li; }));
    $('endbest').textContent = `Best lap ${fmt(G.bestLap)}. Your record ${fmt(store.get(bestKey(), G.bestLap) || G.bestLap)}.`; closeAll(); $('dlg-end').showModal(); $('rematch').hidden = guest(); $('waithost').hidden = !guest();
  }, 2800);
}

// ---------- input ----------
const keys = new Set(), touchKeys = new Set(), MAP = { KeyA: 'left', ArrowLeft: 'left', KeyD: 'right', ArrowRight: 'right', KeyW: 'gas', ArrowUp: 'gas', KeyS: 'brake', ArrowDown: 'brake', Space: 'drift', ShiftLeft: 'nitro', ShiftRight: 'nitro' };
let padPrev = {};
function readInput() {
  const on = k => keys.has(k) || touchKeys.has(k), i = { steer: on('right') - on('left'), throttle: +on('gas'), brake: +on('brake'), drift: on('drift'), nitro: on('nitro') };
  if (touch && !i.brake) i.throttle = 1;
  const p = [...(navigator.getGamepads?.() ?? [])].find(Boolean);
  if (p) { const b = n => p.buttons[n]?.value ?? 0, x = p.axes[0] ?? 0; if (Math.abs(x) > .12) i.steer = clamp(x * 1.1, -1, 1); i.throttle = Math.max(i.throttle, b(7)); i.brake = Math.max(i.brake, b(6)); i.drift ||= b(0) > .5; i.nitro ||= b(1) > .5 || b(2) > .5; const st = b(9) > .5, y = b(3) > .5, e = b(4) > .5; if (e && !padPrev.e && racing()) useCar(); if (foot && b(2) > .5 && !padPrev.x) hit(); if (foot && Math.abs(p.axes[1] ?? 0) > .15) { i.throttle = Math.max(i.throttle, -p.axes[1]); i.brake = Math.max(i.brake, p.axes[1]); } if (st && !padPrev.st) togglePause(); if (y && !padPrev.y) nextCam(); padPrev = { st, y, e, x: b(2) > .5 }; }
  return i;
}
function autopilot(c) { const a = T.at(c.s + 12 + c.vf * .45), e = P.wrapAngle(Math.atan2(a.x - c.x, a.z - c.z) - c.yaw); return { throttle: c.vf < 28 ? .6 : 0, brake: c.vf > 40 ? .3 : 0, steer: clamp(-e * 4, -1, 1), drift: false, nitro: false }; }
const racing = () => G.mode === 'race' || G.mode === 'count';
addEventListener('keydown', e => {
  if (document.querySelector('dialog[open]')) { if (e.code === 'KeyP' && $('dlg-pause').open) togglePause(); return; }
  if (!racing()) return; if (MAP[e.code]) { keys.add(MAP[e.code]); e.preventDefault(); return; } if (e.repeat) return;
  if (e.code === 'KeyC') nextCam(); else if (e.code === 'KeyE') useCar(); else if (e.code === 'KeyF') hit(); else if (e.code === 'KeyR') resetCar(); else if (e.code === 'KeyP' || e.code === 'Escape') togglePause(); else if (e.code === 'KeyM') toggleMute();
});
addEventListener('keyup', e => { if (MAP[e.code]) keys.delete(MAP[e.code]); });
addEventListener('blur', () => { keys.clear(); touchKeys.clear(); }); document.addEventListener('visibilitychange', () => { if (document.hidden && racing() && !G.paused && !net.active) togglePause(); });
for (const n of ['keydown', 'pointerdown']) addEventListener(n, () => { if (racing()) sound.start(); }); // a race started by the host has no click of ours to unlock audio
function nextCam() { G.cam = (G.cam + 1) % 3; camPos = null; }
function resetCar() { if (foot || G.out) return; if (T.free) { view.mend(); player.hurt = 0; if (net.active) net.send('d', null); } // back on the road and repaired
  const p = T.free ? T.free.road(player.x, player.z, player.yaw) : T.at(player.s); Object.assign(player, { wreck: null, ghost: 1, y: 0, vy: 0, air: false, x: p.x, z: p.z, yaw: p.yaw, vx: 0, vz: 0, w: 0, vf: 0, vr: 0, drifting: false, lat: 0 }); camPos = null; marks.cut(); }
function toggleMute() { sound.mute(!sound.muted); $('snd').setAttribute('aria-pressed', sound.muted); }
function togglePause() { if (!racing()) return; const open = !$('dlg-pause').open; G.paused = open && !net.active; keys.clear(); touchKeys.clear(); portal.playing(!open); $('dlg-pause').firstElementChild.textContent = net.active ? 'Menu' : 'Paused'; if (open) { sound.hush(); $('dlg-pause').showModal(); } else closeAll(); }
const closeAll = () => document.querySelectorAll('dialog[open]').forEach(d => d.close());

// ---------- UI ----------
function seg(host, names, get, onPick, make) { const r = () => [...host.children].forEach((b, i) => b.setAttribute('aria-pressed', names[i] === get())); host.replaceChildren(...names.map(n => { const b = document.createElement('button'); b.type = 'button'; make ? make(b, n) : b.textContent = n; b.onclick = () => { onPick(n); r(); }; return b; })); r(); }
function trackButtons() { [...$('track').children].forEach(b => { b.setAttribute('aria-pressed', b.textContent === set.map); b.disabled = guest(); }); }
function skyButtons() {
  seg($('sky'), P.MAPS[set.map].skies, () => set.sky, n => { set.sky = n; store.set('sky', n); applySky(n).catch(() => say('That sky failed to load', true, 3000)); });
}
function buildUI() {
  const save = k => store.set(k, set[k]);
  seg($('car'), Object.keys(CARS), () => set.car, pickCar); carInfo();
  seg($('paint'), Object.keys(PAINTS), () => set.paint, n => { set.paint = n; save('paint'); own.setPaint(PAINTS[n]); walker.mats[0].color.set(PAINTS[n]); walker.mats[2].color.set(PAINTS[n]); }, (b, n) => { b.style.setProperty('--c', PAINTS[n]); b.setAttribute('aria-label', n); b.title = n; });
  seg($('track'), Object.keys(P.MAPS), () => set.map, n => { pickMap(n).then(() => trackButtons()); }); skyButtons();
  seg($('quality'), Object.keys(QUALITY), () => set.quality, n => { set.quality = n; save('quality'); G.scale = 1; applyQuality(); });
  seg($('grade'), Object.keys(GRADES), () => set.grade, n => { set.grade = n; save('grade'); pipe.setGrade(n); });
  $('fx').replaceChildren(...Object.entries(FX).map(([k, label]) => { const l = document.createElement('label'), i = document.createElement('input'); i.type = 'checkbox'; i.id = 'fx-' + k; i.checked = set.fx[k]; i.onchange = () => { set.fx[k] = pipe.fx[k] = i.checked; save('fx'); parts.mesh.visible = set.fx.particles; }; l.append(i, label); return l; })); parts.mesh.visible = set.fx.particles;
  $('use').onclick = useCar; $('view').addEventListener('pointerdown', e => { if (e.button === 0 && !touch) hit(); }); $('go').onclick = () => startRace(); onlineUI(); $('gfx').onclick = () => $('dlg-gfx').showModal(); $('how').onclick = () => $('dlg-how').showModal(); $('cam').onclick = nextCam; $('snd').onclick = toggleMute; $('pause').onclick = togglePause;
  const act = { resume: togglePause, restart: () => startRace(), menu: toMenu, graphics: () => $('dlg-gfx').showModal(), close: e => e.target.closest('dialog').close() };
  document.querySelectorAll('[data-act]').forEach(b => b.onclick = e => act[b.dataset.act](e));
  $('dlg-pause').addEventListener('cancel', e => { e.preventDefault(); togglePause(); }); $('dlg-end').addEventListener('cancel', e => { e.preventDefault(); toMenu(); });
  document.querySelectorAll('#touch button').forEach(b => { const k = b.dataset.k, off = () => { touchKeys.delete(k); b.classList.remove('on'); }; b.addEventListener('pointerdown', e => { e.preventDefault(); b.setPointerCapture(e.pointerId); touchKeys.add(k); b.classList.add('on'); if (k === 'hit') hit(); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, off); });
  document.querySelectorAll('button').forEach(b => b.addEventListener('contextmenu', e => e.preventDefault()));
}
function applyQuality() { const q = QUALITY[set.quality]; sun.shadow.mapSize.set(q.shadow, q.shadow); sun.shadow.map?.dispose(); sun.shadow.map = null; pipe.setQuality(q); G.maxParts = q.parts; resize(); }
function resize() { const w = innerWidth, h = innerHeight, q = QUALITY[set.quality], d = Math.min(devicePixelRatio || 1, 2) >= 1.5 ? q.dpr : Math.min(q.dpr, 1); renderer.setPixelRatio(1); renderer.setSize(Math.round(w * d * G.scale), Math.round(h * d * G.scale), false); pipe.resize(w * d * G.scale, h * d * G.scale); camera.aspect = w / h; camera.updateProjectionMatrix(); }

let mapPts; const fitMap = () => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; if (T.free) { a = b = -T.free.end; c = d = T.free.end; } else for (let i = 0; i < T.N; i++) { a = Math.min(a, T.x[i]); c = Math.max(c, T.x[i]); b = Math.min(b, T.z[i]); d = Math.max(d, T.z[i]); } const k = 264 / Math.max(c - a, d - b); return { k, ox: 150 - (a + c) / 2 * k, oz: 150 - (b + d) / 2 * k }; };
let hudT = 0;
function hud(force) {
  const now = performance.now(); if (!force && now - hudT < 50) return; hudT = now; const txt = (e, s) => { if (e.textContent !== String(s)) e.textContent = s; };
  const v = Math.abs(player.vf) * 3.6, r = gearbox(); txt($('speed').firstChild, Math.round(v)); txt($('gear'), player.vf < -.5 ? 'R' : r.gear); $('rpm').firstChild.style.transform = `scaleX(${r.rpm})`; $('nos').firstElementChild.style.transform = `scaleX(${player.nitro})`; $('nos').classList.toggle('on', player.boosting);
  if (T.free) { txt($('lap').firstChild, net.active ? `${1 + rivals.filter(r => !r.gone).length} driving` : 'Free roam'); txt($('time'), `Best drift ${store.get('drift', 0)}`); txt($('best'), `Best jump ${store.get('jump', 0)} m`); }
  else { txt($('pos').firstChild, place()); txt($('pos').lastElementChild, `of ${1 + rivals.filter(r => !r.gone || r.finish).length}`); txt($('lap').firstChild, `Lap ${clamp(Math.floor(player.prog / T.length) + 1, 1, P.LAPS)} of ${P.LAPS}`); txt($('time'), fmt(G.finished || G.raceT)); txt($('best'), G.bestLap ? `Best ${fmt(G.bestLap)}` : ''); }
  const c = $('map').getContext('2d'), { k, ox, oz } = mapPts; c.clearRect(0, 0, 300, 300); c.lineJoin = 'round'; for (const [w, s] of [[13, 'rgba(12,14,16,.6)'], [6, '#f4f2ee']]) { c.lineWidth = w; c.strokeStyle = s; c.beginPath(); if (T.free) { const e = T.free.end; c.lineWidth *= .45; for (let q = -e; q <= e; q += P.PITCH) { c.moveTo(ox + q * k, oz - e * k); c.lineTo(ox + q * k, oz + e * k); c.moveTo(ox - e * k, oz + q * k); c.lineTo(ox + e * k, oz + q * k); } } else { for (let i = 0; i < T.N; i += 5) c.lineTo(ox + T.x[i] * k, oz + T.z[i] * k); c.closePath(); } c.stroke(); }
  if (T.free) { c.fillStyle = '#3f7a45'; for (const q of T.free.parks) c.fillRect(ox + q.x * k - 9, oz + q.z * k - 9, 18, 18); c.fillStyle = '#ffb02e'; for (const q of T.free.ramps) c.fillRect(ox + q.x * k - 3, oz + q.z * k - 3, 6, 6); }
  const dot = (o, s, col) => { c.beginPath(); c.arc(ox + o.x * k, oz + o.z * k, s, 0, 7); c.fillStyle = col; c.fill(); c.lineWidth = 2.5; c.strokeStyle = '#16181a'; c.stroke(); }; for (const q of rivals) if (!q.gone) dot(q, 7, q.remote ? '#ffc845' : '#9a9ea2'); if (town) for (const q of town.cars) { if (q.keep) dot(q, 7, '#d5121e'); else if (q.chase && q.driver) dot(q, 8, Math.floor(town.t * 4) % 2 ? '#2f6bff' : '#ff3340'); }
  dot(player, foot ? 7 : 10, view === own ? '#d5121e' : '#f4f2ee'); if (foot) dot(foot, 9, '#fff');
}
function gearbox() { const v = Math.max(0, player.vf), top = [15, 26, 38, 51, 65, 100], g = top.findIndex(t => v < t), lo = g ? top[g - 1] * .62 : 0; return { gear: g + 1, rpm: clamp((v - lo) / (Math.min(top[g], 92) - lo), .08, 1) }; }

// ---------- effects ----------
const R = (a = 1) => (Math.random() - .5) * 2 * a;
function carFx(x, z, yaw, v, dt, o = {}) {
  if (!set.fx.particles) return; const fx = Math.sin(yaw), fz = Math.cos(yaw), k = G.maxParts / 900, inG = o.dark ? .45 : 1, S = SKIES[set.sky], base = S.amb.map((a, i) => (a * 1.1 + S.sun[i] * .055) * inG);
  const emit = q => parts.emit({ ...q, y: q.y + (o.y ?? 0) }), at = (sx, sz) => ({ x: x - fz * sx + fx * sz, z: z + fx * sx + fz * sz }), times = r => { r *= dt * k; return Math.floor(r) + (Math.random() < r % 1); };
  for (const s of [-1, 1]) {
    for (let i = times(clamp(v - 12, 0, 60) * (o.rival ? 1 : 2.6)); i--;) { const p = at(s * .95, -1.7); parts.emit({ ...p, y: .12, vx: fx * v * .55 + R(1.3) - fz * s, vz: fz * v * .55 + R(1.3) + fx * s, vy: 1 + Math.random() * v * .035, size: .3 + Math.random() * .4, grow: 3.4, g: 1.2, drag: 1.9, life: .35 + Math.random() * .45, r: base[0], gr: base[1], b: base[2], a: (.035 + v * .0007) }); }
    if (o.drift) for (let i = times(130); i--;) { const p = at(s * .95, -1.4); parts.emit({ ...p, y: .2, vx: fx * v * .3 + R(1), vz: fz * v * .3 + R(1), vy: .9 + Math.random(), size: .8, grow: 3, drag: 1.4, life: 1 + Math.random() * .7, r: base[0] * 1.15, gr: base[1] * 1.12, b: base[2] * 1.1, a: .2 }); }
    if (o.scrape && v > 8) for (let i = times(110); i--;) { const p = at(s * .95, -1.5); parts.emit({ ...p, y: .08, vx: fx * v * .55 + R(2.6), vz: fz * v * .55 + R(2.6), vy: .8 + Math.random() * 3.6, size: .045, g: 10, drag: .7, life: .25 + Math.random() * .5, r: 15, gr: 6.5, b: 1.6, a: 1, glow: true }); }
    if (o.boost) for (let i = times(120); i--;) { const p = at(s * .42, -2.02); parts.emit({ ...p, y: .42 + R(.03), vx: fx * (v - 9) + R(.5), vz: fz * (v - 9) + R(.5), vy: R(.3), size: .3, grow: -1.4, life: .07 + Math.random() * .09, r: 1.6, gr: 3.2, b: 9, a: 1.1, glow: true }); }
  }
}
function sparks(x, z, n, vx, vz, y = 0) { if (!set.fx.particles) return; for (let i = 0; i < n * G.maxParts / 900; i++) parts.emit({ x: x + R(.4), y: y + .35 + Math.random() * .4, z: z + R(.8), vx: vx * .5 + R(5), vz: vz * .5 + R(5), vy: 1 + Math.random() * 4.5, size: .05, g: 11, drag: .5, life: .35 + Math.random() * .5, r: 14, gr: 6.5, b: 1.8, a: 1, glow: true }); }

function takedown(r) {
  player.nitro = Math.min(1, player.nitro + .25); if (G.mode === 'race') say(r.remote ? `Takedown: ${r.name}` : 'Takedown', true, 1300); burst(r.wreck);
  if (r.remote) net.send('hit', [Math.sign(r.wreck.wroll), r.v], r.id);
}
function crashed(by) { G.drift = 0; marks.cut(); if (G.mode === 'race') say(by ? `Wrecked by ${by}` : 'Wrecked', true, 1700); burst(player.wreck); }
function burst(w) {
  G.shake = 1; sound.thud(12); sound.crash(); sparks(w.x, w.z, 45, w.vx, w.vz, w.y - .6); if (!set.fx.particles) return;
  for (let i = 0; i < 9; i++) parts.emit({ x: w.x + R(1), y: w.y + Math.random(), z: w.z + R(1), vx: w.vx * .7 + R(4), vz: w.vz * .7 + R(4), vy: 1 + Math.random() * 3, size: .6, grow: 3, drag: 2, life: .2 + Math.random() * .25, r: 1.7, gr: .55, b: .1, a: .8, glow: true });
}
function wreckFx(w, dt) { // dark smoke all the way, sparks whenever bodywork scrapes the road
  if (!set.fx.particles) return; if (Math.random() < dt * 30) parts.emit({ x: w.x, y: w.y + .3, z: w.z, vx: w.vx * .4 + R(.8), vz: w.vz * .4 + R(.8), vy: 1.4, size: 1, grow: 2.4, drag: 1, life: 1.2, r: .06, gr: .06, b: .065, a: .5 });
  if (w.ground && Math.hypot(w.vx, w.vz) > 6) sparks(w.x, w.z, dt * 160 + Math.random(), w.vx, w.vz, w.y - .6);
}

// ---------- camera ----------
let camPos = null, camYaw = 0, camY = 0; const tmp = new THREE.Vector3();
const room = (x, z, yaw, far) => { if (T.free) for (let d = 1; d < far; d += .4) if (T.free.hit(x - Math.sin(yaw) * d, z - Math.cos(yaw) * d, .35)) return Math.max(1.2, d - .4); return far; }; // keeps the camera out of buildings
function moveCamera(dt) {
  const p = player, portrait = innerWidth < innerHeight; let fov; camY = p.wreck || !camPos ? p.y : damp(camY, p.y, 14, dt);
  if (G.mode === 'menu' || G.mode === 'done') {
    const a = G.mode === 'menu' ? p.yaw + (calm ? .62 : .62 + Math.sin(G.time * .13) * .38) : p.yaw + 2.6 + G.time * .16, d = portrait ? 9 : 6.6, h = 1.15; camera.position.set(p.x + Math.sin(a) * d, h, p.z + Math.cos(a) * d);
    camPos = null; const side = G.mode === 'menu' && !portrait ? 1.5 : 0, vx = p.x - camera.position.x, vz = p.z - camera.position.z, l = Math.hypot(vx, vz); // aim left of the car so it sits to the right of the menu
    camera.lookAt(p.x + vz / l * side, G.mode === 'menu' && portrait ? -1.7 : .72, p.z - vx / l * side); fov = portrait ? 56 : 42;
  } else if (foot) {
    if (!camPos) { camPos = true; camYaw = foot.yaw; } camYaw += P.wrapAngle(foot.yaw - camYaw) * (1 - Math.exp(-dt * 6)); camY = foot.y; const d = room(foot.x, foot.z, camYaw, 3.7); fov = portrait ? 66 : 56;
    camera.position.set(foot.x - Math.sin(camYaw) * d, camY + 1.75, foot.z - Math.cos(camYaw) * d); camera.lookAt(foot.x + Math.sin(camYaw) * 3, camY + 1.25, foot.z + Math.cos(camYaw) * 3);
  } else {
    const sp = Math.abs(p.vf) / 80, vyaw = Math.hypot(p.vx, p.vz) > 6 && p.vf > 0 ? Math.atan2(p.vx, p.vz) : p.yaw;
    if (!camPos) { camPos = true; camYaw = p.yaw; } camYaw += P.wrapAngle((p.yaw + P.wrapAngle(vyaw - p.yaw) * (p.drifting ? .82 : .55)) - camYaw) * (1 - Math.exp(-dt * 7)); fov = 58 + sp * 14 + (p.boosting ? 9 : 0) + (portrait ? 14 : 0);
    const sh = calm ? 0 : G.shake * .16 + (p.boosting ? .012 : 0) + sp * sp * .006;
    if (G.cam === 2 && !p.wreck) { camera.position.set(p.x + Math.sin(p.yaw) * .55 + R(sh * .5), p.y + 1.19 + R(sh * .5), p.z + Math.cos(p.yaw) * .55); camera.lookAt(p.x + Math.sin(p.yaw) * 20, p.y + .55 - Math.sin(view.lx ?? 0) * 20, p.z + Math.cos(p.yaw) * 20); }
    else { const far = (G.cam ? 4.7 : 6.1) + sp * .9, h = G.cam ? 1.35 : 1.95; const d = room(p.x, p.z, camYaw, far), cx = p.x - Math.sin(camYaw) * d, cz = p.z - Math.cos(camYaw) * d; camera.position.set(cx + R(sh), Math.max(camY + h, T.free ? T.free.height(cx, cz) + 1.1 : 0) + R(sh), cz); camera.lookAt(p.x + Math.sin(camYaw) * 5, camY + .95, p.z + Math.cos(camYaw) * 5); }
  }
  G.fov = G.mode === 'menu' || !G.fov ? fov : damp(G.fov, fov, 5, dt); if (Math.abs(camera.fov - G.fov) > .01) { camera.fov = G.fov; camera.updateProjectionMatrix(); }
  // shadow frustum follows the view, snapped to whole texels so edges do not shimmer
  camera.getWorldDirection(tmp); tmp.y = 0; tmp.normalize().multiplyScalar(SHADOW_W * .36).add(foot ?? player); tmp.y = p.y; const tx = SHADOW_W / sun.shadow.mapSize.x, rt = new THREE.Vector3(0, 1, 0).cross(SUN).normalize(), up = new THREE.Vector3().crossVectors(SUN, rt);
  const a = Math.round(tmp.dot(rt) / tx) * tx, b = Math.round(tmp.dot(up) / tx) * tx, c = tmp.dot(SUN); sun.target.position.set(0, 0, 0).addScaledVector(rt, a).addScaledVector(up, b).addScaledVector(SUN, c); sun.position.copy(sun.target.position).addScaledVector(SUN, SHADOW_D / 2);
}

// ---------- main step: advances the whole game by dt seconds and draws ----------
function advance(dt) {
  G.time += dt; const input = G.auto ? autopilot(player) : $('dlg-pause').open || foot || G.out ? { steer: 0, throttle: 0, brake: 0, drift: false, nitro: false } : readInput(), F = T.free; G.shake *= Math.exp(-dt * 6);
  if (G.mode === 'count') { G.count -= dt; const n = Math.ceil(G.count - .3); if (n < G.lastBeep && n > 0) { G.lastBeep = n; say(n); sound.beep(440); lamps(4 - n === 3 ? 5 : (4 - n) * 2); } if (G.count <= .3) { G.mode = 'race'; say('Go', false, 900); sound.beep(880, .4); lamps(5, true); } }
  if (G.mode === 'race' || G.mode === 'done') {
    G.raceT += dt; const n = Math.ceil(dt * 120), h = dt / n;
    for (let i = 0; i < n; i++) {
      P.stepPlayer(player, input, T, h); if (player.hit > .8) { G.shake = Math.min(1, G.shake + player.hit * .09); if (player.hit > 2) sound.thud(player.hit); const s = Math.sign(player.lat); if (F) { const n = [player.x - player.hx * 2.2, player.z - player.hz * 2.2]; sparks(...n, 4 + player.hit * 2, player.vx, player.vz, player.y); hurt(player.hit, ...n); } else sparks(player.x - T.tz[player.i] * s, player.z + T.tx[player.i] * s, 4 + player.hit * 3, player.vx, player.vz); }
      if (town && !foot && !G.out) town.drive(player);
      if (player.land > 5) { G.shake = Math.min(1, G.shake + player.land * .04); sound.thud(player.land * .6); }
      for (const r of rivals) { r.remote ? stepRemote(r, h) : P.stepRival(r, rivals, player, T, h); if (r.gone) continue; if (F) { const q = foot || G.out ? null : P.shunt(player, r); if (q?.v > 1.2) crunch(q); continue; } const c = P.collide(player, r, T); if (r.wreck && !r.wreck.t) takedown(r); else if (c > .5) { G.shake = Math.min(1, G.shake + c * .05); sound.thud(c); sparks((player.x + r.x) / 2, (player.z + r.z) / 2, 5, player.vx, player.vz, player.y); } if (!F && !r.remote && !r.finish && r.prog >= T.length * P.LAPS) r.finish = G.raceT; }
      if (player.wreck && !player.wreck.t) crashed();
    }
    if (F) { roam(dt); if (foot && !G.out) walk(dt); } else {
    const L = Math.floor(player.prog / T.length);
    if (G.mode === 'race' && L > G.lapNo) { const t = G.raceT - G.lapStart; G.lapStart = G.raceT; G.lapNo = L; if (!G.bestLap || t < G.bestLap) G.bestLap = t; if (L >= P.LAPS) finish(); else say(L === P.LAPS - 1 ? 'Final lap' : `Lap ${fmt(t)}`, true, 2200); }
    const back = player.vx * T.tx[player.i] + player.vz * T.tz[player.i] < -4; G.wrong = back ? G.wrong + dt : 0; if (G.wrong > 1 && G.mode === 'race') say('Wrong way', true, 500);
    }
  }
  if (town) city(dt);
  share(dt);
  const [g0, g1] = world.userData.gallery, inG = s => s > g0 && s < g1, v = Math.abs(player.vf);
  own.root.visible = true; mixEnv = damp(mixEnv, inG(player.s) ? .45 : 1, 6, dt); const e = SKIES[set.sky].env; view.env(mixEnv * e);
  view.pose(player.x, player.z, player.yaw, player.vf, player.drifting ? -player.driftDir * .75 : player.steer, player.acc * +(v > 1), player.w * player.vf, player.braking, dt); if (F) lean(view, player, player.air, dt); if (player.wreck) { view.tumble(player.wreck); wreckFx(player.wreck, dt); } view.shadow.visible = !player.wreck && !player.air; view.root.visible = !(player.ghost > 0 && player.ghost * 7 % 1 > .6);
  const menu = G.mode === 'menu', gritty = P.MAPS[set.map].theme === 'canyon'; // stony road: tyres and floor throw sparks
  for (const r of rivals) if (r.man) { const f = r.foot, k = 1 - Math.exp(-dt * 10); r.man.root.visible = !menu && !r.gone; f.x += (f.to.x - f.x) * k; f.y += (f.to.y - f.y) * k; f.z += (f.to.z - f.z) * k; f.yaw += P.wrapAngle(f.to.yaw - f.yaw) * k; f.air = f.y > T.free?.height(f.x, f.z) + .15; r.man.pose(f, dt); }
  for (const r of rivals) { r.view.root.visible = !menu && !r.gone && !(r.ghost > 0 && r.ghost * 7 % 1 > .6); r.view.shadow.visible = !r.wreck; if (menu || r.gone) continue;
    if (r.wreck) { r.view.tumble(r.wreck); wreckFx(r.wreck, dt); continue; }
    r.view.pose(r.x, r.z, r.yaw, r.v, clamp(r.k * 40, -.5, .5), 0, -r.k * r.v * r.v, r.braking, dt); if (F) lean(r.view, r, r.y > F.height(r.x, r.z) + .5, dt); const g = inG(((r.s % T.length) + T.length) % T.length); r.view.env((g ? .3 : 1) * e); if (Math.hypot(r.x - camera.position.x, r.z - camera.position.z) < 130) carFx(r.x, r.z, r.yaw, r.v, dt, { rival: true, dark: g, y: r.y, drift: r.drifting, boost: r.boosting, scrape: gritty && r.braking }); }
  if (!menu && !player.wreck && !player.air) carFx(player.x, player.z, player.yaw, v, dt, { drift: player.drifting, scrape: gritty && (player.drifting || player.braking), boost: player.boosting, dark: inG(player.s), y: player.y });
  if (G.mode === 'race' || G.mode === 'done') player.air || player.wreck || player.y > .05 ? marks.cut() : marks.lay(player);
  const lamp = world.userData.lamp, glow = s => !SKIES[set.sky].lamps ? 1 : F ? 1.5 : 1 + 1.1 * Math.cos(Math.PI * (s / lamp[0] - .5)) ** 2; view.env(mixEnv * e * glow(player.s)); if (!menu) for (const r of rivals) if (SKIES[set.sky].lamps) r.view.env(e * glow(r.s));
  if (head.visible) { const a = Math.sin(player.yaw), b = Math.cos(player.yaw); head.position.set(player.x + a * 2.3, player.y + .75, player.z + b * 2.3); head.target.position.set(player.x + a * 26, .1, player.z + b * 26); }
  parts.update(dt); moveCamera(dt); G.blur = damp(G.blur, calm || menu ? 0 : clamp((v - 35) / 60, 0, .6) + (player.boosting ? .5 : 0), 5, dt);
  if (!menu) { hud(); const gb = gearbox(); if ((G.mode === 'done' && $('dlg-end').open) || $('dlg-pause').open || player.wreck || foot || G.out) sound.hush(); else sound.update(G.mode === 'count' ? .12 + input.throttle * .5 : gb.rpm, input.throttle, v, player.drifting ? clamp(Math.abs(player.vr) / 9, .15, 1) : 0, player.boosting); if (town && !$('dlg-pause').open) { const me = foot ?? player; let d = 200; for (const c of town.cars) if (c.kind === 'police' && c.chase && c.driver) d = Math.min(d, Math.hypot(c.x - me.x, c.z - me.z)); sound.siren(clamp(1 - d / 130, 0, 1)); } }
  if (townView) townView.draw([...town.cars.map(c => c.body), view, ...rivals.filter(r => !r.gone).map(r => r.view)].filter(b => b.kind), town.people, town.t, !!SKIES[set.sky].lamps, green, dt, camera, menu);
}
function lean(v, c, air, dt) { // body angle from the slope under the car, or from the flight path
  const F = T.free, e = 1.4, a = Math.sin(c.yaw), b = Math.cos(c.yaw), up = (x, z) => F.height(c.x + x * e, c.z + z * e) - F.height(c.x - x * e, c.z - z * e);
  if (air) v.lean(c.y, c.vy === undefined ? 0 : -Math.atan2(c.vy, 45), 0, true, dt); else v.lean(c.y, -Math.atan(clamp(up(a, b) / (2 * e), -.6, .6)), Math.atan(clamp(up(b, -a) / (2 * e), -.6, .6)), false, dt);
}
function roam(dt) { // open city: drift and jump scores
  if (player.jumped) { const m = Math.round(player.jumped); player.jumped = 0; if (m >= 25) { if (m > store.get('jump', 0)) store.set('jump', m); say(`Jump ${m} m`, true, 1500); } }
  if (player.drifting) G.drift += Math.abs(Math.atan2(player.vr, player.vf)) * Math.abs(player.vf) * dt * 12;
  else if (G.drift) { const n = Math.round(G.drift / 10) * 10; G.drift = 0; if (n >= 200) { if (n > store.get('drift', 0)) store.set('drift', n); say(`Drift ${n}`, true, 1500); } }
}
// ---------- life in the city: getting out, taking cars, fists and the police ----------
const KIND = Object.keys(KINDS);
function within() { // the car E would open: the nearest one that is not driving past at speed
  let best = null, near = 3.6; for (const c of [player, ...town.cars]) { if (c.dead || c.wreck || (c !== player && Math.abs(c.v) > 9)) continue; const d = Math.hypot(c.x - foot.x, c.z - foot.z); if (d < near) { near = d; best = c; } } return best;
}
function useLabel() {
  const c = foot && within(), t = !foot ? 'Get out' : !c ? '' : c === player || !c.driver ? 'Get in' : `Take the ${KINDS[c.kind].name}`, u = $('use'); if (u.lastChild.textContent !== t) u.lastChild.textContent = t; u.classList.toggle('off', !t); document.body.toggleAttribute('data-foot', !!foot);
}
function useCar() {
  if (!T.free || G.mode !== 'race' || G.out || player.wreck || $('dlg-pause').open) return;
  if (foot) {
    const c = within(); if (!c) return say('No car close enough', true, 1200);
    if (c !== player) { // leave the old one standing and take this one's place
      town.park({ x: player.x, z: player.z, y: player.y, yaw: player.yaw, kind: player.kind ?? 'super', color: player.color, body: view, keep: view === own, hurt: player.hurt ?? 0 }); const had = c.driver; town.take(c); if (c.body.kind) c.body.siren = false;
      player = Object.assign(P.makePlayer(T, 0, 0), { x: c.x, z: c.z, y: c.y, yaw: c.yaw, kind: c.kind, color: c.color, perf: KINDS[c.kind].perf, hurt: c.hurt, nitro: player.nitro, ghost: .01 }, c.kind === 'super' ? stats(set.car) : {}); view = c.body; marks.cut(); if (had) say(`You took a ${KINDS[c.kind].name}`, true, 1500);
    }
    foot = null; walker.root.visible = false; if (net.active) net.send('w', null);
  } else { if (Math.abs(player.vf) > 5 || player.air) return say('Slow down to get out', true, 1500); foot = P.leaveCar(player, T); if (!foot) return say('No room to get out here', true, 1500); Object.assign(player, { vx: 0, vz: 0, vf: 0, vr: 0, v: 0, drifting: false }); G.drift = 0; walker.root.visible = true; }
  camPos = null; sound.thud(3); touchKeys.clear(); useLabel();
}
function hit() { // a punch
  if (!foot || G.out || G.mode !== 'race' || foot.punch > .3 || foot.air || $('dlg-pause').open) return; foot.punch = 1; const p = town.punch(foot); if (p) { sound.thud(6); puff(p, 5); }
}
// Damage in the open city: a dent where it happened, in the car's own frame. s: 0..1
function dent(b, c, x, z, s) {
  const a = Math.sin(c.yaw), k = Math.cos(c.yaw), dx = x - c.x, dz = z - c.z, at = [clamp(dx * k - dz * a, -.95, .95), .62 + R(.14), clamp(dx * a + dz * k, -2.2, 2.2), clamp(s, .06, 1)].map(v => +v.toFixed(2)); b.hit(...at); return at;
}
function hurt(v, x, z) { if (v < 1.5) return; player.hurt = Math.min(.95, (player.hurt ?? 0) + Math.max(0, v - 4) / 90); const at = dent(view, player, x, z, v / 24); if (net.active) net.send('d', at); }
function crunch(q) { hurt(q.v, q.x, q.z); G.shake = Math.min(1, G.shake + q.v * .035); sound.thud(q.v); if (q.v > 9) sound.crash(); sparks(q.x, q.z, 4 + q.v * 1.6, player.vx, player.vz, player.y); }
const fume = (c, n, dt) => { if (set.fx.particles && Math.random() < dt * n) parts.emit({ x: c.x + Math.sin(c.yaw) * 1.6, y: (c.y ?? 0) + .9, z: c.z + Math.cos(c.yaw) * 1.6, vx: R(.4), vz: R(.4), vy: 1.3, size: .4, grow: 1.5, drag: 1, life: 1.3, r: .16, gr: .16, b: .17, a: .3 }); };
const puff = (p, n) => { if (set.fx.particles) for (let i = 0; i < n; i++) parts.emit({ x: p.x + R(.3), y: (p.y ?? 0) + 1 + R(.3), z: p.z + R(.3), vx: R(1.5), vz: R(1.5), vy: .5 + Math.random(), size: .25, grow: 1.4, drag: 2, life: .45, r: .5, gr: .47, b: .42, a: .3 }); };
function lose(word) { // arrested or run over: a moment to take it in, then back at the start with your own car
  if (G.out) return; G.out = 2.8; keys.clear(); touchKeys.clear(); say(word, false, 2700); sound.beep(196, .7); G.drift = 0;
}
function freshStart() {
  town.cars = town.cars.filter(c => !c.keep); foot = null; walker.root.visible = false; if (net.active) net.send('w', null); if (view !== own) view.dispose(); view = own; own.mend(); if (net.active) net.send('d', null); player = newPlayer(-9, 0); player.ghost = 1.5; camPos = null; marks.cut(); town.reset(player); useLabel();
}
function city(dt) {
  const race = G.mode === 'race', me = foot ?? player, who = foot ? { x: foot.x, z: foot.z, v: foot.v, foot: true } : { x: player.x, z: player.z, vx: player.vx, vz: player.vz, v: Math.hypot(player.vx, player.vz) };
  town.step(dt, who, [player, ...rivals.filter(r => !r.gone)], race && !G.out);
  for (const c of town.cars) {
    const b = c.body; if (b.kind) { b.siren = c.kind === 'police' && ((c.chase && town.stars > 0) || !!c.lit); b.dead = !!c.dead; } if (c.hurt > .55) fume(c, c.dead ? 16 : 7, dt);
    b.pose(c.x, c.z, c.yaw, c.v, c.steer, c.acc, -c.steer * c.v * c.v * .06, c.braking, dt); lean(b, c, false, dt);
  }
  if ((player.hurt ?? 0) > .55) fume(player, 4 + player.hurt * 14, dt);
  for (const e of town.events.splice(0)) {
    const d = Math.hypot((e.at?.x ?? me.x) - me.x, (e.at?.z ?? me.z) - me.z);
    if (e.type === 'hit') { sound.thud(4 + e.v * .15); puff(e.at, 12); G.shake = Math.min(1, G.shake + .25); } else if (e.type === 'crash') { if (e.a) { dent(e.a.body, e.a, e.x, e.z, e.v / 13); if (Math.hypot(e.x - me.x, e.z - me.z) < 60) sound.thud(e.v * .6); } else crunch(e); dent(e.b.body, e.b, e.x, e.z, e.v / 13); }
    else if (e.type === 'broken') { puff(e.at, 14); say(`${KINDS[e.at.kind].name?.replace(/^./, m => m.toUpperCase()) ?? 'Car'} broken down`, true, 1400); } else if (e.type === 'horn') d < 60 && sound.horn(1 - d / 60); else if (e.type === 'lost') say('You lost them', true, 1800); else if (e.type === 'busted') lose('Busted');
  }
  const ran = foot && race && !G.out && town.runOver(foot); if (ran) { lose('Wasted'); town.drop(foot, Math.sin(ran.yaw) * 7, Math.cos(ran.yaw) * 7, 4.5, 0); foot.down = true; sound.thud(9); }
  if (G.out) { if (foot?.down) { foot.t += dt; if (foot.air) { foot.vy -= 14 * dt; foot.x += foot.vx * dt; foot.z += foot.vz * dt; foot.y += foot.vy * dt; if (foot.y <= 0) { foot.y = 0; foot.air = false; } } } if (foot) { if (!foot.down) foot.v = 0; walker.pose(foot, dt); } else player.vx = player.vz = 0; G.out -= dt; if (G.out <= 0) { G.out = 0; freshStart(); } }
  if (race) { if (!G.out) useLabel(); const n = town.stars, s = $('stars'); if (s.dataset.n !== String(n)) { if (n > +s.dataset.n) sound.beep(660, .12); s.dataset.n = n; s.firstElementChild.textContent = '★'.repeat(n); s.lastElementChild.textContent = '★'.repeat(5 - n); s.setAttribute('aria-label', `Wanted level ${n} of 5`); } s.classList.toggle('unseen', town.unseen > 1); }
}
let stepAt = 0;
function walk(dt) {
  if (!player.wreck) player.vx = player.vz = 0; // parked, also after somebody wrecked it
  const i = $('dlg-pause').open ? { steer: 0, throttle: 0, brake: 0 } : readInput(), t = k => touchKeys.has(k); if (touch) i.throttle = +(t('drift') || t('nitro') || keys.has('gas')); // touch: the drift and nitro buttons walk and run
  P.stepWalker(foot, { turn: i.steer, walk: i.throttle - i.brake, run: i.nitro, jump: i.drift && !touch }, T, dt, [player, ...rivals.filter(r => !r.gone), ...town.cars]); walker.pose(foot, dt); foot.punch = Math.max(0, (foot.punch ?? 0) - dt * 3.2); const n = Math.floor(walker.phase / Math.PI); if (n !== stepAt) { stepAt = n; if (!foot.air) sound.thud(.7); }
}

// ---------- online ----------
const net = new Net({ msg: onNet, list: syncPlayers, end: () => { offline(); if (G.mode !== 'menu') toMenu(); say('The host left the room', true, 3500); }, room: () => roomInfo() });
const guest = () => net.active && !net.host, roomInfo = () => ({ map: set.map, live: racing() }), me = () => ({ name: G.name, paint: set.paint });
const TAG = '700 54px "Sofia Sans Extra Condensed", "Arial Narrow", sans-serif';
function syncPlayers(list) {
  const old = new Map(rivals.filter(r => r.remote).map(r => [r.id, r])); for (const b of bots) b.view.root.visible = false;
  rivals = list.filter(p => p.id !== net.id).map(p => {
    let r = old.get(p.id); old.delete(p.id); if (r) return r;
    r = { ...P.makeRival(T, 0, 0, 1), id: p.id, name: p.name, paint: p.paint, remote: true, gone: true, finish: 0, net: null, view: new CarView(lod, PAINTS[p.paint] ?? '#d9d8d2') }; r.own = r.view; for (const m of r.view.mats) m.envMap = scene.environment;
    const c = document.createElement('canvas'), g = c.getContext('2d'); g.font = TAG; c.width = Math.ceil(g.measureText(p.name).width) + 44; c.height = 72; g.font = TAG; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = 'rgb(12,14,16)'; g.fillRect(0, 0, c.width, 72); g.fillStyle = '#fff'; g.fillText(p.name, c.width / 2, 39);
    const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map, transparent: false, sizeAttenuation: false })); tag.scale.set(c.width / 72 * .036, .036, 1); tag.position.y = 2.3; tag.layers.set(NO_REFLECT); r.view.root.add(tag); r.tag = tag; if (racing()) say(`${p.name} joined`, true, 1600); return r;
  });
  for (const r of old.values()) { r.tag.material.map.dispose(); r.tag.material.dispose(); r.view.dispose(); r.own.dispose(); r.man?.dispose(); }
  portal.room(net.code, list.length < 6); lobby();
}
function offline() { const was = net.active; net.leave(); if (rivals.some(r => r.remote)) syncPlayers([]); rivals = T.free ? [] : bots; if (was || portal.on) portal.room(null); lobby(); }
// The host decides the track and the start; follow() applies the latest order once any loading has finished.
let order = null, following = false;
async function follow(o) {
  if (!P.MAPS[o?.map]) return; order = o; if (following) return; following = true;
  while (order) { if (G.busy) { await new Promise(r => setTimeout(r, 100)); continue; } const q = order; if (q.map !== set.map) await pickMap(q.map); if (order !== q) continue; order = null; if (q.go && net.active && q.map === set.map && !(T.free && racing())) startRace(true); }
  following = false; lobby();
}
function onNet(from, type, d) { // d comes from another player's browser: check everything
  if (type === 'map') { G.live = !!d?.live; return void follow({ map: d?.map, go: !!d?.live && !!P.MAPS[d?.map]?.free }); } if (type === 'start') return void follow({ map: d?.map, go: true });
  const r = rivals.find(q => q.remote && q.id === from); if (!r) return;
  if (type === 's') {
    if (!Array.isArray(d) || d.length < 9 || !d.every((v, i) => Number.isFinite(v) && Math.abs(v) < (i === 10 ? 2 ** 24 : 1e5))) return; const [x, y, z, yaw, vx, vz, prog, flags, steer] = d, fresh = !r.net;
    r.net = { x, y, z, yaw, vx: clamp(vx, -120, 120), vz: clamp(vz, -120, 120), prog, age: 0 }; r.seen = performance.now(); r.steer = clamp(steer, -1, 1); r.drifting = !!(flags & 2); r.boosting = !!(flags & 4); r.braking = !!(flags & 8); const look = `${d[11]},${d[12]}`; if (look !== r.look) { r.look = look; r.paint = Object.keys(PAINTS)[d[12]] ?? r.paint; const o = r.own; r.own = new CarView(model(Object.keys(CARS)[d[11]] ?? 'Apex', lod, 'lod'), PAINTS[r.paint] ?? '#d9d8d2'); for (const m of r.own.mats) m.envMap = scene.environment; if (r.view === o) { r.view = r.own; if (!r.man) r.own.root.add(r.tag); } else r.own.root.visible = false; o.dispose(); }
    const kind = KIND[d[9]] ?? 'super'; if (kind !== (r.view.kind ?? 'super')) { r.view.root.visible = false; if (r.view !== r.own) r.view.dispose(); r.view = kind === 'super' ? r.own : new CityCar(kind, clamp(d[10] | 0, 0, 0xffffff)); scene.add(r.view.root); if (!r.man) r.view.root.add(r.tag); }
    if (flags & 16) r.ghost = Math.max(r.ghost, .25); if (fresh) Object.assign(r, { x, y, z, yaw });
    if (flags & 1 && !r.wreck && !(r.ghost > 0) && racing()) P.wreckCar(r, T, Math.random() < .5 ? 1 : -1, Math.min(Math.hypot(vx, vz), 60) * .8);
  } else if (type === 'w') {
    if (d === null) { r.foot = null; r.man?.dispose(); r.man = null; r.view.root.add(r.tag); return; } if (!Array.isArray(d) || d.length !== 5 || !d.every(v => Number.isFinite(v) && Math.abs(v) < 1e4)) return;
    const [x, y, z, yaw, v] = d; r.foot = { ...(r.foot ?? { x, y, z, yaw }), v: clamp(v, -8, 8), to: { x, y, z, yaw } }; if (!r.man) { r.man = new Walker(PAINTS[r.paint] ?? '#d9d8d2'); scene.add(r.man.root); r.man.root.add(r.tag); }
  } else if (type === 'd') { if (d === null) r.view.mend(); else if (Array.isArray(d) && d.length === 4 && d.every(Number.isFinite)) r.view.hit(clamp(d[0], -1, 1), clamp(d[1], .2, 1.2), clamp(d[2], -2.4, 2.4), clamp(d[3], 0, 1)); }
  else if (type === 'hit') { if (!T.free && Array.isArray(d) && G.mode === 'race' && !player.wreck && !player.ghost) { P.wreckCar(player, T, Math.sign(+d[0] || 0), clamp(+d[1] || 0, 5, 90)); crashed(r.name); } } else if (type === 'fin' && Number.isFinite(d) && d > 20) r.finish = d;
}
function stepRemote(r, dt) { // between updates a remote car carries on at its last speed and is eased towards where it was reported
  r.ghost = Math.max(0, r.ghost - dt); if (r.wreck) { if (P.stepWreck(r, T, dt)) { r.wreck = null; r.ghost = P.GHOST_TIME; } return; }
  const n = r.net; r.gone = !n || performance.now() - r.seen > 4000; if (r.gone) return; n.age += dt; if (n.age < .6) { n.x += n.vx * dt; n.z += n.vz * dt; r.x += n.vx * dt; r.z += n.vz * dt; }
  const k = Math.hypot(n.x - r.x, n.z - r.z) > 25 ? 1 : 1 - Math.exp(-dt * 9); r.x += (n.x - r.x) * k; r.z += (n.z - r.z) * k; r.y += (n.y - r.y) * k; r.yaw += P.wrapAngle(n.yaw - r.yaw) * k;
  const l = T.locate(r.x, r.z); r.s = l.s; r.lat = l.lat; r.prog = n.prog; r.v = n.vx * Math.sin(r.yaw) + n.vz * Math.cos(r.yaw); r.k = -(r.steer ?? 0) * .01; r.dl = r.attack = 0;
}
let shareT = 0;
function share(dt) { // our own car, about 15 times a second
  if (!net.active || !(racing() || G.mode === 'done') || (shareT += dt) < .066) return; shareT = 0; const p = player, f = v => +v.toFixed(2);
  net.send('s', [f(p.x), f(p.y), f(p.z), +p.yaw.toFixed(3), f(p.vx), f(p.vz), f(p.prog), !!p.wreck | p.drifting << 1 | p.boosting << 2 | p.braking << 3 | (p.ghost > 0) << 4, f(p.steer), KIND.indexOf(p.kind ?? 'super'), p.color ?? 0, Object.keys(CARS).indexOf(set.car), Object.keys(PAINTS).indexOf(set.paint)]);
  if (foot) net.send('w', [f(foot.x), f(foot.y), f(foot.z), +foot.yaw.toFixed(3), f(foot.v)]);
}
const WHY = { service: 'The multiplayer service could not be reached. Check your connection and try again.', nobody: 'No open room has that code.', full: 'That room is full.' };
async function connect(what, note) {
  if (G.linking) return; G.linking = true; lobby(note); let bad = ''; offline(); try { await what(); rivals.length || syncPlayers(net.players); } catch (e) { console.warn(e); offline(); bad = WHY[e.why] ?? 'Could not connect.'; }
  G.linking = false; resetGrid(); if (G.mode === 'menu') player = newPlayer(14, 0); lobby(bad); if (bad && !$('dlg-online').open) say(bad, true, 4000);
}
const joinRoom = code => connect(() => net.join(me(), code), 'Joining…');
const quickPlay = () => connect(() => net.quick(me()), 'Looking for players…').then(async () => { if (net.host) { if (set.map !== 'Open city') await pickMap('Open city'); startRace(); } });
function lobby(note) { // reflects the room in the menu and the online panel
  if (!$('go').onclick) return; const on = net.active, g = guest(), free = !!T.free; $('go').textContent = g && !free ? 'Waiting for host' : free ? 'Start driving' : 'Start race'; $('go').disabled = !!G.busy || (g && !free); $('online').textContent = on ? `Room ${net.code}` : 'Play online'; trackButtons();
  $('on-out').hidden = on || !!G.linking; $('on-in').hidden = !on || !!G.linking; $('on-note').textContent = note ?? (G.linking ? $('on-note').textContent : '');
  if (on) { $('on-code').textContent = net.code; $('on-list').replaceChildren(...net.players.map(p => { const li = document.createElement('li'); li.textContent = p.name + (p.id === net.id ? ' (you)' : '') + (p.id === 0 ? ', host' : ''); return li; })); $('on-tip').textContent = g ? 'The host picks the track and starts the race.' : 'You are the host. Close this panel, pick a track and start when everyone is in.'; }
}
function onlineUI() {
  $('online').onclick = () => { lobby(); $('dlg-online').showModal(); }; $('on-quick').onclick = quickPlay; $('on-new').onclick = () => connect(() => net.create(me()), 'Opening a room…'); $('on-leave').onclick = () => { offline(); if (G.mode !== 'menu') toMenu(); };
  $('on-join').onsubmit = e => { e.preventDefault(); const c = $('on-input').value.trim(); if (c) joinRoom(c); };
  $('on-copy').onclick = async () => { const link = portal.link(net.code) || (window.top === window ? `${location.origin}${location.pathname}?room=${net.code}` : net.code); try { await navigator.clipboard.writeText(link); $('on-note').textContent = 'Copied. Send it to your friends.'; } catch { $('on-note').textContent = 'Copying is blocked here. Tell your friends the room code instead.'; } };
}
async function startOnline() { // an invite, or a CrazyGames party, goes straight into a room
  G.name = (await portal.name()) || store.get('name') || `Driver ${100 + Math.random() * 900 | 0}`; store.set('name', G.name); portal.onMute(m => sound.force(m)); portal.onJoin(joinRoom);
  const code = portal.invited() || new URLSearchParams(location.search).get('room'); if (code) { $('dlg-online').showModal(); joinRoom(code); } else if (portal.instant()) connect(() => net.create(me()), 'Opening a room…').then(async () => { if (net.host) { if (set.map !== 'Open city') await pickMap('Open city'); startRace(); } });
}

function draw() { renderer.info.reset(); pipe.render(G.time, G.blur); }
function tick(dt) { if (!G.paused) advance(dt); draw(); }

// Lowers the render resolution when frames run long, raises it again when there is headroom.
let last = 0, slow = 0, fast = 0, avg = 16;
function loop(t) {
  const ms = t - last; last = t; tick(clamp(ms / 1000, .001, .05)); if (ms > 250) return; avg = lerp(avg, ms, .05);
  slow = avg > 21 ? slow + ms : 0; fast = avg < 17.4 ? fast + ms : 0;
  if (slow > 1200 && G.scale > .5) { G.scale = Math.max(.5, G.scale * .87); G.cap = G.scale; slow = 0; avg = 16; resize(); } else if (fast > 6000 && G.scale < Math.min(1, (G.cap ?? 1) * 1.08)) { G.scale = Math.min(1, G.scale * 1.07); fast = 0; resize(); }
  if ($('dlg-gfx').open) $('perf').textContent = `${Math.round(1000 / avg)} fps, rendering at ${renderer.domElement.width} by ${renderer.domElement.height}. The resolution adapts to keep the race smooth.`;
}
window.wetline = { G, P, get T() { return T; }, set, tick, startRace, toMenu, get player() { return player; }, get rivals() { return rivals; }, get pipe() { return pipe; }, get parts() { return parts; }, get renderer() { return renderer; }, get world() { return world; }, net, get camera() { return camera; }, get foot() { return foot; }, get town() { return town; }, get view() { return view; }, get own() { return own; }, joinRoom, quickPlay, halt() { renderer.setAnimationLoop(null); } }; // for testing from the console
boot().catch(e => { console.error(e); fail(/webgl/i.test(e.message) ? 'This browser could not start WebGL 2, which the game needs. Try a current Chrome, Edge, Firefox or Safari with hardware acceleration on.' : `The game could not load (${e.message}). Reload to try again.`); });
