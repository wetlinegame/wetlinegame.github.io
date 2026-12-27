// Synthesised sound: engine, tyres, nitro, impacts. Wind is kept as a quiet bed under everything else.
export class Sound {
  constructor() { this.muted = false; }
  start() { // must run inside a click or key handler
    if (this.ctx) { this.ctx.resume().catch(() => {}); return; }
    const C = window.AudioContext ?? window.webkitAudioContext; if (!C) return;
    const c = this.ctx = new C(), out = this.out = c.createGain(), comp = c.createDynamicsCompressor(); out.gain.value = this.muted || this.forced ? 0 : .55; out.connect(comp).connect(c.destination);
    const buf = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.noise = buf;
    const loop = (type, f, q) => { const s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = buf; s.loop = true; b.type = type; b.frequency.value = f; b.Q.value = q; g.gain.value = 0; s.connect(b).connect(g).connect(out); s.start(); return { b, g }; };
    this.skid = loop('bandpass', 950, 5); this.wind = loop('lowpass', 500, .3); this.boost = loop('bandpass', 1700, .7); this.road = loop('highpass', 2600, .3);
    const shaper = c.createWaveShaper(), curve = new Float32Array(257); for (let i = 0; i < 257; i++) curve[i] = Math.tanh((i / 128 - 1) * 2.6); shaper.curve = curve;
    this.lp = c.createBiquadFilter(); this.lp.type = 'lowpass'; this.eg = c.createGain(); this.eg.gain.value = 0;
    this.osc = [[.5, 'sawtooth', .5], [1, 'sawtooth', .42], [1.503, 'square', .14], [2.01, 'sawtooth', .16]].map(([m, t, v]) => { const o = c.createOscillator(), g = c.createGain(); o.type = t; g.gain.value = v; o.connect(g).connect(shaper); o.start(); return [o, m]; });
    shaper.connect(this.lp).connect(this.eg).connect(out);
  }
  set(p, v, t = .05) { p.setTargetAtTime(v, this.ctx.currentTime, t); }
  update(rpm, load, speed, skid, boost) {
    if (!this.ctx) return; const f = 48 + rpm * 165; for (const [o, m] of this.osc) this.set(o.frequency, f * m, .03);
    this.set(this.lp.frequency, 380 + rpm * 1500 + load * 1900); this.set(this.eg.gain, .1 + load * .13 + rpm * .05);
    this.set(this.skid.g.gain, skid * .3); this.set(this.skid.b.frequency, 780 + skid * 380); this.set(this.wind.g.gain, Math.min(speed / 90, 1) ** 2 * .06); this.set(this.road.g.gain, Math.min(speed / 60, 1) * .035); this.set(this.boost.g.gain, boost ? .24 : 0, .08);
  }
  siren(v) { // v 0..1 by distance; kept well under the engine
    if (!this.ctx) return; if (!this.wail) { if (!v) return; const c = this.ctx, o = c.createOscillator(), l = c.createOscillator(), d = c.createGain(), f = c.createBiquadFilter(), g = this.wail = c.createGain(); o.type = 'square'; o.frequency.value = 880; l.frequency.value = .42; d.gain.value = 260; l.connect(d).connect(o.frequency); f.type = 'lowpass'; f.frequency.value = 1500; g.gain.value = 0; o.connect(f).connect(g).connect(this.out); o.start(); l.start(); }
    this.set(this.wail.gain, v * .07, .15);
  }
  horn(v) { if (!this.ctx) return; const c = this.ctx, g = c.createGain(), t = c.currentTime; g.gain.setValueAtTime(.09 * v, t); g.gain.setValueAtTime(.09 * v, t + .32); g.gain.linearRampToValueAtTime(0, t + .38); g.connect(this.out); for (const f of [392, 494]) { const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.connect(g); o.start(); o.stop(t + .4); } }
  hush() { this.siren(0); if (this.ctx) for (const n of [this.eg, this.skid.g, this.wind.g, this.road.g, this.boost.g]) this.set(n.gain, 0, .1); }
  crash() { if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime; s.buffer = this.noise; b.type = 'bandpass'; b.frequency.setValueAtTime(3400, t); b.frequency.exponentialRampToValueAtTime(700, t + .8); b.Q.value = .8; g.gain.setValueAtTime(.5, t); g.gain.exponentialRampToValueAtTime(.001, t + .9); s.connect(b).connect(g).connect(this.out); s.start(0, Math.random()); s.stop(t + .95); }
  thud(v) { if (!this.ctx) return; const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; b.type = 'lowpass'; b.frequency.value = 420 + v * 60; g.gain.setValueAtTime(Math.min(.7, v * .07), c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + .32); s.connect(b).connect(g).connect(this.out); s.start(0, Math.random()); s.stop(c.currentTime + .35); }
  beep(f, l = .14) { if (!this.ctx) return; const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.value = f; o.type = 'triangle'; g.gain.setValueAtTime(.35, c.currentTime); g.gain.exponentialRampToValueAtTime(.001, c.currentTime + l); o.connect(g).connect(this.out); o.start(); o.stop(c.currentTime + l); }
  mute(m) { this.muted = m; if (this.ctx) this.set(this.out.gain, m || this.forced ? 0 : .55); }
  force(m) { this.forced = m; this.mute(this.muted); } // the host site's own mute setting wins over ours
}
