// The tall one: a jointed, hunched body with procedural animation.
import * as THREE from 'three';

const V = THREE.Vector3;

function skinTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#4a4248'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 5000; i++) { const v = 20 + Math.random() * 90; g.fillStyle = `rgba(${v},${v * 0.85},${v * 0.9},0.35)`; g.fillRect(Math.random() * 256, Math.random() * 256, 2 + Math.random() * 3, 2 + Math.random() * 5); }
  for (let i = 0; i < 40; i++) {   // veins
    g.strokeStyle = `rgba(${Math.random() < 0.5 ? '70,8,18' : '12,10,20'},0.75)`; g.lineWidth = 0.6 + Math.random() * 1.6; g.beginPath();
    let x = Math.random() * 256, y = Math.random() * 256; g.moveTo(x, y);
    for (let j = 0; j < 7; j++) { x += Math.random() * 24 - 12; y += Math.random() * 30 - 8; g.lineTo(x, y); }
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// a torn photograph stretched over where a face should be
function faceSkin() {
  const c = document.createElement('canvas'); c.width = 256; c.height = 288;
  const g = c.getContext('2d');
  const blob = (x, y, rx, ry, inner, outer = 'rgba(0,0,0,0)') => {
    g.save(); g.translate(x, y); g.scale(rx, ry);
    const grd = g.createRadialGradient(0, 0, 0, 0, 0, 1); grd.addColorStop(0, inner); grd.addColorStop(0.55, inner); grd.addColorStop(1, outer);
    g.fillStyle = grd; g.beginPath(); g.arc(0, 0, 1, 0, 7); g.fill(); g.restore();
  };
  // ragged outline
  g.beginPath();
  for (let i = 0; i <= 46; i++) {
    const a = i / 46 * Math.PI * 2, r = 1 - (i % 2) * 0.07 - Math.random() * 0.1;
    g[i ? 'lineTo' : 'moveTo'](128 + Math.cos(a) * 122 * r, 144 + Math.sin(a) * 140 * r);
  }
  g.closePath(); g.clip();
  g.fillStyle = '#8f8678'; g.fillRect(0, 0, 256, 288);
  for (let i = 0; i < 2600; i++) { const v = 40 + Math.random() * 110; g.fillStyle = `rgba(${v},${v * 0.9},${v * 0.78},0.3)`; g.fillRect(Math.random() * 256, Math.random() * 288, 2 + Math.random() * 6, 1 + Math.random() * 4); }
  blob(128, 150, 40, 90, 'rgba(160,150,135,0.45)');
  for (const [x, y, rx, ry] of [[80, 112, 40, 31], [180, 104, 33, 44]]) {       // hollow, uneven sockets
    blob(x, y, rx * 1.5, ry * 1.5, 'rgba(45,12,14,0.75)');
    blob(x, y, rx, ry, '#030000', 'rgba(20,0,0,0.6)');
    for (let k = 0; k < 6; k++) {                                              // running black
      let px = x + (Math.random() - 0.5) * rx, py = y + ry * 0.6;
      g.strokeStyle = `rgba(8,0,2,${0.5 + Math.random() * 0.4})`; g.lineWidth = 1.5 + Math.random() * 5;
      g.beginPath(); g.moveTo(px, py);
      for (let j = 0; j < 6; j++) { px += Math.random() * 8 - 4; py += 8 + Math.random() * 14; g.lineTo(px, py); g.lineWidth *= 0.85; }
      g.stroke();
    }
  }
  blob(121, 172, 6, 15, 'rgba(15,4,4,0.9)'); blob(141, 174, 5, 12, 'rgba(15,4,4,0.9)');
  blob(128, 268, 66, 52, '#040000', 'rgba(40,6,8,0.7)');                       // the lip of the mouth
  g.strokeStyle = 'rgba(30,8,8,0.8)';
  for (let i = 0; i < 26; i++) {                                               // scratched out
    g.lineWidth = 0.5 + Math.random() * 1.6; g.beginPath();
    let x = Math.random() * 256, y = Math.random() * 288; g.moveTo(x, y);
    for (let j = 0; j < 4; j++) { x += Math.random() * 50 - 25; y += Math.random() * 30 - 15; g.lineTo(x, y); }
    g.stroke();
  }
  const edge = g.createRadialGradient(128, 144, 60, 128, 144, 150);
  edge.addColorStop(0, 'rgba(0,0,0,0)'); edge.addColorStop(1, 'rgba(12,4,4,0.92)');
  g.fillStyle = edge; g.fillRect(0, 0, 256, 288);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// lumpy tapered limb hanging downwards from its own origin
function bone(mat, len, r0, r1, seg = 9) {
  const geo = new THREE.CylinderGeometry(r0, r1, len, seg, 7, false);
  const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i), t = y / len + 0.5;
    const knob = 1 + 0.55 * Math.max(0, Math.abs(t - 0.5) * 2 - 0.7) / 0.3;       // swollen joints
    const n = 1 + Math.sin(p.getX(i) * 91 + y * 37) * 0.14 + Math.sin(p.getZ(i) * 77 - y * 53) * 0.12;
    p.setX(i, p.getX(i) * knob * n); p.setZ(i, p.getZ(i) * knob * n);
  }
  geo.computeVertexNormals();
  geo.translate(0, -len / 2, 0);
  const m = new THREE.Mesh(geo, mat); m.castShadow = true;
  return m;
}
const joint = (parent, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); return g; };

