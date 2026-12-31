// Science targets and landmarks. Real mission names and facts; positions are
// a compressed, illustrative layout (the real sites are kilometres apart).
import * as THREE from 'three';
import { height, deltaFront, SEITAH, KODIAK, BELVA, HAWKSBILL_Z } from './world.js';
import { mats, box, cyl } from './materials.js';
import { makeNoise } from './noise.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

function frontX(z) {
  let a = -1200, b = 400;
  for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (deltaFront(m, z) < 0) a = m; else b = m; }
  return (a + b) / 2;
}

export const TARGETS = [
  {
    id: 'landing', kind: 'landmark', name: '奧克塔維婭·E·巴特勒著陸點', en: 'Octavia E. Butler Landing', x: 0, z: 10, known: true,
    info: '2021 年 2 月 18 日，毅力號經過「恐怖七分鐘」，由空中吊車用繩索垂降到這裡。NASA 以美國科幻作家奧克塔維婭·E·巴特勒為這個地點命名。地上的深色痕跡是降落火箭吹走表面灰塵留下的。',
  },
  {
    id: 'wright', kind: 'landmark', name: '萊特兄弟機場', en: 'Wright Brothers Field', x: 42, z: -48, known: true,
    info: '2021 年 4 月 19 日，機智號在這裡升空到 3 公尺高、懸停約 30 秒後降落，這是人類第一次在另一顆行星上完成動力控制飛行。機智號的太陽能板下面，還帶著一小塊 1903 年萊特飛行者號的機翼布料。',
  },
  {
    id: 'maaz', kind: 'rock', name: 'Máaz 火成岩', en: 'Máaz formation', x: 95, z: -130, r: 0.7, tint: 0x6a5446,
    info: '「Máaz」是納瓦霍語的「火星」。隕石坑底的這層岩石是火成岩，由熔岩或岩漿冷卻形成，而不是原本以為的湖底沉積岩。岩石表面被風吹得坑坑洞洞。',
    spec: { SiO2: 48, FeO: 19, MgO: 6, CaO: 7, Al2O3: 11, Na2O: 3.2, TiO2: 1.1 }, sample: 'Montdenier 型玄武岩樣本',
  },
  {
    id: 'rochette', kind: 'rock', name: 'Rochette（羅歇特）', en: 'Rochette', x: 150, z: 190, r: 0.9, tint: 0x55463d,
    info: '2021 年 9 月，毅力號從這塊岩石鑽出第一批岩芯「Montdenier」和「Montagnac」。8 月第一次在別的岩石取樣時，岩石太鬆碎變成粉末，樣本管是空的。Rochette 是玄武質火成岩，裂縫中有鹽類礦物，表示它曾長期和地下水接觸。',
    spec: { SiO2: 45, FeO: 21, MgO: 7, CaO: 8, Al2O3: 9, Na2O: 2.8, TiO2: 1.3 }, sample: 'Montdenier',
  },
  {
    id: 'seitah', kind: 'landmark', name: 'Séítah（賽塔）', en: 'Séítah', x: SEITAH.x, z: SEITAH.z + 20,
    info: '「Séítah」在納瓦霍語中意思是「在沙中」。這裡有一列列深色沙波，底下的岩石富含橄欖石，是岩漿慢慢冷卻、礦物沉澱堆積而成的。沙地鬆軟，車輪容易打滑，毅力號開進來要小心。',
  },
  {
    id: 'brac', kind: 'rock', name: 'Brac（布拉克）', en: 'Brac', x: SEITAH.x + 60, z: SEITAH.z - 50, r: 0.75, tint: 0x4f4a3e,
    info: '位在 Séítah 的岩石，含有大量綠色的橄欖石晶體。毅力號在這裡先用鑽頭磨掉表面，再用 PIXL 和 SHERLOC 近距離分析，並取得岩芯樣本。',
    spec: { SiO2: 41, FeO: 22, MgO: 24, CaO: 3, Al2O3: 4, Na2O: 0.8, TiO2: 0.4 }, sample: 'Salette',
  },
  {
    id: 'threeforks', kind: 'landmark', name: '三岔口樣本庫', en: 'Three Forks Sample Depot', z: -40,
    info: '2022 年 12 月到 2023 年 1 月，毅力號在這片平地上一支一支放下 10 支密封樣本管，排成之字形，作為未來「火星樣本返回」任務的備份。地上那些小小的銀色管子就是。',
  },
  {
    id: 'wildcat', kind: 'rock', name: '野貓嶺 Wildcat Ridge', en: 'Wildcat Ridge', z: -150, onFront: 28, r: 0.85, tint: 0x9c7c5c, layered: true,
    info: '三角洲前緣一塊細粒沉積岩，形成於數十億年前湖水蒸發、泥沙和鹽類沉積的環境。2022 年 7 月取樣，SHERLOC 在這裡偵測到當時任務中最豐富的有機分子訊號。有機分子不一定代表生命，但這正是尋找古代生命跡象的好地方。',
    spec: { SiO2: 38, FeO: 14, MgO: 9, CaO: 6, Al2O3: 7, SO3: 14, Na2O: 2.1 }, sample: 'Wildcat Ridge 岩芯',
  },
  {
    id: 'hawksbill', kind: 'landmark', name: '霍克斯比爾缺口', en: 'Hawksbill Gap', z: HAWKSBILL_Z, onFront: 0,
    info: '三角洲前緣比較平緩的一段斜坡，毅力號就是從這類缺口爬上三角洲。兩邊的岩壁像書頁一樣一層層疊起來，記錄了三十多億年前河水把泥沙帶進湖裡的過程。這裡坡度較緩，是開上三角洲頂部的好路線。',
  },
  {
    id: 'kodiak', kind: 'landmark', name: 'Kodiak 孤丘', en: 'Kodiak', x: KODIAK.x + KODIAK.r * 1.3, z: KODIAK.z + 20,
    info: '三角洲被侵蝕後殘留下來的孤立小山。毅力號降落後不久就從兩公里外拍到它的層狀斜坡，岩層的傾斜方式和地球上河流注入湖泊形成的三角洲一模一樣，證實傑澤羅隕石坑曾經是一座湖。',
  },
  {
    id: 'cheyava', kind: 'rock', name: '切亞瓦瀑布 Cheyava Falls', en: 'Cheyava Falls', x: -700, z: -330, channel: true, r: 1.0, tint: 0x8a4a33, spots: true,
    info: '2024 年 7 月在涅雷特瓦河谷（Neretva Vallis）古河道發現的箭頭形紅色岩石，上面有像豹紋的小斑點。取得的樣本叫「藍寶石峽谷」。2025 年 9 月，NASA 宣布這個樣本具有「可能的生物跡象」，但還需要把樣本送回地球，才能確認是不是古代微生物造成的。',
    spec: { SiO2: 42, FeO: 18, MgO: 6, CaO: 9, Al2O3: 8, SO3: 6, P2O5: 1.4 }, sample: 'Sapphire Canyon（藍寶石峽谷）',
  },
  {
    id: 'belva', kind: 'landmark', name: 'Belva 隕石坑', en: 'Belva crater', x: BELVA.x + BELVA.r * 1.15, z: BELVA.z,
    info: '三角洲頂部一個約 0.9 公里寬的隕石坑（這裡縮小了）。撞擊把地底的岩層挖開，讓毅力號不用鑽探，就能從坑壁看到三角洲內部的沉積層。',
  },
  {
    id: 'backshell', kind: 'landmark', name: '背殼與降落傘', en: 'Backshell & parachute', x: 560, z: -520,
    info: '2022 年 4 月，機智號第 26 次飛行時從空中拍下這組殘骸。21.5 公尺寬的降落傘上有紅白圖案，其實是用二進位寫成的「Dare Mighty Things（勇於挑戰偉大的事）」以及 JPL 的座標。',
  },
  {
    id: 'skycrane', kind: 'landmark', name: '空中吊車撞擊點', en: 'Descent stage crash site', x: 760, z: 300,
    info: '空中吊車把毅力號放到地面、剪斷繩索後，立刻全速飛離，最後撞擊在數百公尺外，避免傷到探測車。地上的深色放射狀痕跡就是撞擊留下的。',
  },
];

