// Procedural terrain modelled on the western floor of Jezero crater:
// Máaz lava floor (east), Séítah dunes (south-west), the layered western delta
// (a ~40 m high plateau with a terraced scarp), small impact craters, Kodiak butte.
// Distances are metres. +x = east, -z = north.
import { makeNoise, hash2, smoothstep, clamp, lerp } from './noise.js';

const n1 = makeNoise(2021), n2 = makeNoise(218), n3 = makeNoise(419), n4 = makeNoise(72), n5 = makeNoise(43);

export const SEITAH = { x: -190, z: 270, r: 230 };
export const KODIAK = { x: -260, z: -470, r: 70, h: 32 };
export const BELVA = { x: -820, z: 230, r: 140 };
export const HAWKSBILL_Z = 40; // gentle ramp up the delta front

function fbm(n, x, z, oct, lac, gain) {
  let a = 1, f = 1, s = 0, t = 0;
  for (let i = 0; i < oct; i++) { s += a * n(x * f, z * f); t += a; a *= gain; f *= lac; }
  return s / t;
}

// signed distance-ish to the delta front: < 0 on the delta side
export function deltaFront(x, z) {
  return x + 390 + fbm(n2, z / 330, x / 330, 3, 2, 0.5) * 95 + n3(z / 90, 3.1) * 18;
}

// fade weight for a feature of wavelength lam sampled every s metres (avoids popping between LODs)
function fw(lam, s) { return s <= 0 ? 1 : smoothstep(1.5, 4, lam / s); }

function craterProfile(d, R) {
  // bowl + raised rim with ejecta fall-off
  const r = d / R;
  if (r < 1) return (r * r - 1) * 0.2 * R + 0.045 * R * Math.pow(r, 6);
  return 0.045 * R * Math.exp(-(r - 1) * 3.2);
}

function smallCraters(x, z, spacing) {
  const C = 96;
  const cx = Math.floor(x / C), cz = Math.floor(z / C);
  let h = 0;
  for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
    const gx = cx + i, gz = cz + j;
    const p = hash2(gx, gz, 7);
    if (p > 0.38) continue;
    const R = 3 + Math.pow(hash2(gx, gz, 8), 3) * 34;
    const w = fw(R * 1.5, spacing);
    if (w <= 0) continue;
    const px = (gx + hash2(gx, gz, 9)) * C, pz = (gz + hash2(gx, gz, 10)) * C;
    const dx = x - px, dz = z - pz;
    const d = Math.sqrt(dx * dx + dz * dz);
    if (d > R * 2.6) continue;
    const age = hash2(gx, gz, 11); // old craters are softened
    h += craterProfile(d, R) * (0.35 + 0.65 * (1 - age)) * w;
  }
  return h;
}

