// Chunked quadtree LOD terrain with skirts.
import * as THREE from 'three';
import { height, colour, rimHeight } from './world.js';
import { makeNoise } from './noise.js';

const N = 32;             // segments per chunk
const ROOT = 8192;        // root size (m)
const MIN = 32;           // smallest chunk (1 m spacing)

function s2l(c) { return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }

// tileable noise textures (albedo variation + normal map)
function makeDetailTextures(maxAniso) {
  const S = 512;
  const nA = makeNoise(5), nB = makeNoise(6);
  const hgt = new Float32Array(S * S);
  const tile = (n, x, y, p) => {
    // tileable by blending 4 samples on a torus-ish domain
    const u = x / S, v = y / S;
    const a = n(u * p, v * p), b = n((u - 1) * p, v * p), c = n(u * p, (v - 1) * p), d = n((u - 1) * p, (v - 1) * p);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let h = 0, amp = 1, f = 8;
    for (let o = 0; o < 5; o++) { h += amp * tile(o & 1 ? nA : nB, x, y, f); amp *= 0.55; f *= 2; }
    // pebble-ish bumps
    const pb = Math.max(0, tile(nA, (x + 77) % S, (y + 31) % S, 96));
    h += pb * pb * 1.4;
    hgt[y * S + x] = h;
  }
  const alb = new Uint8Array(S * S * 4), nor = new Uint8Array(S * S * 4);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const i = y * S + x;
    const v = Math.max(0, Math.min(255, 214 + hgt[i] * 46));
    alb[i * 4] = v; alb[i * 4 + 1] = v * 0.985; alb[i * 4 + 2] = v * 0.97; alb[i * 4 + 3] = 255;
    const hx = hgt[y * S + ((x + 1) % S)] - hgt[y * S + ((x - 1 + S) % S)];
    const hy = hgt[((y + 1) % S) * S + x] - hgt[((y - 1 + S) % S) * S + x];
    let nx = -hx * 2.2, ny = -hy * 2.2, nz = 1;
    const l = Math.sqrt(nx * nx + ny * ny + nz * nz); nx /= l; ny /= l; nz /= l;
    nor[i * 4] = (nx * 0.5 + 0.5) * 255; nor[i * 4 + 1] = (ny * 0.5 + 0.5) * 255; nor[i * 4 + 2] = (nz * 0.5 + 0.5) * 255; nor[i * 4 + 3] = 255;
  }
  const mk = (data, srgb) => {
    const t = new THREE.DataTexture(data, S, S, THREE.RGBAFormat);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter;
    t.generateMipmaps = true; t.anisotropy = maxAniso;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  };
  return { albedo: mk(alb, true), normal: mk(nor, false) };
}

export class Terrain {
  constructor(scene, renderer) {
    this.scene = scene;
    const aniso = renderer.capabilities.getMaxAnisotropy();
    const tex = makeDetailTextures(Math.min(8, aniso));
    tex.albedo.repeat.set(1, 1);
    tex.normal.repeat.set(5, 5);
    this.material = new THREE.MeshStandardMaterial({
      vertexColors: true, map: tex.albedo, normalMap: tex.normal,
      normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.96, metalness: 0,
    });
    this.group = new THREE.Group();
    scene.add(this.group);
    this.cache = new Map();
    this.frame = 0;
    this.queue = [];
    this.focus = new THREE.Vector3();
    this.camY = 0;
    this.buildRim();
  }

  key(level, ix, iz) { return level + '_' + ix + '_' + iz; }

