import * as THREE from 'three';

function noiseTex(w, h, fn) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  fn(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

let M = null;
export function mats() {
  if (M) return M;
  // slightly dusty white paint
  const dustyWhite = noiseTex(256, 256, (g, w, h) => {
    g.fillStyle = '#e9e5dc'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) {
      const a = Math.random() * 0.08;
      g.fillStyle = `rgba(${150 + Math.random() * 40},${95 + Math.random() * 30},${60 + Math.random() * 20},${a})`;
      const s = Math.random() * 6 + 1;
      g.fillRect(Math.random() * w, Math.random() * h, s, s);
    }
  });
  const gold = noiseTex(128, 128, (g, w, h) => {
    // crinkled MLI foil
    const gr = g.createLinearGradient(0, 0, w, h);
    gr.addColorStop(0, '#d8ae55'); gr.addColorStop(0.5, '#a97a2a'); gr.addColorStop(1, '#e2bc68');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      g.strokeStyle = `rgba(${Math.random() > 0.5 ? 255 : 80},${Math.random() > 0.5 ? 220 : 60},120,0.25)`;
      g.beginPath(); g.moveTo(Math.random() * w, Math.random() * h); g.lineTo(Math.random() * w, Math.random() * h); g.stroke();
    }
  });
  const solar = noiseTex(128, 64, (g, w, h) => {
    g.fillStyle = '#0d1428'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#3c4a6c'; g.lineWidth = 1;
    for (let x = 0; x <= w; x += 8) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
    for (let y = 0; y <= h; y += 8) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
  });
  M = {
    white: new THREE.MeshStandardMaterial({ color: 0xffffff, map: dustyWhite, roughness: 0.55, metalness: 0.05 }),
    offwhite: new THREE.MeshStandardMaterial({ color: 0xd9d3c7, roughness: 0.6, metalness: 0.05 }),
    alu: new THREE.MeshStandardMaterial({ color: 0xa9a49b, roughness: 0.4, metalness: 0.85 }),
    wheel: new THREE.MeshStandardMaterial({ color: 0x6d6a66, roughness: 0.42, metalness: 0.8, side: THREE.DoubleSide }),
    titan: new THREE.MeshStandardMaterial({ color: 0xc9c4ba, roughness: 0.38, metalness: 0.85 }),
    gray: new THREE.MeshStandardMaterial({ color: 0x77736d, roughness: 0.5, metalness: 0.6 }),
    rtgFin: new THREE.MeshStandardMaterial({ color: 0x4a4846, roughness: 0.45, metalness: 0.7 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x2c2a28, roughness: 0.55, metalness: 0.3 }),
    black: new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.4, metalness: 0.2 }),
    gold: new THREE.MeshStandardMaterial({ color: 0xffffff, map: gold, roughness: 0.28, metalness: 1 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xb06a3c, roughness: 0.35, metalness: 0.9 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x0b1220, roughness: 0.05, metalness: 0.6 }),
    carbon: new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.45, metalness: 0.25 }),
    solar: new THREE.MeshStandardMaterial({ map: solar, roughness: 0.25, metalness: 0.5 }),
    rtg: new THREE.MeshStandardMaterial({ color: 0x5d5a57, roughness: 0.4, metalness: 0.75 }),
    blue: new THREE.MeshStandardMaterial({ color: 0x2f5d9c, roughness: 0.5, metalness: 0.2 }),
    red: new THREE.MeshStandardMaterial({ color: 0xb8442a, roughness: 0.5, metalness: 0.2 }),
  };
  return M;
}

export function box(w, h, d, m, x, y, z, parent) {
  const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  o.position.set(x || 0, y || 0, z || 0);
  o.castShadow = true; o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
export function cyl(rt, rb, h, m, seg, parent) {
  const o = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg || 16), m);
  o.castShadow = true; o.receiveShadow = true;
  if (parent) parent.add(o);
  return o;
}
// tube from a to b (Vector3) of radius r
export function rod(a, b, r, m, parent) {
  const d = new THREE.Vector3().subVectors(b, a);
  const o = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), m);
  o.position.copy(a).addScaledVector(d, 0.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  o.castShadow = true;
  if (parent) parent.add(o);
  return o;
}