// height in metres. spacing = sampling resolution; finer octaves are skipped above it.
export function height(x, z, spacing) {
  spacing = spacing || 0.0;
  // broad undulation of the crater floor
  let h = fbm(n1, x / 1300, z / 1300, 3, 2, 0.5) * 16 + fbm(n4, x / 260, z / 260, 2, 2, 0.5) * 2.2;

  // ---- western delta plateau with terraced scarp
  const df = deltaFront(x, z);
  const gap = Math.exp(-Math.pow((z - HAWKSBILL_Z) / 70, 2));
  const width = 55 + 40 * (0.5 + 0.5 * n2(z / 140, 9.3)) + gap * 170;
  const t = smoothstep(width * 0.45, -width * 0.55, df);
  let dh = t * 38;
  // sedimentary layering: steps on the slope
  const layer = 3.2;
  const q = dh / layer;
  const fq = q - Math.floor(q);
  const stepped = (Math.floor(q) + smoothstep(0.35, 0.65, fq)) * layer;
  const scarp = 4 * t * (1 - t);
  dh = lerp(dh, stepped, clamp(scarp * 1.6, 0, 0.8) * (1 - gap * 0.8));
  h += dh;
  // delta top: inverted fluvial channels (ridges) and the Neretva Vallis channel
  if (t > 0.01) {
    const rr = 1 - Math.abs(n5(x / 210, z / 210));
    h += t * Math.pow(rr, 6) * 4.5;
    const ch = Math.abs(z + 330 + n3(x / 260, 1.7) * 60 + (x + 700) * 0.12);
    h -= t * smoothstep(1, 0, ch / 28) * 3.2;
  }

  // ---- Kodiak: a layered remnant butte
  {
    const dx = x - KODIAK.x, dz = z - KODIAK.z;
    const d = Math.sqrt(dx * dx + dz * dz) + n3(dx / 40, dz / 40) * 14;
    const b = smoothstep(KODIAK.r * 1.25, KODIAK.r * 0.55, d);
    const bh = b * KODIAK.h;
    const bq = bh / 2.6, bf = bq - Math.floor(bq);
    h += lerp(bh, (Math.floor(bq) + smoothstep(0.3, 0.7, bf)) * 2.6, 0.7 * 4 * b * (1 - b));
  }

  // ---- Belva crater on the delta top
  {
    const dx = x - BELVA.x, dz = z - BELVA.z;
    const d = Math.sqrt(dx * dx + dz * dz) * (1 + n2(dx / 60, dz / 60) * 0.06);
    if (d < BELVA.r * 3) h += craterProfile(d, BELVA.r) * 0.55;
  }

  // ---- Séítah: dark sand ripples / dunes over olivine-rich bedrock
  const sdx = x - SEITAH.x, sdz = z - SEITAH.z;
  const sd = Math.sqrt(sdx * sdx + sdz * sdz) + n4(x / 120, z / 120) * 60;
  const sm = smoothstep(SEITAH.r, SEITAH.r * 0.45, sd) * (1 - t);
  if (sm > 0.001) {
    const ph = (x * 0.62 + z * 0.78) / 9 + n2(x / 50, z / 50) * 1.6;
    const s = ph - Math.floor(ph);
    const dune = s < 0.7 ? smoothstep(0, 0.7, s) : 1 - smoothstep(0.7, 1, s); // gentle stoss, steep lee
    h += sm * (dune * 1.6 + fbm(n1, x / 70, z / 70, 2, 2, 0.5) * 1.5);
    const wr = fw(4.5, spacing);
    if (wr > 0) {
      const rp = (x * 0.9 - z * 0.44) / 4.5 + n5(x / 20, z / 20) * 0.9;
      h += sm * (1 - Math.abs(Math.sin(rp * Math.PI))) * 0.12 * wr;
    }
  }

  // ---- small impact craters
  h += smallCraters(x, z, spacing);

  // ---- Máaz: fractured lava floor, then fine detail
  h += (Math.abs(n3(x / 34, z / 34)) * 0.6 * (1 - t) - 0.3) * fw(34, spacing);
  let w = fw(11, spacing); if (w > 0) h += n5(x / 11, z / 11) * 0.3 * w;
  w = fw(5.2, spacing); if (w > 0) h += n5(x / 5.2 + 7, z / 5.2) * 0.15 * w;
  w = fw(3.1, spacing); if (w > 0) h += n4(x / 3.1, z / 3.1) * 0.1 * w;
  return h;
}

// how rocky an area is (0..1), drives rock density and colour
export function rockiness(x, z) {
  const df = deltaFront(x, z);
  const scarp = Math.exp(-Math.pow(df / 60, 2));
  const base = 0.35 + 0.35 * n4(x / 160 + 4, z / 160);
  const sdx = x - SEITAH.x, sdz = z - SEITAH.z;
  const seitah = smoothstep(SEITAH.r, SEITAH.r * 0.5, Math.sqrt(sdx * sdx + sdz * sdz));
  return clamp(base + scarp * 0.6 - seitah * 0.35, 0, 1);
}

