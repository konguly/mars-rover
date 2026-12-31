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

function wheelGeometry() {
  const parts = [];
  const drum = new THREE.CylinderGeometry(R - 0.008, R - 0.008, 0.38, 40, 1, false);
  parts.push(drum);
  for (let i = 0; i < 48; i++) {
    const g = new THREE.BoxGeometry(0.014, 0.38, 0.016);
    const a = (i / 48) * Math.PI * 2;
    g.rotateY(-a);
    g.translate(Math.cos(a) * R, 0, Math.sin(a) * R);
    parts.push(g);
  }
  // curved titanium spokes on the outer face
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8, rr = 0.05 + t * (R - 0.06), aa = a + Math.sin(t * Math.PI) * 0.5 + t * 0.4;
      pts.push(new THREE.Vector3(Math.cos(aa) * rr, 0.17 - Math.sin(t * Math.PI) * 0.05, Math.sin(aa) * rr));
    }
    parts.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 10, 0.009, 5, false));
  }
  const hub = new THREE.CylinderGeometry(0.06, 0.07, 0.42, 16);
  parts.push(hub);
  const nonIdx = parts.map((g) => (g.index ? g.toNonIndexed() : g));
  nonIdx.forEach((g) => { if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); });
  const m = mergeGeometries(nonIdx, false);
  m.rotateZ(Math.PI / 2); // axle along x
  m.computeVertexNormals();
  return m;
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

    // --- chassis (warm electronics box) and deck
    box(1.16, 0.42, 1.72, M.white, 0, 0.86, 0.02, b);
    box(1.32, 0.05, 1.9, M.offwhite, 0, 1.095, 0.0, b);
    box(1.18, 0.06, 0.5, M.gold, 0, 0.66, 0.45, b);      // belly / sample handling area
    box(0.5, 0.12, 0.42, M.offwhite, 0.25, 1.18, 0.15, b);
    box(0.36, 0.16, 0.3, M.gold, -0.28, 1.2, -0.25, b);
    box(0.28, 0.1, 0.36, M.alu, 0.42, 1.17, -0.55, b);
    box(0.08, 0.36, 0.08, M.alu, -0.6, 1.0, 0.86, b);
    // front hazcams
    for (const sx of [-0.18, 0.18]) for (const dz of [0, 0.0]) {
      const h = box(0.1, 0.07, 0.07, M.black, sx, 0.74, 0.92 + dz, b);
      const l = cyl(0.022, 0.022, 0.03, M.glass, 12, h); l.rotation.x = Math.PI / 2; l.position.z = 0.04;
    }
    // rear: MMRTG with cooling fins, angled up
    const rtg = new THREE.Group(); rtg.position.set(0, 1.1, -1.02); rtg.rotation.x = -0.55; b.add(rtg);
    const core = cyl(0.17, 0.17, 0.66, M.rtg, 18, rtg); core.rotation.x = Math.PI / 2; core.position.z = -0.2;
    for (let i = 0; i < 8; i++) {
      const f = box(0.02, 0.16, 0.62, M.rtg, 0, 0, -0.2, rtg);
      const a = (i / 8) * Math.PI * 2;
      f.position.x = Math.cos(a) * 0.24; f.position.y = Math.sin(a) * 0.24; f.rotation.z = a + Math.PI / 2;
    }
    box(0.3, 0.3, 0.06, M.alu, 0, 0, 0.12, rtg);
    // high gain antenna (hexagonal panel on a gimbal)
    const hga = new THREE.Group(); hga.position.set(0.42, 1.2, -0.25); b.add(hga);
    cyl(0.03, 0.03, 0.22, M.alu, 8, hga).position.y = 0.1;
    const dish = cyl(0.3, 0.3, 0.035, M.offwhite, 6, hga); dish.position.y = 0.26; dish.rotation.x = -0.9; dish.rotation.y = 0.3;
    this.hga = dish;
    // UHF antenna + small low gain antenna
    cyl(0.07, 0.07, 0.12, M.offwhite, 12, b).position.set(-0.2, 1.19, -0.6);
    cyl(0.015, 0.015, 0.32, M.alu, 6, b).position.set(0.0, 1.27, -0.75);
    // MEDA wind sensors on the mast and the SuperCam mic are small; omitted

    // --- Remote Sensing Mast
    const mastBase = new THREE.Group(); mastBase.position.set(-0.46, 1.1, 0.68); b.add(mastBase);
    cyl(0.055, 0.065, 0.95, M.offwhite, 12, mastBase).position.y = 0.47;
    this.mastPan = new THREE.Group(); this.mastPan.position.y = 0.97; mastBase.add(this.mastPan);
    this.mastTilt = new THREE.Group(); this.mastTilt.position.y = 0.06; this.mastPan.add(this.mastTilt);
    const head = box(0.46, 0.2, 0.24, M.offwhite, 0, 0.04, 0.02, this.mastTilt);
    box(0.2, 0.16, 0.1, M.white, 0, 0.04, 0.18, this.mastTilt);
    const sc = cyl(0.075, 0.075, 0.06, M.dark, 20, this.mastTilt); sc.rotation.x = Math.PI / 2; sc.position.set(0, 0.04, 0.235);
    const lens = cyl(0.05, 0.05, 0.02, M.glass, 20, this.mastTilt); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.04, 0.265);
    for (const sx of [-0.17, 0.17]) { // Mastcam-Z pair
      const z = cyl(0.035, 0.035, 0.12, M.dark, 14, this.mastTilt); z.rotation.x = Math.PI / 2; z.position.set(sx, 0.02, 0.17);
      const g = cyl(0.025, 0.025, 0.01, M.glass, 14, this.mastTilt); g.rotation.x = Math.PI / 2; g.position.set(sx, 0.02, 0.235);
    }
    for (const sx of [-0.09, 0.09]) { // navcams
      const n = box(0.05, 0.04, 0.05, M.black, sx, 0.13, 0.15, this.mastTilt);
    }
    this.eye = new THREE.Object3D(); this.eye.position.set(0, 0.04, 0.3); this.mastTilt.add(this.eye);
    this.laserOrigin = new THREE.Object3D(); this.laserOrigin.position.set(0, 0.04, 0.27); this.mastTilt.add(this.laserOrigin);
    this.hazcam = new THREE.Object3D(); this.hazcam.position.set(0, 0.76, 1.0); b.add(this.hazcam);

    // --- robotic arm (2.1 m) with turret
    this.arm = {};
    const az = new THREE.Group(); az.position.set(0.32, 0.88, 0.98); b.add(az);
    box(0.16, 0.16, 0.16, M.alu, 0, 0, 0, az);
    const sh = new THREE.Group(); az.add(sh);
    const up = box(0.08, 0.08, 0.86, M.offwhite, 0, 0, 0.43, sh);
    const el = new THREE.Group(); el.position.z = 0.86; sh.add(el);
    box(0.12, 0.12, 0.12, M.alu, 0, 0, 0, el);
    box(0.075, 0.075, 0.82, M.offwhite, 0, 0, 0.41, el);
    const wr = new THREE.Group(); wr.position.z = 0.82; el.add(wr);
    box(0.1, 0.1, 0.1, M.alu, 0, 0, 0, wr);
    const tur = new THREE.Group(); tur.position.z = 0.08; wr.add(tur);
    box(0.24, 0.22, 0.2, M.offwhite, 0, -0.06, 0.06, tur);
    const drill = cyl(0.03, 0.03, 0.34, M.alu, 10, tur); drill.position.set(0, -0.26, 0.06);
    const bit = cyl(0.015, 0.025, 0.08, M.dark, 10, tur); bit.position.set(0, -0.47, 0.06);
    box(0.12, 0.14, 0.12, M.gold, 0.15, -0.08, 0.06, tur);   // PIXL
    box(0.1, 0.12, 0.12, M.dark, -0.15, -0.08, 0.06, tur);   // SHERLOC / WATSON
    this.arm = { az, sh, el, wr, tur, bit };
    this.armT = 0;          // 0 stowed .. 1 deployed
    this.armTarget = new THREE.Vector3(0, 0, 2.0);
    this.drillSpin = 0;

    // --- suspension
    const wg = wheelGeometry();
    this.wheels = [];
    this.rockers = []; this.bogies = [];
    for (const sx of [1, -1]) {
      const rocker = new THREE.Group(); rocker.position.set(sx * ARMX, PIV.y, PIV.z); b.add(rocker);
      // rocker tubes: pivot -> front wheel steering top, pivot -> bogie pivot
      const pv = new THREE.Vector3(0, 0, 0);
      const fTop = new THREE.Vector3(sx * (WX - ARMX), 0.62 - PIV.y, ZF - PIV.z);
      const bp = new THREE.Vector3(0, BOG.y - PIV.y, BOG.z - PIV.z);
      rod(pv, fTop, 0.04, M.offwhite, rocker);
      rod(pv, bp, 0.045, M.offwhite, rocker);
      cyl(0.08, 0.08, 0.12, M.alu, 14, rocker).rotation.z = Math.PI / 2;
      const bogie = new THREE.Group(); bogie.position.copy(bp); rocker.add(bogie);
      const mTop = new THREE.Vector3(sx * (WX - ARMX), R - BOG.y + 0.0, ZM - BOG.z);
      const rTop = new THREE.Vector3(sx * (WX - ARMX), 0.6 - BOG.y, ZR - BOG.z);
      rod(new THREE.Vector3(), mTop, 0.035, M.offwhite, bogie);
      rod(new THREE.Vector3(), rTop, 0.035, M.offwhite, bogie);
      cyl(0.06, 0.06, 0.1, M.alu, 12, bogie).rotation.z = Math.PI / 2;
      this.rockers.push(rocker); this.bogies.push(bogie);
      const defs = [
        { parent: rocker, p: new THREE.Vector3(sx * (WX - ARMX), R - PIV.y, ZF - PIV.z), steer: true, z: ZF, top: 0.62 - PIV.y },
        { parent: bogie, p: new THREE.Vector3(sx * (WX - ARMX), R - BOG.y, ZM - BOG.z), steer: false, z: ZM },
        { parent: bogie, p: new THREE.Vector3(sx * (WX - ARMX), R - BOG.y, ZR - BOG.z), steer: true, z: ZR, top: 0.6 - BOG.y },
      ];
      for (const d of defs) {
        const st = new THREE.Group(); st.position.copy(d.p); d.parent.add(st);
        if (d.steer) {
          cyl(0.05, 0.05, (d.top - d.p.y) + 0.02, M.alu, 10, st).position.set(-sx * 0.0, (d.top - d.p.y) / 2, 0);
          box(0.12, 0.1, 0.12, M.offwhite, 0, d.top - d.p.y, 0, st);
          const fork = box(0.04, 0.26, 0.08, M.alu, -sx * 0.22, 0.12, 0, st);
        } else {
          box(0.04, 0.2, 0.08, M.alu, -sx * 0.22, 0.1, 0, st);
        }
        const spin = new THREE.Group(); st.add(spin);
        const wm = new THREE.Mesh(wg, M.wheel); wm.castShadow = true; wm.receiveShadow = true;
        if (sx > 0) wm.rotation.y = Math.PI; // spokes face outward
        spin.add(wm);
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
    const tz = dxy, ty = by + 0.55; // wrist sits above the turret contact point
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

  worldToBody(v, out) {
    this.body.updateWorldMatrix(true, false);
    return out.copy(v).applyMatrix4(new THREE.Matrix4().copy(this.body.matrixWorld).invert());
  }
}

export const ROVER_WHEEL_R = R;
