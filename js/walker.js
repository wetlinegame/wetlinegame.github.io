// The driver on foot: a figure in race overalls and a helmet, built from simple shapes and animated by code.
import * as THREE from 'three';
export class Walker {
  constructor(color) {
    const suit = new THREE.MeshStandardMaterial({ color, roughness: .7 }), dark = new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: .6 }), shell = new THREE.MeshPhysicalMaterial({ color, roughness: .25, clearcoat: 1 }), legs = new THREE.MeshStandardMaterial({ color: 0x24272c, roughness: .75 }), white = new THREE.MeshStandardMaterial({ color: 0xe9e6df, roughness: .5 }), visor = new THREE.MeshPhysicalMaterial({ color: 0x07090b, roughness: .05, clearcoat: 1 });
    this.mats = [suit, dark, shell, visor, legs, white]; this.geos = []; this.root = new THREE.Group(); this.phase = 0; this.k = 0;
    const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); this.geos.push(g); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; }, joint = (p, x, y) => { const o = new THREE.Group(); o.position.set(x, y, 0); p.add(o); return o; }, cap = (r, l) => new THREE.CapsuleGeometry(r, l, 5, 14);
    const b = this.body = joint(this.root, 0, .92);
    mesh(cap(.155, .1).rotateZ(Math.PI / 2), legs, b, 0, .02); mesh(new THREE.CylinderGeometry(.186, .184, .07, 20).scale(1.13, 1, .8), white, b, 0, .36); mesh(cap(.175, .26).scale(1.12, 1, .78), suit, b, 0, .32); mesh(cap(.1, .27).rotateZ(Math.PI / 2), suit, b, 0, .49); mesh(new THREE.BoxGeometry(.24, .055, .012), white, b, 0, .49, -.1); mesh(new THREE.CylinderGeometry(.178, .172, .06, 18).scale(1.1, 1, .85), dark, b, 0, .12); mesh(cap(.06, .06), dark, b, 0, .6);
    mesh(new THREE.SphereGeometry(.155, 24, 18).scale(.94, 1.06, 1.08), shell, b, 0, .76); mesh(new THREE.SphereGeometry(.15, 24, 10, 0, Math.PI, 1.15, .75).scale(.97, 1.06, 1.14), visor, b, 0, .77, .004); mesh(new THREE.TorusGeometry(.157, .012, 8, 32, Math.PI).rotateY(Math.PI / 2).scale(2.2, 1.06, 1.06), white, b, 0, .765);
    const limb = (p, x, y, r, l, m, end) => { const a = joint(p, x, y); mesh(cap(r, l), m, a, 0, -l / 2 - .02); const c = joint(a, 0, -l - .05); mesh(cap(r * .84, l), m, c, 0, -l / 2 - .02); end(c, -l - .06); return [a, c]; };
    this.legs = [-1, 1].map(s => limb(this.root, s * .1, .9, .088, .34, legs, (c, y) => mesh(new THREE.CapsuleGeometry(.052, .16, 4, 12).rotateX(Math.PI / 2), dark, c, 0, y - .01, .05)));
    this.arms = [-1, 1].map(s => limb(b, s * .235, .49, .066, .22, suit, (c, y) => mesh(new THREE.SphereGeometry(.058, 12, 10), dark, c, 0, y - .02)));
  }
  pose(f, dt) { pose(this, f, dt); }
  dispose() { this.root.removeFromParent(); for (const x of [...this.mats, ...this.geos]) x.dispose(); }
}
// Moves a figure {root, body, legs, arms, phase, k}. f: {x, y, z, yaw, v, air, punch 0..1, down, spin, t}
export function pose(r, f, dt) {
  r.root.position.set(f.x, f.y, f.z); r.root.rotation.set(0, f.yaw, 0); const v = Math.abs(f.v), run = Math.min(1, Math.max(0, (v - 2.2) / 4)); r.phase += f.v * dt * (2.9 - run * 1.2); r.k += (Math.min(1, v / 1.5) - r.k) * (1 - Math.exp(-dt * 9)); const k = r.k;
  if (f.down) { // thrown over, then lying on the ground
    const lie = f.air ? Math.min(1, f.t * 3) : 1; r.root.rotation.set(0, f.yaw, 0); r.root.rotateX(-Math.PI / 2 * lie * f.spin); r.root.position.y += .17 * lie; r.body.rotation.x = r.body.position.z = 0; r.body.position.y = .92;
    r.legs.forEach(([hip, knee], i) => { hip.rotation.x = (i ? -.35 : .1) * f.spin; knee.rotation.x = i ? .6 : .15; }); r.arms.forEach(([arm, fore], i) => { arm.rotation.set(i ? -.5 : .2, 0, (i ? 1 : -1) * 1.1); fore.rotation.x = -.4; }); return;
  }
  r.legs.forEach(([hip, knee], i) => { const a = Math.sin(r.phase + i * Math.PI), c = Math.cos(r.phase + i * Math.PI); hip.rotation.x = f.air ? (i ? -.7 : .2) : -a * (.42 + run * .4) * k; knee.rotation.x = f.air ? .9 : (.08 + Math.max(0, c) * (.65 + run * .75)) * k; });
  r.arms.forEach(([arm, fore], i) => { arm.rotation.x = Math.sin(r.phase + i * Math.PI) * (.35 + run * .5) * k; arm.rotation.z = (i ? 1 : -1) * .1; fore.rotation.x = -.15 - (.2 + run * 1.1) * k; });
  if (f.punch > 0) { const q = Math.sin(Math.min(1, f.punch) * Math.PI), [arm, fore] = r.arms[0]; arm.rotation.x = -1.5 * q; fore.rotation.x = -1.5 * (1 - q); r.arms[1][0].rotation.x = -.6 * q; r.arms[1][1].rotation.x = -1.6 * q; }
  r.body.rotation.x = .04 + run * .16; r.body.position.y = .92 + Math.abs(Math.cos(r.phase)) * .035 * k - .015;
}
