// Scattered rocks, boulders and pebbles (instanced), with a query used by the wheels.
import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { height, rockiness, SEITAH } from './world.js';
import { makeNoise, hash2 } from './noise.js';

const CELL = 16;
function s2l(c) { return Math.pow(c, 2.2); }

function rockGeometry(seed, detail, flat, sy, rough) {
  const n = makeNoise(seed), n2 = makeNoise(seed + 9);
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g);
  const p = g.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    let d = 1 + n(v.x * 1.1 + v.z * 0.3, v.y * 1.1 - v.z) * rough + n2(v.x * 3.1, v.z * 3.1 + v.y) * rough * 0.35;
    v.multiplyScalar(d);
    v.y *= sy;
    if (v.y < -0.15 * sy) v.y = -0.15 * sy - (v.y + 0.15 * sy) * 0.25; // flat-ish bottom, buried
    p.setXYZ(i, v.x, v.y, v.z);
  }
  if (flat) g = g.toNonIndexed();
  g.computeVertexNormals();
  // colour: dark rock, dusty tops
  const nn = g.attributes.normal, pp = g.attributes.position;
  const col = new Float32Array(pp.count * 3);
  const nc = makeNoise(seed + 3);
  for (let i = 0; i < pp.count; i++) {
    const up = nn.getY(i);
    const x = pp.getX(i), y = pp.getY(i), z = pp.getZ(i);
    const k = Math.max(0, Math.min(1, (up - 0.25) * 1.6 + nc(x * 4, z * 4 + y) * 0.25));
    const base = 0.32 + nc(x * 7, y * 7) * 0.05;
    const r = base * (1 - k) + 0.66 * k, gg = base * 0.78 * (1 - k) + 0.44 * k, b = base * 0.65 * (1 - k) + 0.29 * k;
    col[i * 3] = s2l(r); col[i * 3 + 1] = s2l(gg); col[i * 3 + 2] = s2l(b);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeBoundingSphere();
  return g;
}

