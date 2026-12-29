import * as THREE from 'three';

// ---------- i18n ----------
const STR = {
  en: {
    sub: 'The lake froze overnight. Carry the last lantern across the cracking ice and wake the Thaw Shrine before your warmth runs out.',
    play: '▶ PLAY', again: '↻ PLAY AGAIN', next: '▶ NEXT CROSSING', menu: 'Menu',
    howto: '<b>Analog stick</b> (bottom-left) or drag to walk · <b>WASD / arrows</b><br>Collect <b>embers</b> for warmth · <b>Braziers</b> refill you<br>Dark <b>cracked ice</b> drains warmth fast. Big <b>risk embers</b> near cracks pay more — chain embers for combo score! At a <b>fork</b>, teal is safe, orange pays embers but drains faster. Follow the <b>spirit deer</b> for the safe line; when the <b>aurora surges</b>, drain slows and ember score doubles!<br><b>Rolling ice boulders</b> cross the path — dodge them, and skim crack edges for <b>near-miss</b> bonus. The ice cracks under your feet as you run!',
    hint: 'Analog to walk · DASH button to sprint · follow the lantern light →',
    warmth: 'WARMTH', level: 'Level', best: s => `Best score: ${s}`,
    win: 'THE THAW WAKES', winSub: (s, l) => `You crossed Level ${l} with warmth to spare.<br>Score: <b>${s}</b>`,
    winAll: 'SPRING RETURNS', winAllSub: s => `All three crossings done. The lake sings again.<br>Final score: <b>${s}</b>`,
    lose: 'FROZEN STILL', loseSub: s => `The cold took the lantern… this time.<br>Score: <b>${s}</b>`,
    paused: 'PAUSED', resume: '▶ RESUME', restart: '↻ Restart level', quit: 'Quit to menu',
    wind: 'Wind gust!', windWarn: d => `Wind rising ${d > 0 ? '→' : '←'} — brace!`,
    brazier: 'Warmth restored to 100%', crack: r => `Cracking ice! −${r} warmth/s`,
    ember: w => `+${w} warmth`, riskEmber: w => `Risk ember! +${w} warmth`, combo: n => `Ember combo ×${n}`,
    fork: 'Fork ahead: teal = safe (drain ×0.82) · orange = embers (drain ×1.38)',
    surgeWarn: 'Aurora rising… get ready to gather embers!',
    surge: 'AURORA SURGE — drain −55%, ember score ×2!',
    surgePill: s => `✦ AURORA ×2 EMBERS · ${s}s`,
    deer: 'The spirit deer shows the safe line',
    nearMiss: p => `Near miss +${p}!`, boulder: w => `Ice boulder! −${w} warmth`, comboLabel: n => `EMBER COMBO ×${n}`,
    levelNames: ['First Crossing', 'Wind Crossing', 'The Long Thaw'],
    levelGoal: 'Reach the Thaw Shrine before your warmth runs out',
    tut: ['Push the analog stick to walk toward the shrine light →', 'Follow the light pillar — chain ◆ embers for combo!', 'Tap DASH to sprint through the gap!', 'Avoid dark cracked ice — it drains fast'],
    stats: (time, em, total, combo, warm) => `Time ${time}s · Embers ${em}/${total} · Best combo ×${combo} · Warmth left ${warm}%`
  },
  id: {
    sub: 'Danau membeku semalam. Antar lantern terakhir melintasi es yang retak dan bangunkan Kuil Pencairan sebelum kehangatanmu habis.',
    play: '▶ MAIN', again: '↻ MAIN LAGI', next: '▶ PENYEBERANGAN BERIKUTNYA', menu: 'Menu',
    howto: '<b>Analog</b> kiri bawah atau seret untuk berjalan · <b>WASD / panah</b><br>Ambil <b>bara</b> untuk kehangatan · <b>Tungku</b> mengisi penuh<br><b>Es retak</b> gelap menguras kehangatan. <b>Bara risiko</b> besar dekat retakan memberi lebih — rangkai bara untuk skor kombo! Di <b>cabang</b>, teal aman, oranye memberi bara tapi menguras lebih cepat. Ikuti <b>roh rusa</b> untuk jalur aman; saat <b>aurora melonjak</b>, kuras melambat dan skor bara dobel!<br><b>Bola es menggelinding</b> melintasi jalur — hindari, dan senggol tepi retakan untuk bonus <b>nyaris kena</b>. Es retak di bawah kakimu saat berlari!',
    hint: 'Analog untuk berjalan · tombol DASH untuk sprint · ikuti cahaya lantern →',
    warmth: 'KEHANGATAN', level: 'Level', best: s => `Skor terbaik: ${s}`,
    win: 'PENCAIRAN BANGKIT', winSub: (s, l) => `Kamu menyeberangi Level ${l} dengan sisa kehangatan.<br>Skor: <b>${s}</b>`,
    winAll: 'MUSIM SEMI KEMBALI', winAllSub: s => `Tiga penyeberangan selesai. Danau bernyanyi lagi.<br>Skor akhir: <b>${s}</b>`,
    lose: 'MEMBEKU', loseSub: s => `Dingin merebut lantern… kali ini.<br>Skor: <b>${s}</b>`,
    paused: 'JEDA', resume: '▶ LANJUT', restart: '↻ Ulang level', quit: 'Keluar ke menu',
    wind: 'Hembusan angin!', windWarn: d => `Angin naik ${d > 0 ? '→' : '←'} — bersiap!`,
    brazier: 'Kehangatan pulih ke 100%', crack: r => `Es retak! −${r} hangat/dtk`,
    ember: w => `+${w} hangat`, riskEmber: w => `Bara risiko! +${w} hangat`, combo: n => `Kombo bara ×${n}`,
    fork: 'Cabang di depan: teal = aman (kuras ×0,82) · oranye = bara (kuras ×1,38)',
    surgeWarn: 'Aurora naik… siap-siap kumpulkan bara!',
    surge: 'LONJAKAN AURORA — kuras −55%, skor bara ×2!',
    surgePill: s => `✦ AURORA BARA ×2 · ${s} dtk`,
    deer: 'Roh rusa menunjukkan jalur aman',
    nearMiss: p => `Nyaris kena +${p}!`, boulder: w => `Bola es! −${w} hangat`, comboLabel: n => `KOMBO BARA ×${n}`,
    levelNames: ['Penyeberangan Pertama', 'Penyeberangan Angin', 'Pencairan Panjang'],
    levelGoal: 'Capai Kuil Pencairan sebelum kehangatanmu habis',
    tut: ['Dorong analog untuk berjalan ke cahaya kuil →', 'Ikuti pilar cahaya — rangkai ◆ bara untuk kombo!', 'Ketuk DASH untuk sprint melewati celah!', 'Hindari es retak gelap — kurasnya cepat'],
    stats: (time, em, total, combo, warm) => `Waktu ${time} dtk · Bara ${em}/${total} · Kombo terbaik ×${combo} · Sisa hangat ${warm}%`
  }
};
let lang = localStorage.getItem('thawline-lang') || 'en';
const T = () => STR[lang];

// ---------- renderer / scene ----------
const isTouch = matchMedia('(pointer:coarse)').matches;
// Quality governor: HP starts Medium (30fps target), PC High/Ultra (60fps).
// ?q=low|medium|high|ultra locks a tier (QA screenshots/metrics); otherwise
// frame-time EMA steps pixelRatio/shadow/particles/fog down or up with hysteresis.
const QUALITY_TIERS = [
  { name: 'low',    pr: 1,    shadow: 512,  cast: false, snow: 0.35, fog: false, aurora: 0.45, bloom: 0 },
  { name: 'medium', pr: 1.5,  shadow: 1024, cast: true,  snow: 0.5, fog: true,  aurora: 0.8, bloom: 0.38 },
  { name: 'high',   pr: 1.85, shadow: 2048, cast: true,  snow: 1,    fog: true,  aurora: 1, bloom: 0.8 },
  { name: 'ultra',  pr: 2,    shadow: 2048, cast: true,  snow: 1,    fog: true,  aurora: 1.15, bloom: 1 }
];
const qParam = new URLSearchParams(location.search).get('q');
const quality = {
  idx: qParam ? Math.max(0, QUALITY_TIERS.findIndex(t => t.name === qParam))
              : (isTouch ? 1 : 2),
  locked: !!qParam, emaMs: 16, cool: 3, changes: 0
};
if (quality.idx < 0) quality.idx = isTouch ? 1 : 2;
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, QUALITY_TIERS[quality.idx].pr));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.info.autoReset = false; // post passes counted honestly in metrics
document.getElementById('game').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x16283f, 26, 95);
const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 300);

const hemi = new THREE.HemisphereLight(0xbfe0ff, 0x2a3d55, 1.0);
scene.add(hemi);
const moon = new THREE.DirectionalLight(0xd8ecff, 1.5);
moon.position.set(-18, 30, -12);
moon.castShadow = QUALITY_TIERS[quality.idx].cast;
moon.shadow.mapSize.set(QUALITY_TIERS[quality.idx].shadow, QUALITY_TIERS[quality.idx].shadow);
moon.shadow.camera.left = -22; moon.shadow.camera.right = 22;
moon.shadow.camera.top = 26; moon.shadow.camera.bottom = -14;
moon.shadow.camera.far = 90; moon.shadow.bias = -0.0006;
scene.add(moon); scene.add(moon.target);
const dawnGlow = new THREE.DirectionalLight(0xffb066, 0.55);
dawnGlow.position.set(6, 8, 60);
scene.add(dawnGlow);
// cool rim/backlight from ahead-left: lifts pine silhouettes + cloak edge
const rimLight = new THREE.DirectionalLight(0x9fd4ff, 0.85);
rimLight.position.set(-14, 10, 40);
scene.add(rimLight); scene.add(rimLight.target);

