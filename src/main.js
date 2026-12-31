import * as THREE from 'three';
import { Terrain } from './terrain.js';
import { Rocks } from './rocks.js';
import { Sky, SOL_SECONDS } from './sky.js';
import { Rover, ROVER_WHEEL_R } from './rover.js';
import { Heli } from './heli.js';
import { Dust, AirDust, DustDevils, Tracks, Sparks } from './effects.js';
import { Targets } from './targets.js';
import { Sound } from './audio.js';
import { height, regionName, colour, SEITAH } from './world.js';
import { smoothstep, clamp } from './noise.js';
import { mats } from './materials.js';

const $ = (id) => document.getElementById(id);
const touchDev = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
const mobile = /iPhone|iPad|iPod|Android|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Mac/.test(navigator.platform));
if (touchDev) document.body.classList.add('touch');

// ---------- version check (always get the newest build)
fetch('version.txt', { cache: 'no-store' }).then((r) => r.text()).then((v) => {
  v = v.trim();
  const old = localStorage.getItem('mr.ver');
  localStorage.setItem('mr.ver', v);
  if (old && old !== v && !sessionStorage.getItem('mr.reloaded')) {
    sessionStorage.setItem('mr.reloaded', '1');
    if (window.caches) caches.keys().then((ks) => Promise.all(ks.map((k) => caches.delete(k)))).then(() => location.reload());
    else location.reload();
  }
}).catch(() => {});

// ---------- settings
const S = Object.assign({ q: mobile ? 'mid' : 'high', music: true, musicV: 0.55, sfx: true, sfxV: 0.8, speed: 'game', time: '1' }, JSON.parse(localStorage.getItem('mr.settings') || '{}'));
const saveSettings = () => localStorage.setItem('mr.settings', JSON.stringify(S));

// ---------- renderer
const canvas = $('c');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: S.q !== 'low', powerPreference: 'high-performance', preserveDrawingBuffer: false });
} catch (e) {
  $('loadtxt').textContent = '無法啟動 3D 繪圖（WebGL）。請更新瀏覽器或改用其他瀏覽器。';
  throw e;
}
window.APP_READY = true;
const pr = { low: 1, mid: 1.5, high: 2 }[S.q] || 1.5;
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pr));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = S.q !== 'low';
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, 1, 0.05, 60000);

function resize() {
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h; camera.updateProjectionMatrix();
  if (dust) { dust.setScale(h * renderer.getPixelRatio()); airDust.mat.uniforms.uScale.value = h * renderer.getPixelRatio() * 0.8; }
}

const sky = new Sky(scene, S.q !== 'high');
const terrain = new Terrain(scene, renderer);
const rocks = new Rocks(scene, S.q !== 'high');
const targets = new Targets(scene);

const ground = {
  rocks,
  base: (x, z) => height(x, z, 1),
  surface(x, z) { let h = height(x, z, 1); h = rocks.surface(x, z, h); return targets.surface(x, z, h); },
  sand(x, z) { const dx = x - SEITAH.x, dz = z - SEITAH.z; return smoothstep(SEITAH.r * 0.85, SEITAH.r * 0.35, Math.sqrt(dx * dx + dz * dz)); },
  slope(x, z) { const e = 0.4; const a = height(x + e, z, 1) - height(x - e, z, 1), b = height(x, z + e, 1) - height(x, z - e, 1); return Math.atan(Math.hypot(a, b) / (2 * e)); },
  obstacle: (x, z, r) => targets.obstacle(x, z, r),
};

const rover = new Rover(scene, ground);
// image-based lighting for the metal and painted parts (a dusty Mars sky gradient)
const envMats = [];
(function makeEnv() {
  const es = new THREE.Scene();
  const g = new THREE.SphereGeometry(10, 32, 16);
  const col = [];
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) / 10;
    let c;
    if (y > 0) c = new THREE.Color().lerpColors(new THREE.Color(0.85, 0.6, 0.42), new THREE.Color(0.45, 0.28, 0.17), Math.pow(y, 0.6));
    else c = new THREE.Color().lerpColors(new THREE.Color(0.55, 0.36, 0.24), new THREE.Color(0.3, 0.18, 0.11), Math.min(1, -y * 3));
    col.push(c.r, c.g, c.b);
  }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  es.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
  const sun = new THREE.Mesh(new THREE.SphereGeometry(0.6, 8, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(6, 5.6, 5) }));
  sun.position.set(4, 7, -3); es.add(sun);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(es, 0.02).texture;
  const M = mats();
  for (const k in M) { M[k].envMap = env; envMats.push(M[k]); }
})();
const heli = new Heli(scene, ground);
const dust = new Dust(scene, S.q !== 'high');
const airDust = new AirDust(scene, S.q !== 'high');
const devils = new DustDevils(scene);
const tracks = new Tracks(scene, S.q === 'low' ? 800 : 1600);
const sparks = new Sparks(scene);
const sound = new Sound();
resize();
window.addEventListener('resize', resize);

// waypoint beacon
const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 60, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0x7dff8a, transparent: true, opacity: 0.35, depthWrite: false, fog: false }));
beacon.geometry.translate(0, 30, 0); beacon.visible = false; scene.add(beacon);

// ---------- game state
const G = {
  active: 'rover', camMode: 0, solT: 0.42, sol: 1, score: 0, tubes: 0, path: [], waypoint: null,
  scan: null, core: null, started: false, timeScale: +S.time,
};
const MAX_TUBES = 38;
const ROVER_CAMS = ['追蹤鏡頭', 'Mastcam-Z 桅杆相機', '前方避障相機 Hazcam', '電影鏡頭'];
const HELI_CAMS = ['追蹤鏡頭', 'RTE 彩色相機', '導航相機（下視黑白）', '電影鏡頭'];
const cam = { yaw: 0, pitch: 0.28, dist: 10, tYaw: 0, tPitch: 0.28, tDist: 10, lookYaw: 0, lookPitch: -0.05, fov: 45, lastUser: -10, cine: 0 };

function startPositions() {
  rover.place(0, 22, Math.PI); // facing north
  const W = targets.get('wright');
  heli.place(W.x, W.z, 0.6);
}
startPositions();

// ---------- save / load
function save() {
  if (!G.started) return;
  const d = {
    v: 1, rover: [rover.pos.x, rover.pos.z, rover.heading, rover.odo], heli: [heli.pos.x, heli.pos.z, heli.yaw, heli.battery, heli.flights, heli.damaged ? 1 : 0],
    solT: G.solT, sol: G.sol, score: G.score, tubes: G.tubes, path: G.path.slice(-3000),
    t: targets.list.map((t) => [t.id, t.discovered ? 1 : 0, t.scanned ? 1 : 0, t.sampled ? 1 : 0, t.visited ? 1 : 0]), active: G.active, wp: G.waypoint,
  };
  try { localStorage.setItem('mr.save', JSON.stringify(d)); } catch (e) { /* storage full */ }
}
function load() {
  const d = JSON.parse(localStorage.getItem('mr.save') || 'null');
  if (!d) return false;
  rover.place(d.rover[0], d.rover[1], d.rover[2]); rover.odo = d.rover[3] || 0;
  heli.place(d.heli[0], d.heli[1], d.heli[2]); heli.battery = d.heli[3]; heli.flights = d.heli[4]; heli.damaged = !!d.heli[5];
  G.solT = d.solT; G.sol = d.sol; G.score = d.score; G.tubes = d.tubes; G.path = d.path || []; G.waypoint = d.wp || null;
  for (const [id, a, b, c, e] of d.t) { const t = targets.get(id); if (t) { t.discovered = !!a; t.scanned = !!b; t.sampled = !!c; t.visited = !!e; } }
  if (d.active === 'heli') G.active = 'heli';
  return true;
}
setInterval(save, 8000);
window.addEventListener('pagehide', save);

