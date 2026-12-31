// Mars 2020 Perseverance rover: approximate real dimensions (3 m long, 2.7 m wide,
// 2.2 m tall, 52.5 cm wheels), rocker-bogie suspension with a differential,
// four steerable corner wheels (turn in place), mast, robotic arm, MMRTG.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { mats, box, cyl, rod } from './materials.js';
import { clamp } from './noise.js';

const R = 0.2625;              // wheel radius
const WX = 1.12;               // lateral wheel offset
const ARMX = 0.95;             // rocker / bogie lateral offset
const ZF = 1.2, ZM = 0.0, ZR = -1.12;
const BOG = { z: -0.56, y: 0.555 };
const PIV = { z: 0.3, y: 0.78 };
const A0 = Math.atan2(BOG.y - R, BOG.z - ZF);       // nominal rocker vector angle (front wheel -> bogie)
const PF = { z: PIV.z - ZF, y: PIV.y - R };         // pivot relative to front wheel
const BH = BOG.y - R;                                // bogie pivot height above wheel line

// Perseverance wheel: 52.5 cm machined aluminium drum with 48 gently curved grousers,
// curved titanium spokes on the outer face, recessed hub.
const WW = 0.4;
function wheelParts() {
  const toNI = (g) => (g.index ? g.toNonIndexed() : g);
  const fixUV = (g) => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };
  const merge = (list) => { const m = mergeGeometries(list.map((g) => fixUV(toNI(g))), false); m.rotateZ(Math.PI / 2); m.computeVertexNormals(); return m; };
  // drum: open thin shell + inboard face
  const drum = [];
  drum.push(new THREE.CylinderGeometry(R - 0.012, R - 0.012, WW, 56, 1, true));
  const inner = new THREE.CircleGeometry(R - 0.012, 40); inner.rotateX(Math.PI / 2); inner.translate(0, -WW / 2 + 0.01, 0);
  drum.push(inner);
  const lip = new THREE.TorusGeometry(R - 0.012, 0.012, 6, 56); lip.rotateX(Math.PI / 2); lip.translate(0, WW / 2 - 0.006, 0);
  drum.push(lip);
  const lip2 = lip.clone(); lip2.translate(0, -WW + 0.012, 0); drum.push(lip2);
  // grousers: chevron-like pair per tread line
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    // 48 wavy-line treads (NASA): three segments alternating in angle
    const segs = 3, L = WW / segs;
    for (let k = 0; k < segs; k++) {
      const g = new THREE.BoxGeometry(0.014, L * 1.04, 0.014);
      g.rotateX((k % 2 ? -1 : 1) * 0.28);
      g.translate(R, -WW / 2 + L * (k + 0.5), 0);
      g.rotateY(a);
      drum.push(g);
    }
  }
  // spokes + hub
  const spk = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const t = k / 10, rr = 0.075 + t * (R - 0.09), aa = a + Math.sin(t * Math.PI) * 0.55;
      pts.push(new THREE.Vector3(Math.cos(aa) * rr, WW / 2 - 0.04 - Math.sin(t * Math.PI) * 0.03, Math.sin(aa) * rr));
    }
    spk.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 14, 0.011, 6, false));
  }
  const hub = new THREE.CylinderGeometry(0.075, 0.085, WW * 0.9, 20); spk.push(hub);
  const cap = new THREE.CylinderGeometry(0.045, 0.06, 0.04, 16); cap.translate(0, WW * 0.45 + 0.01, 0); spk.push(cap);
  return { drum: merge(drum), spokes: merge(spk) };
}

export class Rover {
  constructor(scene, ground) {
    this.ground = ground;
    const M = mats();
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);
    scene.add(this.root);
    const b = this.body;
    const T = M.titan, G2 = M.gray, W = M.white, O = M.offwhite;