// ---------- procedural textures ----------
function canvasTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}
let seed = 42;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const iceTex = canvasTex(512, (g, s) => {
  const grad = g.createLinearGradient(0, 0, s, s);
  grad.addColorStop(0, '#7fb2d9'); grad.addColorStop(.5, '#a8cfe8'); grad.addColorStop(1, '#6f9fc9');
  g.fillStyle = grad; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 2600; i++) {
    g.fillStyle = `rgba(255,255,255,${0.04 + rnd() * 0.16})`;
    g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 2 + rnd() * 26, 1 + rnd() * 7, rnd() * 3, 0, 7); g.fill();
  }
  for (let i = 0; i < 46; i++) { // hairline cracks
    g.strokeStyle = `rgba(235,248,255,${0.25 + rnd() * 0.45})`; g.lineWidth = 1 + rnd();
    let x = rnd() * s, y = rnd() * s; g.beginPath(); g.moveTo(x, y);
    for (let j = 0; j < 7; j++) { x += (rnd() - .5) * 90; y += (rnd() - .5) * 90; g.lineTo(x, y); }
    g.stroke();
  }
  for (let i = 0; i < 300; i++) {
    g.fillStyle = `rgba(30,70,110,${0.05 + rnd() * 0.12})`;
    g.beginPath(); g.arc(rnd() * s, rnd() * s, 1 + rnd() * 4, 0, 7); g.fill();
  }
}, 3);
const snowTex = canvasTex(256, (g, s) => {
  g.fillStyle = '#e8f2fb'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1800; i++) {
    g.fillStyle = rnd() > .5 ? `rgba(255,255,255,${rnd() * .8})` : `rgba(170,200,230,${rnd() * .35})`;
    g.fillRect(rnd() * s, rnd() * s, 2, 2);
  }
}, 8);
const crackTex = canvasTex(256, (g, s) => {
  g.fillStyle = '#0d2c47'; g.fillRect(0, 0, s, s);
  const rg = g.createRadialGradient(s/2, s/2, 8, s/2, s/2, s/2);
  rg.addColorStop(0, 'rgba(20,80,120,.9)'); rg.addColorStop(1, 'rgba(8,30,52,0)');
  g.fillStyle = rg; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = `rgba(200,235,255,${0.5 + rnd() * 0.5})`; g.lineWidth = 1 + rnd() * 2;
    let x = s/2 + (rnd() - .5) * 60, y = s/2 + (rnd() - .5) * 60;
    g.beginPath(); g.moveTo(x, y);
    const a = rnd() * Math.PI * 2;
    for (let j = 0; j < 6; j++) { x += Math.cos(a + (rnd() - .5)) * 26; y += Math.sin(a + (rnd() - .5)) * 26; g.lineTo(x, y); }
    g.stroke();
  }
});
const robeTex = canvasTex(256, (g, s) => {
  g.fillStyle = '#9c3d47'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(${40 + rnd() * 60},10,16,${rnd() * .3})`;
    g.fillRect(rnd() * s, rnd() * s, 3, 1);
  }
  g.fillStyle = '#f0c06a';
  for (let x = 0; x < s; x += 32) { g.beginPath(); g.moveTo(x + 16, s - 52); g.lineTo(x + 29, s - 24); g.lineTo(x + 3, s - 24); g.fill(); }
  g.fillRect(0, s - 18, s, 6); g.fillRect(0, 10, s, 4);
  g.strokeStyle = 'rgba(255,226,170,.55)'; g.lineWidth = 2;
  for (let x = 16; x < s; x += 32) { g.beginPath(); g.moveTo(x, 26); g.lineTo(x + 10, 48); g.lineTo(x, 70); g.lineTo(x - 10, 48); g.closePath(); g.stroke(); }
});
const barkTex = canvasTex(128, (g, s) => {
  g.fillStyle = '#4a3423'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 90; i++) {
    g.strokeStyle = `rgba(20,12,6,${0.3 + rnd() * 0.5})`; g.lineWidth = 1 + rnd() * 3;
    const x = rnd() * s; g.beginPath(); g.moveTo(x, 0); g.lineTo(x + (rnd() - .5) * 18, s); g.stroke();
  }
}, 2);

// PBR companion maps (linear, no sRGB): procedural normal + roughness so
// ice/snow/bark/needles catch light instead of reading as flat plastic.
function dataTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}
function normalTex(size, strokes, repeat, strength = 1) {
  return dataTex(size, (g, s) => {
    g.fillStyle = 'rgb(128,128,255)'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < strokes; i++) {
      const r = 128 + (rnd() - .5) * 150 * strength;
      const gr = 128 + (rnd() - .5) * 150 * strength;
      g.strokeStyle = `rgba(${r|0},${gr|0},255,${0.25 + rnd() * 0.5})`;
      g.lineWidth = 1 + rnd() * 3;
      const x = rnd() * s, y = rnd() * s, a = rnd() * 6.28, len = 6 + rnd() * 34;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
    }
    for (let i = 0; i < strokes / 3; i++) { // pits / sparkle facets
      g.fillStyle = `rgba(${90 + rnd() * 80|0},${90 + rnd() * 80|0},255,.55)`;
      g.beginPath(); g.arc(rnd() * s, rnd() * s, 1 + rnd() * 4, 0, 7); g.fill();
    }
  }, repeat);
}
function roughTex(size, base, spread, repeat) {
  return dataTex(size, (g, s) => {
    g.fillStyle = `rgb(${base},${base},${base})`; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const v = Math.max(0, Math.min(255, base + (rnd() - .5) * spread)) | 0;
      g.fillStyle = `rgba(${v},${v},${v},${0.2 + rnd() * 0.5})`;
      g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 3 + rnd() * 30, 2 + rnd() * 10, rnd() * 3, 0, 7); g.fill();
    }
  }, repeat);
}
const iceNormal = normalTex(256, 1500, 3, 0.8);
const iceRough = roughTex(256, 95, 130, 3);       // polished lanes + frosty patches
const snowNormal = normalTex(256, 2200, 8, 0.55);
const snowRough = roughTex(256, 225, 55, 8);
const barkNormal = normalTex(128, 900, 2, 1.2);
const robeNormal = normalTex(128, 700, 1, 0.5);
const needleTex = canvasTex(256, (g, s) => {
  g.fillStyle = '#173d2c'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 5200; i++) { // needle strokes, dark base to lit tip
    const x = rnd() * s, y = rnd() * s, a = Math.PI / 2 + (rnd() - .5) * 1.5, len = 5 + rnd() * 13;
    const lit = rnd();
    g.strokeStyle = lit > .82 ? `rgba(190,225,205,${.35 + rnd() * .4})`
      : `rgba(${22 + lit * 55|0},${78 + lit * 80|0},${52 + lit * 45|0},${.5 + rnd() * .5})`;
    g.lineWidth = 1.1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); g.stroke();
  }
  for (let i = 0; i < 260; i++) { // snow dust caught in needles
    g.fillStyle = `rgba(240,248,255,${.25 + rnd() * .55})`;
    g.beginPath(); g.arc(rnd() * s, rnd() * s, .8 + rnd() * 2.4, 0, 7); g.fill();
  }
}, 2);
const needleNormal = normalTex(256, 2600, 2, 1.1);
const needleAlphaTex = (() => { // alphaTest tuft card: fan of needles
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 240; i++) {
    const x = 64 + (rnd() - .5) * 26, a = -Math.PI / 2 + (rnd() - .5) * 2.1, len = 34 + rnd() * 52;
    const lit = rnd();
    g.strokeStyle = lit > .85 ? 'rgba(205,235,215,.95)' : `rgba(${26 + lit * 50|0},${92 + lit * 75|0},${58 + lit * 40|0},.96)`;
    g.lineWidth = 1.6;
    g.beginPath(); g.moveTo(x, 126); g.lineTo(x + Math.cos(a) * len, 126 + Math.sin(a) * len); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
})();
const rockTex = canvasTex(256, (g, s) => {
  g.fillStyle = '#5d6d7d'; g.fillRect(0, 0, s, s);
  for (let i = 0; i < 1500; i++) {
    const v = 70 + rnd() * 90;
    g.fillStyle = `rgba(${v * .85|0},${v|0},${v * 1.15|0},${.25 + rnd() * .5})`;
    g.beginPath(); g.ellipse(rnd() * s, rnd() * s, 2 + rnd() * 18, 1 + rnd() * 7, rnd() * 3, 0, 7); g.fill();
  }
  for (let i = 0; i < 320; i++) { // snow in crevices
    g.fillStyle = `rgba(238,246,255,${.2 + rnd() * .6})`;
    g.fillRect(rnd() * s, rnd() * s, 2 + rnd() * 6, 1.6);
  }
}, 1);
const rockNormal = normalTex(256, 1600, 1, 1.15);

// ---------- photo PBR textures (CC0, see CREDITS.md) ----------
// Poly Haven snow_01 / pine_bark / rock_01 / pine_tree_01 twig + ambientCG
// Ice001, downloaded 1K and compressed to 512px WebP (~492 KB total).
const texLoader = new THREE.TextureLoader();
function photoTex(name, rx = 1, ry = rx, srgb = true) {
  const t = texLoader.load('assets/' + name);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
const photoSnow = photoTex('snow-diff.webp', 7, 22);
const photoSnowNor = photoTex('snow-nor.webp', 7, 22, false);
const photoSnowRough = photoTex('snow-rough.webp', 7, 22, false);
const photoIce = photoTex('ice-diff.webp', 19.3, 161.7);
const photoIceNor = photoTex('ice-nor.webp', 19.3, 161.7, false);
const photoIceRough = photoTex('ice-rough.webp', 19.3, 161.7, false);
const photoBark = photoTex('bark-diff.webp', 1, 2);
const photoBarkNor = photoTex('bark-nor.webp', 1, 2, false);
const photoRock = photoTex('rock-diff.webp', 2, 2);
const photoRockNor = photoTex('rock-nor.webp', 2, 2, false);
const photoTwig = photoTex('pine-twig.webp');
photoTwig.wrapS = photoTwig.wrapT = THREE.ClampToEdgeWrapping;

// ---------- sky, aurora, stars ----------
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(220, 12, 8),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: 'varying vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: `varying vec3 vP; uniform float uTime;
      void main(){
        float h = normalize(vP).y;
        vec3 deep = vec3(0.02,0.06,0.16);
        vec3 mid  = vec3(0.10,0.22,0.42);
        vec3 dawn = vec3(0.98,0.55,0.28);
        vec3 col = mix(mid, deep, smoothstep(0.05,0.65,h));
        float sun = pow(max(0.0, dot(normalize(vP), normalize(vec3(0.12,0.05,1.0)))), 6.0);
        col += dawn * sun * (1.0 - smoothstep(0.0,0.45,h)) * 0.55;
        col = mix(vec3(0.55,0.68,0.85), col, smoothstep(-0.08,0.12,h));
        gl_FragColor = vec4(col,1.0);
      }`
  })
);
scene.add(sky);

const auroraMat = new THREE.ShaderMaterial({
  transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false,
  blending: THREE.AdditiveBlending,
  uniforms: { uTime: { value: 0 }, uBoost: { value: 0 } },
  vertexShader: `varying vec2 vUv; uniform float uTime;
    void main(){ vUv=uv; vec3 p=position;
      p.y += sin(uv.x*14.0+uTime*0.35)*2.2; p.z += cos(uv.x*9.0+uTime*0.22)*2.0;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0); }`,
  fragmentShader: `varying vec2 vUv; uniform float uTime; uniform float uBoost;
    void main(){
      float band = sin(vUv.x*40.0 + uTime*(0.6+uBoost*1.4) + sin(vUv.x*7.0)*3.0)*0.5+0.5;
      float rays = 0.55 + 0.45*sin(vUv.x*150.0 + uTime*(0.9+uBoost*2.2));
      float fade = smoothstep(0.0,0.3,vUv.y)*(1.0-smoothstep(0.5,1.0,vUv.y));
      vec3 col = mix(vec3(0.08,1.0,0.52), vec3(0.5,0.32,1.0), vUv.y);
      col = mix(col, vec3(0.35,1.0,0.85), uBoost*0.45);
      gl_FragColor = vec4(col, fade*(0.20+band*0.34)*rays*(1.0+uBoost*1.15));
    }`
});
const auroraMesh = mergedMesh([0, 1, 2].map(i =>
  [new THREE.PlaneGeometry(200, 34, 24, 1), [-38, 18, 55][i], 34 + i * 8, 105 + i * 22,
   0, [-0.3, 0.05, 0.4][i], 0]), auroraMat); // 3 ribbons, 1 draw call
auroraMesh.renderOrder = -1;
scene.add(auroraMesh);
// layered ground mist (fake volumetric): soft sprites drifting over the ice
const mistTex = (() => {
  const c = document.createElement('canvas'); c.width = 256; c.height = 128;
  const g = c.getContext('2d');
  for (let i = 0; i < 46; i++) {
    const x = 30 + rnd() * 196, y = 44 + rnd() * 44, r = 22 + rnd() * 46;
    const rg = g.createRadialGradient(x, y, 2, x, y, r);
    rg.addColorStop(0, 'rgba(205,228,250,.16)'); rg.addColorStop(1, 'rgba(205,228,250,0)');
    g.fillStyle = rg; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  return new THREE.CanvasTexture(c);
})();
const fogSprites = [];
for (let i = 0; i < 1; i++) {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({
    map: mistTex, transparent: true, opacity: 0.5 + (i % 3) * 0.16,
    depthWrite: false
  }));
  sp.scale.set(58, 11, 1);
  sp.position.set((i % 2 ? -1 : 1) * (3 + (i * 7) % 11), 1.5 + (i % 3) * 0.9, i * 17 - 6);
  sp.userData.phase = i * 1.37;
  scene.add(sp); fogSprites.push(sp);
}
// simple god-ray shafts slanting from the moon side through the pines
const godRays = mergedMesh([0, 1].map(i =>
  [new THREE.ConeGeometry(3.2 + i * 1.4, 46, 8, 1, true),
   -16 + i * 13, 17, 34 + i * 26, 0.18, 0, 0.52]),
  new THREE.MeshBasicMaterial({
    color: 0xbfdcff, transparent: true, opacity: 0.05,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
  })); // 2 shafts, 1 draw call
scene.add(godRays);
{ // stars
  const n = 450, pos = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const th = rnd() * Math.PI * 2, ph = Math.acos(rnd() * 0.85);
    pos.set([Math.sin(ph) * Math.cos(th) * 205, Math.cos(ph) * 205 + 4, Math.sin(ph) * Math.sin(th) * 205], i * 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xdff0ff, size: 1.15, sizeAttenuation: false, fog: false, transparent: true, opacity: .85 })));
}
{ // moon disc + halo sprite
  const moonMesh = new THREE.Mesh(new THREE.CircleGeometry(7, 32),
    new THREE.MeshBasicMaterial({ color: 0xf4f9ff, fog: false }));
  moonMesh.position.set(-72, 78, 150); moonMesh.lookAt(0, 4, 0); scene.add(moonMesh);
}

// ---------- level definition ----------
// Drain tuned from real phone play (29 Dec): L1 at 2.0/s froze 4/4 runs at
// 48–63 s before the shrine even with active dashing. L1 is now forgiving
// (1.15/s ≈ 87 s of base warmth, embers on top); L2/L3 keep real pressure.
const LEVELS = [
  { length: 84,  cracks: 7,  embers: 10, braziers: 1, drain: 1.15, wind: 0.45 }, // gentle telegraphed gusts join L1 (drain unchanged)
  { length: 112, cracks: 12, embers: 13, braziers: 2, drain: 1.9, wind: 1 },
  { length: 140, cracks: 18, embers: 16, braziers: 2, drain: 2.35, wind: 1.7 }
];
const CRACK_DRAIN_MULT = 2.6;   // was 3.1: crack penalty shown in toast/HUD
const EMBER_WARMTH = 12, RISK_EMBER_WARMTH = 18, BOULDER_WARMTH_LOSS = 4;
const PATH_HALF = 4.6;

let world = null; // group rebuilt per level
// Movie Look (video Yoga 29 Des): shared shader clock + dusk state
const movieTime = { value: 0 };
let movieDusk = 0; // 0 = dusk glow .. 1 = deep night (emissives take over)
let emberMatRef = null, crackMatRef = null;
let cracks = [], embers = [], braziers = [], shrineFlame = null;
let emberMesh = null, emberHalos = null, emberHaloPos = null;
let forks = [];
let boulders = [];

function buildWorld(levelIdx) {
  if (world) {
    scene.remove(world);
    world.traverse(o => {
      o.geometry?.dispose();
      if (o.isInstancedMesh) o.dispose();
      const mats = Array.isArray(o.material) ? o.material : (o.material ? [o.material] : []);
      for (const m of mats) m.dispose(); // maps are shared procedural textures: keep them
    });
  }
  world = new THREE.Group(); scene.add(world);
  cracks = []; embers = []; braziers = []; forks = []; boulders = [];
  const L = LEVELS[levelIdx];
  seed = 1000 + levelIdx * 777;

  // ice path (slightly domed edges via vertex lift)
  const iceGeo = new THREE.PlaneGeometry(PATH_HALF * 2 + 3, L.length + 26, 8, 24);
  const ip = iceGeo.attributes.position;
  for (let i = 0; i < ip.count; i++) {
    const x = ip.getX(i);
    // gentle irregular edge lift only (no straight bright rim / neon strip)
    const edge = Math.max(0, Math.abs(x) - PATH_HALF) / 1.5;
    ip.setZ(i, edge * edge * 0.24 + Math.sin(ip.getY(i) * 0.7 + x) * 0.015
      + edge * (Math.sin(ip.getY(i) * 1.7 + x * 2.3) * 0.1
        + Math.sin(ip.getY(i) * 4.1 - x * 3.3) * 0.045)); // noise-displaced ice lip
  }
  { // large-scale two-octave vertex tint breaks the photo-tile repeat
    const cols = new Float32Array(ip.count * 3);
    for (let i = 0; i < ip.count; i++) {
      const x = ip.getX(i), y = ip.getY(i);
      const n = 0.5 + 0.28 * Math.sin(x * 0.55 + y * 0.23) + 0.22 * Math.sin(x * -0.31 + y * 0.71 + 2.1)
        + 0.14 * Math.sin(x * 1.7 - y * 1.13);
      const frost = Math.max(0, Math.min(1, n));
      cols.set([0.72 + frost * 0.38, 0.8 + frost * 0.3, 0.92 + frost * 0.18], i * 3);
    }
    iceGeo.setAttribute('color', new THREE.BufferAttribute(cols, 3));
  }
  iceGeo.computeVertexNormals();
  const iceMat = new THREE.MeshPhysicalMaterial({
    map: photoIce, normalMap: photoIceNor, normalScale: new THREE.Vector2(0.18, 0.18),
    roughnessMap: photoIceRough, roughness: 1, metalness: 0.03, color: 0xd6e4f0,
    vertexColors: true,
    clearcoat: 0.45, clearcoatRoughness: 0.45, envMapIntensity: 0.65
  });
  // true anti-mosaic: second rotated/scaled sample of the same photo ice,
  // blended by a world-space noise mask so tile repetition breaks up.
  iceMat.onBeforeCompile = sh => {
    sh.uniforms.uMovieTime = movieTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vIceW;')
      .replace('#include <begin_vertex>',
        '#include <begin_vertex>\nvIceW = (modelMatrix * vec4(position, 1.0)).xz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec2 vIceW;\nuniform float uMovieTime;')
      .replace('#include <map_fragment>', `
        #ifdef USE_MAP
          vec4 iceA = texture2D(map, vMapUv);
          vec2 rotUv = mat2(0.72, -0.69, 0.69, 0.72) * vIceW * 0.055
                     + vec2(vIceW.y * 0.013, -vIceW.x * 0.017);
          vec4 iceB = texture2D(map, rotUv);
          float iceMask = 0.5 + 0.5 * sin(vIceW.x * 0.42 + sin(vIceW.y * 0.31) * 2.4)
                                * sin(vIceW.y * 0.23 + sin(vIceW.x * 0.57) * 1.8);
          iceMask = smoothstep(0.18, 0.82, iceMask);
          diffuseColor *= mix(iceA, iceB, iceMask * 0.75);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.60, 0.71, 0.85), 0.16);
          // Movie Look 6: slow meltwater sheen bands drifting over the ice
          float sheen = pow(0.5 + 0.5 * sin(vIceW.y * 0.55 - uMovieTime * 0.7
            + sin(vIceW.x * 1.4) * 1.6), 6.0);
          diffuseColor.rgb += vec3(0.10, 0.17, 0.24) * sheen;
        #endif`);
  };
  const ice = new THREE.Mesh(iceGeo, iceMat);
  ice.rotation.x = -Math.PI / 2; ice.position.z = L.length / 2 - 6;
  ice.receiveShadow = true; world.add(ice);

  // snow banks both sides + far shore
  const snowMat = new THREE.MeshStandardMaterial({
    map: photoSnow, normalMap: photoSnowNor, normalScale: new THREE.Vector2(0.75, 0.75),
    roughnessMap: photoSnowRough, roughness: 1, color: 0x93a9c2
  });
  for (const side of [-1, 1]) {
    const bankGeo = new THREE.PlaneGeometry(46, L.length + 60, 11, 26);
    const bp = bankGeo.attributes.position;
    for (let i = 0; i < bp.count; i++) {
      const x = bp.getX(i), y = bp.getY(i);
      // height rises away from the ice edge (u = metres from shoreline),
      // wavy shoreline so no straight bright strip reads along the path
      const u = side > 0 ? x + 23 : 23 - x;
      const rise = Math.pow(Math.min(Math.max(u - Math.sin(y * 0.55 + side * 2) * 1.8, 0) / 18, 1), 1.4) * 3.4;
      // Movie Look 1: multi-octave noise displacement — cliff/bank reads
      // as rough rock-snow, not a smooth ramp (vertex noise + normals)
      const nz = Math.sin(y * 0.35 + side * 3 + x * 0.5) * 0.34
        + Math.sin(y * 1.13 + x * 0.91 + side) * 0.21
        + Math.sin(y * 2.7 - x * 1.9) * 0.11
        + Math.sin(y * 5.3 + x * 3.7) * 0.05;
      bp.setZ(i, rise + nz * Math.min(u / 8, 1) + rnd() * 0.1 - 0.16);
    }
    bankGeo.computeVertexNormals();
    const bank = new THREE.Mesh(bankGeo, snowMat);
    bank.rotation.x = -Math.PI / 2;
    bank.position.set(side * (PATH_HALF + 24.5), -0.12, L.length / 2 - 6);
    bank.receiveShadow = true; world.add(bank);
  }
  const shore = new THREE.Mesh(new THREE.PlaneGeometry(120, 40), snowMat);
  shore.rotation.x = -Math.PI / 2; shore.position.set(0, 0.02, L.length + 16);
  shore.receiveShadow = true; world.add(shore);

  // pine forest: real branch structure, no dominant cones. Tapered trunk +
  // whorled drooping branch cylinders (instanced) + photo twig cards laid
  // along each branch + a narrow dark inner core for depth + snow pads only
  // on the upper side of some branches. Per-tree height/lean/colour/sparseness
  // vary; everything instanced (5 draw calls for the whole forest).
  const treeCount = 43, WHORLS = 6, PER = 4, BR = WHORLS * PER;
  const trunkGeo = new THREE.CylinderGeometry(0.07, 0.27, 3.7, 7, 1, true);
  trunkGeo.translate(0, 1.85, 0);
  const branchGeo = new THREE.CylinderGeometry(0.012, 0.05, 1, 3, 1, true);
  branchGeo.translate(0, 0.5, 0); // origin at branch base, +Y along branch
  const cardGeo = new THREE.PlaneGeometry(1, 1);
  cardGeo.translate(0, 0.5, 0); // origin at twig base, +Y along twig
  const coreGeo = new THREE.ConeGeometry(0.4, 3.3, 7, 1, true);
  const padGeo = new THREE.CircleGeometry(0.5, 5);
  const trunkMat = new THREE.MeshStandardMaterial({
    map: photoBark, normalMap: photoBarkNor, normalScale: new THREE.Vector2(1.1, 1.1), roughness: 1
  });
  const branchMat = new THREE.MeshStandardMaterial({
    map: photoBark, roughness: 1, color: 0x8a7460
  });
  const coreMat = new THREE.MeshStandardMaterial({
    map: needleTex, normalMap: needleNormal, normalScale: new THREE.Vector2(0.8, 0.8),
    roughness: 0.96, color: 0xa8c8ae, emissive: 0x14301e, emissiveIntensity: 0.95
  });
  const cardMat = new THREE.MeshStandardMaterial({
    map: photoTwig, alphaTest: 0.2, side: THREE.DoubleSide, roughness: 0.95,
    color: 0xffffff, emissive: 0x24482e, emissiveIntensity: 1.45
  });
  const padMat = new THREE.MeshStandardMaterial({
    map: photoSnow, normalMap: photoSnowNor, normalScale: new THREE.Vector2(0.35, 0.35),
    roughness: 1, color: 0xe2eefc, emissive: 0x2a3d55, emissiveIntensity: 0.35
  });
  const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, treeCount);
  const cores = new THREE.InstancedMesh(coreGeo, coreMat, treeCount);
  const branches = new THREE.InstancedMesh(branchGeo, branchMat, treeCount * BR);
  const cards = new THREE.InstancedMesh(cardGeo, cardMat, treeCount * (BR + 12));
  let cardI = 0;
  const pads = new THREE.InstancedMesh(padGeo, padMat, treeCount * 8);
  const blobMat = new THREE.MeshBasicMaterial({ color: 0x0a1c30, transparent: true, opacity: 0.34, depthWrite: false });
  const blobs = new THREE.InstancedMesh(new THREE.CircleGeometry(1.35, 8), blobMat, treeCount);
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  const col = new THREE.Color();
  const up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(),
    bx = new THREE.Vector3(), bz = new THREE.Vector3(), basis = new THREE.Matrix4();
  let padI = 0;
  for (let i = 0; i < treeCount; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (PATH_HALF + 2.6 + rnd() * 17);
    const z = -12 + rnd() * (L.length + 34);
    const s = 0.8 + rnd() * 1.55;
    const sparse = rnd() < 0.14 ? 0.45 : 1; // a few thin/dead-looking pines
    const yBase = Math.pow(Math.min(Math.max(Math.abs(x) - PATH_HALF - 1.5, 0) / 18, 1), 1.4) * 3.4 - 0.2;
    const rotY = rnd() * 6.28, leanX = (rnd() - .5) * 0.07, leanZ = (rnd() - .5) * 0.07;
    e.set(leanX, rotY, leanZ); q.setFromEuler(e);
    m4.compose(v.set(x, yBase, z), q, sc.set(s, s * (0.92 + rnd() * 0.3), s));
    trunks.setMatrixAt(i, m4);
    col.setHSL(0.07, 0.25, 0.72 + rnd() * 0.3); trunks.setColorAt(i, col);
    m4.compose(v.set(x, yBase + 2.55 * s, z), q, sc.set(s * sparse, s, s * sparse));
    cores.setMatrixAt(i, m4);
    // far LOD lift: distant pines get moonlit blue-green tint instead of
    // reading as flat dark silhouettes against the snow banks
    const farF = Math.min(1, Math.max(0, (Math.abs(x) - PATH_HALF - 6) / 13));
    col.setHSL(0.36 + farF * 0.09 + rnd() * 0.03, 0.2 - farF * 0.06,
      0.6 + farF * 0.34 + rnd() * 0.3); cores.setColorAt(i, col);
    for (let k = 0; k < WHORLS; k++) {
      const f = k / (WHORLS - 1);                    // 0 bottom .. 1 top
      const wy = yBase + (1.05 + k * 0.58) * s;
      const blen = (1.75 - f * 1.05) * s * (0.85 + rnd() * 0.35);
      for (let j = 0; j < PER; j++) {
        const idx = i * BR + k * PER + j;
        const a = rotY + (j / PER) * 6.283 + k * 0.85 + (rnd() - .5) * 0.55;
        const pitch = -0.42 + f * 0.85 + (rnd() - .5) * 0.22; // droop low, lift high
        dir.set(Math.cos(a) * Math.cos(pitch), Math.sin(pitch), Math.sin(a) * Math.cos(pitch)).normalize();
        q.setFromUnitVectors(up, dir);
        // far LOD: branch cylinders invisible at distance, cards carry it
        if (farF > 0.7) m4.compose(v.set(x, wy, z), q, sc.set(0.0001, 0.0001, 0.0001));
        else m4.compose(v.set(x, wy, z), q, sc.set(s, blen, s));
        branches.setMatrixAt(idx, m4);
        // twig card laid along the outer 2/3 of the branch, random roll
        bx.crossVectors(up, dir);
        if (bx.lengthSq() < 0.01) bx.set(1, 0, 0); bx.normalize();
        bz.crossVectors(bx, dir).normalize();
        basis.makeBasis(bx, dir, bz); q.setFromRotationMatrix(basis);
        const roll = new THREE.Quaternion().setFromAxisAngle(dir, (rnd() - .5) * 1.5);
        q.premultiply(roll);
        const cw = (1.45 - f * 0.4) * s * sparse * (0.9 + rnd() * 0.5);
        // two layered cards on lower/mid whorls (offset roll + snowier tint
        // on the upper layer), one on top whorls — denser, brighter canopy
        const layers = k < 3 && farF < 0.55 ? 2 : 1; // far LOD: 1 card layer
        for (let lay = 0; lay < layers; lay++) {
          const q2 = q.clone();
          if (lay) q2.premultiply(new THREE.Quaternion().setFromAxisAngle(dir, 1.15 + rnd() * 0.5));
          const off = 0.22 + lay * 0.24;
          m4.compose(
            v.set(x + dir.x * blen * off, wy + dir.y * blen * off + lay * 0.05 * s, z + dir.z * blen * off),
            q2, sc.set(cw * (1 - lay * 0.16), blen * (0.95 - lay * 0.12), 1));
          cards.setMatrixAt(cardI, m4);
          const snowy = rnd();
          if (lay && snowy > 0.55) col.setHSL(0.55, 0.18, 0.92 + rnd() * 0.14); // snow-dusted blue-green
          else col.setHSL(0.33 + farF * 0.1 + rnd() * 0.07, 0.2 + rnd() * 0.16 - farF * 0.05,
            0.88 + farF * 0.3 + rnd() * 0.3);
          cards.setColorAt(cardI, col);
          cardI++;
        }
        // snow pad resting on top of some lower/mid branches only
        if (padI < treeCount * 8 && k < 5 && rnd() < 0.38) {
          e.set(-Math.PI / 2 + (rnd() - .5) * 0.35, 0, -a + (rnd() - .5) * 0.6); q.setFromEuler(e);
          const pd = 0.45 + rnd() * 0.35;
          m4.compose(
            v.set(x + dir.x * blen * pd, wy + dir.y * blen * pd + 0.07 * s, z + dir.z * blen * pd),
            q, sc.set(blen * 0.55, blen * 0.3, 1));
          pads.setMatrixAt(padI++, m4);
        }
      }
    }
    e.set(-Math.PI / 2, 0, 0); q.setFromEuler(e);
    m4.compose(v.set(x, yBase + 0.06, z), q, sc.set(s * 1.3, s * 1.3, 1));
    blobs.setMatrixAt(i, m4);
  }
  pads.count = padI; cards.count = cardI;
  trunks.castShadow = true; cores.receiveShadow = true; pads.receiveShadow = true;
  world.add(trunks, cores, branches, cards, pads, blobs);

  // shoreline snow mounds + wind-blown snow patches on the ice edge:
  // breaks the straight bank line and the ice mosaic at the same time.
  const moundGeo = new THREE.SphereGeometry(0.6, 5, 3);
  const mounds = new THREE.InstancedMesh(moundGeo, padMat, 44);
  for (let i = 0; i < 44; i++) {
    const side = i % 2 ? 1 : -1;
    const s = 0.55 + rnd() * 1.35;
    e.set(0, rnd() * 6.28, 0); q.setFromEuler(e);
    m4.compose(
      v.set(side * (PATH_HALF + 0.7 + rnd() * 2.6), -0.12, -8 + rnd() * (L.length + 24)),
      q, sc.set(s * (1 + rnd() * 0.8), s * 0.46, s));
    mounds.setMatrixAt(i, m4);
  }
  mounds.receiveShadow = true; world.add(mounds);
  const patchGeo = new THREE.SphereGeometry(0.7, 7, 3);
  { const pp = patchGeo.attributes.position, seenP = new Map();
    for (let i = 0; i < pp.count; i++) {
      const a = Math.atan2(pp.getZ(i), pp.getX(i)).toFixed(2);
      if (!seenP.has(a)) seenP.set(a, 0.68 + rnd() * 0.62); // jagged noise edge
      const d = seenP.get(a);
      pp.setXYZ(i, pp.getX(i) * d, Math.max(pp.getY(i), -0.08), pp.getZ(i) * d);
    }
    patchGeo.computeVertexNormals(); }
  const patchMat = new THREE.MeshStandardMaterial({
    map: photoSnow, roughness: 1, color: 0xd4e2f0,
    transparent: true, opacity: 0.62, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -1
  });
  const patches = new THREE.InstancedMesh(patchGeo, patchMat, 40);
  for (let i = 0; i < 40; i++) {
    const side = i % 2 ? 1 : -1;
    e.set(0, rnd() * 6.28, 0); q.setFromEuler(e);
    const s = 0.55 + rnd() * 1.4;
    m4.compose(
      v.set(side * (PATH_HALF - 0.6 - rnd() * 2.4), -0.02, -6 + rnd() * (L.length + 18)),
      q, sc.set(s, s * 0.16, s * (0.5 + rnd() * 0.55))); // domed thickness
    patches.setMatrixAt(i, m4);
  }
  patches.receiveShadow = true; world.add(patches);

  // rocks
  const rockGeo = new THREE.IcosahedronGeometry(0.72, 0);
  { // displace vertices so no two silhouettes read as a plain polyhedron
    const rp = rockGeo.attributes.position, seen = new Map();
    for (let i = 0; i < rp.count; i++) {
      const key = [rp.getX(i), rp.getY(i), rp.getZ(i)].map(n => n.toFixed(3)).join(',');
      if (!seen.has(key)) {
        const vx = rp.getX(i), vy = rp.getY(i), vz = rp.getZ(i);
        seen.set(key, 0.86 + Math.sin(vx * 5.1 + vy * 3.3) * 0.14
          + Math.sin(vy * 8.7 - vz * 6.1) * 0.09 + rnd() * 0.16);
      }
      const d = seen.get(key);
      rp.setXYZ(i, rp.getX(i) * d, rp.getY(i) * d * 0.82, rp.getZ(i) * d);
    }
    rockGeo.computeVertexNormals();
  }
  const rockMat = new THREE.MeshStandardMaterial({
    map: photoRock, normalMap: photoRockNor, normalScale: new THREE.Vector2(1, 1),
    roughness: 0.93, color: 0x9fb2c4, flatShading: true
  });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 30);
  for (let i = 0; i < 30; i++) {
    const side = i % 2 ? 1 : -1;
    const x = side * (PATH_HALF + 0.55 + rnd() * 5.5);
    const s = 0.4 + rnd() * 1.3;
    e.set(rnd() * 3, rnd() * 3, rnd() * 3); q.setFromEuler(e);
    m4.compose(v.set(x, s * 0.32, -8 + rnd() * (L.length + 22)), q, sc.set(s, s * 0.75, s));
    rocks.setMatrixAt(i, m4);
  }
  rocks.castShadow = rocks.receiveShadow = true; world.add(rocks);

  // crack zones with visual depth: sunken dark water, bright fractured rim
  // ring, tilted ice plates and shards around the lip.
  const crackMat = new THREE.MeshPhysicalMaterial({
    map: crackTex, transparent: true, roughness: 0.12, metalness: 0.05,
    clearcoat: 0.8, clearcoatRoughness: 0.2,
    emissive: 0x0a2e4a, emissiveIntensity: 0.5, depthWrite: false
  });
  crackMatRef = crackMat;
  // Movie Look 6: crack water moves — scrolling ripple + foam ring that
  // breathes at the fractured lip (uv radial distance from disc centre)
  crackMat.onBeforeCompile = sh => {
    sh.uniforms.uMovieTime = movieTime;
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform float uMovieTime;')
      .replace('#include <map_fragment>', `
        #ifdef USE_MAP
          vec2 cuv = vMapUv - 0.5;
          float cr = length(cuv) * 2.0;
          vec2 scroll = vec2(uMovieTime * 0.016, uMovieTime * 0.011);
          vec4 cw1 = texture2D(map, vMapUv + scroll);
          vec4 cw2 = texture2D(map, vMapUv * 1.7 - scroll * 1.6);
          diffuseColor *= mix(cw1, cw2, 0.45);
          float foam = smoothstep(0.62, 0.92, cr)
            * (0.5 + 0.5 * sin(cr * 26.0 - uMovieTime * 2.6
              + sin(atan(cuv.y, cuv.x) * 7.0) * 2.2));
          diffuseColor.rgb += vec3(0.55, 0.72, 0.88) * foam * 0.5;
          float glint = pow(0.5 + 0.5 * sin((vMapUv.x + vMapUv.y) * 40.0
            - uMovieTime * 1.8), 8.0) * (1.0 - cr) * 0.35;
          diffuseColor.rgb += vec3(0.3, 0.5, 0.7) * glint;
        #endif`);
  };
  const rimMat = new THREE.MeshPhysicalMaterial({
    color: 0xd9efff, map: iceTex, normalMap: iceNormal,
    normalScale: new THREE.Vector2(0.9, 0.9), roughness: 0.38,
    clearcoat: 0.55, transparent: true, opacity: 0.96
  });
  const shadowRingMat = new THREE.MeshBasicMaterial({
    color: 0x06182c, transparent: true, opacity: 0.55, depthWrite: false
  });
  const shardXforms = [], plateXforms = [], crackXforms = [];
  for (let i = 0; i < L.cracks; i++) {
    const rx = 1.5 + rnd() * 1.5, rz = 1.9 + rnd() * 1.8;
    const x = (rnd() * 2 - 1) * (PATH_HALF - rx * 0.55);
    const z = 13 + (L.length - 24) * (i + 0.5 + (rnd() - .5) * 0.7) / L.cracks;
    const rot = rnd() * 6.28;
    crackXforms.push({ x, z, rx, rz, rot });
    for (let j = 0; j < 6; j++) {
      const a = rnd() * 6.28;
      shardXforms.push({
        x: x + Math.cos(a) * rx * 0.95, z: z + Math.sin(a) * rz * 0.95,
        s: 0.7 + rnd() * 1.0, rx: (rnd() - .5) * 0.9, ry: rnd() * 3, rz: (rnd() - .5) * 0.9
      });
    }
    for (let j = 0; j < 3; j++) {
      const a = rnd() * 6.28;
      plateXforms.push({
        x: x + Math.cos(a) * rx * 0.82, z: z + Math.sin(a) * rz * 0.82,
        s: 0.65 + rnd() * 0.8, tilt: 0.25 + rnd() * 0.55, ry: -a + (rnd() - .5)
      });
    }
    cracks.push({ x, z, rx, rz });
  }
  {
    // jagged polygon crack outline (shared geometry, per-instance scale/rot
    // still varies): radius noise per angle kills the perfect-ellipse read
    const jag = (inner, outer, seg = 14) => {
      const posA = [], uvA = [], idxA = [];
      const radii = Array.from({ length: seg }, () => 0.72 + rnd() * 0.5);
      for (let i = 0; i <= seg; i++) {
        const a = i / seg * Math.PI * 2, r = radii[i % seg];
        posA.push(Math.cos(a) * inner * r, Math.sin(a) * inner * r, 0,
                  Math.cos(a) * outer * r, Math.sin(a) * outer * r, 0);
        uvA.push(0.5 + Math.cos(a) * inner * r / 2, 0.5 + Math.sin(a) * inner * r / 2,
                 0.5 + Math.cos(a) * outer * r / 2, 0.5 + Math.sin(a) * outer * r / 2);
        if (i < seg) { const b = i * 2; idxA.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); }
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(posA, 3));
      g.setAttribute('uv', new THREE.Float32BufferAttribute(uvA, 2));
      g.setIndex(idxA); g.computeVertexNormals();
      return g;
    };
    const discMesh = new THREE.InstancedMesh(jag(0, 0.9), crackMat, crackXforms.length);
    const shadowMesh = new THREE.InstancedMesh(jag(0.78, 1.08), shadowRingMat, crackXforms.length);
    const rimMesh = new THREE.InstancedMesh(jag(0.88, 1.1), rimMat, crackXforms.length);
    crackXforms.forEach((t, i) => {
      e.set(-Math.PI / 2, 0, t.rot); q.setFromEuler(e);
      m4.compose(v.set(t.x, 0.02, t.z), q, sc.set(t.rx, t.rz, 1)); discMesh.setMatrixAt(i, m4);
      m4.compose(v.set(t.x, 0.032, t.z), q, sc.set(t.rx, t.rz, 1)); shadowMesh.setMatrixAt(i, m4);
      m4.compose(v.set(t.x, 0.055, t.z), q, sc.set(t.rx, t.rz, 1)); rimMesh.setMatrixAt(i, m4);
    });
    rimMesh.receiveShadow = true;
    world.add(discMesh, shadowMesh, rimMesh);
    const shardMesh = new THREE.InstancedMesh(
      new THREE.ConeGeometry(0.16, 0.85, 4, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xcfe9fa, normalMap: iceNormal, roughness: 0.22,
        clearcoat: 0.6, transparent: true, opacity: 0.94
      }),
      shardXforms.length);
    shardXforms.forEach((t, i) => {
      e.set(t.rx, t.ry, t.rz); q.setFromEuler(e);
      m4.compose(v.set(t.x, 0.24, t.z), q, sc.set(t.s, t.s, t.s));
      shardMesh.setMatrixAt(i, m4);
    });
    world.add(shardMesh);
    const plateMesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.85, 0.09, 0.62),
      new THREE.MeshPhysicalMaterial({
        color: 0xbfe0f5, map: iceTex, normalMap: iceNormal,
        roughness: 0.3, clearcoat: 0.65
      }),
      plateXforms.length);
    plateXforms.forEach((t, i) => {
      e.set(t.tilt, t.ry, (rnd() - .5) * 0.4); q.setFromEuler(e);
      m4.compose(v.set(t.x, 0.14, t.z), q, sc.set(t.s, 1, t.s));
      plateMesh.setMatrixAt(i, m4);
    });
    plateMesh.receiveShadow = true; world.add(plateMesh);
  }

  // route forks (L2/L3): a centre ice divider splits the corridor for ~14 m.
  // Teal posts = safe lane (slower drain), orange posts = ember lane (faster
  // drain + bonus risk embers). Divider blocks the centre only inside the
  // zone; both lanes stay wide and fair, choice is telegraphed by posts.
  if (levelIdx >= 1) {
    const forkDefs = levelIdx === 1
      ? [{ z: 52, safe: -1 }]
      : [{ z: 46, safe: 1 }, { z: 94, safe: -1 }];
    const iceBlockMat = new THREE.MeshPhysicalMaterial({
      color: 0xbfe0f5, map: iceTex, normalMap: iceNormal, roughness: 0.32, clearcoat: 0.6
    });
    const safeMat = new THREE.MeshStandardMaterial({ color: 0x1d5c57, emissive: 0x18e0c8, emissiveIntensity: 1.5, roughness: 0.5 });
    const riskMat = new THREE.MeshStandardMaterial({ color: 0x6b2d10, emissive: 0xff7a20, emissiveIntensity: 1.7, roughness: 0.5 });
    const blocks = [], safeParts = [], riskParts = [];
    for (const fd of forkDefs) {
      forks.push({ z0: fd.z, z1: fd.z + 14, safe: fd.safe, told: false });
      for (let i = 0; i < 6; i++) {
        const zz = fd.z + 1 + i * 2.4;
        blocks.push([new THREE.IcosahedronGeometry(0.85, 0), (rnd() - .5) * 0.3, 0.55, zz,
          rnd() * 0.6, rnd() * 3, rnd() * 0.6, 0.75, 1.25 + rnd() * 0.5, 1.15]);
        blocks.push([new THREE.ConeGeometry(0.34, 1.5, 5), (rnd() - .5) * 0.5, 1.15, zz + 0.9,
          (rnd() - .5) * 0.35, 0, (rnd() - .5) * 0.35]);
      }
      for (const zz of [fd.z - 1.2, fd.z + 15.2]) {
        safeParts.push([new THREE.CylinderGeometry(0.07, 0.09, 1.5, 7), fd.safe * 2.5, 0.75, zz]);
        safeParts.push([new THREE.OctahedronGeometry(0.2, 0), fd.safe * 2.5, 1.72, zz]);
        riskParts.push([new THREE.CylinderGeometry(0.07, 0.09, 1.5, 7), -fd.safe * 2.5, 0.75, zz]);
        riskParts.push([new THREE.OctahedronGeometry(0.24, 0), -fd.safe * 2.5, 1.72, zz]);
      }
    }
    const div = mergedMesh(blocks, iceBlockMat);
    div.castShadow = div.receiveShadow = true; world.add(div);
    world.add(mergedMesh(safeParts, safeMat));
    world.add(mergedMesh(riskParts, riskMat));
  }

  // embers: one InstancedMesh + one Points halo layer (was 2 calls per ember)
  const emberGeo = new THREE.OctahedronGeometry(0.3, 0);
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xffffff, emissive: 0xff6a00, emissiveIntensity: 2.2,
    roughness: 0.3, flatShading: true
  });
  emberMatRef = emberMat;
  emberMesh = new THREE.InstancedMesh(emberGeo, emberMat, L.embers);
  emberHaloPos = new Float32Array(L.embers * 3);
  for (let i = 0; i < L.embers; i++) {
    // every 4th ember is a big RISK ember hovering over a crack lip:
    // safe route = skip it, greedy route = dive in for +16 warmth/+90.
    const risk = i % 4 === 3 && cracks.length > 0;
    let x = (rnd() * 2 - 1) * (PATH_HALF - 0.9);
    let z = 8 + (L.length - 14) * (i + 0.5) / L.embers + (rnd() - .5) * 4;
    if (risk) {
      const c = cracks[Math.floor(rnd() * cracks.length)];
      const a = rnd() * 6.28;
      x = THREE.MathUtils.clamp(c.x + Math.cos(a) * c.rx * 0.55, -PATH_HALF + 0.5, PATH_HALF - 0.5);
      z = c.z + Math.sin(a) * c.rz * 0.55;
    }
    // opening arc (L1): first 3 embers form a gentle S-curve in the first
    // 16 m so the first 15 s teach chaining with a guaranteed combo, not luck
    if (levelIdx === 0 && i < 3) {
      const arc = [[-1.2, 6], [0.9, 11], [-0.6, 16]][i];
      x = arc[0]; z = arc[1];
    }
    // fork bonus: embers 1,2 (and 5,6 on L3) move to the orange lane
    let forkRisk = false;
    if (forks.length && !risk) {
      const slot = forks.length > 1 ? [1, 2, 5, 6].indexOf(i) : [1, 2].indexOf(i);
      if (slot >= 0) {
        const fk = forks[Math.min(forks.length - 1, Math.floor(slot / 2))];
        x = -fk.safe * (2.1 + rnd() * 1.2);
        z = fk.z0 + 3.5 + (slot % 2) * 7 + rnd() * 2;
        forkRisk = true;
      }
    }
    embers.push({ idx: i, x, z, taken: false, risk: risk || forkRisk, phase: rnd() * 6.28 });
    emberMesh.setColorAt(i, new THREE.Color((risk || forkRisk) ? 0xff5a20 : 0xff8a30));
    emberHaloPos.set([x, 0.95, z], i * 3);
  }
  world.add(emberMesh);
  const haloGeo = new THREE.BufferGeometry();
  haloGeo.setAttribute('position', new THREE.BufferAttribute(emberHaloPos, 3));
  emberHalos = new THREE.Points(haloGeo, new THREE.PointsMaterial({
    map: glowTex, color: 0xffa040, size: 2.3, transparent: true, opacity: 0.75,
    blending: THREE.AdditiveBlending, depthWrite: false, sizeAttenuation: true
  }));
  world.add(emberHalos);

  // braziers (checkpoints)
  for (let i = 0; i < L.braziers; i++) {
    const z = L.length * (i + 1) / (L.braziers + 1);
    const x = (i % 2 ? -1 : 1) * (PATH_HALF - 1.15);
    const g = makeBrazier(); g.position.set(x, 0, z); world.add(g);
    braziers.push({ group: g, x, z, used: false, flame: g.userData.flame, light: g.userData.light, ring: g.userData.ring, sparkCd: 0 });
  }

  // rolling ice boulders: moving obstacles crossing the corridor on a
  // readable sine path (shadow + rumble telegraph). L1 gets 3 so the first
  // crossing already has rhythm: dodge, near-miss, dash through the gap.
  {
    const count = [3, 4, 5][levelIdx];
    const bGeo = new THREE.IcosahedronGeometry(0.78, 1);
    { // noise-displaced rolling ice: no smooth billiard balls
      const bp2 = bGeo.attributes.position, seenB = new Map();
      for (let i = 0; i < bp2.count; i++) {
        const key = [bp2.getX(i), bp2.getY(i), bp2.getZ(i)].map(n => n.toFixed(3)).join(',');
        if (!seenB.has(key)) {
          const vx = bp2.getX(i), vy = bp2.getY(i), vz = bp2.getZ(i);
          seenB.set(key, 0.9 + Math.sin(vx * 6.3 + vz * 4.1) * 0.09
            + Math.sin(vy * 9.7 - vx * 5.3) * 0.06);
        }
        const d = seenB.get(key);
        bp2.setXYZ(i, bp2.getX(i) * d, bp2.getY(i) * d, bp2.getZ(i) * d);
      }
      bGeo.computeVertexNormals();
    }
    const bMat = new THREE.MeshPhysicalMaterial({
      color: 0xd6ecfa, map: iceTex, normalMap: iceNormal,
      roughness: 0.34, clearcoat: 0.55, flatShading: true
    });
    const trackMat = new THREE.MeshBasicMaterial({ color: 0x9fd4ff, transparent: true,
      opacity: 0.16, depthWrite: false });
    const trackParts = [];
    const bMesh = new THREE.InstancedMesh(bGeo, bMat, count); // 1 call + 1 shadow
    bMesh.castShadow = bMesh.receiveShadow = true;
    bMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    world.add(bMesh);
    for (let i = 0; i < count; i++) {
      const z = 20 + (L.length - 34) * (i + 0.5) / count;
      const bs = 0.82 + rnd() * 0.5; // size variety: read the big ones early
      // faint worn track across the ice: crossing line telegraphed (merged, 1 call)
      trackParts.push([new THREE.PlaneGeometry(PATH_HALF * 2 - 0.6, 0.5), 0, 0.035, z, -Math.PI / 2, 0, 0]);
      boulders.push({ mesh: bMesh, idx: i, bs, rotZ: 0, z, x: 0, prevX: 0, phase: rnd() * 6.28, r: 0.78 * bs,
        speed: 0.5 + levelIdx * 0.14 + rnd() * 0.34, amp: PATH_HALF - 0.9,
        hitCd: 0, nearDone: false });
    }
    world.add(mergedMesh(trackParts, trackMat));
  }

  // thaw shrine at the far shore
  const shrine = makeShrine();
  shrine.position.set(0, 0, L.length + 3.5);
  world.add(shrine);
  shrineFlame = shrine.userData.flame;
  // Movie Look 7: volumetric light cones — shrine lantern shaft + brazier
  // shafts merged into ONE additive draw call (fog-lit beams)
  {
    const coneParts = [[new THREE.ConeGeometry(2.6, 7.5, 12, 1, true), 0, 1.4, L.length + 3.5, Math.PI, 0, 0]];
    for (const b of braziers)
      coneParts.push([new THREE.ConeGeometry(1.5, 4.6, 10, 1, true), b.x, 0.6, b.z, Math.PI, 0, 0]);
    const cones = mergedMesh(coneParts, new THREE.MeshBasicMaterial({
      color: 0xffa050, transparent: true, opacity: 0.07,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
    }));
    cones.renderOrder = 3;
    world.add(cones);
  }
  return L;
}