// ---------- UI helpers
function toast(msg, ms) {
  const el = document.createElement('div'); el.className = 'toast'; el.textContent = msg;
  $('toasts').appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; }, ms || 4200);
  setTimeout(() => el.remove(), (ms || 4200) + 700);
  while ($('toasts').children.length > (touchDev ? 2 : 4)) $('toasts').firstChild.remove();
}
function openModal(id) { document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden')); $(id).classList.remove('hidden'); G.modal = id; }
function closeModal() { document.querySelectorAll('.modal').forEach((m) => m.classList.add('hidden')); G.modal = null; }
document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeModal));
document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeModal(); }));

function showCard(t, extra) {
  $('cTitle').textContent = t.name;
  $('cEn').textContent = t.en || '';
  $('cInfo').textContent = t.info;
  const spec = $('cSpec');
  if (t.spec && t.scanned) {
    spec.classList.remove('hidden');
    drawSpectrum(spec, t.spec);
  } else spec.classList.add('hidden');
  let foot = '';
  if (t.kind === 'rock') {
    foot = t.scanned ? '✓ 已完成 SuperCam 光譜分析' : '尚未分析：靠近到 10 m 內按 F（或「雷射」）';
    foot += t.sampled ? '　✓ 已取得岩芯樣本「' + t.sample + '」' : '　尚未取樣：貼近並停車後按 G（或「取樣」）';
  }
  if (extra) foot = extra + (foot ? '　' + foot : '');
  $('cFoot').textContent = foot;
  openModal('card');
}

function drawSpectrum(cv, spec) {
  const g = cv.getContext('2d'), W = cv.width, H = cv.height;
  g.clearRect(0, 0, W, H);
  g.fillStyle = 'rgba(255,255,255,0.04)'; g.fillRect(0, 0, W, H);
  // LIBS-like emission spectrum (illustrative): peaks for major elements
  const lines = { SiO2: [[288, 1], [251, 0.6]], FeO: [[259, 0.7], [273, 0.5], [404, 0.4], [438, 0.35]], MgO: [[280, 0.9], [285, 0.8], [518, 0.3]], CaO: [[393, 0.9], [397, 0.8], [422, 0.5]], Al2O3: [[309, 0.6], [394, 0.5], [396, 0.6]], Na2O: [[589, 1], [590, 0.9]], TiO2: [[334, 0.5], [336, 0.6]], SO3: [[545, 0.3], [921, 0.4]], P2O5: [[253, 0.3], [255, 0.4]], K2O: [[766, 0.7], [770, 0.6]] };
  const lo = 240, hi = 860;
  const X = (nm) => 40 + ((nm - lo) / (hi - lo)) * (W - 60);
  g.strokeStyle = 'rgba(255,210,170,0.35)'; g.lineWidth = 1;
  g.beginPath(); g.moveTo(40, H - 28); g.lineTo(W - 20, H - 28); g.stroke();
  g.fillStyle = '#d8b896'; g.font = '12px sans-serif';
  for (let nm = 300; nm <= 800; nm += 100) { g.fillText(nm + ' nm', X(nm) - 16, H - 10); }
  g.fillText('SuperCam 雷射誘導擊穿光譜（示意）', 44, 16);
  const pts = new Float32Array(W);
  for (const k in spec) {
    const amt = spec[k] / 50;
    for (const [nm, a] of (lines[k] || [])) {
      const cx = X(nm);
      for (let x = Math.max(0, Math.floor(cx - 20)); x < Math.min(W, cx + 20); x++) pts[x] += a * amt * Math.exp(-Math.pow((x - cx) / 2.2, 2));
    }
  }
  g.strokeStyle = '#ffb36b'; g.lineWidth = 1.5; g.beginPath();
  for (let x = 40; x < W - 20; x++) { const y = H - 30 - Math.min(1.2, pts[x] + Math.random() * 0.01) * (H - 70); x === 40 ? g.moveTo(x, y) : g.lineTo(x, y); }
  g.stroke();
  // composition bars
  let bx = W - 175, by = 24;
  g.fillStyle = 'rgba(20,10,6,0.6)'; g.fillRect(bx - 8, by - 14, 170, 18 * Object.keys(spec).length + 10);
  for (const k in spec) {
    g.fillStyle = '#ecd8c4'; g.fillText(k, bx, by + 3);
    g.fillStyle = '#c2672f'; g.fillRect(bx + 48, by - 6, spec[k] * 1.6, 9);
    g.fillStyle = '#ecd8c4'; g.fillText(spec[k] + '%', bx + 52 + spec[k] * 1.6, by + 3);
    by += 18;
  }
}

