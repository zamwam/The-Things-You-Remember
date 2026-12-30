// Visual polish and background animation: lamp haloes, dust, rain on glass,
// curtains, a ceiling fan and a pendulum. Skipped or reduced on weak hardware.
import * as THREE from 'three';

function radial() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const g = c.getContext('2d'), grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,0.55)'); grd.addColorStop(0.3, 'rgba(255,255,255,0.14)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}
function rain() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d');
  g.fillStyle = '#35486c'; g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 90; i++) {
    const x = Math.random() * 128, y = Math.random() * 128, l = 6 + Math.random() * 22;
    g.strokeStyle = `rgba(190,210,255,${0.15 + Math.random() * 0.5})`; g.lineWidth = 1;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x - 2, y + l); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export class Ambience {
  constructor(game) {
    this.game = game;
    const scene = game.scene;
    this.fancy = new THREE.Group(); scene.add(this.fancy);
    this.t = 0;

    // soft glow around every bulb
    const tx = radial();
    this.halos = [...game.lighting.fixtures.values()].filter((f) => f.mesh).map((f) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tx, color: f.color, blending: THREE.AdditiveBlending, depthWrite: false }));
      s.position.copy(f.mesh.position); s.scale.setScalar(0.9); this.fancy.add(s);
      return { s, f };
    });

    // dust hanging in the air around the player
    const n = 220, pos = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) pos[i] = (Math.random() - 0.5) * 6;
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xbfb8a8, size: 0.016, map: tx, transparent: true, opacity: 0.5, depthWrite: false }));
    this.dust.frustumCulled = false; this.fancy.add(this.dust);

    this.rainTex = rain();
    this.curtains = []; this.spinners = [];
  }

  // house-only decorations
  dressHouse() {
    const env = this.game.env, scene = this.game.scene;
    for (const id of ['win_bed', 'win_liv', 'win_kit', 'win_bath', 'win_gar', 'win_attic']) {
      const w = env.props[id]; if (!w) continue;
      w.glass.material.emissive.setHex(0xffffff); w.glass.material.emissiveMap = this.rainTex;
      w.glass.material.emissiveIntensity = 0.35; w.glass.material.color.setHex(0x060a12);
      if (id === 'win_kit' || id === 'win_attic') continue;
      const p = w.glass.geometry.parameters;
      for (const s of [-1, 1]) {
        const geo = new THREE.PlaneGeometry(0.34, p.height + 0.45, 8, 6), at = geo.attributes.position;
        for (let i = 0; i < at.count; i++) at.setZ(i, Math.sin(at.getX(i) * 55) * 0.025);
        geo.computeVertexNormals(); geo.translate(0, -(p.height + 0.45) / 2, 0);
        const c = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0x5a2f34, roughness: 1, side: THREE.DoubleSide }));
        c.position.set(s * (p.width / 2 + 0.1), p.height / 2 + 0.22, 0.07); w.group.add(c);
        this.curtains.push({ c, k: Math.random() * 6 });
      }
    }
    const fan = new THREE.Group(); fan.position.set(-4.2, 2.52, 1.2);
    const m = new THREE.MeshStandardMaterial({ color: 0x3a2a1c, roughness: 0.6 });
    for (let i = 0; i < 4; i++) {
      const arm = new THREE.Group(); arm.rotation.y = i * Math.PI / 2;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.012, 0.13), m); b.position.x = 0.5; b.rotation.x = 0.18; arm.add(b); fan.add(arm);
    }
    scene.add(fan); this.spinners.push({ o: fan, speed: 0.7 });
    const pend = new THREE.Group(); pend.position.set(-1.55, 1.25, -2.385);
    const rod = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.6, 0.006), m); rod.position.y = -0.3; pend.add(rod);
    const bob = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), new THREE.MeshStandardMaterial({ color: 0xc9a64a, metalness: 0.7, roughness: 0.3, emissive: 0x2a1f05 })); bob.position.set(0, -0.62, 0.006); pend.add(bob);
    scene.add(pend); this.pendulum = pend;
  }

  update(dt, eye) {
    this.t += dt;
    const t = this.t;
    this.rainTex.offset.y = (this.rainTex.offset.y + dt * 0.9) % 1;
    if (this.pendulum) this.pendulum.rotation.z = Math.sin(t * Math.PI) * 0.16;
    for (const s of this.spinners) s.o.rotation.y += dt * s.speed;
    for (const { c, k } of this.curtains) { c.rotation.x = -0.02 - Math.max(0, Math.sin(t * 0.7 + k)) * 0.05; c.scale.x = 1 + Math.sin(t * 0.9 + k) * 0.06; }
    if (!this.fancy.visible) return;
    for (const { s, f } of this.halos) { const k = f.level || 0; s.visible = k > 0.05; s.material.opacity = Math.min(1, k) * 0.55; }
    // dust drifts and wraps around the viewer
    const a = this.dust.geometry.attributes.position, d = a.array;
    const wrap = (v, c) => c + ((((v - c + 3) % 6) + 6) % 6) - 3;
    for (let i = 0; i < d.length; i += 3) {
      d[i] = wrap(d[i] + Math.sin(t * 0.4 + i) * dt * 0.03, eye.x);
      d[i + 1] = wrap(d[i + 1] - dt * 0.025, eye.y);
      d[i + 2] = wrap(d[i + 2] + Math.cos(t * 0.3 + i) * dt * 0.03, eye.z);
    }
    a.needsUpdate = true;
  }
}