const glowTex = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  const rg = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.35, 'rgba(255,200,120,.55)');
  rg.addColorStop(1, 'rgba(255,160,60,0)');
  g.fillStyle = rg; g.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
})();

// Merge static parts sharing one material into a single mesh (draw-call cut).
// parts: [geometry, x,y,z, rx,ry,rz, sx,sy,sz] (trailing fields optional).
function mergedMesh(parts, material) {
  const pos = [], nor = [], uv = [];
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(),
    e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  for (const p of parts) {
    const g = p[0].index ? p[0].toNonIndexed() : p[0];
    e.set(p[4] || 0, p[5] || 0, p[6] || 0); q.setFromEuler(e);
    m.compose(v.set(p[1] || 0, p[2] || 0, p[3] || 0), q,
      sc.set(p[7] ?? 1, p[8] ?? 1, p[9] ?? 1));
    g.applyMatrix4(m);
    pos.push(...g.attributes.position.array);
    nor.push(...g.attributes.normal.array);
    if (g.attributes.uv) uv.push(...g.attributes.uv.array);
    else uv.push(...new Float32Array(g.attributes.position.count * 2));
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return new THREE.Mesh(geo, material);
}

function makeFlame(scale = 1) {
  const g = new THREE.Group();
  const core = new THREE.Mesh(new THREE.ConeGeometry(0.3 * scale, 1.05 * scale, 8),
    new THREE.MeshBasicMaterial({ color: 0xffd98a, transparent: true, opacity: 0.95 }));
  core.position.y = 0.5 * scale;
  const outer = new THREE.Mesh(new THREE.ConeGeometry(0.5 * scale, 1.5 * scale, 8),
    new THREE.MeshBasicMaterial({ color: 0xff7a1e, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
  outer.position.y = 0.65 * scale;
  const halo = new THREE.Sprite(new THREE.SpriteMaterial({
    map: glowTex, color: 0xff9a40, transparent: true, opacity: 0.85,
    blending: THREE.AdditiveBlending, depthWrite: false
  }));
  halo.scale.set(4.4 * scale, 4.4 * scale, 1); halo.position.y = 0.6 * scale;
  g.add(core, outer, halo);
  g.userData = { core, outer };
  return g;
}

function makeBrazier() {
  const g = new THREE.Group();
  const iron = new THREE.MeshStandardMaterial({ color: 0x2c3138, roughness: 0.55, metalness: 0.85 });
  const ironParts = [[new THREE.CylinderGeometry(0.72, 0.34, 0.42, 10), 0, 1.02, 0]];
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * Math.PI * 2;
    ironParts.push([new THREE.CylinderGeometry(0.05, 0.05, 1.15, 5),
      Math.cos(a) * 0.42, 0.5, Math.sin(a) * 0.42,
      -Math.sin(a) * 0.38, 0, Math.cos(a) * 0.38]);
  }
  const bowl = mergedMesh(ironParts, iron);
  g.add(bowl); // small: no shadow call
  const coals = new THREE.Mesh(new THREE.SphereGeometry(0.55, 8, 5),
    new THREE.MeshStandardMaterial({ color: 0x38160a, emissive: 0xff4400, emissiveIntensity: 1.1, roughness: 1 }));
  coals.scale.y = 0.4; coals.position.y = 1.22; g.add(coals);
  const flame = makeFlame(0.85); flame.position.y = 1.3; g.add(flame);
  const light = new THREE.PointLight(0xff8a35, 14, 13, 1.8);
  light.position.y = 1.9; g.add(light);
  // warm pool ring on the ice: checkpoint reads from far, pulses when near
  const ring = new THREE.Mesh(new THREE.RingGeometry(1.5, 2.05, 26),
    new THREE.MeshBasicMaterial({ color: 0xff9a40, transparent: true, opacity: 0.3,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = 0.05; g.add(ring);
  g.userData = { flame, light, ring, sparkCd: Math.random() * 0.5 };
  return g;
}

function makeShrine() {
  const g = new THREE.Group();
  const stone = new THREE.MeshStandardMaterial({ color: 0x7d8b9a, roughness: 0.9, flatShading: true });
  const wood = new THREE.MeshStandardMaterial({ map: barkTex, roughness: 0.95 });
  const snowM = new THREE.MeshStandardMaterial({ map: snowTex, roughness: 0.9 });
  const stoneParts = [], woodParts = [], snowParts = [];
  for (const sx of [-2.6, 2.6]) {
    stoneParts.push([new THREE.CylinderGeometry(0.34, 0.44, 4.6, 8), sx, 2.3, 0]);
    woodParts.push([new THREE.ConeGeometry(0.72, 0.8, 4), sx, 5.0, 0, 0, Math.PI / 4, 0]);
    snowParts.push([new THREE.ConeGeometry(0.5, 0.42, 4), sx, 5.32, 0, 0, Math.PI / 4, 0]);
  }
  woodParts.push([new THREE.BoxGeometry(6.6, 0.42, 0.55), 0, 4.55, 0]);
  snowParts.push([new THREE.BoxGeometry(6.6, 0.16, 0.6), 0, 4.84, 0]);
  const pillars = mergedMesh(stoneParts, stone);
  pillars.castShadow = pillars.receiveShadow = true; g.add(pillars);
  const beams = mergedMesh(woodParts, wood); g.add(beams);
  g.add(mergedMesh(snowParts, snowM));
  // great lantern hanging in the gate
  const lampParts = [
    [new THREE.CylinderGeometry(0.03, 0.03, 0.9, 5), 0, 3.9, 0],
    [new THREE.CylinderGeometry(0.85, 0.85, 1.5, 6, 1, true), 0, 2.65, 0]
  ];
  g.add(mergedMesh(lampParts, new THREE.MeshStandardMaterial({
    color: 0x3a2c1c, roughness: 0.7, side: THREE.DoubleSide
  })));
  const flame = makeFlame(1.7); flame.position.y = 1.95; g.add(flame);
  const light = new THREE.PointLight(0xff9a40, 42, 30, 1.7);
  light.position.y = 2.8; g.add(light);
  g.userData = { flame, light };
  return g;
}

// ---------- player: lantern keeper (human proportions ~1.78m) ----------
// Head+face, neck, tapered torso, coat skirt ending above the knees so
// trousered legs and boots step visibly, two-segment arms (shoulder+elbow),
// lantern hanging from the right mitten, segmented cloak streaming behind.
const player = new THREE.Group();
let lanternLight, lanternFlame, scarf, robeMesh, armL, armR, foreL, foreR,
  legL, legR, shinL, shinR, scarfTail, playerBlob, cloak, cloakBase, headGrp;
{
  const robeMat = new THREE.MeshStandardMaterial({
    map: robeTex, normalMap: robeNormal, normalScale: new THREE.Vector2(0.55, 0.55),
    roughness: 0.88, color: 0xffe4e8, emissive: 0x2c1016, emissiveIntensity: 0.5
  });
  const furMat = new THREE.MeshStandardMaterial({ color: 0xf2e7d5, roughness: 1 });
  // torso: chest tapering to waist (lathe, not a ground-length cone)
  const torsoPts = [
    new THREE.Vector2(0.30, 0.82), new THREE.Vector2(0.34, 0.98),
    new THREE.Vector2(0.36, 1.14), new THREE.Vector2(0.33, 1.30),
    new THREE.Vector2(0.20, 1.40)
  ];
  robeMesh = mergedMesh([
    [new THREE.LatheGeometry(torsoPts, 16), 0, 0, 0, 0, 0, 0, 1, 1, 0.82],
    [new THREE.SphereGeometry(0.36, 14, 9), 0, 1.34, 0, 0, 0, 0, 1.18, 0.58, 0.88]
  ], robeMat);
  robeMesh.castShadow = true; player.add(robeMesh);
  // coat skirt: waist to just above knees, legs stay visible below
  const skirtPts = [
    new THREE.Vector2(0.48, 0.44), new THREE.Vector2(0.43, 0.62),
    new THREE.Vector2(0.36, 0.78), new THREE.Vector2(0.315, 0.92)
  ];
  const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtPts, 18),
    new THREE.MeshStandardMaterial({
      map: robeTex, normalMap: robeNormal, roughness: 0.92, side: THREE.DoubleSide
    }));
  skirt.scale.z = 0.85; skirt.castShadow = true; player.add(skirt);
  player.userData.skirt = skirt;
  const hemFur = new THREE.Mesh(new THREE.TorusGeometry(0.49, 0.05, 7, 20), furMat);
  hemFur.rotation.x = Math.PI / 2; hemFur.position.y = 0.46; hemFur.scale.y = 0.85;
  player.add(hemFur);
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0x54331a, roughness: 0.85 });
  const leather = mergedMesh([
    [new THREE.TorusGeometry(0.325, 0.05, 7, 16), 0, 0.94, 0, Math.PI / 2, 0, 0, 1, 0.85, 1],
    [new THREE.BoxGeometry(0.3, 0.36, 0.15), -0.4, 0.82, -0.24, 0.1, 0.55, 0.16],
    [new THREE.BoxGeometry(0.32, 0.14, 0.17), -0.4, 0.98, -0.24, 0.1, 0.55, 0.16]
  ], leatherMat);
  leather.castShadow = false; player.add(leather);
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.09, 0.04),
    new THREE.MeshStandardMaterial({ color: 0xd8a84a, metalness: 0.85, roughness: 0.35 }));
  buckle.position.set(0, 0.94, 0.29); player.add(buckle);
  // cloak: segmented plane behind the torso, vertices waved in animate()
  const cloakGeo = new THREE.PlaneGeometry(0.72, 0.92, 5, 7);
  cloak = new THREE.Mesh(cloakGeo, new THREE.MeshStandardMaterial({
    map: robeTex, normalMap: robeNormal, roughness: 0.92,
    color: 0xf3d9e2, emissive: 0x38141c, emissiveIntensity: 0.55,
    side: THREE.DoubleSide
  }));
  cloak.position.set(0, 0.98, -0.3); cloak.rotation.x = 0.16;
  cloak.castShadow = false; player.add(cloak);
  // fur trim down both cloak edges + hem: readable silhouette from behind
  const cloakTrim = mergedMesh([
    [new THREE.BoxGeometry(0.07, 0.94, 0.05), -0.37, 0, -0.02, 0, 0, 0.1],
    [new THREE.BoxGeometry(0.07, 0.94, 0.05), 0.37, 0, -0.02, 0, 0, -0.1],
    [new THREE.BoxGeometry(0.8, 0.09, 0.05), 0, -0.47, -0.02],
    [new THREE.TorusGeometry(0.3, 0.055, 7, 16), 0, 0.48, 0.02, Math.PI / 2.4, 0, 0]
  ], furMat);
  cloak.add(cloakTrim);
  // gold back emblem (ember diamond) so the back view has a focal point
  const emblem = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0),
    new THREE.MeshStandardMaterial({ color: 0xd8a84a, metalness: 0.85, roughness: 0.3,
      emissive: 0x7a4a08, emissiveIntensity: 0.7 }));
  emblem.scale.set(1, 1.5, 0.35); emblem.position.set(0, 0.16, -0.045);
  cloak.add(emblem);
  cloakBase = cloakGeo.attributes.position.array.slice();
  // neck + head group (face readable from front/side, hood from behind)
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.16, 9),
    new THREE.MeshStandardMaterial({ color: 0xdb9a72, roughness: 0.7 }));
  neck.position.y = 1.46; player.add(neck);
  headGrp = new THREE.Group(); headGrp.position.y = 1.62; player.add(headGrp);
  const head = mergedMesh([
    [new THREE.SphereGeometry(0.235, 16, 12), 0, 0, 0, 0, 0, 0, 0.92, 1.08, 0.98],
    [new THREE.SphereGeometry(0.042, 8, 8), 0, -0.03, 0.235]
  ], new THREE.MeshStandardMaterial({ color: 0xe8b48f, roughness: 0.62 }));
  head.castShadow = true; headGrp.add(head);
  const hood = mergedMesh([
    [new THREE.SphereGeometry(0.315, 16, 11, 0, Math.PI * 2, 0, Math.PI * 0.74), 0, 0.05, -0.06, -0.52, 0, 0],
    [new THREE.ConeGeometry(0.17, 0.5, 9), 0, 0.24, -0.3, -1.1, 0, 0]
  ], new THREE.MeshStandardMaterial({ map: robeTex, normalMap: robeNormal, roughness: 0.92, side: THREE.DoubleSide }));
  hood.castShadow = true; headGrp.add(hood);
  const eyeParts = [], cheekParts = [], hairParts = [];
  for (const sx of [-1, 1]) {
    eyeParts.push([new THREE.SphereGeometry(0.03, 7, 7), sx * 0.088, 0.03, 0.21]);
    hairParts.push([new THREE.BoxGeometry(0.075, 0.018, 0.02), sx * 0.09, 0.095, 0.215, 0, 0, sx * -0.18]);
    cheekParts.push([new THREE.SphereGeometry(0.05, 7, 7), sx * 0.14, -0.07, 0.185, 0, 0, 0, 1, 0.7, 0.45]);
    hairParts.push([new THREE.SphereGeometry(0.09, 7, 7), sx * 0.2, -0.08, 0.05, 0, 0, 0, 0.55, 1.5, 0.8]);
  }
  headGrp.add(mergedMesh(eyeParts, new THREE.MeshBasicMaterial({ color: 0x241812 })));
  headGrp.add(mergedMesh(cheekParts,
    new THREE.MeshStandardMaterial({ color: 0xd97a5f, roughness: 0.8 })));
  const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 10, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0x9a5a44, roughness: 0.8 }));
  mouth.position.set(0, -0.115, 0.2); mouth.rotation.x = 0.25; mouth.rotation.z = Math.PI;
  headGrp.add(mouth);
  hairParts.push([new THREE.SphereGeometry(0.24, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42),
    0, 0.03, 0.03, 0.55, 0, 0]);
  headGrp.add(mergedMesh(hairParts,
    new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.95 })));
  const furTrim = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.065, 7, 20), furMat);
  furTrim.position.set(0, 0.02, 0.09); furTrim.rotation.x = 0.35; headGrp.add(furTrim);
  scarf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.085, 7, 18),
    new THREE.MeshStandardMaterial({ color: 0xe8a33d, roughness: 0.95 }));
  scarf.rotation.x = Math.PI / 2; scarf.position.y = 1.42; player.add(scarf);
  // two-segment arms: shoulder pivot -> upper sleeve -> elbow pivot -> forearm+mitten
  const mittenMat = new THREE.MeshStandardMaterial({ color: 0x8a4b2a, roughness: 0.95 });
  function makeArm(side) {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.4, 1.36, 0.01);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.105, 0.4, 9), robeMat);
    upper.position.y = -0.19; upper.castShadow = true; pivot.add(upper);
    const elbow = new THREE.Group(); elbow.position.y = -0.39; pivot.add(elbow);
    const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.09, 0.36, 9), robeMat);
    fore.position.y = -0.17; elbow.add(fore);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.04, 7, 12), furMat);
    cuff.rotation.x = Math.PI / 2; cuff.position.y = -0.33; elbow.add(cuff);
    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.095, 11, 9), mittenMat);
    mitten.scale.set(0.9, 1.18, 0.9); mitten.position.y = -0.43;
    elbow.add(mitten);
    player.add(pivot);
    return [pivot, elbow];
  }
  [armL, foreL] = makeArm(-1); [armR, foreR] = makeArm(1);
  armL.rotation.z = 0.3; foreL.rotation.x = -0.35;
  armR.rotation.z = -0.42; armR.rotation.x = -0.42; foreR.rotation.x = -0.55;
  // legs: hip pivot -> trouser thigh -> knee pivot -> shin + boot
  const trouserMat = new THREE.MeshStandardMaterial({ color: 0x3c4657, roughness: 0.95 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x3d2716, roughness: 0.85 });
  function makeLeg(side) {
    const hip = new THREE.Group(); hip.position.set(side * 0.17, 0.88, 0);
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.085, 0.44, 9), trouserMat);
    thigh.position.y = -0.21; thigh.castShadow = true; hip.add(thigh);
    const knee = new THREE.Group(); knee.position.y = -0.44; hip.add(knee);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.36, 8), trouserMat);
    shin.position.y = -0.17; knee.add(shin);
    const boot = mergedMesh([
      [new THREE.CylinderGeometry(0.085, 0.09, 0.16, 8), 0, -0.34, 0],
      [new THREE.BoxGeometry(0.15, 0.1, 0.32), 0, -0.42, 0.07]
    ], bootMat);
    boot.castShadow = true; knee.add(boot);
    const toeFur = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.032, 6, 12), furMat);
    toeFur.rotation.x = Math.PI / 2; toeFur.position.y = -0.27; knee.add(toeFur);
    player.add(hip);
    return [hip, knee];
  }
  [legL, shinL] = makeLeg(-1); [legR, shinR] = makeLeg(1);
  // scarf tail streaming behind (wind tells on the body, not just HUD)
  scarfTail = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.54, 1, 6),
    new THREE.MeshStandardMaterial({ color: 0xe8a33d, roughness: 0.95, side: THREE.DoubleSide }));
  scarfTail.position.set(-0.14, 1.14, -0.3); scarfTail.rotation.x = 0.5;
  player.add(scarfTail);
  // contact shadow blob (grounds the keeper even when shadow tier drops)
  playerBlob = new THREE.Mesh(new THREE.CircleGeometry(0.66, 18),
    new THREE.MeshBasicMaterial({ color: 0x0a1c30, transparent: true, opacity: 0.38, depthWrite: false }));
  playerBlob.rotation.x = -Math.PI / 2; playerBlob.position.y = 0.03;
  player.add(playerBlob);
  // lantern hanging from the right mitten by a handle ring (pendulum in animate)
  const lantern = new THREE.Group();
  lantern.position.set(0, -0.52, 0.03);
  const iron = new THREE.MeshStandardMaterial({ color: 0x262b31, metalness: 0.85, roughness: 0.45 });
  const ironParts = [
    [new THREE.TorusGeometry(0.09, 0.018, 6, 12), 0, 0.02, 0],
    [new THREE.ConeGeometry(0.27, 0.22, 6), 0, -0.16, 0],
    [new THREE.CylinderGeometry(0.23, 0.27, 0.09, 6), 0, -0.82, 0]
  ];
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    ironParts.push([new THREE.BoxGeometry(0.04, 0.56, 0.04),
      Math.cos(a) * 0.215, -0.52, Math.sin(a) * 0.215]);
  }
  lantern.add(mergedMesh(ironParts, iron));
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.5, 10, 1, true),
    new THREE.MeshPhysicalMaterial({ color: 0xffc98a, transparent: true, opacity: 0.35, roughness: 0.15, side: THREE.DoubleSide }));
  glass.position.y = -0.52; lantern.add(glass);
  lanternFlame = makeFlame(0.4); lanternFlame.position.y = -0.74; lantern.add(lanternFlame);
  lanternLight = new THREE.PointLight(0xff9a40, 27, 19, 1.7);
  lanternLight.position.y = -0.52; lantern.add(lanternLight);
  // Movie Look 7: volumetric cone under the keeper's lantern
  const lantCone = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.6, 12, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffa050, transparent: true, opacity: 0.09,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }));
  lantCone.rotation.x = Math.PI; lantCone.position.y = -1.75; lantCone.renderOrder = 3;
  lantern.add(lantCone); lantern.userData.cone = lantCone;
  foreR.add(lantern);
  player.userData.lantern = lantern;
}
scene.add(player);