function rockGeo(seed, sy) {
  const n = makeNoise(seed);
  let g = new THREE.IcosahedronGeometry(1, 3);
  g.deleteAttribute('normal'); g.deleteAttribute('uv');
  g = mergeVertices(g);
  const p = g.attributes.position, v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const d = 1 + n(v.x * 1.3, v.z * 1.3 + v.y) * 0.25 + n(v.x * 4, v.y * 4 + v.z) * 0.06;
    v.multiplyScalar(d); v.y *= sy; if (v.y < -0.2 * sy) v.y = -0.2 * sy;
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  // spherical uv for the texture
  const uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); uv[i * 2] = 0.5 + Math.atan2(v.z, v.x) / (2 * Math.PI); uv[i * 2 + 1] = 0.5 + v.y * 0.5; }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

function rockTex(t) {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  const col = new THREE.Color(t.tint);
  g.fillStyle = '#' + col.getHexString(); g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1500; i++) {
    const k = Math.random() * 0.25;
    g.fillStyle = Math.random() > 0.5 ? `rgba(255,230,200,${k * 0.4})` : `rgba(20,10,5,${k * 0.5})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 1 + Math.random() * 3);
  }
  if (t.layered) for (let y = 0; y < 256; y += 6 + Math.random() * 8) { g.fillStyle = `rgba(${Math.random() > 0.5 ? '230,200,160' : '80,55,40'},0.35)`; g.fillRect(0, y, 256, 2 + Math.random() * 3); }
  if (t.spots) {
    for (let i = 0; i < 60; i++) {
      const x = Math.random() * 256, y = Math.random() * 256, r = 2 + Math.random() * 4;
      g.fillStyle = 'rgba(25,20,18,0.85)'; g.beginPath(); g.arc(x, y, r, 0, 6.3); g.fill();
      g.strokeStyle = 'rgba(235,215,180,0.8)'; g.lineWidth = 1.5; g.beginPath(); g.arc(x, y, r + 1.5, 0, 6.3); g.stroke();
    }
    for (let i = 0; i < 6; i++) { g.strokeStyle = 'rgba(240,235,220,0.7)'; g.lineWidth = 3; g.beginPath(); g.moveTo(Math.random() * 256, 0); g.lineTo(Math.random() * 256, 256); g.stroke(); }
  }
  // dusty top
  const gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(0.7, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(190,120,75,0.55)');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  const tx = new THREE.CanvasTexture(c); tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

function scarDecal(scene, x, z, R, strength, radial) {
  // dark scour marks conforming to the ground
  const N = 40;
  const g = new THREE.PlaneGeometry(R * 2, R * 2, N, N);
  g.rotateX(-Math.PI / 2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, height(x + p.getX(i), z + p.getZ(i), 1) + 0.03);
  g.computeVertexNormals();
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const k = c.getContext('2d');
  const gr = k.createRadialGradient(128, 128, 10, 128, 128, 128);
  gr.addColorStop(0, `rgba(30,18,12,${strength})`); gr.addColorStop(0.6, `rgba(40,25,15,${strength * 0.5})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
  k.fillStyle = gr; k.fillRect(0, 0, 256, 256);
  if (radial) {
    k.globalCompositeOperation = 'destination-in';
    k.translate(128, 128);
    for (let i = 0; i < 40; i++) { k.rotate(Math.PI * 2 / 40); k.fillStyle = 'rgba(0,0,0,' + (0.4 + Math.random() * 0.6) + ')'; k.fillRect(0, -6, 128, 6 + Math.random() * 6); }
  } else {
    for (let i = 0; i < 4; i++) { k.fillStyle = `rgba(20,12,8,${strength * 0.6})`; k.beginPath(); k.ellipse(128 + (i - 1.5) * 50, 128 + (i % 2) * 30 - 15, 30, 55, i, 0, 6.3); k.fill(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: t, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }));
  m.position.set(x, 0, z); m.receiveShadow = true;
  scene.add(m);
}