export class Rocks {
  constructor(scene, mobile) {
    this.scene = scene;
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.88, metalness: 0 });
    this.types = [
      rockGeometry(11, 1, true, 0.62, 0.32),   // angular basalt
      rockGeometry(23, 2, false, 0.7, 0.22),   // rounded
      rockGeometry(37, 1, true, 0.34, 0.25),   // sedimentary slab
      rockGeometry(51, 2, true, 0.8, 0.38),    // blocky boulder
    ];
    this.cap = mobile ? 900 : 1800;
    this.meshes = this.types.map((g) => {
      const m = new THREE.InstancedMesh(g, mat, this.cap);
      m.castShadow = true; m.receiveShadow = true; m.count = 0; m.frustumCulled = false;
      scene.add(m);
      return m;
    });
    const pg = rockGeometry(77, 1, true, 0.6, 0.3);
    this.pebbles = new THREE.InstancedMesh(pg, mat, mobile ? 1500 : 3000);
    this.pebbles.receiveShadow = true; this.pebbles.count = 0; this.pebbles.frustumCulled = false;
    scene.add(this.pebbles);
    this.cells = new Map();
    this.last = new THREE.Vector2(1e9, 1e9);
    this.range = mobile ? 110 : 150;
  }

  cell(cx, cz) {
    const k = cx + ',' + cz;
    let c = this.cells.get(k);
    if (c) return c;
    c = { rocks: [], pebbles: [] };
    const x0 = cx * CELL, z0 = cz * CELL;
    const rk = rockiness(x0 + 8, z0 + 8);
    const sdx = x0 - SEITAH.x, sdz = z0 - SEITAH.z;
    const inSand = Math.sqrt(sdx * sdx + sdz * sdz) < SEITAH.r * 0.6;
    const count = Math.floor(rk * rk * 16 * (0.4 + hash2(cx, cz, 1)) * (inSand ? 0.35 : 1));
    for (let i = 0; i < count; i++) {
      const x = x0 + hash2(cx, cz, 100 + i) * CELL, z = z0 + hash2(cx, cz, 200 + i) * CELL;
      const big = hash2(cx, cz, 300 + i);
      let r = 0.06 + Math.pow(hash2(cx, cz, 400 + i), 2.2) * 0.32;
      if (big > 0.965) r = 0.45 + hash2(cx, cz, 500 + i) * (rk > 0.6 ? 1.1 : 0.6);
      const type = Math.floor(hash2(cx, cz, 600 + i) * 4) % 4;
      const sy = this.types[type] ? [0.62, 0.7, 0.34, 0.8][type] : 0.6;
      c.rocks.push({ x, z, y: height(x, z, 1) - r * 0.12, r, sy, type, rot: hash2(cx, cz, 700 + i) * 6.283, tilt: (hash2(cx, cz, 800 + i) - 0.5) * 0.5 });
    }
    const pc = Math.floor((10 + rk * 40) * (inSand ? 0.3 : 1));
    for (let i = 0; i < pc; i++) {
      const x = x0 + hash2(cx, cz, 1000 + i) * CELL, z = z0 + hash2(cx, cz, 2000 + i) * CELL;
      const r = 0.015 + Math.pow(hash2(cx, cz, 3000 + i), 2) * 0.05;
      c.pebbles.push({ x, z, y: height(x, z, 1) - r * 0.2, r, rot: hash2(cx, cz, 4000 + i) * 6.28 });
    }
    this.cells.set(k, c);
    if (this.cells.size > 1600) {
      const it = this.cells.keys();
      for (let i = 0; i < 300; i++) this.cells.delete(it.next().value);
    }
    return c;
  }

  update(focus) {
    if (Math.abs(focus.x - this.last.x) < 6 && Math.abs(focus.z - this.last.y) < 6) return;
    this.last.set(focus.x, focus.z);
    const R = this.range, R2 = R * R, P2 = 42 * 42;
    const counts = [0, 0, 0, 0];
    let pcount = 0;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
    const c0x = Math.floor((focus.x - R) / CELL), c1x = Math.floor((focus.x + R) / CELL);
    const c0z = Math.floor((focus.z - R) / CELL), c1z = Math.floor((focus.z + R) / CELL);
    for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
      const c = this.cell(cx, cz);
      for (const r of c.rocks) {
        const dx = r.x - focus.x, dz = r.z - focus.z, d2 = dx * dx + dz * dz;
        if (d2 > R2) continue;
        if (r.r < 0.12 && d2 > R2 * 0.3) continue;
        const m = this.meshes[r.type];
        if (counts[r.type] >= this.cap) continue;
        e.set(r.tilt, r.rot, r.tilt * 0.5); q.setFromEuler(e);
        s.set(r.r, r.r, r.r * (0.8 + (r.rot % 0.4))); p.set(r.x, r.y, r.z);
        m4.compose(p, q, s); m.setMatrixAt(counts[r.type]++, m4);
      }
      for (const r of c.pebbles) {
        const dx = r.x - focus.x, dz = r.z - focus.z;
        if (dx * dx + dz * dz > P2 || pcount >= this.pebbles.instanceMatrix.count) continue;
        e.set(0, r.rot, 0); q.setFromEuler(e); s.set(r.r, r.r, r.r); p.set(r.x, r.y, r.z);
        m4.compose(p, q, s); this.pebbles.setMatrixAt(pcount++, m4);
      }
    }
    this.meshes.forEach((m, i) => { m.count = counts[i]; m.instanceMatrix.needsUpdate = true; });
    this.pebbles.count = pcount; this.pebbles.instanceMatrix.needsUpdate = true;
  }

  // rocks overlapping a point (for wheel contacts / collisions)
  near(x, z, rad, out) {
    out.length = 0;
    const c0x = Math.floor((x - rad - 2) / CELL), c1x = Math.floor((x + rad + 2) / CELL);
    const c0z = Math.floor((z - rad - 2) / CELL), c1z = Math.floor((z + rad + 2) / CELL);
    for (let cz = c0z; cz <= c1z; cz++) for (let cx = c0x; cx <= c1x; cx++) {
      const c = this.cell(cx, cz);
      for (const r of c.rocks) {
        const dx = r.x - x, dz = r.z - z;
        if (dx * dx + dz * dz < (r.r + rad) * (r.r + rad)) out.push(r);
      }
    }
    return out;
  }

  // surface height including rocks
  surface(x, z, base) {
    const list = this.near(x, z, 0, this._tmp || (this._tmp = []));
    let h = base;
    for (const r of list) {
      const dx = (r.x - x) / r.r, dz = (r.z - z) / r.r;
      const d2 = dx * dx + dz * dz;
      if (d2 < 1) h = Math.max(h, r.y + Math.sqrt(1 - d2) * r.r * r.sy * 0.95);
    }
    return h;
  }

  // remove a rock from the field (unused for now)
}
