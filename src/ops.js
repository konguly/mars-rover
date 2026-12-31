// Ground operations: real Earth–Mars geometry, light time, Mars time at Jezero,
// Deep Space Network and relay-orbiter schedule (illustrative).

const DEG = Math.PI / 180;
const AU_KM = 149597870.7;
const C_KM = 299792.458;

// mean orbital elements (J2000, JPL "approximate positions of the planets")
const PLANETS = {
  earth: { a: 1.00000261, e: 0.01671123, L: 100.46457166, Ld: 35999.37244981, w: 102.93768193, wd: 0.32327364 },
  mars: { a: 1.52371034, e: 0.0933941, L: -4.55343205, Ld: 19140.30268499, w: -23.94362959, wd: 0.44441088 },
};

function helio(p, T) {
  const L = (p.L + p.Ld * T) * DEG, w = (p.w + p.wd * T) * DEG;
  let M = L - w; M = Math.atan2(Math.sin(M), Math.cos(M));
  let E = M;
  for (let i = 0; i < 8; i++) E = E - (E - p.e * Math.sin(E) - M) / (1 - p.e * Math.cos(E));
  const x = p.a * (Math.cos(E) - p.e), y = p.a * Math.sqrt(1 - p.e * p.e) * Math.sin(E);
  const c = Math.cos(w), s = Math.sin(w);
  return [x * c - y * s, x * s + y * c];
}

export function earthMars(date) {
  const jd = date.getTime() / 86400000 + 2440587.5;
  const T = (jd - 2451545.0) / 36525;
  const e = helio(PLANETS.earth, T), m = helio(PLANETS.mars, T);
  const au = Math.hypot(m[0] - e[0], m[1] - e[1]);
  const km = au * AU_KM;
  return { au, km, owlt: km / C_KM };
}

// Mars Sol Date and Local Mean Solar Time at Jezero (77.45° E)
const JEZERO_E = 77.45;
const LANDING = Date.UTC(2021, 1, 18, 20, 55, 0); // Perseverance touchdown
function msd(ms) {
  const jdUT = ms / 86400000 + 2440587.5;
  const jdTT = jdUT + 69.184 / 86400;
  return (jdTT - 2405522.0028779) / 1.0274912517;
}
export function marsTime(date) {
  const ms = date.getTime();
  const local = msd(ms) + JEZERO_E / 360;
  const land = msd(LANDING) + JEZERO_E / 360;
  const sol = Math.floor(local) - Math.floor(land); // landing day is Sol 0
  const frac = local - Math.floor(local);
  return { sol, frac };
}

export function fmtHMS(fr) {
  let s = Math.floor(fr * 86400);
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
}
export function fmtDur(sec) {
  if (sec < 60) return sec.toFixed(1) + ' 秒';
  const m = Math.floor(sec / 60), s = Math.round(sec - m * 60);
  return m + ' 分 ' + s + ' 秒';
}

// which DSN complex faces Mars (illustrative: by UTC hour)
export function dsnStation(date) {
  const h = date.getUTCHours() + date.getUTCMinutes() / 60;
  if (h >= 22 || h < 6) return '坎培拉 Canberra（澳洲）';
  if (h < 14) return '馬德里 Madrid（西班牙）';
  return '金石 Goldstone（美國加州）';
}

// relay orbiter passes over Jezero (illustrative cycle by game time)
const ORBITERS = ['MRO 火星偵察軌道衛星', 'MAVEN', 'TGO 微量氣體軌道衛星', 'Mars Express'];
export function relayPass(t) {
  // t: game seconds. A pass every ~110 s of game time, lasting ~25 s
  const P = 110, D = 25;
  const k = Math.floor(t / P), ph = t - k * P;
  const name = ORBITERS[k % ORBITERS.length];
  if (ph < D) return { active: true, name, left: D - ph };
  return { active: false, name: ORBITERS[(k + 1) % ORBITERS.length], next: P - ph };
}

// outside air temperature at Jezero (°C) from local time fraction (illustrative diurnal curve)
export function airTemp(frac) {
  return -50 + 34 * Math.cos((frac - 0.58) * Math.PI * 2) - 6 * Math.cos((frac - 0.58) * Math.PI * 4);
}
export function pressure(frac, sol) {
  return 7.0 + 0.25 * Math.cos((frac - 0.3) * Math.PI * 2) + 0.15 * Math.sin(sol * 0.7);
}