// ---------- minimap relief (computed once)
const MAP = { x0: -1300, z0: -1050, size: 2400, px: 300 };
const relief = document.createElement('canvas'); relief.width = relief.height = MAP.px;
(function buildRelief() {
  const g = relief.getContext('2d'), img = g.createImageData(MAP.px, MAP.px);
  const step = MAP.size / MAP.px, c = [0, 0, 0];
  const hs = new Float32Array((MAP.px + 1) * (MAP.px + 1));
  for (let j = 0; j <= MAP.px; j++) for (let i = 0; i <= MAP.px; i++) hs[j * (MAP.px + 1) + i] = height(MAP.x0 + i * step, MAP.z0 + j * step, step);
  for (let j = 0; j < MAP.px; j++) for (let i = 0; i < MAP.px; i++) {
    const h = hs[j * (MAP.px + 1) + i], hx = hs[j * (MAP.px + 1) + i + 1] - h, hz = hs[(j + 1) * (MAP.px + 1) + i] - h;
    const shade = clamp(0.8 - (hx + hz) * 0.18, 0.35, 1.3);
    colour(MAP.x0 + i * step, MAP.z0 + j * step, h, Math.min(1, Math.hypot(hx, hz) / step), c);
    const k = (j * MAP.px + i) * 4;
    img.data[k] = c[0] * 255 * shade; img.data[k + 1] = c[1] * 255 * shade; img.data[k + 2] = c[2] * 255 * shade; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
})();
const toMap = (x, z, W) => [((x - MAP.x0) / MAP.size) * W, ((z - MAP.z0) / MAP.size) * W];

function drawMini() {
  const cv = $('mini'), g = cv.getContext('2d'), W = cv.width;
  const f = G.active === 'rover' ? rover.pos : heli.pos;
  const span = 700; // metres across
  const sc = W / span;
  g.save();
  g.fillStyle = '#2a170d'; g.fillRect(0, 0, W, W);
  const [rx, rz] = toMap(f.x, f.z, MAP.px);
  const srcSpan = (span / MAP.size) * MAP.px;
  g.imageSmoothingEnabled = true;
  g.drawImage(relief, rx - srcSpan / 2, rz - srcSpan / 2, srcSpan, srcSpan, 0, 0, W, W);
  const P = (x, z) => [W / 2 + (x - f.x) * sc, W / 2 + (z - f.z) * sc];
  // path
  g.strokeStyle = 'rgba(255,255,255,0.8)'; g.lineWidth = 2; g.beginPath();
  G.path.forEach((p, i) => { const [x, y] = P(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); });
  g.stroke();
  drawMarkers(g, P, W, false);
  g.restore();
}

function drawMarkers(g, P, W, labels) {
  for (const t of targets.list) {
    if (!t.discovered) continue;
    const [x, y] = P(t.x, t.z);
    if (x < -10 || y < -10 || x > W + 10 || y > W + 10) continue;
    g.fillStyle = t.kind === 'rock' ? (t.sampled ? '#8fe08a' : '#ffe066') : (t.visited ? '#8fe08a' : '#ff9a4a');
    g.strokeStyle = '#1a0d06'; g.lineWidth = 2;
    g.beginPath(); t.kind === 'rock' ? g.arc(x, y, labels ? 6 : 5, 0, 6.3) : g.rect(x - 5, y - 5, 10, 10); g.fill(); g.stroke();
    if (labels) { g.fillStyle = '#fff3e4'; g.font = '13px sans-serif'; g.fillText(t.name, x + 9, y + 4); }
  }
  if (G.waypoint) { const [x, y] = P(G.waypoint[0], G.waypoint[1]); g.strokeStyle = '#7dff8a'; g.lineWidth = 2.5; g.beginPath(); g.arc(x, y, 8, 0, 6.3); g.stroke(); g.beginPath(); g.moveTo(x - 12, y); g.lineTo(x + 12, y); g.moveTo(x, y - 12); g.lineTo(x, y + 12); g.stroke(); }
  const veh = (p, yaw, col, s) => {
    const [x, y] = P(p.x, p.z);
    g.save(); g.translate(x, y); g.rotate(-yaw + Math.PI);
    g.fillStyle = col; g.strokeStyle = '#000'; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(0, -s); g.lineTo(s * 0.7, s * 0.8); g.lineTo(-s * 0.7, s * 0.8); g.closePath(); g.fill(); g.stroke();
    g.restore();
  };
  veh(rover.pos, rover.heading, '#ffffff', labels ? 9 : 8);
  veh(heli.pos, heli.yaw, '#6fd3ff', labels ? 7 : 6);
}

function drawBig() {
  const cv = $('bigmap'), g = cv.getContext('2d'), W = cv.width;
  g.drawImage(relief, 0, 0, W, W);
  const P = (x, z) => toMap(x, z, W);
  g.strokeStyle = 'rgba(255,255,255,0.85)'; g.lineWidth = 2; g.beginPath();
  G.path.forEach((p, i) => { const [x, y] = P(p[0], p[1]); i ? g.lineTo(x, y) : g.moveTo(x, y); });
  g.stroke();
  // scale bar
  g.fillStyle = '#fff'; g.fillRect(20, W - 26, (200 / MAP.size) * W, 4); g.font = '12px sans-serif'; g.fillText('200 m', 20, W - 32);
  g.fillText('N ↑', W - 40, 24);
  drawMarkers(g, P, W, true);
  const list = $('maplist');
  const found = targets.list.filter((t) => t.discovered);
  list.innerHTML = '<b>已發現 ' + found.length + ' / ' + targets.list.length + '</b>';
  for (const t of found) {
    const d = document.createElement('div'); d.className = 'it' + ((t.kind === 'rock' ? t.sampled : t.visited) ? ' done' : '');
    const dist = Math.round(Math.hypot(t.x - rover.pos.x, t.z - rover.pos.z));
    d.textContent = (t.kind === 'rock' ? '● ' : '■ ') + t.name + '　' + dist + ' m';
    d.addEventListener('click', () => showCard(t));
    list.appendChild(d);
  }
}
$('bigmap').addEventListener('click', (e) => {
  const r = e.target.getBoundingClientRect();
  const x = MAP.x0 + ((e.clientX - r.left) / r.width) * MAP.size, z = MAP.z0 + ((e.clientY - r.top) / r.height) * MAP.size;
  if (G.waypoint && Math.hypot(G.waypoint[0] - x, G.waypoint[1] - z) < 30) G.waypoint = null;
  else G.waypoint = [x, z];
  drawBig();
});

// ---------- input
const keys = {};
const joy = { x: 0, y: 0, id: null };
const btn = { up: false, down: false };
window.addEventListener('keydown', (e) => {
  if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
  const k = e.key.toLowerCase();
  if (k === 'tab') { e.preventDefault(); switchVehicle(); return; }
  if (k === ' ' || k.startsWith('arrow')) e.preventDefault();
  if (keys[k]) return;
  keys[k] = true;
  if (!G.started) return;
  if (k === 'escape') { G.modal ? closeModal() : openModal('menu'); }
  if (G.modal && k !== 'm') return;
  if (k === 'h') switchVehicle();
  if (k === 'c') nextCam();
  if (k === 'f') startScan();
  if (k === 'g') startCore();
  if (k === 'm') { if (G.modal === 'map') closeModal(); else { openModal('map'); drawBig(); } }
  if (k === 'p') photo();
  if (k === 'i') openInfo();
});
window.addEventListener('keyup', (e) => { keys[e.key.toLowerCase()] = false; });
window.addEventListener('blur', () => { for (const k in keys) keys[k] = false; });

// pointer orbit / look
const ptrs = new Map();
let pinch0 = 0;
canvas.addEventListener('pointerdown', (e) => {
  canvas.setPointerCapture(e.pointerId);
  ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; pinch0 = Math.hypot(a.x - b.x, a.y - b.y); }
  firstGesture();
});
canvas.addEventListener('pointermove', (e) => {
  const p = ptrs.get(e.pointerId); if (!p) return;
  const dx = e.clientX - p.x, dy = e.clientY - p.y;
  p.x = e.clientX; p.y = e.clientY;
  if (ptrs.size === 2) {
    const [a, b] = [...ptrs.values()]; const d = Math.hypot(a.x - b.x, a.y - b.y);
    if (pinch0) zoom((pinch0 - d) * 0.01);
    pinch0 = d; return;
  }
  look(dx, dy);
});
const endPtr = (e) => { ptrs.delete(e.pointerId); if (ptrs.size < 2) pinch0 = 0; };
canvas.addEventListener('pointerup', endPtr); canvas.addEventListener('pointercancel', endPtr);
canvas.addEventListener('wheel', (e) => { e.preventDefault(); zoom(e.deltaY * 0.0015); }, { passive: false });

function look(dx, dy) {
  cam.lastUser = performance.now() / 1000;
  const fp = firstPerson();
  const k = fp ? 0.0035 * (cam.fov / 50) : 0.005;
  if (fp) { cam.lookYaw -= dx * k; cam.lookPitch = clamp(cam.lookPitch - dy * k, -1.3, 0.9); }
  else { cam.tYaw -= dx * k; cam.tPitch = clamp(cam.tPitch + dy * k, -0.15, 1.45); }
}
function zoom(d) {
  if (firstPerson()) { if (G.active === 'rover' && G.camMode === 1) cam.fov = clamp(cam.fov * (1 + d * 2), 6, 48); }
  else cam.tDist = clamp(cam.tDist * (1 + d * 2), G.active === 'heli' ? 1.5 : 4, 80);
}
function firstPerson() { return G.camMode === 1 || G.camMode === 2; }