// ---------- spirit deer: glowing guide trotting the safe line ahead ----------
// 3 draw calls total (merged body+head+antlers, front leg pair, back leg
// pair), no shadow casting. It picks the x that avoids crack ellipses and
// the fork risk lane ~9 m ahead, so following it is always fair.
const deer = new THREE.Group();
let deerLegF, deerLegB;
{
  const spiritMat = new THREE.MeshStandardMaterial({
    color: 0xbfeaff, emissive: 0x3fa8d8, emissiveIntensity: 1.15,
    roughness: 0.4, transparent: true, opacity: 0.88
  });
  const body = mergedMesh([
    [new THREE.SphereGeometry(0.42, 8, 6), 0, 0.92, 0, 0, 0, 0, 0.78, 0.82, 1.55],
    [new THREE.CylinderGeometry(0.11, 0.17, 0.55, 6), 0, 1.28, 0.52, 0.7, 0, 0],
    [new THREE.SphereGeometry(0.19, 7, 6), 0, 1.52, 0.78, 0, 0, 0, 0.8, 0.9, 1.35],
    [new THREE.ConeGeometry(0.07, 0.3, 5), 0, 1.42, 1.02, 1.9, 0, 0],
    [new THREE.ConeGeometry(0.05, 0.34, 4), 0, 1.08, -0.68, -2.4, 0, 0],
    [new THREE.CylinderGeometry(0.02, 0.035, 0.62, 4), -0.14, 1.86, 0.66, -0.5, 0, 0.55],
    [new THREE.CylinderGeometry(0.02, 0.035, 0.62, 4), 0.14, 1.86, 0.66, -0.5, 0, -0.55],
    [new THREE.CylinderGeometry(0.014, 0.024, 0.34, 4), -0.3, 2.02, 0.6, -0.3, 0, 0.9],
    [new THREE.CylinderGeometry(0.014, 0.024, 0.34, 4), 0.3, 2.02, 0.6, -0.3, 0, -0.9],
    [new THREE.CylinderGeometry(0.014, 0.024, 0.3, 4), -0.24, 1.94, 0.78, 0.5, 0, 0.7],
    [new THREE.CylinderGeometry(0.014, 0.024, 0.3, 4), 0.24, 1.94, 0.78, 0.5, 0, -0.7],
    [new THREE.SphereGeometry(0.09, 6, 5), -0.17, 1.6, 0.66, 0, 0, 0.7, 1, 0.45, 0.7],
    [new THREE.SphereGeometry(0.09, 6, 5), 0.17, 1.6, 0.66, 0, 0, -0.7, 1, 0.45, 0.7]
  ], spiritMat);
  deer.add(body);
  const legParts = () => [
    [new THREE.CylinderGeometry(0.045, 0.07, 0.62, 5), -0.17, -0.3, 0, 0.12, 0, 0],
    [new THREE.CylinderGeometry(0.045, 0.07, 0.62, 5), 0.17, -0.3, 0, -0.12, 0, 0],
    [new THREE.CylinderGeometry(0.03, 0.042, 0.4, 5), -0.17, -0.72, 0.05, -0.2, 0, 0],
    [new THREE.CylinderGeometry(0.03, 0.042, 0.4, 5), 0.17, -0.72, -0.05, 0.2, 0, 0]
  ];
  deerLegF = mergedMesh(legParts(), spiritMat);
  deerLegF.position.set(0, 0.86, 0.42); deer.add(deerLegF);
  deerLegB = mergedMesh(legParts(), spiritMat);
  deerLegB.position.set(0, 0.86, -0.45); deer.add(deerLegB);
  deer.position.set(0, 0, 9);
  scene.add(deer);
}
const deerState = { x: 0, z: 9, phase: 0, told: false };
function deerSafeX(zAhead) {
  let best = 0, bestScore = -1e9;
  for (const cx of [-3.4, -2.2, -1.1, 0, 1.1, 2.2, 3.4]) {
    let score = -Math.abs(cx) * 0.12;
    for (const c of cracks) {
      const d = Math.pow((cx - c.x) / (c.rx + 0.7), 2) + Math.pow((zAhead - c.z) / (c.rz + 0.7), 2);
      if (d < 1.6) score -= (1.6 - d) * 3;
    }
    for (const fk of forks) {
      if (zAhead > fk.z0 - 2 && zAhead < fk.z1 + 2) {
        if (Math.abs(cx) < 1.1) score -= 6; // never guide into the divider
        else score += Math.sign(cx) === fk.safe ? 2.2 : -2.2;
      }
    }
    if (score > bestScore) { bestScore = score; best = cx; }
  }
  return best;
}

