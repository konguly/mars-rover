// Ingenuity Mars Helicopter: 1.8 kg, 0.49 m tall, coaxial 1.2 m rotors at ~2537 rpm,
// flying in air ~1% as dense as Earth's under 0.38 g.
import * as THREE from 'three';
import { mats, box, cyl, rod } from './materials.js';
import { clamp } from './noise.js';

export const G = 3.71;
const RPM = 2537;

function bladeGeometry() {
  // tapered, slightly twisted blade, 0.6 m long
  const shape = new THREE.Shape();
  // paddle-like carbon blade: narrow root, widest around 70% span, rounded tip
  shape.moveTo(0.04, -0.01);
  shape.bezierCurveTo(0.18, -0.03, 0.36, -0.055, 0.5, -0.05);
  shape.bezierCurveTo(0.58, -0.045, 0.605, -0.02, 0.605, 0.0);
  shape.bezierCurveTo(0.605, 0.02, 0.58, 0.03, 0.5, 0.03);
  shape.bezierCurveTo(0.36, 0.035, 0.18, 0.02, 0.04, 0.01);
  shape.lineTo(0.04, -0.01);
  const g = new THREE.ExtrudeGeometry(shape, { depth: 0.006, bevelEnabled: false, steps: 1 });
  g.rotateX(Math.PI / 2);
  return g;
}

export class Heli {
  constructor(scene, ground) {
    this.ground = ground;
    const M = mats();
    this.root = new THREE.Group();
    scene.add(this.root);
    this.tilt = new THREE.Group(); this.root.add(this.tilt);
    const t = this.tilt;
    // fuselage (136 x 195 x 163 mm), wrapped in insulating film; electronics and batteries inside
    box(0.136, 0.163, 0.195, M.copper, 0, 0.19, 0, t);
    box(0.14, 0.012, 0.2, M.gold, 0, 0.275, 0, t);
    box(0.14, 0.012, 0.2, M.gold, 0, 0.105, 0, t);
    // cameras on the bottom: navigation (down) and RTE colour camera (oblique), plus the radio antenna
    box(0.03, 0.02, 0.03, M.black, 0, 0.098, 0.03, t);
    const rte = box(0.035, 0.03, 0.03, M.black, 0.04, 0.11, 0.095, t); rte.rotation.x = 0.4;
    const ant = cyl(0.004, 0.004, 0.1, M.alu, 6, t); ant.position.set(-0.05, 0.33, -0.08);
    // four carbon-fibre legs with a knee bend, small feet
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const top = new THREE.Vector3(Math.cos(a) * 0.075, 0.15, Math.sin(a) * 0.075);
      const knee = new THREE.Vector3(Math.cos(a) * 0.2, 0.11, Math.sin(a) * 0.2);
      const foot = new THREE.Vector3(Math.cos(a) * 0.33, 0.014, Math.sin(a) * 0.33);
      rod(top, knee, 0.0075, M.carbon, t);
      rod(knee, foot, 0.0065, M.carbon, t);
      const f = cyl(0.022, 0.026, 0.014, M.carbon, 10, t); f.position.copy(foot);
      box(0.012, 0.03, 0.012, M.alu, top.x, top.y, top.z, t);
    }
    // mast with swashplates and servos under each rotor
    cyl(0.014, 0.016, 0.24, M.alu, 10, t).position.y = 0.38;
    for (const [y, r] of [[0.305, 0.05], [0.415, 0.04]]) {
      const sw = cyl(r, r, 0.012, M.alu, 16, t); sw.position.y = y;
      for (let k = 0; k < 3; k++) { const a = k * 2.094; const sv = box(0.02, 0.03, 0.026, M.black, Math.cos(a) * (r + 0.012), y - 0.02, Math.sin(a) * (r + 0.012), t); sv.rotation.y = -a; }
    }
    const hubL = cyl(0.03, 0.03, 0.03, M.dark, 12, t); hubL.position.y = 0.33;
    const hubU = cyl(0.028, 0.028, 0.03, M.dark, 12, t); hubU.position.y = 0.44;
    const bg = bladeGeometry();
    this.rotors = [];
    for (const [y, dir] of [[0.33, 1], [0.44, -1]]) {
      const r = new THREE.Group(); r.position.y = y; t.add(r);
      for (let k = 0; k < 2; k++) {
        const b = new THREE.Mesh(bg, M.carbon); b.castShadow = true;
        b.rotation.y = k * Math.PI; b.rotation.x = dir * 0.06;
        r.add(b);
        const root = box(0.06, 0.012, 0.03, M.alu, 0, 0, 0, r); root.rotation.y = k * Math.PI; root.position.x = (k ? -1 : 1) * 0.04;
      }
      this.rotors.push({ g: r, dir });
    }
    // motion-blurred rotor discs
    const discMat = new THREE.MeshBasicMaterial({ color: 0x3a3634, transparent: true, opacity: 0, depthWrite: false, side: THREE.DoubleSide });
    this.discs = [0.33, 0.44].map((y) => {
      const d = new THREE.Mesh(new THREE.RingGeometry(0.05, 0.605, 48), discMat);
      d.rotation.x = -Math.PI / 2; d.position.y = y; t.add(d); return d;
    });
    this.discMat = discMat;
    // solar panel on top of the mast (425 x 165 mm)
    box(0.425, 0.01, 0.165, M.solar, 0, 0.5, 0, t);
    box(0.435, 0.008, 0.175, M.alu, 0, 0.493, 0, t);
    box(0.03, 0.02, 0.03, M.dark, 0, 0.48, 0, t);
    this.eyeRTE = new THREE.Object3D(); this.eyeRTE.position.set(0, 0.12, 0.1); t.add(this.eyeRTE);
    this.eyeNav = new THREE.Object3D(); this.eyeNav.position.set(0, 0.1, 0); t.add(this.eyeNav);

