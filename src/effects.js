// Dust particles (wheels, rotor downwash), floating dust, dust devils, wheel tracks, laser sparks.
import * as THREE from 'three';

const pVert = `
attribute float aSize; attribute float aAlpha; attribute vec3 aColor;
varying float vAlpha; varying vec3 vColor; uniform float uScale;
void main(){
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = aSize * uScale / max(0.1, -mv.z);
  vAlpha = aAlpha; vColor = aColor;
  float d = -mv.z; vAlpha *= 1.0 - smoothstep(150.0, 400.0, d);
}`;
const pFrag = `
varying float vAlpha; varying vec3 vColor;
void main(){
  vec2 c = gl_PointCoord - 0.5;
  float r = dot(c,c)*4.0;
  float a = (1.0 - r) * vAlpha;
  if (a <= 0.0) discard;
  gl_FragColor = vec4(vColor, a*a);
  #include <colorspace_fragment>
}`;

export class Dust {
  constructor(scene, mobile) {
    const N = this.N = mobile ? 900 : 1800;
    this.p = new Float32Array(N * 3); this.v = new Float32Array(N * 3);
    this.life = new Float32Array(N); this.max = new Float32Array(N); this.size0 = new Float32Array(N);
    this.size = new Float32Array(N); this.alpha = new Float32Array(N); this.col = new Float32Array(N * 3);
    this.a0 = new Float32Array(N);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({ vertexShader: pVert, fragmentShader: pFrag, uniforms: { uScale: { value: 600 } }, transparent: true, depthWrite: false });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false;
    scene.add(this.points);
    this.i = 0;
    for (let k = 0; k < N; k++) { this.p[k * 3 + 1] = -9999; }
  }
  setScale(h) { this.mat.uniforms.uScale.value = h * 0.8; }
  emit(x, y, z, vx, vy, vz, size, life, alpha, bright) {
    const k = this.i; this.i = (this.i + 1) % this.N;
    this.p[k * 3] = x; this.p[k * 3 + 1] = y; this.p[k * 3 + 2] = z;
    this.v[k * 3] = vx; this.v[k * 3 + 1] = vy; this.v[k * 3 + 2] = vz;
    this.life[k] = 0; this.max[k] = life; this.size0[k] = size; this.a0[k] = alpha;
    const b = bright || 1;
    this.col[k * 3] = 0.62 * b; this.col[k * 3 + 1] = 0.42 * b; this.col[k * 3 + 2] = 0.28 * b;
    this.colDirty = true;
  }
  update(dt, wind) {
    const N = this.N;
    for (let k = 0; k < N; k++) {
      if (this.life[k] >= this.max[k]) { this.alpha[k] = 0; continue; }
      this.life[k] += dt;
      const t = this.life[k] / this.max[k];
      const drag = Math.exp(-dt * 1.2);
      const i = k * 3;
      this.v[i] = (this.v[i] - wind.x) * drag + wind.x;
      this.v[i + 2] = (this.v[i + 2] - wind.z) * drag + wind.z;
      this.v[i + 1] = this.v[i + 1] * drag - 3.71 * 0.06 * dt; // fine dust settles slowly in 0.38 g
      this.p[i] += this.v[i] * dt; this.p[i + 1] += this.v[i + 1] * dt; this.p[i + 2] += this.v[i + 2] * dt;
      this.size[k] = this.size0[k] * (0.5 + t * 2.2);
      this.alpha[k] = this.a0[k] * Math.min(1, t * 6) * (1 - t);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;
    if (this.colDirty) { this.geo.attributes.aColor.needsUpdate = true; this.colDirty = false; }
  }
}

// fine dust drifting in the air around the camera
export class AirDust {
  constructor(scene, mobile) {
    const N = mobile ? 250 : 500;
    this.N = N; this.B = 30;
    const p = new Float32Array(N * 3), s = new Float32Array(N), a = new Float32Array(N), c = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      p[i * 3] = (Math.random() - 0.5) * this.B * 2; p[i * 3 + 1] = Math.random() * 12; p[i * 3 + 2] = (Math.random() - 0.5) * this.B * 2;
      s[i] = 0.03 + Math.random() * 0.05; a[i] = 0.15 + Math.random() * 0.25;
      c[i * 3] = 0.9; c[i * 3 + 1] = 0.72; c[i * 3 + 2] = 0.55;
    }
    this.base = p.slice();
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(p, 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(s, 1));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(a, 1));
    g.setAttribute('aColor', new THREE.BufferAttribute(c, 3));
    this.geo = g; this.off = new THREE.Vector3();
    this.mat = new THREE.ShaderMaterial({ vertexShader: pVert, fragmentShader: pFrag, uniforms: { uScale: { value: 600 } }, transparent: true, depthWrite: false });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false;
    scene.add(this.points);
  }
  update(dt, cam, wind, groundY) {
    this.off.addScaledVector(wind, dt * 0.6);
    const p = this.geo.attributes.position.array, B = this.B;
    for (let i = 0; i < this.N; i++) {
      let x = this.base[i * 3] + this.off.x - cam.x, z = this.base[i * 3 + 2] + this.off.z - cam.z;
      x = ((x % (2 * B)) + 3 * B) % (2 * B) - B; z = ((z % (2 * B)) + 3 * B) % (2 * B) - B;
      p[i * 3] = cam.x + x; p[i * 3 + 2] = cam.z + z;
      p[i * 3 + 1] = groundY + this.base[i * 3 + 1] + Math.sin(performance.now() * 0.0003 + i) * 0.4;
    }
    this.geo.attributes.position.needsUpdate = true;
  }
}