export function regionName(x, z) {
  const df = deltaFront(x, z);
  const sdx = x - SEITAH.x, sdz = z - SEITAH.z;
  if (Math.sqrt(sdx * sdx + sdz * sdz) < SEITAH.r * 0.8 && df > 0) return 'Séítah 沙丘區';
  const kx = x - KODIAK.x, kz = z - KODIAK.z;
  if (Math.sqrt(kx * kx + kz * kz) < KODIAK.r * 1.4) return 'Kodiak 孤丘';
  if (df < -60) return '西三角洲頂部';
  if (df < 60) return '三角洲前緣';
  return 'Máaz 隕石坑底';
}

// vertex colour (sRGB 0..1), given height and slope (0 flat .. 1 vertical)
const C_DUST = [0.69, 0.45, 0.29], C_BRIGHT = [0.78, 0.55, 0.37], C_ROCK = [0.40, 0.29, 0.23];
const C_DARK = [0.33, 0.24, 0.20], C_SED = [0.76, 0.58, 0.42], C_SED2 = [0.62, 0.45, 0.33];
export function colour(x, z, h, slope, out) {
  const df = deltaFront(x, z);
  const t = smoothstep(40, -80, df);
  const v = n5(x / 23, z / 23) * 0.5 + 0.5;
  const v2 = n2(x / 4.7, z / 4.7) * 0.5 + 0.5;
  let r = lerp(C_DUST[0], C_BRIGHT[0], v), g = lerp(C_DUST[1], C_BRIGHT[1], v), b = lerp(C_DUST[2], C_BRIGHT[2], v);
  // sedimentary banding on the delta
  if (t > 0.01) {
    const band = 0.5 + 0.5 * Math.sin(h * 1.9 + n3(x / 80, z / 80) * 2);
    const sr = lerp(C_SED2[0], C_SED[0], band), sg = lerp(C_SED2[1], C_SED[1], band), sb = lerp(C_SED2[2], C_SED[2], band);
    r = lerp(r, sr, t * 0.75); g = lerp(g, sg, t * 0.75); b = lerp(b, sb, t * 0.75);
  }
  // dark basaltic sand in Séítah
  const sdx = x - SEITAH.x, sdz = z - SEITAH.z;
  const sm = smoothstep(SEITAH.r, SEITAH.r * 0.4, Math.sqrt(sdx * sdx + sdz * sdz)) * (1 - t);
  if (sm > 0) {
    const k = sm * (0.55 + 0.25 * v2);
    r = lerp(r, C_DARK[0], k); g = lerp(g, C_DARK[1], k); b = lerp(b, C_DARK[2], k);
  }
  // exposed bedrock on slopes and rocky ground
  const rk = clamp(smoothstep(0.18, 0.55, slope) + (rockiness(x, z) - 0.5) * 0.5 * v2, 0, 1);
  r = lerp(r, C_ROCK[0], rk * 0.8); g = lerp(g, C_ROCK[1], rk * 0.8); b = lerp(b, C_ROCK[2], rk * 0.8);
  const sh = 0.92 + 0.16 * v2;
  out[0] = r * sh; out[1] = g * sh; out[2] = b * sh;
  return out;
}

// distant crater rim (Jezero is ~45 km wide; the rim rises ~500 m+ above the floor)
export function rimHeight(x, z) {
  const ang = Math.atan2(z, x);
  // the crater centre lies to the east of our spot
  const cx = 9000, cz = 1500;
  const dx = x - cx, dz = z - cz;
  const d = Math.sqrt(dx * dx + dz * dz);
  const R = 22500;
  const k = smoothstep(R - 9000, R - 1500, d) * (1 - smoothstep(R + 1500, R + 9000, d));
  const m = fbm(n1, x / 5000, z / 5000, 5, 2.1, 0.5) * 0.5 + 0.5;
  return k * (380 + 520 * m) + Math.abs(n2(ang * 3, d / 3000)) * 60 * k;
}