// falling snow
const SNOW_N = isTouch ? 900 : 1600;
const snowPos = new Float32Array(SNOW_N * 3);
for (let i = 0; i < SNOW_N; i++) snowPos.set([(rnd() - .5) * 46, rnd() * 22, (rnd() - .5) * 46], i * 3);
const snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
const snowfall = new THREE.Points(snowGeo, new THREE.PointsMaterial({
  color: 0xffffff, size: 0.14, transparent: true, opacity: 0.85, depthWrite: false
}));
scene.add(snowfall);

// spark burst pool (ember collect / brazier)
const bursts = [];
function burst(pos, color = 0xffb050, n = 26) {
  const p = new Float32Array(n * 3), vel = [];
  for (let i = 0; i < n; i++) {
    p.set([pos.x, pos.y, pos.z], i * 3);
    vel.push(new THREE.Vector3((Math.random() - .5) * 3.4, Math.random() * 3.4 + 1, (Math.random() - .5) * 3.4));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const pts = new THREE.Points(g, new THREE.PointsMaterial({
    color, size: 0.16, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false
  }));
  scene.add(pts);
  bursts.push({ pts, vel, life: 0.85 });
}

// ice cracking underfoot: pooled instanced jagged rings spawned as the
// player moves (denser + bigger while dashing / on cracked ice), growing
// then shrinking away. One draw call, zero allocation in the loop.
const FOOT_N = 48;
const footMesh = new THREE.InstancedMesh(
  new THREE.RingGeometry(0.44, 0.52, 7),
  new THREE.MeshBasicMaterial({ color: 0xcfe9ff, transparent: true, opacity: 0.42, depthWrite: false }),
  FOOT_N);
footMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
footMesh.frustumCulled = false;
scene.add(footMesh);
const footPool = Array.from({ length: FOOT_N }, () => ({ x: 0, z: -999, age: 9, life: 1, s: 1, rot: 0 }));
let footIdx = 0, footDist = 0;
function spawnFootCrack(x, z, big) {
  const f = footPool[footIdx]; footIdx = (footIdx + 1) % FOOT_N;
  f.x = x + (Math.random() - .5) * 0.5; f.z = z + (Math.random() - .5) * 0.5;
  f.age = 0; f.life = big ? 1.3 : 0.95; f.s = big ? 1.35 : 0.85;
  f.rot = Math.random() * 6.28;
}
function clearFootCracks() { for (const f of footPool) f.age = 9; footDist = 0; }

// lantern light pool on the ice: character pops against the path at a glance
const lanternPool = new THREE.Mesh(new THREE.CircleGeometry(2.3, 22),
  new THREE.MeshBasicMaterial({ map: glowTex, color: 0xff9a40, transparent: true,
    opacity: 0.34, blending: THREE.AdditiveBlending, depthWrite: false }));
lanternPool.rotation.x = -Math.PI / 2; lanternPool.position.y = 0.04;
scene.add(lanternPool);
// aurora surge ring under the keeper (teal, only while surge is active)
const surgeRing = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.5, 26),
  new THREE.MeshBasicMaterial({ color: 0x51ffd8, transparent: true, opacity: 0,
    blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
surgeRing.rotation.x = -Math.PI / 2; surgeRing.position.y = 0.06;
scene.add(surgeRing);
// ember-chain beacon: light pillar on the NEXT ember while a combo (or the
// aurora surge) is alive, so chaining reads as a route, not luck
const chainBeacon = mergedMesh([
  [new THREE.CylinderGeometry(0.16, 0.42, 5.2, 10, 1, true), 0, 2.6, 0],
  [new THREE.RingGeometry(0.55, 0.85, 22), 0, 0.06, 0, -Math.PI / 2, 0, 0]
], new THREE.MeshBasicMaterial({ color: 0xffb84d, transparent: true, opacity: 0.42,
  blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
chainBeacon.visible = false;
scene.add(chainBeacon); // pillar+ring merged: 1 draw call
// breath vapor puffs in the cold air (pooled sprites, zero allocation)
const breathPool = Array.from({ length: 10 }, () => {
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color: 0xdff2ff,
    transparent: true, opacity: 0, depthWrite: false }));
  sp.scale.setScalar(0.2); scene.add(sp);
  return { sp, age: 9, life: 1.1, vx: 0, vz: 0 };
});
let breathIdx = 0, breathCd = 1.2;
// wind streaks: horizontal snow lines that lean with the gust telegraph
const STREAK_N = 130;
const streakPos = new Float32Array(STREAK_N * 3);
for (let i = 0; i < STREAK_N; i++)
  streakPos.set([(Math.random() - .5) * 30, 0.4 + Math.random() * 4.5, (Math.random() - .5) * 34], i * 3);
const streakGeo = new THREE.BufferGeometry();
streakGeo.setAttribute('position', new THREE.BufferAttribute(streakPos, 3));
const windStreaks = new THREE.Points(streakGeo, new THREE.PointsMaterial({
  color: 0xeaf6ff, size: 0.3, transparent: true, opacity: 0, depthWrite: false }));
windStreaks.frustumCulled = false;
scene.add(windStreaks);
// Movie Look 9: two contrasting particle systems in ONE draw call —
// snow spray kicked at the shoreline (cool white, falls) + ember fireflies
// drifting over the ice (warm orange, hover). Vertex colours separate them.
const SPRAY_N = 130, FLY_N = 70, MOVIE_P_N = SPRAY_N + FLY_N;
const moviePos = new Float32Array(MOVIE_P_N * 3);
const movieCol = new Float32Array(MOVIE_P_N * 3);
const movieSeed = new Float32Array(MOVIE_P_N);
for (let i = 0; i < MOVIE_P_N; i++) {
  movieSeed[i] = Math.random() * 6.28;
  if (i < SPRAY_N) { // shoreline spray
    const side = i % 2 ? 1 : -1;
    moviePos.set([side * (PATH_HALF + 0.4 + Math.random() * 2.2), Math.random() * 1.6, (Math.random() - .5) * 44], i * 3);
    movieCol.set([0.82, 0.9, 1.0], i * 3);
  } else { // ember fireflies over the path
    moviePos.set([(Math.random() - .5) * 8, 0.5 + Math.random() * 1.8, (Math.random() - .5) * 44], i * 3);
    movieCol.set([1.0, 0.55, 0.16], i * 3);
  }
}
const movieGeo = new THREE.BufferGeometry();
movieGeo.setAttribute('position', new THREE.BufferAttribute(moviePos, 3));
movieGeo.setAttribute('color', new THREE.BufferAttribute(movieCol, 3));
const movieParticles = new THREE.Points(movieGeo, new THREE.PointsMaterial({
  size: 0.17, vertexColors: true, map: glowTex, transparent: true, opacity: 0.85,
  blending: THREE.AdditiveBlending, depthWrite: false
}));
movieParticles.frustumCulled = false;
scene.add(movieParticles);

// ---------- procedural audio (3 layers) ----------
const Audio3 = {
  ctx: null, master: null, muted: false, padTimer: null, intensity: 0.35,
  init() {
    if (this.ctx) { this.ctx.resume(); return; }
    const C = new (window.AudioContext || window.webkitAudioContext)();
    this.ctx = C;
    this.master = C.createGain(); this.master.gain.value = 0.8;
    const comp = C.createDynamicsCompressor();
    this.master.connect(comp); comp.connect(C.destination);
    // ambient wind: filtered noise, slow LFO
    const len = C.sampleRate * 3, buf = C.createBuffer(1, len, C.sampleRate);
    const d = buf.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.2; }
    const wind = C.createBufferSource(); wind.buffer = buf; wind.loop = true;
    const wf = C.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 420; wf.Q.value = 0.6;
    this.windGain = C.createGain(); this.windGain.gain.value = 0.16;
    const lfo = C.createOscillator(); lfo.frequency.value = 0.09;
    const lfoG = C.createGain(); lfoG.gain.value = 190;
    lfo.connect(lfoG); lfoG.connect(wf.frequency);
    wind.connect(wf); wf.connect(this.windGain); this.windGain.connect(this.master);
    wind.start(); lfo.start();
    // BGM: warm pad (root+fifth+triad) + sparse bell/piano melody over
    // Am – F – C – G. Bell = sine + harmonic partials, piano = triangle
    // with fast decay; melody is a fixed winter phrase, varied per cycle.
    const chords = [
      { root: 110, notes: [220, 261.6, 329.6], mel: [659.3, 523.3, 587.3, 659.3] },
      { root: 87.3, notes: [174.6, 220, 261.6], mel: [523.3, 440, 523.3, 698.5] },
      { root: 130.8, notes: [196, 261.6, 329.6], mel: [784, 659.3, 587.3, 523.3] },
      { root: 98, notes: [196, 246.9, 293.7], mel: [587.3, 493.9, 587.3, 659.3] }
    ];
    let ci = 0;
    const bell = (f, t, vol) => {
      for (const [mult, v, dec] of [[1, vol, 2.6], [2.76, vol * 0.35, 1.1], [5.4, vol * 0.12, 0.5]]) {
        const o = C.createOscillator(); o.type = 'sine'; o.frequency.value = f * mult;
        const g = C.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0006, t + dec);
        o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dec + 0.05);
      }
    };
    const piano = (f, t, vol) => {
      const o = C.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const o2 = C.createOscillator(); o2.type = 'sine'; o2.frequency.value = f * 2;
      const g = C.createGain(), g2 = C.createGain();
      g.gain.setValueAtTime(vol, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 1.5);
      g2.gain.setValueAtTime(vol * 0.25, t);
      g2.gain.exponentialRampToValueAtTime(0.0008, t + 0.6);
      const fl = C.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 2400;
      o.connect(fl); o2.connect(g2); g2.connect(fl); fl.connect(g); g.connect(this.master);
      o.start(t); o.stop(t + 1.6); o2.start(t); o2.stop(t + 0.7);
    };
    const pad = () => {
      if (!this.ctx) return;
      const t = C.currentTime, ch = chords[ci % chords.length];
      for (const f of [ch.root, ...ch.notes]) {
        for (const det of [-4, 4]) {
          const o = C.createOscillator(); o.type = 'triangle'; o.frequency.value = f; o.detune.value = det;
          const g = C.createGain();
          const peak = (f === ch.root ? 0.02 : 0.026) * (0.75 + this.intensity * 0.7);
          g.gain.setValueAtTime(0, t);
          g.gain.linearRampToValueAtTime(peak, t + 1.6);
          g.gain.linearRampToValueAtTime(0, t + 4.6);
          const fl = C.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 900;
          o.connect(fl); fl.connect(g); g.connect(this.master);
          o.start(t); o.stop(t + 4.8);
        }
      }
      // melody: bell on beats 1/3, piano answer, occasional rest variation
      const phrase = ch.mel;
      phrase.forEach((f, i) => {
        if (ci % 3 === 2 && i === 2) return; // breathing rest every 3rd cycle
        const tt = t + 0.4 + i * 1.05;
        const mv = 0.7 + this.intensity * 0.75;
        if (i % 2 === 0) bell(f, tt, 0.055 * mv); else piano(f, tt, 0.06 * mv);
      });
      ci++;
      this.padTimer = setTimeout(pad, 4200);
    };
    pad();
  },
  tone(freq, dur = 0.35, vol = 0.16, type = 'sine', slide = 0) {
    if (!this.ctx || this.muted) return;
    const C = this.ctx, t = C.currentTime;
    const o = C.createOscillator(); o.type = type; o.frequency.value = freq;
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    const g = C.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  },
  noise(dur = 0.25, vol = 0.2, freq = 1800) {
    if (!this.ctx || this.muted) return;
    const C = this.ctx, t = C.currentTime;
    const len = Math.floor(C.sampleRate * dur), buf = C.createBuffer(1, len, C.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = C.createBufferSource(); src.buffer = buf;
    const f = C.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = freq;
    const g = C.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(this.master); src.start(t);
  },
  ember(combo = 1) { const p = 700 + Math.min(combo, 6) * 130 + Math.random() * 90; this.tone(p, .4, .14); this.tone(p * 1.5, .55, .09); if (combo >= 3) this.tone(p * 2, .7, .07); },
  crack() { this.noise(.32, .22, 900); this.tone(90, .3, .12, 'sine', -45); },
  nearMiss() { this.noise(.16, .12, 3200); this.tone(980, .22, .08, 'sine', 620); },
  dash() { this.noise(.34, .16, 1400); this.tone(320, .3, .06, 'triangle', 520); },
  thud() { this.noise(.28, .3, 300); this.tone(64, .35, .22, 'sine', -24); },
  brazier() { [523, 659, 784].forEach((f, i) => setTimeout(() => this.tone(f, .7, .13), i * 110)); },
  windGust() { if (this.windGain) { const t = this.ctx.currentTime; this.windGain.gain.cancelScheduledValues(t); this.windGain.gain.linearRampToValueAtTime(0.42, t + .7); this.windGain.gain.linearRampToValueAtTime(0.16, t + 3.2); } },
  win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => this.tone(f, .9, .15), i * 150)); },
  lose() { [392, 330, 262].forEach((f, i) => setTimeout(() => this.tone(f, 1.0, .14, 'triangle'), i * 240)); },
  step() {
    this.noise(.09, .04, 500);                       // snow/ice crunch body
    if (Math.random() < 0.55) this.noise(.05, .018, 2600); // hairline crackle
    if (Math.random() < 0.22) this.tone(1500 + Math.random() * 900, .07, .012); // ice tick
  },
  surge() { [880, 1108, 1318, 1760].forEach((f, i) => setTimeout(() => this.tone(f, 1.1, .07), i * 130)); },
  heartbeat() { this.tone(58, .16, .2, 'sine', -12); setTimeout(() => this.tone(52, .14, .14, 'sine', -10), 190); },
  setIntensity(v) {
    this.intensity = Math.max(0, Math.min(1, v));
    if (this.windGain && this.ctx)
      this.windGain.gain.setTargetAtTime(0.1 + this.intensity * 0.17, this.ctx.currentTime, 0.6);
  },
  setMuted(m) { this.muted = m; if (this.master) this.master.gain.value = m ? 0 : 0.8; }
};