function parachuteTexture() {
  // red/white gores encoding "DARE MIGHTY THINGS" in binary rings
  const c = document.createElement('canvas'); c.width = c.height = 512;
  const g = c.getContext('2d');
  g.translate(256, 256);
  const text = 'DARE MIGHTY THINGS';
  const ring = (r0, r1, bits) => {
    const n = 80;
    for (let i = 0; i < n; i++) {
      g.fillStyle = bits[i % bits.length] ? '#b8331f' : '#efe9dd';
      g.beginPath(); g.arc(0, 0, r1, (i / n) * 6.283, ((i + 1) / n) * 6.283); g.arc(0, 0, r0, ((i + 1) / n) * 6.283, (i / n) * 6.283, true); g.fill();
    }
  };
  const bits = [];
  for (const ch of text) { const code = ch === ' ' ? 0 : ch.charCodeAt(0) - 64; for (let b = 9; b >= 0; b--) bits.push((code >> b) & 1 ? 1 : 0); }
  ring(30, 110, bits.slice(0, 80));
  ring(110, 180, bits.slice(40, 120));
  ring(180, 240, bits.slice(80, 160));
  g.fillStyle = '#efe9dd'; g.beginPath(); g.arc(0, 0, 30, 0, 6.3); g.fill();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

export class Targets {
  constructor(scene) {
    this.scene = scene;
    this.list = TARGETS.map((t) => Object.assign({ discovered: !!t.known, scanned: false, sampled: false, visited: false }, t));
    this.obstacles = [];  // {x,z,r,h}
    this.solids = [];     // surface contributors {x,z,r,top}
    const M = mats();
    for (const t of this.list) {
      if (t.onFront !== undefined) t.x = frontX(t.z) + t.onFront;
      if (t.id === 'threeforks') t.x = frontX(t.z) + 90;
      if (t.channel) { // settle into the channel floor
        let best = t.z, bh = 1e9;
        for (let dz = -90; dz <= 90; dz += 3) { const h = height(t.x, t.z + dz, 1); if (h < bh) { bh = h; best = t.z + dz; } }
        t.z = best;
      }
      t.y = height(t.x, t.z, 1);
      if (t.kind === 'rock') {
        const g = rockGeo(t.id.length * 7 + 3, t.layered ? 0.5 : t.spots ? 0.75 : 0.62);
        const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map: rockTex(t), roughness: 0.85 }));
        m.scale.set(t.r * 1.1, t.r, t.r * 0.9);
        m.position.set(t.x, t.y - t.r * 0.12, t.z);
        m.rotation.y = t.x * 0.1;
        m.castShadow = m.receiveShadow = true;
        scene.add(m); t.mesh = m;
        t.top = t.y + t.r * (t.layered ? 0.5 : t.spots ? 0.75 : 0.62) * 0.85;
        this.solids.push({ x: t.x, z: t.z, r: t.r * 0.95, top: t.top - t.y, y: t.y });
        this.obstacles.push({ x: t.x, z: t.z, r: t.r * 0.9 });
      }
    }
    this.buildLandmarks(M);
  }

  get(id) { return this.list.find((t) => t.id === id); }

  buildLandmarks(M) {
    const L = this.get('landing');
    scarDecal(this.scene, L.x, L.z - 4, 9, 0.38, true);
    // Wright Brothers Field: a gentle flat airfield; mark the take-off spot subtly
    const W = this.get('wright');
    scarDecal(this.scene, W.x, W.z, 2.5, 0.25, true);
    // Three Forks: ten sample tubes in a zig-zag
    const T = this.get('threeforks');
    const tubeMat = new THREE.MeshStandardMaterial({ color: 0xdcdcdc, metalness: 0.9, roughness: 0.25 });
    for (let i = 0; i < 10; i++) {
      const x = T.x + (i % 2 ? 4 : -4), z = T.z - 20 + i * 4.5;
      const tb = cyl(0.016, 0.016, 0.2, tubeMat, 10, this.scene);
      tb.rotation.z = Math.PI / 2; tb.rotation.y = i * 0.7;
      tb.position.set(x, height(x, z, 1) + 0.02, z);
      const cap = cyl(0.02, 0.02, 0.04, M.dark, 10, tb); cap.position.y = 0.1;
    }
    // Backshell and parachute debris
    const B = this.get('backshell');
    const bs = new THREE.Mesh(new THREE.ConeGeometry(2.25, 1.8, 32, 1, true), new THREE.MeshStandardMaterial({ color: 0xcfc6b8, roughness: 0.6, metalness: 0.3, side: THREE.DoubleSide }));
    bs.position.set(B.x, height(B.x, B.z, 1) + 0.7, B.z); bs.rotation.set(1.9, 0.4, 0.3); bs.castShadow = bs.receiveShadow = true;
    this.scene.add(bs);
    const chute = new THREE.PlaneGeometry(21.5, 21.5, 30, 30); chute.rotateX(-Math.PI / 2);
    const cx = B.x + 16, cz = B.z + 6;
    const cp = chute.attributes.position;
    const uvs = chute.attributes.uv;
    for (let i = 0; i < cp.count; i++) {
      const x = cp.getX(i), z = cp.getZ(i);
      const r = Math.hypot(x, z) / 10.75;
      cp.setY(i, height(cx + x, cz + z, 0.5) + 0.12 + Math.max(0, Math.sin(x * 0.7) * Math.cos(z * 0.5)) * 0.25 * (1 - Math.min(1, r)));
    }
    chute.computeVertexNormals();
    const cm = new THREE.Mesh(chute, new THREE.MeshStandardMaterial({ map: parachuteTexture(), transparent: true, alphaTest: 0.5, roughness: 0.9, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 }));
    cm.material.map.wrapS = cm.material.map.wrapT = THREE.ClampToEdgeWrapping;
    // round alpha: use the texture's transparent corners
    cm.position.set(cx, 0, cz); cm.receiveShadow = true; this.scene.add(cm);
    this.obstacles.push({ x: B.x, z: B.z, r: 2.6 });
    this.solids.push({ x: B.x, z: B.z, r: 2.3, top: 1.6, y: height(B.x, B.z, 1) });
    // descent stage crash: scattered twisted debris and a radial dark mark
    const S = this.get('skycrane');
    scarDecal(this.scene, S.x, S.z, 26, 0.7, true);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, d = 1 + (i % 5) * 2.2;
      const x = S.x + Math.cos(a) * d, z = S.z + Math.sin(a) * d;
      const m = box(0.3 + (i % 3) * 0.5, 0.06 + (i % 2) * 0.2, 0.2 + (i % 4) * 0.3, i % 3 ? M.alu : M.gold, x, height(x, z, 1) + 0.05, z, this.scene);
      m.rotation.set(i, i * 1.3, i * 0.7);
    }
    const tank = cyl(0.35, 0.35, 0.9, M.alu, 16, this.scene); const tx = S.x + 2, tz = S.z - 1.5;
    tank.position.set(tx, height(tx, tz, 1) + 0.3, tz); tank.rotation.set(1.4, 0.2, 0.6);
    this.obstacles.push({ x: tx, z: tz, r: 0.7 });
  }

  // extra surface height contributed by target rocks/objects
  surface(x, z, h) {
    for (const s of this.solids) {
      const dx = (x - s.x) / s.r, dz = (z - s.z) / s.r;
      const d2 = dx * dx + dz * dz;
      if (d2 < 1) h = Math.max(h, s.y + Math.sqrt(1 - d2) * s.top);
    }
    return h;
  }
  obstacle(x, z, rad) {
    for (const o of this.obstacles) {
      const dx = x - o.x, dz = z - o.z;
      if (dx * dx + dz * dz < (o.r + rad) * (o.r + rad)) return o;
    }
    return null;
  }
}