    this.pos = new THREE.Vector3();
    this.vel = new THREE.Vector3();
    this.yaw = 0; this.pitch = 0; this.roll = 0;
    this.rpm = 0;         // 0..1 of 2537 rpm
    this.battery = 1;
    this.landed = true;
    this.armed = false;
    this.flightTime = 0;
    this.flights = 0;
    this.maxAlt = 0;
    this.wind = new THREE.Vector3();
    this.windT = 0;
    this.warn = '';
    this.event = '';
    this.damaged = false;
    this.agl = 0;
  }

  place(x, z, yaw) {
    this.pos.set(x, this.ground.surface(x, z), z);
    this.vel.set(0, 0, 0); this.yaw = yaw; this.landed = true; this.rpm = 0; this.armed = false;
    this.pitch = this.roll = 0; this.damaged = false;
    this.sync();
  }

  // input: fx, fz world-frame desired horizontal direction (-1..1), up (-1..1), yawIn (-1..1)
  update(dt, fx, fz, up, yawIn, roverDist, daylight) {
    this.event = '';
    this.warn = '';
    const g = this.ground.surface(this.pos.x, this.pos.z);
    this.agl = this.pos.y - g;
    // gusty Martian wind (a few m/s)
    this.windT -= dt;
    if (this.windT < 0) { this.windT = 2 + Math.random() * 4; this.windTarget = new THREE.Vector3((Math.random() - 0.5) * 2.4, 0, (Math.random() - 0.5) * 2.4); }
    if (this.windTarget) this.wind.lerp(this.windTarget, dt * 0.4);

    const wantFly = up > 0.2 && !this.damaged && this.battery > 0.02;
    if (this.landed) {
      if (wantFly) this.armed = true;
      if (this.armed) {
        this.rpm = Math.min(1, this.rpm + dt / 4.5);     // spin-up takes a few seconds
        if (this.rpm < 0.98 && wantFly) this.warn = '旋翼加速中 ' + Math.round(this.rpm * RPM) + ' rpm';
      }
      if (!wantFly && this.armed) {
        this.idle = (this.idle || 0) + dt;
        if (this.idle > 2.5) { this.armed = false; }
      } else this.idle = 0;
      if (!this.armed) this.rpm = Math.max(0, this.rpm - dt / 6);
      // charge in sunlight (rover-side solar panel)
      if (!this.armed) this.battery = Math.min(1, this.battery + dt * daylight / 120);
      if (this.armed && this.rpm >= 0.98 && wantFly) { this.landed = false; this.vel.y = 0.4; this.flights++; this.flightTime = 0; this.maxAlt = 0; this.event = 'takeoff'; }
      this.pos.y = g;
      this.vel.set(0, 0, 0);
    } else {
      this.flightTime += dt;
      this.battery = Math.max(0, this.battery - dt / 160);
      let upC = up;
      if (this.battery < 0.12) { this.warn = '電量不足，請盡快降落！'; }
      if (this.battery <= 0.02) { upC = -1; this.warn = '電量耗盡，自動降落中'; }
      if (roverDist > 1000) { this.warn = '離毅力號太遠，無線電訊號微弱（' + Math.round(roverDist) + ' m）'; }
      // altitude envelope
      if (this.agl > 24 && upC > 0) this.warn = this.warn || '已超過真實紀錄高度 24 m';
      if (this.agl > 50) upC = Math.min(upC, 0);
      // vertical: thrust controller
      const vzCmd = upC * (upC > 0 ? 1.6 : 1.2);
      let az = clamp((vzCmd - this.vel.y) * 1.6, -1.4, 1.4);
      // ground effect cushion near the ground
      if (this.agl < 0.6) az += (0.6 - this.agl) * 0.6;
      this.vel.y += az * dt;
      // horizontal: tilt the thrust vector; tilt responds with lag
      const vmax = 8;
      const dvx = fx * vmax - this.vel.x, dvz = fz * vmax - this.vel.z;
      const maxA = G * Math.tan(0.35);           // ~20 deg max tilt
      let ax = clamp(dvx * 0.7, -maxA, maxA), azz = clamp(dvz * 0.7, -maxA, maxA);
      if (this.agl < 0.3) { ax *= 0.2; azz *= 0.2; }
      // desired tilt (world)
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      const fwdA = ax * sy + azz * cy, sideA = ax * cy - azz * sy;
      const tp = Math.atan(fwdA / G), tr = Math.atan(sideA / G);
      this.pitch += (tp - this.pitch) * Math.min(1, dt * 3);
      this.roll += (tr - this.roll) * Math.min(1, dt * 3);
      // actual acceleration from tilt, thin air drag, wind
      const aF = G * Math.tan(this.pitch), aS = G * Math.tan(this.roll);
      const awx = aF * sy + aS * cy, awz = aF * cy - aS * sy;
      const drag = 0.12;
      this.vel.x += (awx + (this.wind.x - this.vel.x) * drag) * dt;
      this.vel.z += (awz + (this.wind.z - this.vel.z) * drag) * dt;
      // yaw: follow direction of travel unless yawing manually
      const hs = Math.hypot(this.vel.x, this.vel.z);
      if (Math.abs(yawIn) > 0.05) this.yaw += yawIn * 1.2 * dt;
      else if (hs > 0.8 && (Math.abs(fx) + Math.abs(fz)) > 0.1) {
        const want = Math.atan2(this.vel.x, this.vel.z);
        let d = want - this.yaw; d = Math.atan2(Math.sin(d), Math.cos(d));
        this.yaw += clamp(d, -1.0 * dt, 1.0 * dt);
      }
      this.pos.addScaledVector(this.vel, dt);
      // obstacle: big rocks / structures
      const g2 = this.ground.surface(this.pos.x, this.pos.z);
      this.agl = this.pos.y - g2;
      this.maxAlt = Math.max(this.maxAlt, this.agl);
      if (this.agl <= 0) {
        // touchdown
        const vz = -this.vel.y, hv = Math.hypot(this.vel.x, this.vel.z);
        const slope = this.ground.slope(this.pos.x, this.pos.z);
        this.pos.y = g2; this.landed = true; this.armed = up > 0.2 ? true : false; this.idle = 0;
        if (vz > 2.2 || hv > 2.5 || slope > 0.36) {
          this.damaged = true; this.event = 'crash';
        } else if (vz > 1.2 || hv > 1.2 || slope > 0.18) this.event = 'hard';
        else this.event = 'land';
        this.vel.set(0, 0, 0); this.pitch = 0; this.roll = 0;
        this.armed = false;
      }
    }
    if (this.damaged) this.warn = '旋翼葉片受損，機智號無法再飛（可按「重新部署」）';
    // rotors
    const w = this.rpm * RPM / 60 * Math.PI * 2;
    const step = Math.min(w * dt, 0.75); // cap per-frame angle to avoid a stroboscopic look
    this.rotors.forEach((r) => { r.g.rotation.y += step * r.dir; r.g.visible = this.rpm < 0.85; });
    this.discMat.opacity = clamp((this.rpm - 0.3) * 0.5, 0, 0.22);
    this.sync();
  }

  snap() {
    return { x: this.pos.x, y: this.pos.y, z: this.pos.z, yaw: this.yaw, tx: this.tilt.rotation.x, tz: this.tilt.rotation.z,
      r0: this.rotors[0].g.rotation.y, r1: this.rotors[1].g.rotation.y, vis: this.rotors[0].g.visible, disc: this.discMat.opacity,
      rpm: this.rpm, agl: this.agl, landed: this.landed };
  }
  applySnap(s) {
    this.root.position.set(s.x, s.y, s.z); this.root.rotation.set(0, s.yaw, 0);
    this.tilt.rotation.set(s.tx, 0, s.tz, 'YXZ');
    this.rotors[0].g.rotation.y = s.r0; this.rotors[1].g.rotation.y = s.r1;
    this.rotors.forEach((r) => { r.g.visible = s.vis; });
    this.discMat.opacity = s.disc;
  }

  sync() {
    this.root.position.copy(this.pos);
    this.root.rotation.set(0, this.yaw, 0);
    this.tilt.rotation.set(this.pitch, 0, -this.roll, 'YXZ');
    if (this.landed) {
      // sit on the local slope
      const s = 0.3;
      const ch = Math.cos(this.yaw), sh = Math.sin(this.yaw);
      const hf = this.ground.surface(this.pos.x + sh * s, this.pos.z + ch * s), hb = this.ground.surface(this.pos.x - sh * s, this.pos.z - ch * s);
      const hl = this.ground.surface(this.pos.x + ch * s, this.pos.z - sh * s), hr = this.ground.surface(this.pos.x - ch * s, this.pos.z + sh * s);
      this.tilt.rotation.set(-Math.atan2(hf - hb, 2 * s), 0, Math.atan2(hl - hr, 2 * s), 'YXZ');
    }
  }
}