// joystick
const joyEl = $('joy'), knob = $('knob');
joyEl.addEventListener('touchstart', (e) => { e.preventDefault(); const t = e.changedTouches[0]; joy.id = t.identifier; joyMove(t); firstGesture(); }, { passive: false });
joyEl.addEventListener('touchmove', (e) => { e.preventDefault(); for (const t of e.changedTouches) if (t.identifier === joy.id) joyMove(t); }, { passive: false });
const joyEnd = (e) => { for (const t of e.changedTouches) if (t.identifier === joy.id) { joy.id = null; joy.x = joy.y = 0; knob.style.transform = ''; } };
joyEl.addEventListener('touchend', joyEnd); joyEl.addEventListener('touchcancel', joyEnd);
function joyMove(t) {
  const r = joyEl.getBoundingClientRect();
  let x = (t.clientX - (r.left + r.width / 2)) / (r.width / 2), y = (t.clientY - (r.top + r.height / 2)) / (r.height / 2);
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  joy.x = x; joy.y = y;
  knob.style.transform = 'translate(' + x * 40 + 'px,' + y * 40 + 'px)';
}
function hold(el, key) {
  const on = (e) => { e.preventDefault(); btn[key] = true; firstGesture(); };
  const off = (e) => { e.preventDefault(); btn[key] = false; };
  el.addEventListener('touchstart', on, { passive: false }); el.addEventListener('touchend', off); el.addEventListener('touchcancel', off);
  el.addEventListener('mousedown', on); el.addEventListener('mouseup', off); el.addEventListener('mouseleave', off);
}
hold($('bUp'), 'up'); hold($('bDown'), 'down');
const tap = (el, fn) => {
  el.addEventListener('touchend', (e) => { e.preventDefault(); firstGesture(); fn(); });
  el.addEventListener('click', (e) => { if (!e.sourceCapabilities || !e.sourceCapabilities.firesTouchEvents) fn(); });
};
tap($('bScan'), () => startScan()); tap($('bCore'), () => startCore()); tap($('bInfo'), () => openInfo());
tap($('bSwitch'), () => switchVehicle()); tap($('bCam'), () => nextCam());
tap($('bMap'), () => { openModal('map'); drawBig(); }); tap($('bPhoto'), () => photo()); tap($('bMenu'), () => openModal('menu'));
$('mini').addEventListener('click', () => { openModal('map'); drawBig(); });
$('prompt').addEventListener('click', () => { if (G.promptAction) G.promptAction(); });

function firstGesture() { if (G.started) sound.start(); }

// ---------- settings UI
function applySettingsUI() {
  $('sMusic').checked = S.music; $('sMusicV').value = S.musicV; $('sSfx').checked = S.sfx; $('sSfxV').value = S.sfxV;
  $('sQ').value = S.q; $('sSpeed').value = S.speed; $('sTime').value = S.time;
  rover.realSpeed = S.speed === 'real'; G.timeScale = +S.time;
}
applySettingsUI();
$('sMusic').addEventListener('change', (e) => { S.music = e.target.checked; sound.setMusic(S.music); saveSettings(); });
$('sMusicV').addEventListener('input', (e) => { S.musicV = +e.target.value; sound.setMusic(S.music, S.musicV); saveSettings(); });
$('sSfx').addEventListener('change', (e) => { S.sfx = e.target.checked; sound.setSfx(S.sfx); saveSettings(); });
$('sSfxV').addEventListener('input', (e) => { S.sfxV = +e.target.value; sound.setSfx(S.sfx, S.sfxV); saveSettings(); });
$('sQ').addEventListener('change', (e) => { S.q = e.target.value; saveSettings(); save(); toast('畫質設定會在重新載入後套用'); setTimeout(() => location.reload(), 600); });
$('sSpeed').addEventListener('change', (e) => { S.speed = e.target.value; rover.realSpeed = S.speed === 'real'; saveSettings(); toast(rover.realSpeed ? '真實速度：毅力號最快每秒 4.2 公分，每小時約 152 公尺' : '遊戲速度：每秒 1.5 公尺'); });
$('sTime').addEventListener('change', (e) => { S.time = e.target.value; G.timeScale = +S.time; saveSettings(); });
document.querySelectorAll('[data-t]').forEach((b) => b.addEventListener('click', () => { G.solT = +b.dataset.t; }));
$('bRedeploy').addEventListener('click', () => {
  const ch = Math.cos(rover.heading), sh = Math.sin(rover.heading);
  heli.place(rover.pos.x + ch * 4 - sh * 2, rover.pos.z - sh * 4 - ch * 2, rover.heading); heli.battery = 1;
  closeModal(); toast('機智號已重新部署在毅力號旁邊');
});
$('bHelp').addEventListener('click', () => openModal('help'));
$('bAbout').addEventListener('click', () => openModal('about'));
$('bReset').addEventListener('click', () => { if (confirm('確定要清除進度，重新開始任務嗎？')) { localStorage.removeItem('mr.save'); location.reload(); } });

// ---------- vehicles / cameras
function switchVehicle() {
  if (G.scan || G.core) return;
  G.active = G.active === 'rover' ? 'heli' : 'rover';
  G.camMode = 0; cam.tDist = G.active === 'heli' ? 6 : 10; cam.tPitch = 0.3;
  $('bSwitch').textContent = G.active === 'rover' ? '🚁' : '🚙';
  toast(G.active === 'heli' ? '切換到機智號直升機。按住空白鍵（或「上升」）起飛' : '切換到毅力號探測車');
  sound.chime('ui');
}
function nextCam() {
  G.camMode = (G.camMode + 1) % 4;
  cam.fov = 45; cam.lookYaw = 0; cam.lookPitch = G.active === 'heli' && G.camMode === 1 ? -0.35 : -0.08;
  showCamLabel();
}
function showCamLabel() {
  $('camlabel').textContent = (G.active === 'rover' ? ROVER_CAMS : HELI_CAMS)[G.camMode];
  canvas.style.filter = G.active === 'heli' && G.camMode === 2 ? 'grayscale(1) contrast(1.15)' : '';
  $('reticle').style.display = G.active === 'rover' && G.camMode === 1 ? 'block' : 'none';
}

function photo() {
  renderer.render(scene, camera);
  canvas.toBlob((b) => {
    if (!b) return;
    const a = document.createElement('a');
    const d = new Date();
    a.download = 'mars-sol' + G.sol + '-' + d.getHours() + d.getMinutes() + d.getSeconds() + '.png';
    a.href = URL.createObjectURL(b); a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  });
  const fl = $('flash') || (() => { const f = document.createElement('div'); f.id = 'flash'; document.body.appendChild(f); return f; })();
  fl.style.transition = 'none'; fl.style.opacity = '0.7';
  requestAnimationFrame(() => { fl.style.transition = 'opacity .4s'; fl.style.opacity = '0'; });
  toast('已拍照存檔');
}