// ---------- game state ----------
const $ = id => document.getElementById(id);
const state = {
  mode: 'menu', // menu | play | pause | win | lose
  level: 0, score: 0, warmth: 100, time: 0,
  pos: new THREE.Vector3(0, 0, 0), vel: new THREE.Vector3(),
  heading: 0, walkPhase: 0, shake: 0, crackCd: 0, stepCd: 0,
  windT: 6, windDir: 0, windActive: 0, windWarn: 0, combo: 0, comboT: 0, camMode: 'follow',
  surgeT: 16, surgeWarn: 0, surgeActive: 0, heartCd: 0, audioCd: 0,
  drainRate: LEVELS[0].drain, maxZ: 0, dashTrailCd: 0, slowmo: 0, nearFlash: 0,
  stats: { embers: 0, bestCombo: 0, nearMiss: 0, boulderHits: 0 },
  best: +(localStorage.getItem('thawline-best') || 0)
};
let curLevel = buildWorld(0);

function toast(msg, ms = 1700) {
  const el = $('toast'); el.textContent = msg; el.style.opacity = 1;
  clearTimeout(toast._t); toast._t = setTimeout(() => el.style.opacity = 0, ms);
}
// A toast/banner from the previous run must never leak into a new run
// (phone playtest 29 Dec: old toast visible at run start).
function clearToast() {
  clearTimeout(toast._t);
  const el = $('toast'); el.textContent = ''; el.style.opacity = 0;
}
function clearBanner() {
  clearTimeout(showBanner._t);
  $('banner').classList.remove('on');
}
// Drain-rate number in the player's locale (ID uses a comma); 2 decimals
// under 2/s so L1 reads exactly −1.15/s, 1 decimal above.
const fmt1 = v => {
  const s = v.toFixed(v < 2 ? 2 : 1);
  return lang === 'id' ? s.replace('.', ',') : s;
};
function applyLang() {
  const t = T();
  $('menuSub').textContent = t.sub;
  $('playBtn').textContent = t.play;
  $('howto').innerHTML = t.howto;
  $('hint').textContent = t.hint;
  $('warmLabel').textContent = t.warmth;
  $('bestLine').textContent = state.best ? t.best(state.best) : '';
  $('langEn').classList.toggle('on', lang === 'en');
  $('langId').classList.toggle('on', lang === 'id');
  $('pauseTitle').textContent = t.paused;
  $('resumeBtn').textContent = t.resume;
  $('restartBtn').textContent = t.restart;
  $('quitBtn').textContent = t.quit;
  $('menuBtn').textContent = t.menu;
  updateHud();
}
function updateHud() {
  $('score').textContent = Math.floor(state.score);
  $('levelPill').textContent = `◆ ${T().level} ${state.level + 1} / 3`;
  $('warmBar').style.width = Math.max(0, state.warmth) + '%';
  // warmth + live drain rate as numbers, so every penalty is readable
  $('warmLabel').textContent = state.mode === 'play'
    ? `${T().warmth} ${Math.max(0, Math.round(state.warmth))}% · −${fmt1(state.drainRate)}/${lang === 'id' ? 'dtk' : 's'}`
    : T().warmth;
  $('warmBar').style.filter = state.warmth < 28 ? 'hue-rotate(-32deg) saturate(1.5)' : '';
  $('warmWrap').classList.toggle('low', state.warmth < 28 && state.mode === 'play');
  $('warmBar').classList.toggle('surge', state.surgeActive > 0);
  const cm = $('comboMeter');
  if (cm) {
    const on = state.mode === 'play' && state.combo >= 2 && state.comboT > 0;
    cm.classList.toggle('on', on);
    if (on) {
      $('comboLabel').textContent = T().comboLabel(Math.min(state.combo, 5));
      $('comboBar').style.width = Math.max(0, state.comboT / 6 * 100) + '%';
      // meter grows with the chain and blinks when the chain is about to die
      const grow = 1 + Math.min(state.combo, 5) * 0.045;
      cm.style.transform = `translateX(-50%) scale(${grow})`;
      cm.style.opacity = state.comboT < 1.5 ? (Math.sin(performance.now() / 90) > 0 ? 1 : 0.35) : 1;
    } else { cm.style.transform = ''; cm.style.opacity = ''; }
  }
  // Aurora gets its OWN teal pill, distinct from the orange ember-combo
  // meter (phone playtest: combo label during aurora read as one system).
  const sp = $('surgePill');
  if (sp) {
    const on = state.mode === 'play' && state.surgeActive > 0;
    sp.classList.toggle('on', on);
    if (on) sp.textContent = T().surgePill(Math.ceil(state.surgeActive));
  }
}
function popScore() {
  const el = $('scorePill');
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
}
function showBanner(title, sub, ms = 2400) {
  $('bannerTitle').textContent = title;
  $('bannerSub').textContent = sub;
  $('banner').classList.add('on');
  clearTimeout(showBanner._t);
  showBanner._t = setTimeout(() => $('banner').classList.remove('on'), ms);
}
function startLevel(idx, keepScore = false) {
  state.level = idx;
  if (!keepScore) state.score = 0;
  curLevel = buildWorld(idx);
  state.warmth = 100; state.time = 0;
  state.pos.set(0, 0, 0); state.vel.set(0, 0, 0); state.heading = 0;
  state.windT = 7; state.windActive = 0; state.windWarn = 0; state.combo = 0; state.comboT = 0; state.shake = 0;
  state.surgeT = 16; state.surgeWarn = 0; state.surgeActive = 0; state.heartCd = 0;
  state.drainRate = LEVELS[idx].drain; state.maxZ = 0; state.dashTrailCd = 0; state.slowmo = 0;
  state.windT = idx === 0 ? 15 : 7; // L1: first gentle gust comes late, after the tutorial
  state.stats = { embers: 0, bestCombo: 0, nearMiss: 0, boulderHits: 0 };
  dashT = 0; dashCd = 0; updateDashBtn();
  clearToast(); clearBanner();
  $('hint').textContent = T().hint; $('hint').style.opacity = 1;
  clearFootCracks();
  deerState.x = 0; deerState.z = 9; deerState.told = false;
  state.mode = 'play';
  // level transition: brief fade + name/goal banner (non-blocking)
  $('fade').classList.add('on');
  setTimeout(() => $('fade').classList.remove('on'), 60);
  showBanner(`${T().level} ${idx + 1} — ${T().levelNames[idx]}`, T().levelGoal);
  $('menu').classList.add('hidden');
  $('endScreen').classList.add('hidden');
  $('pauseScreen').classList.add('hidden');
  $('hint').style.display = '';
  $('hud').style.display = '';
  $('joy').classList.add('on'); $('dash').classList.add('on');
  updateHud();
}
function endGame(won) {
  state.mode = won ? 'win' : 'lose';
  clearToast(); clearBanner();
  if (won) state.score += Math.round(state.warmth) * 2;
  if (state.score > state.best) {
    state.best = state.score;
    localStorage.setItem('thawline-best', state.best);
  }
  const t = T(), last = state.level >= 2;
  $('endTitle').textContent = won ? (last ? t.winAll : t.win) : t.lose;
  $('endSub').innerHTML = won ? (last ? t.winAllSub(state.score) : t.winSub(state.score, state.level + 1)) : t.loseSub(state.score);
  $('endStats').textContent = t.stats(Math.round(state.time), state.stats.embers,
    curLevel.embers, Math.max(1, state.stats.bestCombo), Math.max(0, Math.round(state.warmth)));
  $('againBtn').textContent = won && !last ? t.next : t.again;
  $('endScreen').classList.remove('hidden');
  $('hint').style.display = 'none';
  $('joy').classList.remove('on'); $('dash').classList.remove('on'); resetJoy();
  if (won) { Audio3.win(); burst(state.pos.clone().setY(2), 0xffd27a, 60); }
  else Audio3.lose();
  updateHud(); applyLangBest();
}
function applyLangBest() { $('bestLine').textContent = state.best ? T().best(state.best) : ''; }

// ---------- input ----------
const keys = {};
addEventListener('keydown', e => {
  keys[e.key.toLowerCase()] = true;
  if (e.key === 'Escape' || e.key.toLowerCase() === 'p') togglePause();
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
});
addEventListener('keyup', e => keys[e.key.toLowerCase()] = false);

let drag = null;
const dragVec = new THREE.Vector2();
const joyVec = new THREE.Vector2();
let joyPointer = null;
function resetJoy() {
  joyPointer = null; joyVec.set(0, 0);
  const knob = $('joyKnob');
  if (knob) knob.style.transform = 'translate(-50%,-50%)';
}
function joyMove(e) {
  const r = $('joy').getBoundingClientRect();
  let dx = e.clientX - (r.left + r.width / 2);
  let dy = e.clientY - (r.top + r.height / 2);
  const max = r.width / 2 - 8, len = Math.hypot(dx, dy);
  if (len > max) { dx = dx / len * max; dy = dy / len * max; }
  joyVec.set(dx / max, dy / max);
  if (joyVec.length() < 0.12) joyVec.set(0, 0);
  $('joyKnob').style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
}
$('joy').addEventListener('pointerdown', e => {
  e.preventDefault(); e.stopPropagation();
  joyPointer = e.pointerId;
  $('joy').setPointerCapture(e.pointerId);
  Audio3.init(); joyMove(e);
});
$('joy').addEventListener('pointermove', e => {
  if (e.pointerId !== joyPointer) return;
  e.preventDefault(); joyMove(e);
});
for (const ev of ['pointerup', 'pointercancel']) {
  $('joy').addEventListener(ev, e => { if (e.pointerId === joyPointer) resetJoy(); });
}
let dashT = 0, dashCd = 0;
const DASH_TIME = 0.5, DASH_COOLDOWN = 1.8;
function updateDashBtn() {
  const el = $('dash'); if (!el) return;
  el.classList.toggle('cd', dashCd > 0);
  el.classList.toggle('dashing', dashT > 0);
  // conic sweep = cooldown remaining, readable at a glance on the button
  el.style.setProperty('--cdp', (dashCd > 0 ? dashCd / DASH_COOLDOWN * 100 : 0) + '%');
}
function tryDash() {
  if (state.mode !== 'play' || dashCd > 0) return;
  dashT = DASH_TIME; dashCd = DASH_COOLDOWN;
  Audio3.init(); Audio3.dash();
  burst(state.pos.clone().setY(1), 0x7df0ff, 30);
  updateDashBtn();
}
$('dash').addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); tryDash(); });
addEventListener('keydown', e => { if (e.key === 'Shift' || e.key === ' ') tryDash(); });
renderer.domElement.addEventListener('pointerdown', e => {
  drag = { x: e.clientX, y: e.clientY };
  Audio3.init();
});
addEventListener('pointermove', e => {
  if (!drag) return;
  dragVec.set((e.clientX - drag.x) / 55, (e.clientY - drag.y) / 55);
  if (dragVec.length() > 1) dragVec.normalize();
});
addEventListener('pointerup', () => { drag = null; dragVec.set(0, 0); });
addEventListener('pointercancel', () => { drag = null; dragVec.set(0, 0); });

function inputVector() {
  const v = new THREE.Vector2();
  if (keys['a'] || keys['arrowleft']) v.x -= 1;
  if (keys['d'] || keys['arrowright']) v.x += 1;
  if (keys['w'] || keys['arrowup']) v.y -= 1;
  if (keys['s'] || keys['arrowdown']) v.y += 1;
  if (drag) v.add(dragVec);
  v.add(joyVec);
  if (v.length() > 1) v.normalize();
  return v;
}

// ---------- UI wiring ----------
$('playBtn').onclick = () => { Audio3.init(); startLevel(0); };
$('againBtn').onclick = () => {
  Audio3.init();
  if (state.mode === 'win' && state.level < 2) startLevel(state.level + 1, true);
  else startLevel(0);
};
$('menuBtn').onclick = () => {
  state.mode = 'menu';
  clearToast(); clearBanner(); updateHud();
  $('hud').style.display = 'none';
  $('hint').style.display = 'none';
  $('joy').classList.remove('on'); $('dash').classList.remove('on'); resetJoy();
  $('endScreen').classList.add('hidden');
  $('menu').classList.remove('hidden');
  curLevel = buildWorld(state.level);
  state.pos.set(0, 0, 0);
};
function togglePause() {
  if (state.mode === 'play') { state.mode = 'pause'; $('pauseScreen').classList.remove('hidden'); }
  else if (state.mode === 'pause') { state.mode = 'play'; $('pauseScreen').classList.add('hidden'); }
}
$('pauseBtn').onclick = togglePause;
$('resumeBtn').onclick = togglePause;
$('restartBtn').onclick = () => startLevel(state.level, state.level > 0);
$('quitBtn').onclick = () => { $('pauseScreen').classList.add('hidden'); $('menuBtn').onclick(); };
$('muteBtn').onclick = () => {
  Audio3.init();
  Audio3.setMuted(!Audio3.muted);
  $('muteBtn').textContent = Audio3.muted ? '—' : '♪';
};
$('langEn').onclick = () => { lang = 'en'; localStorage.setItem('thawline-lang', lang); applyLang(); };
$('langId').onclick = () => { lang = 'id'; localStorage.setItem('thawline-lang', lang); applyLang(); };

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  if (sceneRT) sizePost();
});

// ---------- bloom post-processing (governor-controlled) ----------
// Low: off (direct render). Medium+: scene -> RT, bright-pass 9-tap blur at
// quarter res, additive composite. Two extra fullscreen quads, no composer lib.
const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const postScene = new THREE.Scene();
const postVert = 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }';
const blurMat = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: null }, uTexel: { value: new THREE.Vector2(1/320, 1/180) } },
  vertexShader: postVert, depthTest: false, depthWrite: false,
  fragmentShader: `varying vec2 vUv; uniform sampler2D tScene; uniform vec2 uTexel;
    vec3 bright(vec3 c){ float l = dot(c, vec3(0.299,0.587,0.114));
      return c * smoothstep(0.66, 0.98, l); }
    void main(){
      vec3 sum = bright(texture2D(tScene, vUv).rgb) * 0.25;
      for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) {
        if (i == 0 && j == 0) continue;
        float w = (i == 0 || j == 0) ? 0.125 : 0.0625;
        sum += bright(texture2D(tScene, vUv + vec2(float(i), float(j)) * uTexel * 2.2).rgb) * w;
      }
      gl_FragColor = vec4(sum, 1.0);
    }`
});
const compMat = new THREE.ShaderMaterial({
  uniforms: { tScene: { value: null }, tBloom: { value: null }, uStrength: { value: 0.55 } },
  vertexShader: postVert, depthTest: false, depthWrite: false,
  fragmentShader: `varying vec2 vUv; uniform sampler2D tScene; uniform sampler2D tBloom;
    uniform float uStrength;
    void main(){
      vec3 c = texture2D(tScene, vUv).rgb;
      c += texture2D(tBloom, vUv).rgb * uStrength;
      // Movie Look 10: ACES is in the renderer; here the film grade —
      // teal shadows / warm highlights split-tone + gentle saturation
      float lum = dot(c, vec3(0.299, 0.587, 0.114));
      c = mix(vec3(lum), c, 1.14);
      c += vec3(-0.015, 0.02, 0.045) * (1.0 - smoothstep(0.0, 0.55, lum));
      c += vec3(0.05, 0.018, -0.03) * smoothstep(0.45, 1.0, lum);
      // gentle cinematic vignette
      float d = distance(vUv, vec2(0.5, 0.46));
      c *= 1.0 - smoothstep(0.55, 0.95, d) * 0.32;
      gl_FragColor = vec4(c, 1.0);
    }`
});
const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), compMat);
postQuad.frustumCulled = false; postScene.add(postQuad);
let sceneRT = null, bloomRT = null;
function sizePost() {
  const w = Math.max(2, Math.floor(innerWidth * renderer.getPixelRatio()));
  const h = Math.max(2, Math.floor(innerHeight * renderer.getPixelRatio()));
  if (!sceneRT) {
    sceneRT = new THREE.WebGLRenderTarget(w, h, { samples: 4 });
    bloomRT = new THREE.WebGLRenderTarget(w >> 2, h >> 2);
    blurMat.uniforms.tScene.value = sceneRT.texture;
    compMat.uniforms.tScene.value = sceneRT.texture;
    compMat.uniforms.tBloom.value = bloomRT.texture;
  } else { sceneRT.setSize(w, h); bloomRT.setSize(w >> 2, h >> 2); }
  blurMat.uniforms.uTexel.value.set(1 / w, 1 / h);
}
function renderFrame() {
  renderer.info.reset();
  const bloom = QUALITY_TIERS[quality.idx].bloom;
  if (!bloom) { renderer.setRenderTarget(null); renderer.render(scene, camera); return; }
  sizePost();
  compMat.uniforms.uStrength.value = bloom;
  renderer.setRenderTarget(sceneRT); renderer.render(scene, camera);
  postQuad.material = blurMat;
  renderer.setRenderTarget(bloomRT); renderer.render(postScene, postCam);
  postQuad.material = compMat;
  renderer.setRenderTarget(null); renderer.render(postScene, postCam);
}

