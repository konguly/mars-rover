// Martian sky: butterscotch dusty day sky, blue sunsets around the Sun,
// a smaller Sun disc (Mars is 1.52 AU away), stars, Phobos and Deimos.
import * as THREE from 'three';

const LAT = 18.44 * Math.PI / 180; // Jezero crater latitude
export const SOL_SECONDS = 88775;  // 24 h 39 m 35 s

const vert = `
varying vec3 vDir;
void main(){
  vDir = normalize((modelMatrix * vec4(position,0.0)).xyz);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0);
  gl_Position = p.xyww;
}`;
const frag = `
uniform vec3 sunDir;
uniform float dust;
varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir);
  float y = d.y;
  float sy = sunDir.y;
  float mu = dot(d, sunDir);
  float day = smoothstep(-0.18, 0.22, sy);
  float lowSun = 1.0 - smoothstep(0.05, 0.45, sy);
  float hz = pow(1.0 - max(y, 0.0), 3.0);
  vec3 zen = vec3(0.30, 0.17, 0.09);
  vec3 hor = vec3(0.78, 0.52, 0.33);
  vec3 col = mix(zen, hor, hz);
  // forward scattering by fine dust: brighter near the sun
  col += vec3(0.55, 0.42, 0.30) * pow(max(mu, 0.0), 5.0) * 0.6;
  // blue aureole around the sun (strongest at dusk)
  float aur = pow(max(mu, 0.0), mix(40.0, 16.0, lowSun));
  col = mix(col, vec3(0.45, 0.60, 0.85), clamp(aur * (0.25 + lowSun * 0.75), 0.0, 0.8));
  // dusk darkening away from the sun
  col *= mix(1.0, 0.35 + 0.65 * smoothstep(-0.6, 1.0, mu), lowSun);
  col *= day;
  // twilight glow lingers
  float tw = smoothstep(-0.32, -0.02, sy) * (1.0 - day);
  col += vec3(0.20, 0.30, 0.50) * pow(max(mu, 0.0), 6.0) * tw * 0.5;
  // sun disc (about 2/3 of the size seen from Earth)
  float disc = smoothstep(0.99985, 0.99993, mu);
  col += vec3(1.25, 1.22, 1.15) * disc * 18.0 * smoothstep(-0.05, 0.02, sy);
  col += vec3(1.0, 0.95, 0.9) * pow(max(mu, 0.0), 900.0) * 3.0 * day;
  // below horizon: ground haze
  col = mix(col, hor * 0.6 * day, smoothstep(0.0, -0.08, y));
  gl_FragColor = vec4(col * (1.0 + dust * 0.2), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function discTexture(kind) {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d');
  if (kind === 'star') {
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64);
  } else {
    // Phobos: lumpy grey body, lit from one side
    g.fillStyle = 'rgba(0,0,0,0)'; g.fillRect(0, 0, 64, 64);
    g.beginPath(); g.ellipse(32, 32, 26, 20, 0.4, 0, Math.PI * 2);
    const gr = g.createRadialGradient(22, 26, 2, 32, 32, 30);
    gr.addColorStop(0, '#b9aea4'); gr.addColorStop(0.7, '#6e655e'); gr.addColorStop(1, '#2a2522');
    g.fillStyle = gr; g.fill();
    g.fillStyle = 'rgba(40,35,32,0.6)';
    g.beginPath(); g.arc(40, 36, 6, 0, Math.PI * 2); g.fill(); // Stickney crater
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Sky {
  constructor(scene, mobile) {
    this.scene = scene;
    this.uniforms = { sunDir: { value: new THREE.Vector3(0, 1, 0) }, dust: { value: 0 } };
    const dome = new THREE.Mesh(new THREE.SphereGeometry(1000, 48, 24),
      new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms: this.uniforms, side: THREE.BackSide, depthWrite: false }));
    dome.renderOrder = -10; dome.frustumCulled = false;
    scene.add(dome); this.dome = dome;

    // stars
    const N = mobile ? 1500 : 3000;
    const sp = new Float32Array(N * 3), sc = new Float32Array(N * 3);
    let r = 1;
    const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
    for (let i = 0; i < N; i++) {
      const u = rnd() * 2 - 1, a = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u);
      sp[i * 3] = Math.cos(a) * s * 900; sp[i * 3 + 1] = u * 900; sp[i * 3 + 2] = Math.sin(a) * s * 900;
      const b = Math.pow(rnd(), 3) * 1.4 + 0.15, tint = rnd();
      sc[i * 3] = b * (0.85 + tint * 0.15); sc[i * 3 + 1] = b * 0.92; sc[i * 3 + 2] = b * (1 - tint * 0.15);
    }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
    sg.setAttribute('color', new THREE.BufferAttribute(sc, 3));
    this.starMat = new THREE.PointsMaterial({ size: mobile ? 2.2 : 1.8, sizeAttenuation: false, vertexColors: true, map: discTexture('star'), transparent: true, depthWrite: false, opacity: 0, blending: THREE.AdditiveBlending });
    this.stars = new THREE.Points(sg, this.starMat);
    this.stars.renderOrder = -9; this.stars.frustumCulled = false;
    this.starPivot = new THREE.Group(); this.starPivot.add(this.stars);
    scene.add(this.starPivot);

    // moons
    this.phobos = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTexture('moon'), transparent: true, depthWrite: false, fog: false }));
    this.phobos.scale.set(9, 9, 1);
    this.deimos = new THREE.Sprite(new THREE.SpriteMaterial({ map: discTexture('star'), transparent: true, depthWrite: false, fog: false, color: 0xddd6cc }));
    this.deimos.scale.set(2.6, 2.6, 1);
    this.phobos.renderOrder = this.deimos.renderOrder = -8;
    scene.add(this.phobos, this.deimos);

    // lights
    this.sun = new THREE.DirectionalLight(0xfff1e0, 3);
    this.sun.castShadow = true;
    const S = mobile ? 1024 : 2048;
    this.sun.shadow.mapSize.set(S, S);
    const cam = this.sun.shadow.camera;
    cam.left = -36; cam.right = 36; cam.top = 36; cam.bottom = -36; cam.near = 1; cam.far = 400;
    this.sun.shadow.bias = -0.0005; this.sun.shadow.normalBias = 0.06;
    scene.add(this.sun, this.sun.target);
    this.hemi = new THREE.HemisphereLight(0xc99a72, 0x5a3a28, 0.9);
    scene.add(this.hemi);
    scene.fog = new THREE.FogExp2(0xc08a62, 0.00007);
    this.sunDir = new THREE.Vector3();
    this.fogCol = new THREE.Color();
  }

  // t = fraction of a sol (0 = midnight, 0.5 = noon, local mean solar time)
  update(t, focus, camera, renderer) {
    const H = (t - 0.5) * Math.PI * 2;     // hour angle
    const dec = -0.12;                      // seasonal solar declination (rad)
    const east = -Math.cos(dec) * Math.sin(H);
    const north = Math.cos(LAT) * Math.sin(dec) - Math.sin(LAT) * Math.cos(dec) * Math.cos(H);
    const up = Math.sin(LAT) * Math.sin(dec) + Math.cos(LAT) * Math.cos(dec) * Math.cos(H);
    const el = Math.asin(up);
    const d = this.sunDir.set(east, up, -north).normalize();
    this.uniforms.sunDir.value.copy(d);

    this.dome.position.copy(camera.position);
    this.starPivot.position.copy(camera.position);
    this.starPivot.rotation.set(LAT - Math.PI / 2, 0, 0);
    this.stars.rotation.y = -t * Math.PI * 2 * 1.0027;

    const day = THREE.MathUtils.smoothstep(d.y, -0.15, 0.2);
    const low = 1 - THREE.MathUtils.smoothstep(d.y, 0.03, 0.4);
    this.starMat.opacity = 1 - THREE.MathUtils.smoothstep(d.y, -0.2, 0.02);

    // sunlight: dust extinction reddens and dims it near the horizon
    const above = THREE.MathUtils.smoothstep(d.y, -0.03, 0.06);
    this.sun.intensity = above * (0.6 + 2.5 * THREE.MathUtils.smoothstep(d.y, 0.0, 0.5));
    this.sun.color.setRGB(1.0, 0.93 - low * 0.12, 0.86 - low * 0.25);
    this.sun.shadow.normalBias = 0.05 + low * 0.3;
    this.sun.position.copy(focus).addScaledVector(d, 180);
    this.sun.target.position.copy(focus);
    this.hemi.intensity = 0.32 + day * 0.7;
    this.hemi.color.setRGB(0.80 * day + 0.16, 0.58 * day + 0.17, 0.42 * day + 0.26);
    this.hemi.groundColor.setRGB(0.36 * day + 0.03, 0.22 * day + 0.03, 0.15 * day + 0.04);
    this.fogCol.setRGB(0.63 * day * (1 - low * 0.45) + 0.02, 0.43 * day * (1 - low * 0.5) + 0.025, 0.29 * day * (1 - low * 0.45) + 0.04);
    this.scene.fog.color.copy(this.fogCol);
    const night = 1 - THREE.MathUtils.smoothstep(d.y, -0.25, -0.04);
    renderer.toneMappingExposure = 0.95 + night * 1.4;

    // Phobos rises in the west and crosses the sky in ~4.25 h; apparent period ~11.1 h
    const ph = (t * 24.66 / 11.1) * Math.PI * 2;
    const pel = Math.sin(ph) * 1.05 - 0.15, paz = Math.cos(ph);
    this.phobos.position.set(camera.position.x - paz * 700, camera.position.y + Math.sin(pel) * 700, camera.position.z - 120);
    this.phobos.visible = pel > -0.05;
    const dph = -(t * 24.66 / 131) * Math.PI * 2 + 1.3;
    this.deimos.position.set(camera.position.x + Math.cos(dph) * 700, camera.position.y + Math.sin(dph) * 600, camera.position.z + 150);
    this.deimos.visible = Math.sin(dph) > 0;
    const moonVis = 0.25 + 0.75 * (1 - day);
    this.phobos.material.opacity = moonVis; this.deimos.material.opacity = moonVis * 0.9;
    return { day, el };
  }
}