  buildChunk(size, x0, z0) {
    const sp = size / N;
    const G = N + 3; // one-cell border on each side
    const hs = new Float32Array(G * G);
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      hs[j * G + i] = height(x0 + (i - 1) * sp, z0 + (j - 1) * sp, sp);
    }
    // stitch edges to what a one-level-coarser neighbour renders, so LOD borders meet without cracks
    const S2 = sp * 2;
    const eh = (i, j) => {
      const x = x0 + i * sp, z = z0 + j * sp;
      const onX = (j === 0 || j === N), onZ = (i === 0 || i === N);
      if (onX && (i & 1)) return (height(x - sp, z, S2) + height(x + sp, z, S2)) / 2;
      if (onZ && (j & 1)) return (height(x, z - sp, S2) + height(x, z + sp, S2)) / 2;
      return height(x, z, S2);
    };
    for (let k = 0; k <= N; k++) {
      hs[1 * G + (k + 1)] = eh(k, 0); hs[(N + 1) * G + (k + 1)] = eh(k, N);
      hs[(k + 1) * G + 1] = eh(0, k); hs[(k + 1) * G + (N + 1)] = eh(N, k);
    }
    const V = (N + 1) * (N + 1);
    const SK = 4 * N;
    const pos = new Float32Array((V + SK + 4) * 3);
    const nor = new Float32Array((V + SK + 4) * 3);
    const col = new Float32Array((V + SK + 4) * 3);
    const uv = new Float32Array((V + SK + 4) * 2);
    const c = [0, 0, 0];
    let p = 0;
    for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
      const gi = (j + 1) * G + (i + 1);
      const x = x0 + i * sp, z = z0 + j * sp, h = hs[gi];
      const dx = (hs[gi + 1] - hs[gi - 1]) / (2 * sp), dz = (hs[gi + G] - hs[gi - G]) / (2 * sp);
      let nx = -dx, ny = 1, nz = -dz; const l = Math.sqrt(nx * nx + 1 + nz * nz); nx /= l; ny /= l; nz /= l;
      pos[p * 3] = x - this.ox; pos[p * 3 + 1] = h; pos[p * 3 + 2] = z - this.oz;
      nor[p * 3] = nx; nor[p * 3 + 1] = ny; nor[p * 3 + 2] = nz;
      colour(x, z, h, 1 - ny, c);
      col[p * 3] = s2l(c[0]); col[p * 3 + 1] = s2l(c[1]); col[p * 3 + 2] = s2l(c[2]);
      uv[p * 2] = x / 16; uv[p * 2 + 1] = z / 16;
      p++;
    }
    const idx = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const a = j * (N + 1) + i, b = a + 1, cc = a + N + 1, d = cc + 1;
      idx.push(a, cc, b, b, cc, d);
    }
    // skirts
    const depth = Math.max(0.6, sp * 1.5);
    const edge = [];
    for (let i = 0; i < N; i++) edge.push(i);                       // top row
    for (let j = 0; j < N; j++) edge.push(j * (N + 1) + N);         // right col
    for (let i = N; i > 0; i--) edge.push(N * (N + 1) + i);         // bottom row
    for (let j = N; j > 0; j--) edge.push(j * (N + 1));             // left col
    const first = p;
    for (let k = 0; k < edge.length; k++) {
      const e = edge[k];
      pos[p * 3] = pos[e * 3]; pos[p * 3 + 1] = pos[e * 3 + 1] - depth; pos[p * 3 + 2] = pos[e * 3 + 2];
      nor[p * 3] = nor[e * 3]; nor[p * 3 + 1] = nor[e * 3 + 1]; nor[p * 3 + 2] = nor[e * 3 + 2];
      col[p * 3] = col[e * 3] * 0.8; col[p * 3 + 1] = col[e * 3 + 1] * 0.8; col[p * 3 + 2] = col[e * 3 + 2] * 0.8;
      uv[p * 2] = uv[e * 2]; uv[p * 2 + 1] = uv[e * 2 + 1];
      p++;
    }
    for (let k = 0; k < edge.length; k++) {
      const a = edge[k], b = edge[(k + 1) % edge.length];
      const sa = first + k, sb = first + ((k + 1) % edge.length);
      idx.push(a, b, sa, b, sb, sa, a, sa, b, b, sa, sb); // both windings: skirt visible from either side
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, p * 3), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(nor.subarray(0, p * 3), 3));
    g.setAttribute('color', new THREE.BufferAttribute(col.subarray(0, p * 3), 3));
    g.setAttribute('uv', new THREE.BufferAttribute(uv.subarray(0, p * 2), 2));
    g.setIndex(idx);
    g.computeBoundingSphere();
    const m = new THREE.Mesh(g, this.material);
    m.receiveShadow = true;
    m.castShadow = true;
    m.matrixAutoUpdate = false;
    m.position.set(this.ox, 0, this.oz); m.updateMatrix();
    m.frustumCulled = true;
    return m;
  }

  ensure(level, ix, iz) {
    const k = this.key(level, ix, iz);
    let e = this.cache.get(k);
    if (!e) { e = { mesh: null, level, ix, iz, used: 0, queued: false }; this.cache.set(k, e); }
    e.used = this.frame;
    return e;
  }

  shouldSplit(size, cx, cz) {
    if (size <= MIN) return false;
    const dx = cx - this.focus.x, dz = cz - this.focus.z;
    const dy = Math.max(0, this.camY - 30);
    const d = Math.sqrt(dx * dx + dz * dz + dy * dy) - size * 0.7071;
    return d < size * 1.25;
  }

  select(level, ix, iz, out) {
    const size = ROOT / Math.pow(2, level);
    const x0 = -ROOT / 2 + ix * size, z0 = -ROOT / 2 + iz * size;
    const e = this.ensure(level, ix, iz);
    if (!e.mesh) { this.request(e, size); return false; }
    if (this.shouldSplit(size, x0 + size / 2, z0 + size / 2)) {
      const kids = [[0, 0], [1, 0], [0, 1], [1, 1]];
      let ready = true;
      for (const [a, b] of kids) {
        const ce = this.ensure(level + 1, ix * 2 + a, iz * 2 + b);
        if (!ce.mesh) { this.request(ce, size / 2); ready = false; }
      }
      if (ready) {
        for (const [a, b] of kids) this.select(level + 1, ix * 2 + a, iz * 2 + b, out);
        return true;
      }
    }
    out.push(e);
    return true;
  }

  request(e, size) {
    if (e.queued) return;
    e.queued = true; e.size = size;
    this.queue.push(e);
  }

  update(focus, camY, budgetMs) {
    this.frame++;
    this.focus.copy(focus); this.camY = camY;
    const out = [];
    this.queue.length = 0;
    for (const e of this.cache.values()) e.queued = false;
    this.select(0, 0, 0, out);
    // build: smallest (nearest) first
    this.queue.sort((a, b) => a.size - b.size);
    const t0 = performance.now();
    let built = 0;
    for (const e of this.queue) {
      if (built > 0 && performance.now() - t0 > budgetMs) break;
      const size = e.size;
      const x0 = -ROOT / 2 + e.ix * size, z0 = -ROOT / 2 + e.iz * size;
      e.mesh = this.buildChunk(size, x0, z0);
      built++;
    }
    // swap visible set
    while (this.group.children.length) this.group.remove(this.group.children[0]);
    for (const e of out) this.group.add(e.mesh);
    // evict
    if (this.cache.size > 700) {
      const arr = [...this.cache.values()].filter((e) => e.mesh && e.used < this.frame - 60).sort((a, b) => a.used - b.used);
      for (let i = 0; i < arr.length && this.cache.size > 500; i++) {
        arr[i].mesh.geometry.dispose();
        this.cache.delete(this.key(arr[i].level, arr[i].ix, arr[i].iz));
      }
    }
    return this.queue.length - built;
  }

  // distant crater rim + plains out to ~40 km
  buildRim() {
    this.ox = 0; this.oz = 0;
    const RS = 96, AS = 192;
    const r0 = 4000, r1 = 42000;
    const pos = [], col = [], idx = [];
    const c = [0, 0, 0];
    for (let j = 0; j <= RS; j++) {
      const t = j / RS;
      const r = r0 + (r1 - r0) * Math.pow(t, 2.2);
      for (let i = 0; i <= AS; i++) {
        const a = (i / AS) * Math.PI * 2;
        const x = Math.cos(a) * r, z = Math.sin(a) * r;
        const inner = Math.max(Math.abs(x), Math.abs(z)) < ROOT / 2;
        let h = rimHeight(x, z) + height(x, z, 200) * 0.6;
        if (inner) h -= 6; // tucked under the detailed terrain
        pos.push(x, h, z);
        colour(x, z, h, 0.05 + Math.min(0.5, rimHeight(x, z) / 1500), c);
        col.push(s2l(c[0]) * 0.95, s2l(c[1]) * 0.95, s2l(c[2]) * 0.95);
      }
    }
    for (let j = 0; j < RS; j++) for (let i = 0; i < AS; i++) {
      const a = j * (AS + 1) + i, b = a + 1, cc = a + AS + 1, d = cc + 1;
      idx.push(a, b, cc, b, d, cc);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, metalness: 0 }));
    m.receiveShadow = false;
    this.scene.add(m);
    this.rim = m;
  }
}