// ---------- quality governor ----------
function applyQuality(idx) {
  quality.idx = THREE.MathUtils.clamp(idx, 0, QUALITY_TIERS.length - 1);
  const tier = QUALITY_TIERS[quality.idx];
  renderer.setPixelRatio(Math.min(devicePixelRatio, tier.pr));
  renderer.setSize(innerWidth, innerHeight);
  moon.castShadow = tier.cast;
  if (moon.shadow.mapSize.x !== tier.shadow) {
    moon.shadow.mapSize.set(tier.shadow, tier.shadow);
    if (moon.shadow.map) { moon.shadow.map.dispose(); moon.shadow.map = null; }
  }
  snowGeo.setDrawRange(0, Math.floor(SNOW_N * tier.snow));
  for (const sp of fogSprites) sp.visible = tier.fog;
  godRays.visible = quality.idx >= 1;
  auroraMat.uniforms.uTime.value = elapsed; // keep shader warm
  quality.changes++;
}
function governQuality(rawDt) {
  if (quality.locked) return;
  const ms = Math.min(rawDt * 1000, 250);
  quality.emaMs = quality.emaMs * 0.94 + ms * 0.06;
  quality.cool -= rawDt;
  if (quality.cool > 0 || state.mode === 'menu') return;
  const target = isTouch ? 36 : 19; // HP Medium 30fps / PC 60fps budgets
  if (quality.emaMs > target && quality.idx > 0) {
    applyQuality(quality.idx - 1); quality.cool = 2.5; quality.emaMs = target;
  } else if (quality.emaMs < target * 0.55 && quality.idx < (isTouch ? 2 : 3)) {
    applyQuality(quality.idx + 1); quality.cool = 6; quality.emaMs = target * 0.8;
  } else quality.cool = 1;
}

// ---------- main loop ----------
const clock = new THREE.Clock();
const camTarget = new THREE.Vector3();
let elapsed = 0, frames = 0, frameMs = [];

function animate() {
  requestAnimationFrame(animate);
  const rawDt = clock.getDelta();
  // near-miss micro slow-mo: time dips for a heartbeat, then snaps back
  if (state.slowmo > 0) state.slowmo -= rawDt;
  const dt = Math.min(rawDt, 0.05) * (state.slowmo > 0 ? 0.42 : 1);
  governQuality(rawDt);
  elapsed += dt;
  const t = elapsed;
  sky.material.uniforms.uTime.value = t;
  auroraMat.uniforms.uTime.value = t;
  auroraMesh.position.z = state.pos.z;
  for (const sp of fogSprites) {
    sp.position.x += Math.sin(t * 0.14 + sp.userData.phase) * dt * 0.55
      + (state.windActive > 0 ? state.windDir * dt * 2.2 : 0);
    if (sp.position.z < state.pos.z - 18) sp.position.z += 150;
    if (sp.position.z > state.pos.z + 140) sp.position.z -= 150;
    if (sp.position.x > 26) sp.position.x = -26;
    if (sp.position.x < -26) sp.position.x = 26;
  }
  godRays.position.z = state.pos.z;
  movieTime.value = t;
  // Movie Look 8: dusk falls as the crossing deepens — dawn glow fades,
  // fog/hemi cool down, emissive embers/cracks/lantern cone take over
  {
    const prog = state.mode === 'menu' ? 0.25
      : Math.min(1, Math.max(0, state.pos.z / Math.max(1, curLevel.length)));
    movieDusk += ((0.15 + prog * 0.85) - movieDusk) * Math.min(1, dt * 0.7);
    dawnGlow.intensity = 0.85 * (1 - movieDusk) + 0.12;
    hemi.intensity = 1.08 - movieDusk * 0.22;
    scene.fog.color.setRGB(0.11 - movieDusk * 0.035, 0.17 - movieDusk * 0.045, 0.28 - movieDusk * 0.03);
    if (emberMatRef) emberMatRef.emissiveIntensity = 1.7 + movieDusk * 1.1;
    if (crackMatRef) crackMatRef.emissiveIntensity = 0.35 + movieDusk * 0.5;
    const cone = player.userData.lantern?.userData.cone;
    if (cone) cone.material.opacity = 0.05 + movieDusk * 0.07 + (dashT > 0 ? 0.04 : 0);
  }
  // Movie Look 9 update: spray falls/recycles, fireflies hover-drift
  {
    for (let i = 0; i < MOVIE_P_N; i++) {
      const sd = movieSeed[i];
      if (i < SPRAY_N) {
        let y = moviePos[i * 3 + 1] - dt * (0.7 + (i % 5) * 0.22);
        if (y < 0.05) y = 1.5 + (i % 7) * 0.12;
        moviePos[i * 3 + 1] = y;
        moviePos[i * 3] += Math.sin(t * 2.1 + sd) * dt * 0.5
          + (state.windActive > 0 ? state.windDir * dt * 2.4 : 0);
      } else {
        moviePos[i * 3] += Math.sin(t * 0.9 + sd) * dt * 0.55;
        moviePos[i * 3 + 1] += Math.cos(t * 1.7 + sd * 2) * dt * 0.3;
        if (moviePos[i * 3 + 1] < 0.3) moviePos[i * 3 + 1] = 0.3;
        if (moviePos[i * 3 + 1] > 2.6) moviePos[i * 3 + 1] = 2.6;
      }
      // keep the field centred on the keeper
      let dz = moviePos[i * 3 + 2] - state.pos.z;
      if (dz < -24) moviePos[i * 3 + 2] += 48;
      if (dz > 24) moviePos[i * 3 + 2] -= 48;
    }
    movieGeo.attributes.position.needsUpdate = true;
  }
  // aurora surge visual boost eases in during warn, peaks while active
  const boostTarget = state.surgeActive > 0 ? 1 : state.surgeWarn > 0 ? 0.45 : 0;
  auroraMat.uniforms.uBoost.value +=
    (boostTarget - auroraMat.uniforms.uBoost.value) * Math.min(1, dt * 1.6);
  // spirit deer trots ~9 m ahead on the safe line (menu: waits by the shore)
  {
    const targetZ = state.mode === 'menu' ? 9 : Math.min(state.pos.z + 9, curLevel.length + 2);
    const targetX = deerSafeX(targetZ);
    const k = 1 - Math.pow(0.02, dt);
    deerState.x += (targetX - deerState.x) * k;
    deerState.z += (targetZ - deerState.z) * k;
    const deerSpeed = Math.hypot(targetX - deerState.x, targetZ - deerState.z);
    deerState.phase += dt * (4 + deerSpeed * 2.2);
    const trot = Math.sin(deerState.phase * 2.2);
    deer.position.set(deerState.x, Math.abs(Math.sin(deerState.phase * 2.2)) * 0.09, deerState.z);
    deer.rotation.y = THREE.MathUtils.clamp((targetX - deerState.x) * 0.35, -0.6, 0.6);
    deerLegF.rotation.x = trot * 0.55;
    deerLegB.rotation.x = -trot * 0.55;
    deer.visible = state.mode !== 'lose';
  }

  // flames flicker
  const flick = 0.92 + Math.sin(t * 13) * 0.06 + Math.sin(t * 29 + 1) * 0.05;
  lanternLight.intensity = 27 * flick * (0.45 + state.warmth / 100 * 0.55)
    * (dashT > 0 ? 1.45 : 1); // dash flare
  // dash FOV kick: speed you can feel, eases back out
  const fovTarget = dashT > 0 ? 69 : 62;
  if (Math.abs(camera.fov - fovTarget) > 0.05) {
    camera.fov += (fovTarget - camera.fov) * Math.min(1, dt * 7);
    camera.updateProjectionMatrix();
  }
  lanternFlame.scale.setScalar(flick);
  if (shrineFlame) shrineFlame.scale.setScalar(0.96 + Math.sin(t * 9) * 0.07);
  for (const b of braziers) {
    const bd = Math.hypot(state.pos.x - b.x, state.pos.z - b.z);
    const near = !b.used && bd < 10 ? 1 - bd / 10 : 0;
    b.flame.scale.setScalar((b.used ? 0.55 : 0.94 + Math.sin(t * 11 + b.z) * 0.09) * (1 + near * 0.35));
    b.light.intensity = (b.used ? 5 : 14) * flick * (1 + near * 0.7);
    if (b.ring) {
      const rp = 1 + Math.sin(t * 3.2 + b.z) * 0.1 + near * 0.25;
      b.ring.scale.set(rp, rp, 1);
      b.ring.material.opacity = b.used ? 0.1 : 0.24 + near * 0.4;
    }
    // spark fountain while the keeper approaches an unused brazier
    b.sparkCd -= dt;
    if (!b.used && bd < 11 && b.sparkCd <= 0) {
      b.sparkCd = 0.55;
      burst(new THREE.Vector3(b.x, 1.7, b.z), 0xffb050, 9);
    }
  }
  // lantern pool + surge ring follow the keeper; pool breathes with warmth
  lanternPool.position.set(state.pos.x, 0.04, state.pos.z);
  lanternPool.material.opacity = 0.2 + state.warmth / 100 * 0.2 + (dashT > 0 ? 0.14 : 0);
  const poolS = 1 + Math.sin(t * 6) * 0.05 + (dashT > 0 ? 0.3 : 0);
  lanternPool.scale.set(poolS, poolS, 1);
  surgeRing.position.set(state.pos.x, 0.06, state.pos.z);
  surgeRing.material.opacity += ((state.surgeActive > 0 ? 0.55 : 0) - surgeRing.material.opacity) * Math.min(1, dt * 5);
  surgeRing.visible = surgeRing.material.opacity > 0.02;
  const srS = 1 + Math.sin(t * 4.4) * 0.16;
  surgeRing.scale.set(srS, srS, 1);
  // chain beacon on the next ember while combo/surge lives
  {
    const chainOn = state.mode === 'play' && (state.combo >= 1 && state.comboT > 0 || state.surgeActive > 0 || (state.level === 0 && state.time < 15)); // opening guide pillar
    let next = null, nd = 1e9;
    if (chainOn) for (const em of embers) {
      if (em.taken || em.z < state.pos.z - 2) continue;
      const d = Math.hypot(em.x - state.pos.x, em.z - state.pos.z);
      if (d < nd) { nd = d; next = em; }
    }
    chainBeacon.visible = !!next;
    if (next) {
      chainBeacon.position.set(next.x, 0, next.z);
      chainBeacon.material.color.setHex(state.surgeActive > 0 ? 0x51ffd8 : 0xffb84d);
      const bp = 1 + Math.sin(t * 5.5) * 0.1;
      chainBeacon.scale.set(bp, 1, bp);
      chainBeacon.material.opacity = 0.34 + Math.sin(t * 5.5) * 0.13;
    }
    if (emberHalos) emberHalos.material.size = state.surgeActive > 0 ? 3.4 : 2.3;
  }
  // breath vapor: a puff every ~1.6 s, drifting with heading + wind
  breathCd -= dt;
  if (breathCd <= 0 && state.mode !== 'lose') {
    breathCd = 1.5 + Math.random() * 0.5;
    const b = breathPool[breathIdx]; breathIdx = (breathIdx + 1) % breathPool.length;
    b.age = 0;
    b.sp.position.set(state.pos.x + Math.sin(state.heading) * 0.3, 1.58,
      state.pos.z + Math.cos(state.heading) * 0.3);
    b.vx = Math.sin(state.heading) * 0.35 + (state.windActive > 0 ? state.windDir * 1.6 : 0);
    b.vz = Math.cos(state.heading) * 0.35;
  }
  for (const b of breathPool) {
    b.age += dt;
    const k = b.age / b.life;
    b.sp.visible = k < 1; // hidden puffs cost no draw call
    b.sp.material.opacity = k >= 1 ? 0 : Math.sin(Math.min(1, k) * Math.PI) * 0.32;
    b.sp.scale.setScalar(0.18 + k * 0.55);
    b.sp.position.x += b.vx * dt; b.sp.position.z += b.vz * dt;
    b.sp.position.y += dt * 0.22;
  }
  // wind streaks lean in during the telegraph, race during the gust
  {
    const wOn = state.windWarn > 0 || state.windActive > 0;
    const target = state.windActive > 0 ? 0.85 : state.windWarn > 0 ? 0.45 : 0;
    windStreaks.material.opacity += (target - windStreaks.material.opacity) * Math.min(1, dt * 4);
    windStreaks.visible = windStreaks.material.opacity > 0.02;
    if (windStreaks.material.opacity > 0.02) {
      const dir = state.windDir || 1;
      const spd = state.windActive > 0 ? 17 : 8;
      for (let i = 0; i < STREAK_N; i++) {
        let x = streakPos[i * 3] + dir * spd * dt;
        if (x > 16) x = -16; if (x < -16) x = 16;
        streakPos[i * 3] = x;
      }
      streakGeo.attributes.position.needsUpdate = true;
      windStreaks.position.set(state.pos.x, 0, state.pos.z + 6);
    }
  }
  if (emberMesh) {
    const em4 = animate._em4 || (animate._em4 = new THREE.Matrix4());
    const eq = animate._eq || (animate._eq = new THREE.Quaternion());
    const ee = animate._ee || (animate._ee = new THREE.Euler());
    const ev = animate._ev || (animate._ev = new THREE.Vector3());
    const es = animate._es || (animate._es = new THREE.Vector3());
    for (const em of embers) {
      const y = 0.95 + Math.sin(t * 2.4 + em.phase) * 0.17;
      const s = em.taken ? 0.0001
        : (em.risk ? 1.55 : 1) * (1 + Math.sin(t * 4 + em.phase) * 0.14);
      ee.set(0, t * 2.6 + em.phase, 0); eq.setFromEuler(ee);
      em4.compose(ev.set(em.x, y, em.z), eq, es.set(s, s * 1.25, s));
      emberMesh.setMatrixAt(em.idx, em4);
      emberHaloPos.set([em.x, em.taken ? -10 : y, em.z], em.idx * 3);
    }
    emberMesh.instanceMatrix.needsUpdate = true;
    emberHalos.geometry.attributes.position.needsUpdate = true;
  }
  // rolling boulders cross the corridor; rotation matches travel
  {
    const bm = animate._bm || (animate._bm = new THREE.Matrix4());
    const bq = animate._bq || (animate._bq = new THREE.Quaternion());
    const be = animate._be || (animate._be = new THREE.Euler());
    const bv = animate._bv || (animate._bv = new THREE.Vector3());
    const bsv = animate._bsv || (animate._bsv = new THREE.Vector3());
    for (const b of boulders) {
      b.prevX = b.x;
      b.x = Math.sin(t * b.speed + b.phase) * b.amp;
      b.rotZ -= (b.x - b.prevX) / (b.r || 0.78);
      be.set(Math.sin(b.phase) * 0.4, 0, b.rotZ); bq.setFromEuler(be);
      bm.compose(bv.set(b.x, b.r, b.z), bq, bsv.setScalar(b.bs));
      b.mesh.setMatrixAt(b.idx, bm);
    }
    if (boulders.length) boulders[0].mesh.instanceMatrix.needsUpdate = true;
  }
  // foot-crack rings grow fast, then shrink/fade out
  {
    const fm = animate._fm || (animate._fm = new THREE.Matrix4());
    const fq = animate._fq || (animate._fq = new THREE.Quaternion());
    const fe = animate._fe || (animate._fe = new THREE.Euler());
    const fv = animate._fv || (animate._fv = new THREE.Vector3());
    const fs = animate._fs || (animate._fs = new THREE.Vector3());
    footPool.forEach((f, i) => {
      f.age += dt;
      const k = f.age / f.life;
      const sc = k >= 1 ? 0.0001 : f.s * (0.35 + Math.min(1, k * 3.2) * 0.9) * (k > 0.72 ? (1 - k) / 0.28 : 1);
      fe.set(-Math.PI / 2, 0, f.rot); fq.setFromEuler(fe);
      fm.compose(fv.set(f.x, 0.045, f.z), fq, fs.set(sc, sc, 1));
      footMesh.setMatrixAt(i, fm);
    });
    footMesh.instanceMatrix.needsUpdate = true;
  }
  // snowfall around camera focus
  const sp = snowGeo.attributes.position;
  const windPush = state.windActive > 0 ? state.windDir * 7 : Math.sin(t * 0.4) * 0.8;
  for (let i = 0; i < SNOW_N; i++) {
    let y = sp.getY(i) - dt * (2.1 + (i % 5) * 0.35);
    let x = sp.getX(i) + dt * windPush;
    if (y < 0) y = 22;
    if (x > 24) x = -24; if (x < -24) x = 24;
    sp.setY(i, y); sp.setX(i, x);
  }
  sp.needsUpdate = true;
  snowfall.position.set(state.pos.x, 0, state.pos.z + 8);

  // bursts
  for (let i = bursts.length - 1; i >= 0; i--) {
    const b = bursts[i]; b.life -= dt;
    const p = b.pts.geometry.attributes.position;
    for (let j = 0; j < b.vel.length; j++) {
      b.vel[j].y -= dt * 4.5;
      p.setXYZ(j, p.getX(j) + b.vel[j].x * dt, p.getY(j) + b.vel[j].y * dt, p.getZ(j) + b.vel[j].z * dt);
    }
    p.needsUpdate = true;
    b.pts.material.opacity = Math.max(0, b.life / 0.85);
    if (b.life <= 0) { scene.remove(b.pts); b.pts.geometry.dispose(); bursts.splice(i, 1); }
  }

  if (state.mode === 'play') stepGame(dt);
  else if (state.mode === 'menu') {
    // slow cinematic orbit for the live menu background
    state.pos.set(Math.sin(t * 0.16) * 1.6, 0, 4 + Math.sin(t * 0.1) * 1.5);
    state.heading = Math.sin(t * 0.16) * 0.4;
  }

  // player transform + walk bob
  const moving = state.vel.length() > 0.4 && state.mode === 'play';
  if (moving) state.walkPhase += dt * state.vel.length() * 1.9;
  const bob = moving ? Math.abs(Math.sin(state.walkPhase)) * 0.09 : Math.sin(t * 1.7) * 0.02;
  player.position.set(state.pos.x, bob, state.pos.z);
  player.rotation.y = state.heading;
  player.rotation.z = moving ? Math.sin(state.walkPhase) * 0.045 : 0;
  // procedural walk cycle: legs stride + knees bend on lift, arms counter-
  // swing with elbow flex, head counter-bobs, cloak hem waves, lantern
  // pendulums from the right mitten.
  const ph = state.walkPhase;
  const stride = moving ? Math.sin(ph) : 0;
  legL.rotation.x = stride * 0.58;
  legR.rotation.x = -stride * 0.58;
  shinL.rotation.x = moving ? Math.max(0, Math.sin(ph - 0.7)) * 0.85 : 0.03;
  shinR.rotation.x = moving ? Math.max(0, Math.sin(ph + Math.PI - 0.7)) * 0.85 : 0.03;
  const swing = moving ? Math.sin(ph) * 0.55 : Math.sin(t * 1.7) * 0.06;
  armL.rotation.x = -swing;                       // counter to left leg
  foreL.rotation.x = -0.35 - (moving ? Math.max(0, Math.sin(ph)) * 0.45 : Math.sin(t * 1.7) * 0.05);
  armR.rotation.x = -0.42 + (moving ? Math.sin(ph) * 0.14 : Math.sin(t * 1.8) * 0.04);
  foreR.rotation.x = -0.55 + (moving ? Math.sin(ph + 0.6) * 0.1 : 0);
  headGrp.rotation.x = moving ? Math.sin(ph * 2) * 0.045 - 0.04 : Math.sin(t * 0.9) * 0.05;
  headGrp.rotation.y = moving ? Math.sin(ph) * 0.06 : Math.sin(t * 0.5) * 0.14;
  const lant = player.userData.lantern;
  lant.rotation.z = Math.sin(t * (moving ? 4.6 : 1.8)) * (moving ? 0.2 : 0.06);
  lant.rotation.x = moving ? Math.sin(ph - 0.9) * 0.22 : Math.sin(t * 1.6) * 0.05;
  robeMesh.rotation.y = moving ? Math.sin(ph) * 0.06 : 0;
  const breathe = 1 + (moving ? Math.sin(ph * 2) * 0.02 : Math.sin(t * 1.7) * 0.014);
  robeMesh.scale.x = breathe; robeMesh.scale.z = breathe;
  player.userData.skirt.rotation.y = moving ? Math.sin(ph) * 0.1 : 0;
  player.userData.skirt.rotation.x = moving ? 0.07 + Math.sin(ph * 2) * 0.03 : 0;
  { // cloak wave: hem lags the stride, wind lifts it
    const cp = cloak.geometry.attributes.position;
    const lift = (moving ? 0.16 : 0.04) + (state.windActive > 0 ? 0.3 : 0) + (state.windWarn > 0 ? 0.14 : 0);
    for (let i = 0; i < cp.count; i++) {
      const bx0 = cloakBase[i * 3], by0 = cloakBase[i * 3 + 1];
      const f = (0.46 - by0) / 0.92; // 0 shoulders .. 1 hem
      cp.setZ(i, -f * f * lift - Math.sin(t * 5.2 + f * 4.5 + bx0 * 3) * 0.05 * f
        - (moving ? Math.sin(ph - f * 2.2) * 0.07 * f : 0));
      cp.setX(i, bx0 * (1 + f * 0.22));
    }
    cp.needsUpdate = true;
    cloak.geometry.computeVertexNormals();
  }
  scarfTail.rotation.x = 0.5 + Math.sin(t * 3.1) * 0.16
    + (state.windActive > 0 ? 0.55 : 0) + (state.windWarn > 0 ? 0.3 : 0);
  scarfTail.rotation.z = Math.sin(t * 2.4) * 0.14
    + (state.windActive > 0 ? state.windDir * 0.5 : 0);
  scarf.rotation.z = Math.sin(t * 2.3) * 0.08 + (state.windActive > 0 ? state.windDir * 0.35 : 0);
  const freeze = state.mode === 'lose' ? 0.55 : 1;
  robeMesh.material.color.setScalar(freeze);

  // camera
  if (state.camMode === 'side') {
    camera.position.set(state.pos.x + 7.4, 2.7, state.pos.z - 3.5);
    camera.lookAt(state.pos.x, 1.1, state.pos.z + 2);
  } else if (state.camMode === 'top') {
    camera.position.set(state.pos.x, 30, state.pos.z - 2);
    camera.lookAt(state.pos.x, 0, state.pos.z + 7);
  } else {
    const back = (innerWidth < innerHeight ? 10.5 : 12) + (dashT > 0 ? 0.9 : 0);
    // dynamic lead: camera leans into lateral motion, lifts a touch on dash
    camTarget.set(state.pos.x * 0.62 + state.vel.x * 0.16,
      7.6 + (dashT > 0 ? 0.35 : 0), state.pos.z - back);
    camera.position.lerp(camTarget, 1 - Math.pow(0.0015, dt));
    if (state.shake > 0) {
      camera.position.x += (Math.random() - .5) * state.shake;
      camera.position.y += (Math.random() - .5) * state.shake;
      state.shake = Math.max(0, state.shake - dt * 1.6);
    }
    camera.lookAt(state.pos.x * 0.8 + state.vel.x * 0.22, 1.15,
      state.pos.z + 9 + (dashT > 0 ? 1.6 : 0));
  }
  rimLight.position.set(state.pos.x - 14, 10, state.pos.z + 38);
  rimLight.target.position.set(state.pos.x, 1.2, state.pos.z);
  moon.position.set(state.pos.x - 18, 30, state.pos.z - 6);
  moon.target.position.set(state.pos.x, 0, state.pos.z + 10);
  sky.position.z = state.pos.z;

  renderFrame();
  frames++;
  frameMs.push(rawDt * 1000); if (frameMs.length > 240) frameMs.shift();
  if (debugOn && frames % 5 === 0) updateDebug();
}