// dust devils wandering across the crater floor (Perseverance has filmed many)
const ddVert = `varying vec2 vUv; varying float vY; void main(){ vUv = uv; vY = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const ddFrag = `
uniform float uTime; uniform float uDay; varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
void main(){
  vec2 uv = vec2(vUv.x*6.0 + uTime*1.6 - vUv.y*3.0, vUv.y*5.0 - uTime*0.5);
  float s = n(uv*2.0)*0.6 + n(uv*5.0)*0.4;
  float edge = sin(vUv.x*3.14159*2.0)*0.5+0.5;
  float a = s * (1.0 - smoothstep(0.55, 1.0, vUv.y)) * smoothstep(0.0, 0.06, vUv.y) * 0.32 * uDay;
  gl_FragColor = vec4(vec3(0.72,0.52,0.36)*uDay, a);
  #include <colorspace_fragment>
}`;
export class DustDevils {
  constructor(scene) {
    this.u = { uTime: { value: 0 }, uDay: { value: 1 } };
    const mat = new THREE.ShaderMaterial({ vertexShader: ddVert, fragmentShader: ddFrag, uniforms: this.u, transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.list = [];
    for (let i = 0; i < 4; i++) {
      const h = 80 + Math.random() * 220, r = 6 + Math.random() * 14;
      const g = new THREE.CylinderGeometry(r * 1.8, r * 0.5, h, 24, 6, true);
      g.translate(0, h / 2, 0);
      const m = new THREE.Mesh(g, mat);
      const a = Math.random() * Math.PI * 2, d = 500 + Math.random() * 1400;
      m.position.set(Math.cos(a) * d, 0, Math.sin(a) * d);
      m.userData = { vx: (Math.random() - 0.5) * 6, vz: (Math.random() - 0.5) * 6, life: 30 + Math.random() * 120 };
      scene.add(m); this.list.push(m);
    }
  }
  update(dt, t, focus, ground, day) {
    this.u.uTime.value = t; this.u.uDay.value = day;
    for (const m of this.list) {
      const d = m.userData;
      m.position.x += d.vx * dt; m.position.z += d.vz * dt;
      m.position.y = ground(m.position.x, m.position.z) - 1;
      m.rotation.y += dt * 1.5;
      d.life -= dt;
      const dx = m.position.x - focus.x, dz = m.position.z - focus.z;
      const dist = Math.hypot(dx, dz);
      if (d.life < 0 || dist > 2600 || dist < 120) {
        const a = Math.random() * Math.PI * 2, r = 600 + Math.random() * 1500;
        m.position.set(focus.x + Math.cos(a) * r, 0, focus.z + Math.sin(a) * r);
        d.vx = (Math.random() - 0.5) * 7; d.vz = (Math.random() - 0.5) * 7; d.life = 40 + Math.random() * 120;
      }
      m.visible = day > 0.4;
    }
  }
}

function trackTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 64, 128);
  g.fillStyle = 'rgba(40,22,12,0.30)'; g.fillRect(4, 0, 56, 128);
  for (let y = 0; y < 128; y += 8) {
    g.fillStyle = 'rgba(25,12,6,0.55)';
    g.beginPath(); g.moveTo(6, y); g.quadraticCurveTo(32, y + 3, 58, y); g.lineTo(58, y + 3); g.quadraticCurveTo(32, y + 6, 6, y + 3); g.fill();
  }
  g.fillStyle = 'rgba(255,220,180,0.12)'; g.fillRect(0, 0, 4, 128); g.fillRect(60, 0, 4, 128);
  const t = new THREE.CanvasTexture(c); t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Tracks {
  constructor(scene, n) {
    this.N = n || 1600;
    this.tracks = [];
    const tex = trackTexture();
    this.mat = new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    for (let s = 0; s < 2; s++) {
      const pos = new Float32Array(this.N * 4 * 3), uv = new Float32Array(this.N * 4 * 2), nor = new Float32Array(this.N * 4 * 3);
      const idx = new Uint16Array(this.N * 6);
      for (let i = 0; i < this.N; i++) {
        idx.set([i * 4, i * 4 + 2, i * 4 + 1, i * 4 + 1, i * 4 + 2, i * 4 + 3], i * 6);
        for (let k = 0; k < 4; k++) { pos[(i * 4 + k) * 3 + 1] = -9999; nor[(i * 4 + k) * 3 + 1] = 1; }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
      g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      const m = new THREE.Mesh(g, this.mat); m.frustumCulled = false; m.receiveShadow = true;
      m.renderOrder = 1;
      scene.add(m);
      this.tracks.push({ g, m, last: null, i: 0, v: 0 });
    }
  }
  // p: contact point, side vector (unit, horizontal), width
  add(s, p, side, width, heightAt) {
    const t = this.tracks[s];
    const hw = width / 2;
    const L = new THREE.Vector3(p.x + side.x * hw, 0, p.z + side.z * hw);
    const Rr = new THREE.Vector3(p.x - side.x * hw, 0, p.z - side.z * hw);
    L.y = heightAt(L.x, L.z) + 0.01; Rr.y = heightAt(Rr.x, Rr.z) + 0.01;
    if (!t.last) { t.last = { L, R: Rr, p: p.clone() }; return; }
    const d = t.last.p.distanceTo(p);
    if (d < 0.25) return;
    if (d > 3) { t.last = { L, R: Rr, p: p.clone() }; return; }
    const pos = t.g.attributes.position.array, uv = t.g.attributes.uv.array;
    const i = t.i;
    const v0 = t.v, v1 = t.v + d / 0.45;
    const q = [t.last.L, t.last.R, L, Rr];
    const uvs = [0, v0, 1, v0, 0, v1, 1, v1];
    for (let k = 0; k < 4; k++) {
      pos[(i * 4 + k) * 3] = q[k].x; pos[(i * 4 + k) * 3 + 1] = q[k].y; pos[(i * 4 + k) * 3 + 2] = q[k].z;
      uv[(i * 4 + k) * 2] = uvs[k * 2]; uv[(i * 4 + k) * 2 + 1] = uvs[k * 2 + 1];
    }
    t.v = v1 % 1000;
    t.i = (t.i + 1) % this.N;
    t.g.attributes.position.needsUpdate = true; t.g.attributes.uv.needsUpdate = true;
    t.last = { L, R: Rr, p: p.clone() };
  }
}

// bright plasma flashes where SuperCam's laser hits a rock
export class Sparks {
  constructor(scene) {
    const c = document.createElement('canvas'); c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.2, 'rgba(255,210,170,0.9)'); gr.addColorStop(1, 'rgba(255,120,60,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    this.s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false, depthTest: false }));
    this.s.visible = false; this.s.renderOrder = 5;
    scene.add(this.s);
    this.t = 0;
  }
  flash(p) { this.s.position.copy(p); this.t = 0.06; this.s.visible = true; const k = 0.08 + Math.random() * 0.12; this.s.scale.set(k, k, 1); }
  update(dt) { this.t -= dt; if (this.t <= 0) this.s.visible = false; }
}