// ---------- science
function nearestTarget(maxD, kind, from) {
  let best = null, bd = maxD;
  const f = from || rover.pos;
  for (const t of targets.list) {
    if (kind && t.kind !== kind) continue;
    const d = Math.hypot(t.x - f.x, t.z - f.z);
    if (d < bd) { bd = d; best = t; }
  }
  return best ? { t: best, d: bd } : null;
}
function inFront(x, z, cone) {
  const a = Math.atan2(x - rover.pos.x, z - rover.pos.z);
  let d = a - rover.heading; d = Math.atan2(Math.sin(d), Math.cos(d));
  return Math.abs(d) < cone;
}
const genericNames = ['Bellegarde', 'Quartier', 'Issole', 'Coulettes', 'Robine', 'Malay', 'Hahonih', 'Atsah', 'Swift Run', 'Skyland', 'Berea', 'Amalik', 'Lefroy Bay', 'Pilot Mountain', 'Pelican Point', 'Mageik', 'Shuyak', 'Kukaklek', 'Silver Mountain', 'Bunsen Peak'];
function startScan() {
  if (!G.started || G.scan || G.core) return;
  if (G.active !== 'rover') { toast('雷射光譜儀 SuperCam 裝在毅力號的桅杆上，請先切換到毅力號'); return; }
  let tgt = null, point = null;
  const n = nearestTarget(11, 'rock');
  if (n && inFront(n.t.x, n.t.z, 1.2)) { tgt = n.t; point = new THREE.Vector3(n.t.x, n.t.top - 0.1, n.t.z); }
  else {
    const list = rocks.near(rover.pos.x, rover.pos.z, 9, []);
    let best = null, bd = 1e9;
    for (const r of list) {
      if (r.r < 0.12) continue;
      const d = Math.hypot(r.x - rover.pos.x, r.z - rover.pos.z);
      if (d > 2.2 && d < bd && inFront(r.x, r.z, 1.0)) { bd = d; best = r; }
    }
    if (!best) { toast('前方 10 m 內沒有適合分析的岩石'); sound.chime('warn'); return; }
    if (best.scanned) { toast('這塊岩石已經分析過了'); return; }
    point = new THREE.Vector3(best.x, best.y + best.r * best.sy * 0.7, best.z);
    best.scanned = true;
    const name = genericNames[Math.floor((Math.abs(best.x * 7 + best.z * 13)) % genericNames.length)];
    const type = ground.sand(best.x, best.z) > 0.3 ? 'ol' : best.type === 2 ? 'sed' : 'bas';
    const specs = {
      bas: { name: '玄武岩', spec: { SiO2: 47, FeO: 18, MgO: 8, CaO: 8, Al2O3: 10, Na2O: 3 }, info: '暗色、細粒的火成岩，由熔岩冷卻形成，是火星表面最常見的岩石。' },
      ol: { name: '橄欖石岩', spec: { SiO2: 41, FeO: 21, MgO: 22, CaO: 4, Al2O3: 5, Na2O: 1 }, info: '富含綠色橄欖石的岩石。橄欖石遇水會變質，留存下來代表這裡後來沒有長期浸水。' },
      sed: { name: '沉積岩', spec: { SiO2: 40, FeO: 15, MgO: 10, CaO: 6, Al2O3: 8, SO3: 11 }, info: '一層層的細粒沉積岩，含硫酸鹽，可能是古代湖水蒸發後留下的。' },
    }[type];
    tgt = { generic: true, kind: 'rock', name: name + '（' + specs.name + '）', en: 'unnamed target', info: specs.info, spec: specs.spec, scanned: false };
  }
  G.scan = { t: 0, target: tgt, point, shots: 0 };
  toast('SuperCam 雷射開始分析：' + tgt.name.split('（')[0]);
}
function startCore() {
  if (!G.started || G.scan || G.core) return;
  if (G.active !== 'rover') { toast('鑽取岩芯要用毅力號的機械手臂，請先切換到毅力號'); return; }
  if (G.tubes >= MAX_TUBES) { toast('樣本管已經用完了'); return; }
  const n = nearestTarget(3.6, 'rock');
  if (!n || !inFront(n.t.x, n.t.z, 0.75)) { toast('要取樣請把車頭對準目標岩石，開到 3 公尺內（遊戲中只有命名岩石可以取樣）'); sound.chime('warn'); return; }
  if (Math.abs(rover.v) > 0.02) { toast('取樣前要先停車'); return; }
  if (n.t.sampled) { toast('這塊岩石已經取過樣本了'); return; }
  G.core = { t: 0, target: n.t, phase: 'deploy' };
  const tp = new THREE.Vector3(n.t.x, n.t.top, n.t.z);
  rover.worldToBody(tp, rover.armTarget);
  rover.armWant = true;
  toast('機械手臂展開，準備鑽取岩芯');
}
function openInfo() {
  const n = nearestTarget(G.active === 'heli' ? 40 : 30, null, G.active === 'heli' ? heli.pos : rover.pos);
  if (n) { n.t.discovered = true; showCard(n.t); } else { openModal('map'); drawBig(); }
}

function updateScience(dt) {
  if (G.scan) {
    const s = G.scan;
    s.t += dt;
    const eye = new THREE.Vector3(); rover.eye.getWorldPosition(eye);
    // aim the mast at the target (rover frame yaw/pitch)
    const d = s.point.clone().sub(eye);
    let yaw = Math.atan2(d.x, d.z) - rover.heading; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
    const pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
    rover.aimMast(yaw, pitch, dt);
    if (s.t > 1.0 && s.t < 3.6) {
      s.next = (s.next || 0) - dt;
      if (s.next <= 0) { s.next = 0.1; sparks.flash(s.point.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.04, 0, (Math.random() - 0.5) * 0.04))); sound.laserClick(); }
    }
    setProgress(Math.min(1, s.t / 4), 'SuperCam 雷射分析中…');
    if (s.t > 4) {
      setProgress(0);
      const t = s.target;
      G.scan = null;
      if (!t.scanned) { t.scanned = true; G.score += t.generic ? 5 : 30; }
      sound.chime('scan');
      showCard(t, '分析完成！');
    }
  }
  if (G.core) {
    const c = G.core; c.t += dt;
    if (c.phase === 'deploy' && rover.armT > 0.99) { c.phase = 'drill'; c.t = 0; rover.drilling = true; sound.drill(true); }
    if (c.phase === 'drill') {
      setProgress(Math.min(1, c.t / 6), c.t < 2.5 ? '研磨岩石表面…' : '鑽取岩芯中…');
      if (Math.random() < dt * 20) {
        const tip = new THREE.Vector3(); rover.arm.bit.getWorldPosition(tip);
        dust.emit(tip.x, tip.y - 0.05, tip.z, (Math.random() - 0.5) * 0.4, 0.2 + Math.random() * 0.3, (Math.random() - 0.5) * 0.4, 0.12, 1.5, 0.6, 1.2);
      }
      if (c.t > 6) { c.phase = 'stow'; rover.drilling = false; sound.drill(false); rover.armWant = false; setProgress(0); }
    }
    if (c.phase === 'stow' && rover.armT < 0.01) {
      const t = c.target; G.core = null;
      t.sampled = true; G.tubes++; G.score += 60;
      sound.chime('sample');
      toast('取得樣本「' + t.sample + '」！樣本管 ' + G.tubes + ' / ' + MAX_TUBES, 6000);
      showCard(t, '岩芯已密封保存。');
    }
  } else if (!G.scan) {
    rover.armWant = false;
  }
}
function setProgress(v, txt) {
  const p = $('progress');
  if (v <= 0) { p.style.display = 'none'; return; }
  p.style.display = 'block'; $('progbar').style.width = (v * 100) + '%'; $('progtxt').textContent = txt;
}