function nearMissJuice() {
  state.slowmo = 0.16; // heartbeat dip, real-time
  const el = $('nearFlash');
  if (el) { el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
}
function stepGame(dt) {
  const L = curLevel;
  state.time += dt;
  // tutorial first 15 s of level 1: one clear instruction at a time
  if (state.level === 0 && state.time < 16) {
    // progress-driven: walk -> chain embers -> dash -> cracks
    const idx = state.stats.embers >= 2 ? (state.time < 11 ? 2 : 3)
      : state.pos.z > 3.5 ? 1 : 0;
    $('dash').classList.toggle('prompt', idx === 2 && dashCd <= 0);
    const txt = T().tut[idx];
    if ($('hint').textContent !== txt) $('hint').textContent = txt;
    $('hint').style.opacity = state.time > 14.5 ? 0 : 1;
  } else if (state.level === 0) { $('hint').style.opacity = 0; $('dash').classList.remove('prompt'); }
  // aurora surge event: 3 s telegraph, then 7 s slow drain + double embers
  if (state.surgeActive > 0) {
    state.surgeActive -= dt;
    if (state.surgeActive <= 0) state.surgeT = 24 + Math.random() * 10;
  } else if (state.surgeWarn > 0) {
    state.surgeWarn -= dt;
    if (state.surgeWarn <= 0) {
      state.surgeActive = 7;
      toast(T().surge, 2200); Audio3.surge();
      burst(state.pos.clone().setY(2.4), 0x51ffd8, 44);
    }
  } else {
    state.surgeT -= dt;
    if (state.surgeT <= 0) { state.surgeWarn = 3; toast(T().surgeWarn, 2400); }
  }
  if (!deerState.told && state.time > 2.5) { deerState.told = true; toast(T().deer, 2000); }
  // adaptive audio: intensity follows danger (low warmth, wind, surge)
  state.audioCd -= dt;
  if (state.audioCd <= 0) {
    state.audioCd = 0.5;
    Audio3.setIntensity(0.25 + (1 - state.warmth / 100) * 0.5
      + (state.windActive > 0 ? 0.2 : 0) + (state.surgeActive > 0 ? 0.15 : 0));
  }
  if (state.warmth < 25) {
    state.heartCd -= dt;
    if (state.heartCd <= 0) { Audio3.heartbeat(); state.heartCd = 0.95; }
  }
  const iv = inputVector();
  // Phone thumbs rarely push the stick to full tilt: any deliberate push
  // walks at >=55% speed (direction still fully analog).
  const ivLen = iv.length();
  if (ivLen > 0.12 && ivLen < 0.55) iv.multiplyScalar(0.55 / ivLen);
  const onCrack = cracks.some(c =>
    Math.pow((state.pos.x - c.x) / c.rx, 2) + Math.pow((state.pos.z - c.z) / c.rz, 2) < 1);
  dashT = Math.max(0, dashT - dt); dashCd = Math.max(0, dashCd - dt);
  updateDashBtn();
  if (dashT > 0) { // visible dash trail behind the lantern
    state.dashTrailCd -= dt;
    if (state.dashTrailCd <= 0) {
      state.dashTrailCd = 0.045;
      burst(state.pos.clone().setY(0.9), 0x7df0ff, 7);
    }
  }
  const speed = (onCrack ? 4.2 : 7.2) * (dashT > 0 ? 1.95 : 1);
  // camera looks toward -z, so screen-right is world -x
  const desired = new THREE.Vector3(-iv.x * speed, 0, -iv.y * speed);
  if (state.windActive > 0) {
    desired.x += state.windDir * L.wind * 2.6;
    state.windActive -= dt;
  } else if (state.windWarn > 0) {
    // telegraphed gust: snow/scarf/mist lean first, weak push, then full gust
    desired.x += state.windDir * L.wind * 0.55;
    state.windWarn -= dt;
    if (state.windWarn <= 0) {
      state.windActive = 2.6;
      state.windT = 8 + Math.random() * 6;
      toast(T().wind, 1100); Audio3.windGust();
    }
  } else if (L.wind > 0) {
    state.windT -= dt;
    if (state.windT <= 0) {
      state.windDir = Math.random() > 0.5 ? 1 : -1;
      state.windWarn = 1.25;
      toast(T().windWarn(state.windDir), 1250);
      Audio3.windGust();
    }
  }
  state.vel.lerp(desired, 1 - Math.pow(0.0001, dt));
  state.pos.addScaledVector(state.vel, dt);
  // fork divider: centre blocked inside the zone, pushed to the chosen lane
  let laneDrain = 1;
  for (const fk of forks) {
    if (!fk.told && state.pos.z > fk.z0 - 9 && state.pos.z < fk.z0) {
      fk.told = true; toast(T().fork, 2100);
    }
    if (state.pos.z > fk.z0 - 0.4 && state.pos.z < fk.z1 + 0.4) {
      if (Math.abs(state.pos.x) < 0.95) {
        state.pos.x = (state.pos.x >= 0 ? 1 : -1) * 0.95;
        state.vel.x *= 0.25;
      }
      laneDrain = Math.sign(state.pos.x) === fk.safe ? 0.82 : 1.38;
    }
  }
  state.pos.x = THREE.MathUtils.clamp(state.pos.x, -PATH_HALF + 0.35, PATH_HALF - 0.35);
  state.pos.z = THREE.MathUtils.clamp(state.pos.z, -1.5, L.length + 2.2);
  // ice cracks underfoot: spawn by distance travelled, bigger while dashing
  {
    const spd = state.vel.length();
    footDist += spd * dt;
    const stride = dashT > 0 ? 0.55 : onCrack ? 0.7 : 1.05;
    if (spd > 1.2 && footDist >= stride) {
      footDist = 0;
      spawnFootCrack(state.pos.x, state.pos.z, dashT > 0 || onCrack);
      if (onCrack && Math.random() < 0.5) Audio3.crack();
    }
  }
  // boulder collision: knockback + warmth loss, brief grace per boulder;
  // skimming past one at speed pays a near-miss bonus instead
  for (const b of boulders) {
    b.hitCd = Math.max(0, b.hitCd - dt);
    const dx = state.pos.x - b.x, dz = state.pos.z - b.z;
    const d = Math.hypot(dx, dz);
    if (d < 0.55 + (b.r || 0.78) && b.hitCd <= 0) {
      b.hitCd = 1.6; b.nearDone = true;
      state.stats.boulderHits++;
      state.warmth = Math.max(1, state.warmth - BOULDER_WARMTH_LOSS);
      state.vel.x += (dx >= 0 ? 1 : -1) * 6.5;
      state.vel.z -= 2.2;
      state.shake = Math.max(state.shake, 0.34);
      state.combo = 0; state.comboT = 0;
      burst(state.pos.clone().setY(1), 0xd6ecfa, 34);
      toast(T().boulder(BOULDER_WARMTH_LOSS), 1100); Audio3.thud();
    } else if (!b.nearDone && d >= 0.55 + (b.r || 0.78) && d < 2.45 && state.vel.length() > 4) {
      b.nearDone = true;
      state.stats.nearMiss++;
      const pts = dashT > 0 ? 60 : 35;
      state.score += pts; popScore(); nearMissJuice();
      toast(T().nearMiss(pts), 950); Audio3.nearMiss();
      burst(state.pos.clone().setY(1.1), 0x7df0ff, 22);
    }
    if (Math.abs(dz) > 7) b.nearDone = false; // re-arm when far behind/ahead
  }
  // near-miss: skim a crack edge at speed without falling in
  for (const c of cracks) {
    const q = Math.pow((state.pos.x - c.x) / c.rx, 2) + Math.pow((state.pos.z - c.z) / c.rz, 2);
    if (!c.nearDone && q >= 1 && q < 1.95 && state.vel.length() > 4.5) {
      c.nearDone = true;
      state.stats.nearMiss++;
      const pts = dashT > 0 ? 50 : 25;
      state.score += pts; popScore(); nearMissJuice();
      toast(T().nearMiss(pts), 900); Audio3.nearMiss();
      burst(state.pos.clone().setY(0.5), 0x9fe8ff, 14);
    }
    if (Math.abs(state.pos.z - c.z) > 9) c.nearDone = false;
  }
  if (state.vel.length() > 0.5) {
    const targetHeading = Math.atan2(state.vel.x, state.vel.z);
    let diff = targetHeading - state.heading;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    state.heading += diff * Math.min(1, dt * 9);
    state.stepCd -= dt;
    if (state.stepCd <= 0) { Audio3.step(); state.stepCd = 0.34; }
  }
  // warmth drain (aurora surge slows it: gather window); the live rate is
  // shown in the HUD label and in the crack toast, as a number.
  state.drainRate = L.drain * (onCrack ? CRACK_DRAIN_MULT : 1) * laneDrain
    * (state.surgeActive > 0 ? 0.45 : 1);
  state.warmth -= state.drainRate * dt;
  state.crackCd -= dt;
  if (onCrack && state.crackCd <= 0) {
    Audio3.crack(); state.shake = Math.max(state.shake, 0.16);
    toast(T().crack(fmt1(state.drainRate)), 900); state.crackCd = 1.15;
  }
  // embers
  for (const em of embers) {
    if (em.taken) continue;
    const ed = Math.hypot(state.pos.x - em.x, state.pos.z - em.z);
    const magnetR = 3.4 + Math.min(state.combo, 5) * 0.55 + (state.surgeActive > 0 ? 1.2 : 0);
    if (ed < magnetR && ed > 0.01) { // magnet grows with the chain: embers fly in
      const pull = Math.min(1, dt * (5.5 + Math.min(state.combo, 5) * 0.9));
      em.x += (state.pos.x - em.x) * pull;
      em.z += (state.pos.z - em.z) * pull;
    }
    if (Math.hypot(state.pos.x - em.x, state.pos.z - em.z) < 1.15) {
      em.taken = true;
      state.stats.embers++;
      state.combo = state.comboT > 0 ? state.combo + 1 : 1;
      state.stats.bestCombo = Math.max(state.stats.bestCombo, state.combo);
      state.comboT = 6;
      const mult = Math.min(state.combo, 5);
      const gain = em.risk ? RISK_EMBER_WARMTH : EMBER_WARMTH;
      state.warmth = Math.min(100, state.warmth + gain);
      state.score += (em.risk ? 90 : 50) * mult * (state.surgeActive > 0 ? 2 : 1);
      popScore();
      burst(new THREE.Vector3(em.x, 0.95, em.z), em.risk ? 0xff7030 : 0xffb050, em.risk ? 38 : 24);
      if (em.risk) { toast(T().riskEmber(gain), 1100); state.shake = Math.max(state.shake, 0.1); }
      else if (state.combo >= 2) toast(`${T().combo(mult)} · +${gain}`, 1000);
      else toast(T().ember(gain), 800);
      Audio3.ember(state.combo);
    }
  }
  // braziers
  for (const b of braziers) {
    if (!b.used && Math.hypot(state.pos.x - b.x, state.pos.z - b.z) < 2.1) {
      b.used = true;
      state.warmth = 100; state.score += 100;
      burst(new THREE.Vector3(b.x, 1.6, b.z), 0xffd27a, 40);
      toast(T().brazier); Audio3.brazier();
    }
  }
  if (state.comboT > 0) { state.comboT -= dt; if (state.comboT <= 0) state.combo = 0; }
  // Score comes ONLY from actions: embers, near-miss, brazier, and real
  // forward progress (+2 per new metre toward the shrine; standing still
  // or back-and-forth farming earns nothing). No idle time trickle.
  if (state.pos.z > state.maxZ) {
    state.score += (state.pos.z - state.maxZ) * 2;
    state.maxZ = state.pos.z;
  }
  $('score').textContent = Math.floor(state.score);
  updateHud();
  if (state.pos.z >= L.length + 1.2) { state.score = Math.floor(state.score); endGame(true); }
  else if (state.warmth <= 0) { state.warmth = 0; state.score = Math.floor(state.score); endGame(false); }
}

// ---------- debug / QA hooks ----------
const debugOn = new URLSearchParams(location.search).has('debug');
function updateDebug() {
  const info = renderer.info;
  const avg = frameMs.reduce((a, b) => a + b, 0) / Math.max(1, frameMs.length);
  const sorted = [...frameMs].sort((a, b) => a - b);
  const p95 = sorted[Math.floor(sorted.length * 0.95)] || 0;
  $('debug').style.display = 'block';
  $('debug').textContent =
    `mode=${state.mode} L${state.level + 1} warm=${state.warmth.toFixed(0)} score=${Math.floor(state.score)} ` +
    `q=${QUALITY_TIERS[quality.idx].name} pr=${renderer.getPixelRatio().toFixed(2)} ` +
    `tris=${info.render.triangles} calls=${info.render.calls} avgMs=${avg.toFixed(1)} p95Ms=${p95.toFixed(1)} ` +
    `geo=${info.memory.geometries} tex=${info.memory.textures}`;
}
window.__QA__ = {
  state, startLevel, endGame,
  metrics: () => ({
    tris: renderer.info.render.triangles, calls: renderer.info.render.calls,
    geo: renderer.info.memory.geometries, tex: renderer.info.memory.textures,
    mode: state.mode, warmth: state.warmth, score: Math.floor(state.score),
    quality: QUALITY_TIERS[quality.idx].name, pixelRatio: renderer.getPixelRatio(),
    shadow: moon.shadow.mapSize.x, combo: state.combo, windWarn: state.windWarn,
    bloom: QUALITY_TIERS[quality.idx].bloom,
    surgeWarn: state.surgeWarn, surgeActive: state.surgeActive,
    deer: { x: +deerState.x.toFixed(2), z: +deerState.z.toFixed(2) },
    stats: { ...state.stats }, audioIntensity: Audio3.intensity,
    boulders: boulders.map(b => ({ x: +b.x.toFixed(2), z: b.z })),
    footActive: footPool.filter(f => f.age < f.life).length,
    comboT: +state.comboT.toFixed(2),
    dashT: +dashT.toFixed(2), dashCd: +dashCd.toFixed(2), slowmo: +state.slowmo.toFixed(2),
    beacon: chainBeacon.visible, windWarn: state.windWarn, windActive: state.windActive,
    movie: { dusk: +movieDusk.toFixed(3), time: +movieTime.value.toFixed(2),
      particles: MOVIE_P_N, cone: !!player.userData.lantern?.userData.cone,
      emberEmissive: emberMatRef ? +emberMatRef.emissiveIntensity.toFixed(2) : 0 },
    drainRate: +state.drainRate.toFixed(2), maxZ: +state.maxZ.toFixed(2),
    time: +state.time.toFixed(1), levelLength: curLevel.length,
    pos: { x: +state.pos.x.toFixed(2), z: +state.pos.z.toFixed(2) }
  }),
  setCam: m => { state.camMode = m; },
  teleport: (x, z) => { state.pos.set(x, 0, z); },
  setWarmth: w => { state.warmth = w; },
  cracks: () => cracks.map(c => ({...c})),
  forks: () => forks.map(f => ({...f})),
  embersLeft: () => embers.filter(e => !e.taken).length,
  embers: () => embers.filter(e => !e.taken).map(e => ({ x: +e.x.toFixed(2), z: +e.z.toFixed(2), risk: !!e.risk })),
  riskEmbers: () => embers.filter(e => e.risk && !e.taken).map(e => ({ x: e.x, z: e.z })),
  setQuality: name => { const i = QUALITY_TIERS.findIndex(t => t.name === name); if (i >= 0) applyQuality(i); return QUALITY_TIERS[quality.idx].name; }
};

$('hud').style.display = 'none';
$('hint').style.display = 'none';
$('joy').classList.remove('on'); $('dash').classList.remove('on');
applyLang();
applyQuality(quality.idx);
camera.position.set(0, 7.6, -10.5);
animate();