export function createMonster() {
  const root = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ map: skinTexture(), color: 0x8c8088, roughness: 0.55, metalness: 0.05 });
  // faint cold rim so the silhouette still reads in a dark doorway
  skin.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace('#include <dithering_fragment>',
      '#include <dithering_fragment>\n float rim = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 3.0);\n gl_FragColor.rgb += vec3(0.10, 0.11, 0.15) * rim;');
  };
  const black = new THREE.MeshBasicMaterial({ color: 0x050000 });
  const tooth = new THREE.MeshStandardMaterial({ color: 0xbdb091, roughness: 0.35, emissive: 0x2a2418 });
  const nail = new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 0.25 });
  const eye = new THREE.MeshBasicMaterial({ color: 0xfff2d8, fog: false });

  const J = { root };
  J.hips = joint(root, 0, 1.12, 0);
  J.spine = joint(J.hips, 0, 0, 0);
  const belly = bone(skin, 0.42, 0.075, 0.1); belly.position.y = 0.42; J.spine.add(belly);
  J.chest = joint(J.spine, 0, 0.42, 0);
  const torso = bone(skin, 0.46, 0.185, 0.07, 12); torso.position.y = 0.44; torso.scale.z = 0.62; J.chest.add(torso);
  for (let i = 0; i < 5; i++) for (const s of [-1, 1]) {      // ribs
    const rib = new THREE.Mesh(new THREE.TorusGeometry(0.13 - i * 0.012, 0.011, 5, 12, 2.3), skin);
    rib.position.set(s * 0.012, 0.36 - i * 0.065, 0.012); rib.rotation.set(Math.PI / 2, 0, s > 0 ? -0.9 : 1.75);
    J.chest.add(rib);
  }
  for (let i = 0; i < 9; i++) {                                // vertebrae
    const k = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.085, 6), skin);
    k.position.set(0, -0.3 + i * 0.09, -0.11 - Math.sin(i / 8 * Math.PI) * 0.03); k.rotation.x = -1.8; J.chest.add(k);
  }

  J.neck = joint(J.chest, 0, 0.44, 0.02);
  const neck = bone(skin, 0.26, 0.04, 0.052); neck.position.y = 0.25; J.neck.add(neck);
  J.head = joint(J.neck, 0, 0.27, 0.02);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 14), skin); skull.scale.set(0.86, 1.18, 0.95); skull.position.y = 0.06; J.head.add(skull);
  // gaping mouth
  const maw = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), black); maw.scale.set(1.05, 1.55, 0.6); maw.position.set(0, -0.065, 0.09); J.head.add(maw);
  const gum = new THREE.MeshStandardMaterial({ color: 0x26060a, roughness: 0.6 });
  const lips = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.009, 5, 17), gum); lips.scale.set(1.08, 1.6, 1); lips.position.set(0, -0.065, 0.112); J.head.add(lips);
  for (let i = 0; i < 22; i++) {          // needle teeth all the way round
    const a = i / 22 * Math.PI * 2, x = Math.cos(a) * 0.062, y = Math.sin(a) * 0.092, len = 0.016 + (i * 7 % 5) * 0.005;
    const t = new THREE.Mesh(new THREE.ConeGeometry(0.0038, len, 4), tooth);
    t.position.set(x * 0.86, -0.065 + y * 0.88, 0.128); t.rotation.z = a + Math.PI / 2; J.head.add(t);
  }
  J.jaw = joint(J.head, 0, -0.03, 0.04);
  const chin = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.018, 6, 14, Math.PI), skin); chin.position.set(0, -0.055, 0.06); chin.rotation.set(0.35, 0, Math.PI); J.jaw.add(chin);
  const teeth = (parent, y, z, down) => {
    for (let i = 0; i < 9; i++) {
      const a = (i / 8 - 0.5) * 2;
      const t = new THREE.Mesh(new THREE.ConeGeometry(0.0065, 0.028 + (i % 3) * 0.013, 5), tooth);
      t.position.set(a * 0.052, y - a * a * 0.012 * (down ? 1 : -1), z - a * a * 0.028); t.rotation.x = down ? Math.PI : 0; parent.add(t);
    }
  };
  teeth(J.head, -0.012, 0.128, true); teeth(J.jaw, -0.092, 0.085, false);
  // the torn photograph where its face should be, wrapped round the skull
  const shape = new THREE.PlaneGeometry(0.2, 0.225, 14, 10), sp = shape.attributes.position;
  for (let i = 0; i < sp.count; i++) sp.setZ(i, -((sp.getX(i) / 0.11) ** 2) * 0.052 - (sp.getY(i) / 0.14) ** 2 * 0.022);
  shape.computeVertexNormals();
  const map = faceSkin();
  const card = new THREE.Mesh(shape, new THREE.MeshStandardMaterial({ map, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.12, color: 0x8d857c, roughness: 0.8, alphaTest: 0.5 }));
  card.position.set(0.003, 0.08, 0.142); card.rotation.z = -0.1; J.head.add(card);
  for (const [x, y, r] of [[-0.036, 0.106, 0.0058], [0.039, 0.112, 0.0034]]) {   // two mismatched pinpricks, far back
    const e = new THREE.Mesh(new THREE.CircleGeometry(r, 8), eye); e.position.set(x, y, 0.1438); J.head.add(e);
  }
  for (let i = 0; i < 26; i++) {                               // wet strands of hair
    const h = bone(black, 0.18 + Math.random() * 0.34, 0.003, 0.001, 3);
    const a = Math.PI * 0.55 + (i / 25) * Math.PI * 0.9 + Math.PI / 2;
    h.position.set(Math.cos(a) * 0.105, 0.14 - Math.random() * 0.05, Math.sin(a) * 0.11 - 0.01); h.rotation.z = Math.cos(a) * 0.16; h.castShadow = false;
    J.head.add(h);
  }

  J.arms = []; J.legs = [];
  for (const s of [-1, 1]) {
    const sh = joint(J.chest, s * 0.2, 0.38, 0);
    sh.add(bone(skin, 0.58, 0.042, 0.027));
    const el = joint(sh, 0, -0.58, 0);
    el.add(bone(skin, 0.62, 0.032, 0.018));
    const hand = joint(el, 0, -0.62, 0);
    const palm = bone(skin, 0.11, 0.022, 0.038, 7); palm.scale.z = 0.45; hand.add(palm);
    const fingers = [];
    for (let f = 0; f < 4; f++) {
      const a = joint(hand, (f - 1.5) * 0.022, -0.1, 0); a.rotation.z = (f - 1.5) * 0.11;
      a.add(bone(skin, 0.13, 0.009, 0.007, 5));
      const b = joint(a, 0, -0.13, 0); b.add(bone(skin, 0.12, 0.007, 0.005, 5));
      const c = joint(b, 0, -0.12, 0);
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.085, 5), nail); claw.position.y = -0.04; claw.rotation.x = Math.PI; c.add(claw);
      fingers.push([a, b, c]);
    }
    J.arms.push({ s, sh, el, hand, fingers });
    const hip = joint(J.hips, s * 0.085, 0, 0);
    hip.add(bone(skin, 0.56, 0.058, 0.032));
    const knee = joint(hip, 0, -0.56, 0);
    knee.add(bone(skin, 0.54, 0.036, 0.022));
    const foot = joint(knee, 0, -0.54, 0);
    const toes = bone(skin, 0.24, 0.03, 0.01, 6); toes.rotation.x = -Math.PI / 2; toes.position.y = 0.01; foot.add(toes);
    J.legs.push({ s, hip, knee, foot });
  }

  root.userData.J = J;
  root.userData.head = J.head;
  root.userData.anim = { t: Math.random() * 9, walk: 0, phase: 0, twitch: 0, twitchAt: 1, snap: new V(), lunge: 0, crouch: 0 };
  animateMonster(root, 0.016, {});
  return root;
}