function updateDiscovery() {
  for (const t of targets.list) {
    const dr = Math.hypot(t.x - rover.pos.x, t.z - rover.pos.z);
    const dh = Math.hypot(t.x - heli.pos.x, t.z - heli.pos.z);
    const heliR = heli.landed ? 20 : Math.max(30, heli.agl * 3);
    if (!t.discovered && (dr < 55 || dh < heliR)) {
      t.discovered = true; G.score += 10;
      toast('發現新地點：' + t.name + (dh < heliR && dr >= 55 ? '（機智號空中偵察）' : ''), 5000);
      sound.chime('discover');
    }
    if (t.discovered && !t.visited && t.kind === 'landmark' && (dr < 22 || (dh < 30 && !heli.landed && heli.agl < 40))) {
      t.visited = true; G.score += 20;
      toast('抵達「' + t.name + '」，點下方提示查看資料', 5000);
    }
  }
}

// ---------- camera
const tmpV = new THREE.Vector3(), tmpV2 = new THREE.Vector3();
function updateCamera(dt, now) {
  const isR = G.active === 'rover';
  const veh = isR ? rover : heli;
  const focus = tmpV.copy(isR ? rover.root.position : heli.pos);
  focus.y = isR ? rover.bodyY + 1.2 : heli.pos.y + 0.3;
  camera.fov += ((firstPerson() ? cam.fov : 60) - camera.fov) * Math.min(1, dt * 6);
  if (G.camMode === 0 || G.camMode === 3) {
    const heading = isR ? rover.heading : heli.yaw;
    const idle = now - cam.lastUser > 2.5;
    if (G.camMode === 3) { cam.cine += dt * 0.08; cam.tYaw = heading + Math.PI + Math.sin(cam.cine) * 1.6; cam.tPitch = 0.15 + Math.sin(cam.cine * 0.7) * 0.12; cam.tDist = (isR ? 9 : 5) + Math.sin(cam.cine * 0.5) * 3; }
    else if (idle && (isR ? Math.abs(rover.v) > 0.05 || Math.abs(rover.omega) > 0.02 : Math.hypot(heli.vel.x, heli.vel.z) > 0.8)) {
      let d = heading + Math.PI - cam.tYaw; d = Math.atan2(Math.sin(d), Math.cos(d));
      cam.tYaw += d * Math.min(1, dt * 0.8);
    }
    let dy = cam.tYaw - cam.yaw; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
    cam.yaw += dy * Math.min(1, dt * 6);
    cam.pitch += (cam.tPitch - cam.pitch) * Math.min(1, dt * 6);
    cam.dist += (cam.tDist - cam.dist) * Math.min(1, dt * 5);
    const cp = Math.cos(cam.pitch);
    camera.position.set(focus.x + Math.sin(cam.yaw) * cp * cam.dist, focus.y + Math.sin(cam.pitch) * cam.dist, focus.z + Math.cos(cam.yaw) * cp * cam.dist);
    const gy = height(camera.position.x, camera.position.z, 1) + 0.35;
    if (camera.position.y < gy) camera.position.y = gy;
    camera.lookAt(focus);
    if (isR && !G.scan) rover.aimMast(0, -0.1, dt);
  } else if (isR) {
    if (G.camMode === 1) {
      if (!G.scan) rover.aimMast(cam.lookYaw, cam.lookPitch, dt);
      rover.eye.getWorldPosition(camera.position);
      tmpV2.set(0, 0, 1).applyQuaternion(rover.eye.getWorldQuaternion(new THREE.Quaternion()));
      camera.lookAt(tmpV2.add(camera.position));
    } else {
      rover.aimMast(0, -0.1, dt);
      rover.hazcam.getWorldPosition(camera.position);
      const q = rover.body.getWorldQuaternion(new THREE.Quaternion());
      tmpV2.set(Math.sin(cam.lookYaw), -0.35 + cam.lookPitch, Math.cos(cam.lookYaw)).applyQuaternion(q);
      camera.lookAt(tmpV2.add(camera.position));
      camera.fov = 100;
    }
  } else {
    const eye = G.camMode === 1 ? heli.eyeRTE : heli.eyeNav;
    eye.getWorldPosition(camera.position);
    if (G.camMode === 1) {
      const q = heli.tilt.getWorldQuaternion(new THREE.Quaternion());
      tmpV2.set(Math.sin(cam.lookYaw) * 0.9, -0.42 + cam.lookPitch, Math.cos(cam.lookYaw) * 0.9).applyQuaternion(q);
      camera.up.set(0, 1, 0);
      camera.lookAt(tmpV2.add(camera.position));
    } else {
      camera.fov = 60;
      camera.up.set(Math.sin(heli.yaw), 0, Math.cos(heli.yaw));
      camera.lookAt(camera.position.x, camera.position.y - 10, camera.position.z);
    }
  }
  if (!(G.active === 'heli' && G.camMode === 2)) camera.up.set(0, 1, 0);
  camera.near = firstPerson() ? 0.03 : 0.08;
  camera.updateProjectionMatrix();
}