    // --- chassis (warm electronics box)
    box(1.16, 0.42, 1.72, W, 0, 0.87, 0.02, b);
    for (const sx of [-1, 1]) { // grey side panels and radiator plates
      box(0.02, 0.26, 1.3, G2, sx * 0.585, 0.86, 0.0, b);
      box(0.025, 0.08, 0.5, M.alu, sx * 0.59, 0.98, -0.45, b);
    }
    box(1.32, 0.045, 1.92, O, 0, 1.1, 0.0, b);              // top deck
    box(1.1, 0.05, 0.5, M.gold, 0, 0.66, 0.4, b);            // belly (sample handling)
    box(1.18, 0.3, 0.04, G2, 0, 0.82, 0.88, b);              // front face
    // front hazcams: two stereo pairs
    for (const px of [-0.36, 0.36]) for (const dx of [-0.06, 0.06]) {
      const h = box(0.07, 0.07, 0.07, M.black, px + dx, 0.72, 0.92, b);
      const l = cyl(0.022, 0.026, 0.03, M.glass, 12, h); l.rotation.x = Math.PI / 2; l.position.z = 0.04;
    }
    // rear hazcams
    for (const dx of [-0.07, 0.07]) box(0.06, 0.06, 0.06, M.black, dx, 0.74, -0.86, b);
    // bit carousel at the front
    const car = new THREE.Group(); car.position.set(0.3, 0.98, 0.9); b.add(car);
    const cd = cyl(0.17, 0.17, 0.09, G2, 24, car); cd.rotation.x = Math.PI / 2;
    const cdr = cyl(0.12, 0.12, 0.1, M.alu, 9, car); cdr.rotation.x = Math.PI / 2;
    // MOXIE (inside, front right) and RIMFAX ground radar at the rear underside
    box(0.24, 0.22, 0.24, M.gold, -0.32, 0.88, 0.62, b);
    box(0.36, 0.07, 0.22, M.dark, 0, 0.6, -0.78, b);
    // deck hardware
    box(0.46, 0.12, 0.36, M.gold, 0.18, 1.18, 0.1, b);
    box(0.3, 0.1, 0.26, O, -0.18, 1.17, 0.22, b);
    box(0.22, 0.14, 0.2, M.dark, -0.32, 1.19, -0.15, b);
    box(0.3, 0.08, 0.28, M.alu, 0.38, 1.16, -0.62, b);
    box(0.5, 0.05, 0.3, G2, -0.1, 1.15, -0.55, b);
    for (const z of [-0.3, 0.05, 0.42]) rod(new THREE.Vector3(-0.58, 1.13, z), new THREE.Vector3(0.58, 1.13, z + 0.08), 0.012, M.gold, b); // cable runs
    // differential bar over the deck, linked to both rockers
    const diff = box(1.66, 0.05, 0.07, T, 0, 1.2, 0.36, b);
    cyl(0.05, 0.05, 0.12, G2, 12, b).position.set(0, 1.18, 0.36);
    for (const sx of [-1, 1]) rod(new THREE.Vector3(sx * 0.82, 1.2, 0.36), new THREE.Vector3(sx * 0.92, 0.86, 0.36), 0.018, T, b);
    // UHF antenna, high-gain antenna (hexagonal panel on a gimbal), low-gain antenna
    cyl(0.075, 0.075, 0.14, O, 16, b).position.set(-0.26, 1.2, -0.62);
    const uhfTop = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), O); uhfTop.position.set(-0.26, 1.27, -0.62); b.add(uhfTop);
    const hga = new THREE.Group(); hga.position.set(0.42, 1.16, -0.25); b.add(hga);
    cyl(0.035, 0.045, 0.24, G2, 10, hga).position.y = 0.12;
    box(0.1, 0.08, 0.1, M.dark, 0, 0.24, 0, hga);
    const dish = cyl(0.3, 0.3, 0.035, O, 6, hga); dish.position.y = 0.3; dish.rotation.set(-0.95, 0.4, 0);
    const dish2 = cyl(0.27, 0.27, 0.04, M.gold, 6, hga); dish2.position.y = 0.29; dish2.rotation.copy(dish.rotation);
    this.hga = dish;
    const lga = cyl(0.012, 0.012, 0.36, M.alu, 6, b); lga.position.set(0.05, 1.28, -0.78);
    cyl(0.03, 0.02, 0.05, O, 10, lga).position.y = 0.2;
    // MMRTG: finned nuclear power source angled up and back
    const rtg = new THREE.Group(); rtg.position.set(0, 1.02, -0.92); rtg.rotation.x = 0.82; b.add(rtg);
    const core = cyl(0.15, 0.15, 0.66, M.rtg, 20, rtg); core.rotation.x = Math.PI / 2; core.position.z = -0.38;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const f = box(0.014, 0.17, 0.6, M.rtgFin, 0, 0, -0.38, rtg);
      f.position.x = Math.cos(a) * 0.235; f.position.y = Math.sin(a) * 0.235; f.rotation.z = a - Math.PI / 2;
    }
    const capA = cyl(0.2, 0.2, 0.03, M.alu, 20, rtg); capA.rotation.x = Math.PI / 2; capA.position.z = -0.06;
    const capB = cyl(0.17, 0.17, 0.03, M.rtg, 20, rtg); capB.rotation.x = Math.PI / 2; capB.position.z = -0.71;
    box(0.36, 0.08, 0.14, G2, 0, -0.14, 0.02, rtg); // mount
    for (const sx of [-1, 1]) rod(new THREE.Vector3(sx * 0.14, -0.1, 0.02), new THREE.Vector3(sx * 0.18, 0.1, -0.2), 0.015, T, rtg);

    // --- Remote Sensing Mast (2.2 m above ground at the head)
    const mastBase = new THREE.Group(); mastBase.position.set(-0.46, 1.12, 0.68); b.add(mastBase);
    box(0.14, 0.1, 0.14, G2, 0, 0.03, 0, mastBase);
    cyl(0.05, 0.06, 0.9, O, 14, mastBase).position.y = 0.48;
    cyl(0.058, 0.058, 0.08, M.dark, 14, mastBase).position.y = 0.62;
    // MEDA wind sensor booms
    for (const a of [0.6, 0.6 + Math.PI * 0.8]) {
      const boom = new THREE.Group(); boom.position.y = 0.55; boom.rotation.y = a; mastBase.add(boom);
      rod(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.2, 0, 0), 0.008, M.alu, boom);
      box(0.05, 0.03, 0.03, O, 0.21, 0, 0, boom);
    }
    this.mastPan = new THREE.Group(); this.mastPan.position.y = 0.94; mastBase.add(this.mastPan);
    cyl(0.07, 0.07, 0.07, G2, 14, this.mastPan).position.y = 0.0;                 // azimuth actuator
    const elev = cyl(0.05, 0.05, 0.46, M.dark, 14, this.mastPan); elev.rotation.z = Math.PI / 2; elev.position.y = 0.08;
    this.mastTilt = new THREE.Group(); this.mastTilt.position.y = 0.08; this.mastPan.add(this.mastTilt);
    const head = new THREE.Group(); head.position.y = 0.08; this.mastTilt.add(head);
    box(0.4, 0.2, 0.26, W, 0, 0.02, 0.0, head);                 // RSM head (SuperCam body)
    box(0.24, 0.1, 0.2, O, 0, 0.16, -0.02, head);               // SuperCam telescope housing
    const scR = cyl(0.075, 0.075, 0.05, M.dark, 24, head); scR.rotation.x = Math.PI / 2; scR.position.set(0.02, 0.06, 0.14);
    const scL = cyl(0.058, 0.058, 0.02, M.glass, 24, head); scL.rotation.x = Math.PI / 2; scL.position.set(0.02, 0.06, 0.166);
    for (const sx of [-1, 1]) { // Mastcam-Z zoom cameras
      const zc = new THREE.Group(); zc.position.set(sx * 0.13, -0.07, 0.04); head.add(zc);
      box(0.1, 0.09, 0.2, O, 0, 0, 0, zc);
      const ln = cyl(0.033, 0.036, 0.06, M.dark, 16, zc); ln.rotation.x = Math.PI / 2; ln.position.z = 0.12;
      const gl = cyl(0.026, 0.026, 0.01, M.glass, 16, zc); gl.rotation.x = Math.PI / 2; gl.position.z = 0.152;
    }
    for (const sx of [-1, 1]) { // navcams on the outer corners
      const nc = box(0.06, 0.05, 0.08, M.black, sx * 0.23, 0.04, 0.06, head);
      const gl = cyl(0.014, 0.014, 0.01, M.glass, 10, nc); gl.rotation.x = Math.PI / 2; gl.position.z = 0.045;
    }
    box(0.05, 0.04, 0.04, M.red, -0.15, 0.12, 0.1, head); // calibration / filter wheel housing accent
    this.eye = new THREE.Object3D(); this.eye.position.set(0, 0.0, 0.2); head.add(this.eye);
    this.laserOrigin = new THREE.Object3D(); this.laserOrigin.position.set(0.02, 0.06, 0.17); head.add(this.laserOrigin);
    this.hazcam = new THREE.Object3D(); this.hazcam.position.set(0, 0.74, 0.97); b.add(this.hazcam);

    // --- robotic arm (2.1 m, five joints) with the 45 kg turret
    const az = new THREE.Group(); az.position.set(0.3, 0.9, 0.98); b.add(az);
    cyl(0.075, 0.075, 0.14, G2, 16, az);
    const sh = new THREE.Group(); sh.position.y = 0.05; az.add(sh);
    const shA = cyl(0.07, 0.07, 0.18, M.dark, 16, sh); shA.rotation.z = Math.PI / 2;
    box(0.075, 0.09, 0.86, O, 0, 0, 0.43, sh);
    box(0.08, 0.095, 0.1, G2, 0, 0, 0.12, sh);
    const el = new THREE.Group(); el.position.z = 0.86; sh.add(el);
    const elA = cyl(0.065, 0.065, 0.17, M.dark, 16, el); elA.rotation.z = Math.PI / 2;
    box(0.07, 0.08, 0.82, O, 0, 0, 0.41, el);
    box(0.075, 0.085, 0.1, G2, 0, 0, 0.72, el);
    rod(new THREE.Vector3(0.05, 0.03, 0.05), new THREE.Vector3(0.05, 0.03, 0.78), 0.008, M.gold, el);
    const wr = new THREE.Group(); wr.position.z = 0.82; el.add(wr);
    const wrA = cyl(0.06, 0.06, 0.15, M.dark, 16, wr); wrA.rotation.z = Math.PI / 2;
    const tur = new THREE.Group(); tur.position.z = 0.1; wr.add(tur);
    const hubT = cyl(0.11, 0.11, 0.2, G2, 20, tur); hubT.position.set(0, -0.08, 0.06);          // turret hub
    // coring drill (rotary-percussive) pointing down
    const drillBody = cyl(0.065, 0.065, 0.3, M.alu, 16, tur); drillBody.position.set(0, -0.3, 0.06);
    box(0.16, 0.12, 0.16, M.dark, 0, -0.2, 0.06, tur);
    const bitHold = cyl(0.03, 0.03, 0.08, G2, 12, tur); bitHold.position.set(0, -0.48, 0.06);
    const bit = cyl(0.013, 0.02, 0.09, M.dark, 12, tur); bit.position.set(0, -0.56, 0.06);
    for (let i = 0; i < 3; i++) { const st = cyl(0.008, 0.008, 0.12, M.alu, 6, tur); const a = i * 2.1; st.position.set(Math.cos(a) * 0.07, -0.5, 0.06 + Math.sin(a) * 0.07); } // stabiliser prongs
    // PIXL on its hexapod
    const pixl = new THREE.Group(); pixl.position.set(0.2, -0.12, 0.06); tur.add(pixl);
    box(0.13, 0.16, 0.13, M.gold, 0, -0.05, 0, pixl);
    for (let i = 0; i < 6; i++) { const a = i * 1.047; rod(new THREE.Vector3(Math.cos(a) * 0.05, 0.08, Math.sin(a) * 0.05), new THREE.Vector3(Math.cos(a + 0.5) * 0.06, 0.03, Math.sin(a + 0.5) * 0.06), 0.006, M.alu, pixl); }
    // SHERLOC + WATSON
    const sher = new THREE.Group(); sher.position.set(-0.2, -0.1, 0.06); tur.add(sher);
    box(0.12, 0.22, 0.12, M.dark, 0, -0.04, 0, sher);
    box(0.1, 0.05, 0.1, M.red, 0, 0.09, 0, sher);
    const wat = cyl(0.025, 0.025, 0.05, M.black, 10, sher); wat.position.set(0.04, -0.17, 0.04);
    // GDRT (gas dust removal tool) and contact sensors
    const gd = cyl(0.025, 0.025, 0.14, M.alu, 10, tur); gd.position.set(0, -0.12, 0.2); gd.rotation.x = 0.4;
    box(0.06, 0.05, 0.05, M.red, 0.08, 0.02, 0.17, tur);
    box(0.05, 0.04, 0.05, M.red, -0.09, 0.03, -0.06, tur);
    for (const a of [0.3, 1.9, 3.6]) { // gold cabling
      const c = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.008, 5, 16, 2.2), M.gold); c.position.set(0, -0.06, 0.06); c.rotation.set(Math.PI / 2, 0, a); tur.add(c);
    }
    this.arm = { az, sh, el, wr, tur, bit };
    this.armT = 0;          // 0 stowed .. 1 deployed
    this.armTarget = new THREE.Vector3(0, 0, 2.0);
    this.drillSpin = 0;

    // --- rocker-bogie suspension (titanium tubes) and wheels
    const wp = wheelParts();
    this.wheels = [];
    this.rockers = []; this.bogies = [];
    for (const sx of [1, -1]) {
      const rocker = new THREE.Group(); rocker.position.set(sx * ARMX, PIV.y, PIV.z); b.add(rocker);
      const pv = new THREE.Vector3(0, 0, 0);
      const fTop = new THREE.Vector3(sx * (WX - ARMX), 0.62 - PIV.y, ZF - PIV.z);
      const bp = new THREE.Vector3(0, BOG.y - PIV.y, BOG.z - PIV.z);
      rod(pv, fTop, 0.045, T, rocker);
      rod(pv, bp, 0.05, T, rocker);
      const pc = cyl(0.09, 0.09, 0.16, G2, 18, rocker); pc.rotation.z = Math.PI / 2;
      box(0.1, 0.16, 0.26, T, 0, -0.02, 0.06, rocker);
      const bogie = new THREE.Group(); bogie.position.copy(bp); rocker.add(bogie);
      const mTop = new THREE.Vector3(sx * (WX - ARMX), 0.5 - BOG.y, ZM - BOG.z);
      const rTop = new THREE.Vector3(sx * (WX - ARMX), 0.6 - BOG.y, ZR - BOG.z);
      rod(new THREE.Vector3(), mTop, 0.04, T, bogie);
      rod(new THREE.Vector3(), rTop, 0.04, T, bogie);
      const bc = cyl(0.07, 0.07, 0.13, G2, 16, bogie); bc.rotation.z = Math.PI / 2;
      this.rockers.push(rocker); this.bogies.push(bogie);
      const defs = [
        { parent: rocker, p: new THREE.Vector3(sx * (WX - ARMX), R - PIV.y, ZF - PIV.z), steer: true, z: ZF, top: 0.62 - PIV.y },
        { parent: bogie, p: new THREE.Vector3(sx * (WX - ARMX), R - BOG.y, ZM - BOG.z), steer: false, z: ZM, top: 0.5 - BOG.y },
        { parent: bogie, p: new THREE.Vector3(sx * (WX - ARMX), R - BOG.y, ZR - BOG.z), steer: true, z: ZR, top: 0.6 - BOG.y },
      ];
      for (const d of defs) {
        const st = new THREE.Group(); st.position.copy(d.p); d.parent.add(st);
        const top = d.top - d.p.y;
        if (d.steer) { // steering actuator above the wheel
          const act = cyl(0.065, 0.065, 0.15, G2, 16, st); act.position.y = top;
          cyl(0.05, 0.05, 0.04, M.dark, 14, st).position.y = top - 0.09;
        }
        // inboard bracket down to the axle
        box(0.035, top + 0.02, 0.09, T, -sx * 0.235, top / 2, 0, st);
        box(0.06, 0.035, 0.09, T, -sx * 0.13, top, 0, st);
        const spin = new THREE.Group(); st.add(spin);
        const dm = new THREE.Mesh(wp.drum, M.wheel); dm.castShadow = dm.receiveShadow = true;
        const sp = new THREE.Mesh(wp.spokes, T); sp.castShadow = true;
        if (sx > 0) { dm.rotation.y = Math.PI; sp.rotation.y = Math.PI; } // spokes face outward
        spin.add(dm, sp);
        this.wheels.push({ st, spin, x: sx * WX, z: d.z, steer: d.steer, angle: 0, target: 0, sign: 1, side: sx, spinA: 0 });
      }
    }

    // state
    this.pos = new THREE.Vector3(0, 0, 0);
    this.heading = 0;
    this.v = 0; this.omega = 0;
    this.pitch = 0; this.roll = 0; this.bodyY = 0;
    this.pitchV = 0; this.rollV = 0;
    this.odo = 0;
    this.slip = 0;
    this.warn = '';
    this.mode = 'idle';
    this.realSpeed = false;
    this.mastYaw = 0; this.mastPitch = 0;
    this.tmp = [];
    this.contacts = this.wheels.map(() => new THREE.Vector3());
    this.place(0, 0, 0);
  }

  place(x, z, heading) {
    this.pos.set(x, 0, z); this.heading = heading; this.v = 0;
    this.solve(1, true);
  }

  groundAt(x, z) { return this.ground.surface(x, z); }

  // inputs: throttle -1..1, steer -1..1 (positive = left)
  update(dt, throttle, steer, locked) {
    const vmax = this.realSpeed ? 0.042 : 1.5;
    const spinRate = this.realSpeed ? 0.035 : 0.42;
    if (locked) { throttle = 0; steer = 0; }
    let mode = 'hold';
    if (Math.abs(throttle) > 0.05) mode = 'arc';
    else if (Math.abs(steer) > 0.05) mode = 'spin';
    this.mode = mode;
    const k = steer * 0.38; // curvature (1/m)
    for (const w of this.wheels) {
      if (!w.steer) { w.target = 0; continue; }
      let a;
      if (mode === 'spin') a = Math.atan2(w.z, -w.x);
      else if (mode === 'arc' && Math.abs(k) > 0.01) { const Rt = 1 / k; a = Math.atan2(w.z * Math.sign(Rt), (Rt - w.x) * Math.sign(Rt)); }
      else if (mode === 'arc') a = 0;
      else a = w.target; // hold
      w.sign = 1;
      if (a > Math.PI / 2) { a -= Math.PI; w.sign = -1; } else if (a < -Math.PI / 2) { a += Math.PI; w.sign = -1; }
      w.target = a;
    }
    let err = 0;
    const steerRate = this.realSpeed ? 0.5 : 2.2;
    for (const w of this.wheels) {
      const d = w.target - w.angle;
      const s = clamp(d, -steerRate * dt, steerRate * dt);
      w.angle += s;
      w.st.rotation.y = w.angle;
      err = Math.max(err, Math.abs(w.target - w.angle));
    }
    const align = clamp(1 - (err - 0.04) / 0.12, 0, 1);
    this.align = align;

    // slope along heading
    const fwdUp = Math.sin(this.pitch) * Math.sign(throttle || 1);
    let vt = mode === 'arc' ? throttle * vmax * align : 0;
    this.warn = '';
    const slopeDeg = Math.abs(this.pitch) * 57.3, rollDeg = Math.abs(this.roll) * 57.3;
    if (vt !== 0 && this.pitch * Math.sign(vt) > 0.52) { vt = 0; this.warn = '坡度超過 30°，毅力號爬不上去'; }
    if (rollDeg > 28) this.warn = '側傾 ' + rollDeg.toFixed(0) + '°，有翻覆危險！';
    const acc = this.realSpeed ? 0.05 : 0.9;
    this.v += clamp(vt - this.v, -acc * dt, acc * dt);
    let om = mode === 'spin' ? steer * spinRate * align : this.v * k;
    if (mode === 'spin') this.v = 0;
    this.omega = om;

    // sand slip
    const sand = this.ground.sand(this.pos.x, this.pos.z);
    this.slip = clamp(sand * (0.08 + Math.max(0, fwdUp) * 1.6), 0, 0.92) * (Math.abs(this.v) > 0.01 ? 1 : 0);
    const travel = this.v * (1 - this.slip);

    // big rock collision
    const nh = this.heading + om * dt;
    const fx = Math.sin(nh), fz = Math.cos(nh);
    const nx = this.pos.x + fx * travel * dt, nz = this.pos.z + fz * travel * dt;
    if (travel !== 0 || om !== 0) {
      const list = this.ground.rocks.near(nx, nz, 1.6, this.tmp);
      let blocked = false;
      for (const r of list) {
        if (r.r * r.sy < 0.38) continue; // climbable: below ~ wheel diameter
        const dx = r.x - nx, dz = r.z - nz;
        const lx = dx * Math.cos(nh) - dz * Math.sin(nh), lz = dx * Math.sin(nh) + dz * Math.cos(nh);
        if (Math.abs(lx) < 1.35 + r.r * 0.8 && Math.abs(lz) < 1.5 + r.r * 0.8) {
          const odx = r.x - this.pos.x, odz = r.z - this.pos.z;
          if (dx * dx + dz * dz < odx * odx + odz * odz + 0.0001 || om !== 0) blocked = true;
        }
      }
      const obs = this.ground.obstacle(nx, nz, 1.6);
      if (obs) blocked = true;
      if (blocked) { this.v = 0; this.warn = '前方有太大的岩石或障礙物，請繞路'; }
      else { this.pos.x = nx; this.pos.z = nz; this.heading = nh; this.odo += Math.abs(travel * dt); }
    }
    this.solve(dt, false);
    // wheel spin
    for (const w of this.wheels) {
      const wx = w.x, wz = w.z;
      // ground velocity at the wheel in rover frame: forward v plus yaw rotation (omega about y)
      const vx = om * wz, vz = this.v - om * wx;
      const along = vz * Math.cos(w.angle) + vx * Math.sin(w.angle);
      w.spinA += (along / R) * dt * (1 + this.slip * 0.8);
      w.spin.rotation.x = w.spinA;
    }
    this.updateArm(dt);
  }

  solve(dt, snap) {
    const ch = Math.cos(this.heading), sh = Math.sin(this.heading);
    const tgt = [];
    for (let i = 0; i < 6; i++) {
      const w = this.wheels[i];
      const wx = this.pos.x + w.x * ch + w.z * sh;
      const wz = this.pos.z - w.x * sh + w.z * ch;
      const g = this.groundAt(wx, wz);
      this.contacts[i].set(wx, g, wz);
      tgt.push(g + R);
    }
    const res = [];
    for (let s = 0; s < 2; s++) {
      const yF = tgt[s * 3], yM = tgt[s * 3 + 1], yR = tgt[s * 3 + 2];
      const beta = Math.atan2(yM - yR, ZM - ZR);
      const midZ = (ZM + ZR) / 2, midY = (yM + yR) / 2;
      const bz = midZ - BH * Math.sin(beta), by = midY + BH * Math.cos(beta);
      const a1 = Math.atan2(by - yF, bz - ZF);
      let rho = a1 - A0; rho = Math.atan2(Math.sin(rho), Math.cos(rho));
      const pz = ZF + PF.z * Math.cos(rho) - PF.y * Math.sin(rho);
      const py = yF + PF.z * Math.sin(rho) + PF.y * Math.cos(rho);
      res.push({ beta, rho, pz, py });
    }
    const pitch = (res[0].rho + res[1].rho) / 2;
    const roll = Math.atan2(res[0].py - res[1].py, 2 * ARMX);
    const pz = (res[0].pz + res[1].pz) / 2, py = (res[0].py + res[1].py) / 2;
    // body origin so that its pivot sits at (pz, py)
    const oy = py - (PIV.z * Math.sin(pitch) + PIV.y * Math.cos(pitch));
    const oz = pz - (PIV.z * Math.cos(pitch) - PIV.y * Math.sin(pitch));
    if (snap) { this.pitch = pitch; this.roll = roll; this.bodyY = oy; this.bodyZ = oz; }
    else {
      const k = Math.min(1, dt * 14);
      this.pitch += (pitch - this.pitch) * k; this.roll += (roll - this.roll) * k;
      this.bodyY += (oy - this.bodyY) * k; this.bodyZ = (this.bodyZ || 0) + (oz - (this.bodyZ || 0)) * k;
    }
    this.root.position.set(this.pos.x, 0, this.pos.z);
    this.root.rotation.set(0, this.heading, 0);
    this.body.position.set(0, this.bodyY, this.bodyZ);
    this.body.rotation.set(-this.pitch, 0, this.roll, 'YXZ');
    this.body.rotation.order = 'YXZ';
    for (let s = 0; s < 2; s++) {
      const sideRoll = s === 0 ? 1 : -1;
      this.rockers[s].rotation.x = -(res[s].rho - pitch);
      this.bogies[s].rotation.x = -(res[s].beta - res[s].rho);
    }
    this.pos.y = this.bodyY;
  }

  // ---- arm (simple two-link IK in the vertical plane after azimuth)
  updateArm(dt) {
    const sp = this.realSpeed ? 0.15 : 0.6;
    this.armT += clamp((this.armWant ? 1 : 0) - this.armT, -sp * dt, sp * dt);
    const t = this.armT;
    const ease = t * t * (3 - 2 * t);
    const A = this.arm;
    // stowed pose
    const s = { az: 1.45, sh: -0.05, el: -2.95, wr: 1.4 };
    // deployed pose from IK to armTarget (body frame)
    const T = this.armTarget;
    const bx = T.x - A.az.position.x, bz = T.z - A.az.position.z, by = T.y - A.az.position.y;
    const az = Math.atan2(bx, bz);
    const dxy = Math.sqrt(bx * bx + bz * bz);
    const L1 = 0.86, L2 = 0.82 + 0.08;
    const tz = dxy - 0.16, ty = by + 0.64; // wrist sits above and behind the drill bit tip
    let d = Math.sqrt(tz * tz + ty * ty);
    d = Math.min(d, L1 + L2 - 0.01);
    const cosE = (d * d - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    const e = Math.acos(clamp(cosE, -1, 1));
    const base = Math.atan2(ty, tz);
    const shA = base + Math.atan2(L2 * Math.sin(e), L1 + L2 * Math.cos(e));
    // drill points straight down when deployed: wrist angle compensates
    const dpl = { az, sh: -shA, el: e, wr: shA - e };
    A.az.rotation.y = s.az + (dpl.az - s.az) * ease;
    A.sh.rotation.x = s.sh + (dpl.sh - s.sh) * ease;
    A.el.rotation.x = s.el + (dpl.el - s.el) * ease;
    A.wr.rotation.x = s.wr + (dpl.wr - s.wr) * ease;
    if (this.drilling) this.drillSpin += dt * 30;
    A.bit.rotation.y = this.drillSpin;
  }

  // point the mast head: yaw/pitch in rover frame
  aimMast(yaw, pitch, dt) {
    const k = Math.min(1, dt * 4);
    this.mastYaw += (yaw - this.mastYaw) * k;
    this.mastPitch += (pitch - this.mastPitch) * k;
    this.mastPan.rotation.y = this.mastYaw + Math.PI * 0; // head faces +z
    this.mastTilt.rotation.x = -this.mastPitch;
  }

  // ---- AutoNav: drive toward a goal, avoiding large rocks and steep slopes
  autonavInput(goal, dt) {
    const dx = goal.x - this.pos.x, dz = goal.z - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d < 2.2) return { done: true, fwd: 0, side: 0 };
    let want = Math.atan2(dx, dz);
    // probe arcs left/centre/right for hazards
    const probe = (ang) => {
      let cost = 0;
      const h0 = this.ground.base(this.pos.x, this.pos.z);
      for (let k = 1; k <= 4; k++) {
        const r = k * 1.6;
        const x = this.pos.x + Math.sin(ang) * r, z = this.pos.z + Math.cos(ang) * r;
        const list = this.ground.rocks.near(x, z, 1.3, this.tmp);
        for (const rk of list) if (rk.r * rk.sy > 0.36) cost += 3 / k;
        if (this.ground.obstacle(x, z, 1.4)) cost += 4 / k;
        const slope = Math.abs(this.ground.base(x, z) - h0) / r;
        if (slope > 0.45) cost += 3;
      }
      return cost;
    };
    if (!this.navT || this.navT <= 0) {
      this.navT = 0.6;
      const opts = [0, 0.35, -0.35, 0.7, -0.7, 1.1, -1.1];
      let best = 0, bc = 1e9;
      for (const o of opts) {
        const c = probe(want + o) + Math.abs(o) * 0.8;
        if (c < bc) { bc = c; best = o; }
      }
      this.navOffset = best;
      this.navBlocked = bc > 8;
    }
    this.navT -= dt;
    want += this.navOffset || 0;
    let e = want - this.heading; e = Math.atan2(Math.sin(e), Math.cos(e));
    if (this.navBlocked) return { done: false, blocked: true, fwd: 0, side: 0 };
    if (Math.abs(e) > 0.6) return { fwd: 0, side: Math.sign(e) };            // turn in place first
    return { fwd: d < 6 ? 0.55 : 1, side: clamp(e * 2.2, -1, 1) };
  }

  snap() {
    const w = this.wheels;
    return {
      x: this.pos.x, z: this.pos.z, h: this.heading, by: this.bodyY, bz: this.bodyZ || 0, p: this.pitch, r: this.roll,
      rk: [this.rockers[0].rotation.x, this.rockers[1].rotation.x], bg: [this.bogies[0].rotation.x, this.bogies[1].rotation.x],
      wa: w.map((q) => q.angle), ws: w.map((q) => q.spinA),
      mp: this.mastPan.rotation.y, mt: this.mastTilt.rotation.x,
      arm: [this.arm.az.rotation.y, this.arm.sh.rotation.x, this.arm.el.rotation.x, this.arm.wr.rotation.x, this.arm.bit.rotation.y],
      c: this.contacts.map((c) => [c.x, c.y, c.z]), v: this.v, om: this.omega, slip: this.slip, mode: this.mode, armT: this.armT,
    };
  }
  applySnap(s) {
    this.root.position.set(s.x, 0, s.z); this.root.rotation.set(0, s.h, 0);
    this.body.position.set(0, s.by, s.bz); this.body.rotation.set(-s.p, 0, s.r, 'YXZ');
    for (let i = 0; i < 2; i++) { this.rockers[i].rotation.x = s.rk[i]; this.bogies[i].rotation.x = s.bg[i]; }
    this.wheels.forEach((w, i) => { w.st.rotation.y = s.wa[i]; w.spin.rotation.x = s.ws[i]; });
    this.mastPan.rotation.y = s.mp; this.mastTilt.rotation.x = s.mt;
    const A = this.arm; A.az.rotation.y = s.arm[0]; A.sh.rotation.x = s.arm[1]; A.el.rotation.x = s.arm[2]; A.wr.rotation.x = s.arm[3]; A.bit.rotation.y = s.arm[4];
  }

  worldToBody(v, out) {
    this.body.updateWorldMatrix(true, false);
    return out.copy(v).applyMatrix4(new THREE.Matrix4().copy(this.body.matrixWorld).invert());
  }
}

export const ROVER_WHEEL_R = R;