// speed: metres/second it is moving. lunge: reaching for you. stoop: bending to listen.
export function animateMonster(body, dt, { speed = 0, lunge = false, stoop = false } = {}) {
  const J = body.userData.J, A = body.userData.anim;
  A.t += dt;
  A.walk += (Math.min(1, speed / 0.6) - A.walk) * Math.min(1, dt * 8);
  A.lunge += ((lunge ? 1 : 0) - A.lunge) * Math.min(1, dt * 16);
  A.crouch += ((stoop ? 1 : 0) - A.crouch) * Math.min(1, dt * 2.5);
  A.phase += dt * (1.2 + speed * 3.3);
  // stepped time: the gait stutters like dropped film frames
  const ph = Math.floor(A.phase * 9) / 9;
  const w = A.walk, t = A.t, L = A.lunge, C = A.crouch;
  const run = Math.min(1, Math.max(0, speed - 1.4));
  const breath = Math.sin(t * 1.7);

  A.twitchAt -= dt;
  if (A.twitchAt <= 0) {
    A.twitchAt = 0.5 + Math.random() * 3.5; A.twitch = 0.09 + Math.random() * 0.2;
    A.snap.set((Math.random() - 0.5) * 0.9, (Math.random() - 0.5) * 1.3, (Math.random() < 0.3 ? 1.25 : 0.4) * (Math.random() < 0.5 ? -1 : 1));
  }
  A.twitch -= dt;
  const sn = A.twitch > 0 ? A.snap : { x: 0, y: 0, z: 0 };

  J.hips.position.y = 1.12 - C * 0.34 - run * 0.1 + Math.abs(Math.sin(ph * 2)) * 0.05 * w;
  J.hips.rotation.z = Math.sin(ph) * 0.09 * w;
  J.spine.rotation.set(0.16 + C * 0.55 + run * 0.35 + L * 0.3 + breath * 0.012, Math.sin(ph) * 0.14 * w, 0);
  J.chest.rotation.set(0.22 + C * 0.35 + breath * 0.035, -Math.sin(ph) * 0.2 * w, -Math.sin(ph) * 0.07 * w);
  J.chest.scale.setScalar(1 + breath * 0.012);
  J.neck.rotation.set(-0.1 - C * 0.25 - run * 0.2 - L * 0.25, sn.y * 0.3, 0);
  J.head.rotation.set(-0.2 - C * 0.45 - run * 0.2 - L * 0.1 + sn.x, sn.y, 0.3 * (1 - L) + sn.z + Math.sin(t * 0.63) * 0.08 + (L ? Math.sin(t * 61) * 0.09 * L : 0));
  J.jaw.position.y = -0.03 - L * 0.075 - (A.twitch > 0 ? 0.02 : 0) - Math.max(0, breath) * 0.006;
  J.jaw.rotation.x = L * 0.55 + (A.twitch > 0 ? 0.2 : 0);

  for (const arm of J.arms) {
    const { s } = arm, swing = Math.sin(ph + (s > 0 ? Math.PI : 0));
    arm.sh.rotation.set(-0.12 - C * 0.55 + swing * 0.55 * w - run * 0.5 - L * 1.55, 0, s * (0.09 + C * 0.1 - L * 0.02 + breath * 0.015));
    arm.el.rotation.set(-0.18 - Math.max(0, -swing) * 0.7 * w - run * 0.4 - C * 0.3 - L * 0.25, 0, -s * 0.05);
    arm.hand.rotation.set(-L * 0.4, 0, s * L * 0.2);
    arm.fingers.forEach(([a, b, c], i) => {
      const curl = 0.16 + Math.sin(t * 3.1 + i * 1.7 + s) * 0.2 + (A.twitch > 0 ? 0.55 : 0) - L * 0.35;
      a.rotation.x = -curl * 0.6; b.rotation.x = -curl; c.rotation.x = -curl * 1.2;
    });
  }
  for (const leg of J.legs) {
    const p = ph + (leg.s > 0 ? 0 : Math.PI), swing = Math.sin(p);
    const bend = 0.24 + Math.max(0, Math.cos(p)) * 0.85 * w + C * 0.95 + run * 0.2;
    leg.hip.rotation.x = -swing * 0.55 * w - bend * 0.55;
    leg.knee.rotation.x = bend;
    leg.foot.rotation.x = -bend * 0.45 + swing * 0.55 * w;
  }
}