// ---------- HUD
const fmt = (v, d) => v.toFixed(d === undefined ? 1 : d);
const K = (k, b) => (touchDev ? '點「' + b + '」' : '按 ' + k + '（' + b + '）');
function bar(v, col) { return '<span class="bar"><i style="width:' + Math.round(clamp(v, 0, 1) * 100) + '%;background:' + col + '"></i></span>'; }
function lmst(t) { const h = Math.floor(t * 24), m = Math.floor((t * 24 - h) * 60); return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m; }
function updateHUD() {
  const isR = G.active === 'rover';
  document.body.classList.toggle('veh-rover', isR); document.body.classList.toggle('veh-heli', !isR);
  $('vname').textContent = isR ? '🚙 毅力號 Perseverance' : '🚁 機智號 Ingenuity';
  let h = '';
  if (isR) {
    const sp = Math.abs(rover.v * (1 - rover.slip));
    const md = rover.mode === 'spin' ? '原地轉向' : rover.mode === 'arc' ? (rover.align < 0.99 ? '車輪轉向中' : rover.v >= 0 ? '前進' : '倒車') : '停車';
    h += '<div><span class="k">狀態</span>' + md + '</div>';
    h += '<div><span class="k">速度</span>' + (rover.realSpeed ? fmt(sp * 100, 1) + ' cm/s' : fmt(sp, 2) + ' m/s') + '</div>';
    h += '<div class="opt"><span class="k">里程</span>' + (rover.odo > 1000 ? fmt(rover.odo / 1000, 2) + ' km' : fmt(rover.odo, 0) + ' m') + '</div>';
    h += '<div><span class="k">俯仰/側傾</span>' + fmt(rover.pitch * 57.3, 0) + '° / ' + fmt(rover.roll * 57.3, 0) + '°</div>';
    if (rover.slip > 0.03) h += '<div><span class="k">打滑</span>' + fmt(rover.slip * 100, 0) + '%</div>';
    h += '<div><span class="k">樣本管</span>' + G.tubes + ' / ' + MAX_TUBES + '</div>';
    h += '<div class="opt"><span class="k">電力</span>MMRTG 約 110 W</div>';
  } else {
    const d = Math.hypot(heli.pos.x - rover.pos.x, heli.pos.z - rover.pos.z);
    h += '<div><span class="k">狀態</span>' + (heli.damaged ? '受損' : heli.landed ? (heli.armed ? '旋翼加速' : '已降落') : '飛行中') + '</div>';
    h += '<div><span class="k">高度</span>' + fmt(Math.max(0, heli.agl), 1) + ' m</div>';
    h += '<div><span class="k">水平速度</span>' + fmt(Math.hypot(heli.vel.x, heli.vel.z), 1) + ' m/s</div>';
    h += '<div><span class="k">旋翼</span>' + Math.round(heli.rpm * 2537) + ' rpm</div>';
    h += '<div><span class="k">電量</span>' + Math.round(heli.battery * 100) + '%' + bar(heli.battery, heli.battery < 0.2 ? '#ff7a5a' : '#7fd07a') + '</div>';
    h += '<div><span class="k">訊號</span>' + (d < 600 ? '▮▮▮' : d < 1000 ? '▮▮▯' : '▮▯▯') + ' ' + Math.round(d) + ' m</div>';
    h += '<div class="opt"><span class="k">飛行</span>第 ' + heli.flights + ' 次 ' + (heli.landed ? '' : fmt(heli.flightTime, 0) + ' s') + '</div>';
  }
  $('stats').innerHTML = h;
  $('clock').textContent = 'Sol ' + G.sol + '　' + lmst(G.solT) + ' LMST';
  const f = isR ? rover.pos : heli.pos;
  $('region').textContent = regionName(f.x, f.z) + '　' + (isR ? '' : '');
  const found = targets.list.filter((t) => t.discovered).length;
  $('score').textContent = '科學點數 ' + G.score + '　·　已發現 ' + found + '/' + targets.list.length + '　·　樣本 ' + G.tubes;
  // warnings
  const w = isR ? rover.warn : heli.warn;
  $('warn').textContent = w || '';
  // prompts
  G.promptAction = null;
  let p = '';
  if (!G.scan && !G.core && !G.modal) {
    if (isR) {
      const n = nearestTarget(11, 'rock');
      if (n && inFront(n.t.x, n.t.z, 1.2)) {
        if (n.d < 3.6 && !n.t.sampled && inFront(n.t.x, n.t.z, 0.75)) { p = K('G', '取樣') + '：鑽取「' + n.t.name + '」的岩芯'; G.promptAction = startCore; }
        else if (!n.t.scanned) { p = K('F', '雷射') + '：分析「' + n.t.name + '」'; G.promptAction = startScan; }
        else { p = K('I', '資料') + '：查看「' + n.t.name + '」資料'; G.promptAction = openInfo; }
      }
    }
    if (!p) {
      const n = nearestTarget(isR ? 26 : 35, 'landmark', isR ? rover.pos : heli.pos);
      if (n) { p = K('I', '資料') + '：查看「' + n.t.name + '」'; G.promptAction = () => showCard(n.t); }
    }
    if (!p && !isR && heli.landed && !heli.damaged) p = heli.battery < 0.98 ? '充電中 ' + Math.round(heli.battery * 100) + '%　·　' + (touchDev ? '按住「上升」起飛' : '按住空白鍵起飛') : (touchDev ? '按住「上升」起飛' : '按住空白鍵起飛');
  }
  $('prompt').textContent = p;
  // waypoint
  if (G.waypoint) {
    const dx = G.waypoint[0] - f.x, dz = G.waypoint[1] - f.z, d = Math.hypot(dx, dz);
    let a = Math.atan2(dx, dz) - Math.atan2(camera.position.x - f.x, camera.position.z - f.z) - Math.PI;
    a = Math.atan2(Math.sin(a), Math.cos(a));
    const arrows = ['⬆', '⬈', '➡', '⬊', '⬇', '⬋', '⬅', '⬉'];
    const idx = ((Math.round(-a / (Math.PI / 4)) % 8) + 8) % 8;
    $('waypt').textContent = '導航標記 ' + arrows[idx] + ' ' + Math.round(d) + ' m';
    if (d < 6) { G.waypoint = null; toast('已抵達導航標記'); }
  } else $('waypt').textContent = '';
}

// ---------- main loop
let last = performance.now() / 1000, hudT = 0, miniT = 0, pathT = 0;
const wind = new THREE.Vector3();
const focusV = new THREE.Vector3();
function frame() {
  requestAnimationFrame(frame);
  const now = performance.now() / 1000;
  let dt = Math.min(0.05, now - last); last = now;
  if (document.hidden) return;
  if (G.started && !G.modal) step(dt, now);
  else if (G.started) { updateCamera(dt, now); }
  const isR = G.active === 'rover';
  focusV.copy(isR ? rover.pos : heli.pos);
  const env = sky.update(G.solT, focusV, camera, renderer);
  G.day = env.day;
  for (const m of envMats) m.envMapIntensity = 0.08 + env.day * 0.75;
  terrain.update(camera.position, camera.position.y - height(camera.position.x, camera.position.z, 8), G.started ? 4 : 30);
  rocks.update(focusV);
  renderer.render(scene, camera);
}

function step(dt, now) {
  G.solT += dt * G.timeScale / 2400; // 1 sol = 40 real minutes
  if (G.solT >= 1) { G.solT -= 1; G.sol++; toast('新的一個火星日開始了：Sol ' + G.sol); }
  const isR = G.active === 'rover';
  // inputs
  const kf = (keys.w || keys.arrowup ? 1 : 0) - (keys.s || keys.arrowdown ? 1 : 0);
  const ks = (keys.a || keys.arrowleft ? 1 : 0) - (keys.d || keys.arrowright ? 1 : 0);
  let fwd = kf - joy.y * 1.05, side = ks - joy.x * 1.05;
  fwd = clamp(fwd, -1, 1); side = clamp(side, -1, 1);
  if (Math.abs(fwd) < 0.12) fwd = 0; if (Math.abs(side) < 0.12) side = 0;
  const busy = !!(G.scan || G.core);
  rover.update(dt, isR ? fwd : 0, isR ? side : 0, busy);
  // heli
  let hx = 0, hz = 0, up = 0, yawIn = 0;
  if (!isR) {
    up = (keys[' '] || btn.up ? 1 : 0) - (keys.shift || keys.control || btn.down ? 1 : 0);
    yawIn = (keys.q ? 1 : 0) - (keys.e ? 1 : 0);
    // camera-relative
    const cy = Math.atan2(camera.position.x - heli.pos.x, camera.position.z - heli.pos.z) + Math.PI;
    const camYaw = firstPerson() ? heli.yaw : cy;
    hx = Math.sin(camYaw) * fwd + Math.cos(camYaw) * side;
    hz = Math.cos(camYaw) * fwd - Math.sin(camYaw) * side;
  }
  const rd = Math.hypot(heli.pos.x - rover.pos.x, heli.pos.z - rover.pos.z);
  heli.update(dt, hx, hz, up, yawIn, rd, G.day || 0);
  if (heli.event === 'takeoff') { toast('機智號起飛！這是第 ' + heli.flights + ' 次飛行'); }
  if (heli.event === 'land') { toast('平穩降落。這次飛行 ' + heli.flightTime.toFixed(0) + ' 秒，最高 ' + heli.maxAlt.toFixed(1) + ' m'); sound.chime('land'); }
  if (heli.event === 'hard') { toast('降落有點重，機身晃了一下'); sound.thump(); }
  if (heli.event === 'crash') { toast('降落太快或地面太斜，旋翼葉片撞到地面受損！（真實的機智號在第 72 次飛行後也因葉片受損結束任務）', 9000); sound.thump(); sound.chime('warn'); }
  wind.copy(heli.wind);

  // dust from wheels
  if (Math.abs(rover.v) > 0.03 || rover.mode === 'spin' && Math.abs(rover.omega) > 0.01) {
    const sand = ground.sand(rover.pos.x, rover.pos.z);
    const rate = (Math.abs(rover.v) * 6 + Math.abs(rover.omega) * 6) * (0.6 + sand * 1.5 + rover.slip * 3);
    rover.contacts.forEach((c, i) => {
      if (Math.random() < rate * dt) dust.emit(c.x + (Math.random() - 0.5) * 0.3, c.y + 0.05, c.z + (Math.random() - 0.5) * 0.3, (Math.random() - 0.5) * 0.3, 0.15 + Math.random() * 0.25, (Math.random() - 0.5) * 0.3, 0.25 + Math.random() * 0.2, 2 + Math.random() * 2, 0.35, 1);
    });
    // tracks from the middle wheels
    const side = new THREE.Vector3(Math.cos(rover.heading), 0, -Math.sin(rover.heading));
    tracks.add(0, rover.contacts[1], side, 0.4, (x, z) => height(x, z, 1));
    tracks.add(1, rover.contacts[4], side, 0.4, (x, z) => height(x, z, 1));
  }
  // rotor downwash dust
  if (heli.rpm > 0.6 && heli.agl < 5) {
    const k = (5 - heli.agl) / 5 * heli.rpm;
    for (let i = 0; i < 3; i++) if (Math.random() < k) {
      const a = Math.random() * 6.283, r = 0.4 + Math.random() * 1.2;
      const x = heli.pos.x + Math.cos(a) * r, z = heli.pos.z + Math.sin(a) * r;
      dust.emit(x, height(x, z, 1) + 0.05, z, Math.cos(a) * (1.5 + Math.random() * 2), 0.1 + Math.random() * 0.4, Math.sin(a) * (1.5 + Math.random() * 2), 0.35, 1.5 + Math.random(), 0.3, 1.05);
    }
  }
  dust.update(dt, wind);
  sparks.update(dt);
  updateScience(dt);
  updateDiscovery();
  updateCamera(dt, now);
  airDust.update(dt, camera.position, wind, height(camera.position.x, camera.position.z, 4));
  devils.update(dt, now, isR ? rover.pos : heli.pos, (x, z) => height(x, z, 8), G.day || 0);
  if (G.waypoint) { beacon.visible = true; beacon.position.set(G.waypoint[0], height(G.waypoint[0], G.waypoint[1], 2), G.waypoint[1]); } else beacon.visible = false;

  // path breadcrumb
  pathT += dt;
  if (pathT > 0.5) {
    pathT = 0;
    const lp = G.path[G.path.length - 1];
    if (!lp || Math.hypot(lp[0] - rover.pos.x, lp[1] - rover.pos.z) > 2) G.path.push([Math.round(rover.pos.x * 10) / 10, Math.round(rover.pos.z * 10) / 10]);
    if (G.path.length > 5000) G.path.splice(0, 1000);
  }
  // mission boundary
  const R0 = Math.hypot(rover.pos.x, rover.pos.z);
  if (R0 > 2600) { rover.warn = '已到任務規劃範圍的邊緣'; }

  // audio
  const cd = camera.position.distanceTo(rover.root.position);
  const hd = camera.position.distanceTo(heli.pos);
  const toH = heli.pos.clone().sub(camera.position); const right = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0);
  sound.update(dt, {
    night: (G.day || 0) < 0.3,
    roverSpeed: Math.abs(rover.v) / (rover.realSpeed ? 0.042 : 1.5),
    steerMotor: Math.min(1, rover.wheels.reduce((a, w) => a + Math.abs(w.target - w.angle), 0)) + (rover.mode === 'spin' && Math.abs(rover.omega) > 0.01 ? 0.5 : 0) + (rover.armWant !== undefined && rover.armT > 0.01 && rover.armT < 0.99 ? 0.6 : 0),
    roverAudible: 1 / (1 + cd / 6), slip: rover.slip,
    heliRpm: heli.rpm, heliGain: 1 / (1 + hd / 4), heliNear: hd < 15 && heli.rpm > 0.3,
    heliPan: clamp(toH.normalize().dot(right), -1, 1) * 0.8,
  });

  hudT += dt; miniT += dt;
  if (hudT > 0.12) { hudT = 0; updateHUD(); }
  if (miniT > 0.25) { miniT = 0; drawMini(); }
}

// ---------- boot
function bootTerrain() {
  // pre-build the terrain around the start
  const pos = new THREE.Vector3();
  let n = 0;
  updateCamera(0.016, 0);
  const tick = () => {
    const left = terrain.update(camera.position, 12, 60);
    rocks.update(rover.pos);
    n++;
    $('loadtxt').textContent = '載入地形中… ' + Math.min(99, Math.round(n * 4)) + '%';
    if (left > 0 && n < 60) setTimeout(tick, 0);
    else {
      $('loadtxt').textContent = '傑澤羅隕石坑已就緒';
      $('startbtns').classList.remove('hidden');
      if (localStorage.getItem('mr.save')) $('bContinue').classList.remove('hidden');
    }
  };
  tick();
}
function begin(cont) {
  sound.start();
  sound.setMusic(S.music, S.musicV); sound.setSfx(S.sfx, S.sfxV);
  if (cont) load(); else { localStorage.removeItem('mr.save'); }
  G.started = true;
  $('start').classList.add('hidden');
  $('hud').classList.remove('hidden');
  $('bSwitch').textContent = G.active === 'rover' ? '🚁' : '🚙';
  showCamLabel();
  resize();
  if (!cont) {
    toast('歡迎來到火星傑澤羅隕石坑！你正操控毅力號探測車', 6000);
    setTimeout(() => toast(touchDev ? '左下搖桿駕駛，右上 🗺️ 看地圖，🚁 切換到機智號' : 'W A S D 駕駛，Tab 切換到機智號，M 看地圖，C 換鏡頭', 7000), 1500);
    setTimeout(() => toast('任務：找出岩石目標，用雷射分析、鑽取樣本，尋找古代生命的線索', 7000), 4000);
  } else toast('歡迎回來，Sol ' + G.sol);
}
$('bStart').addEventListener('click', () => begin(false));
$('bContinue').addEventListener('click', () => begin(true));
frame();
setTimeout(bootTerrain, 30);
window.__game = { tp(x, z, h) { rover.place(x, z, h || 0); for (let i = 0; i < 30; i++) step(0.016, i); terrain.update(camera.position, 10, 3000); rocks.last.set(1e9, 1e9); rocks.update(rover.pos); }, G, rover, heli, terrain, camera, targets, sound, keys, step, renderer, scene, cam, showCamLabel };
