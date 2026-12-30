// Lighting manager. Room fixtures are logical; a small pool of real shadow-casting
// lights is assigned to the fixtures nearest the player, so shader cost stays fixed.
import * as THREE from 'three';

const POOL = 4;

export class LightingManager {
  constructor(scene, camera) {
    this.scene = scene;
    this.fixtures = new Map();
    this.hemi = new THREE.HemisphereLight(0xa6b2d4, 0x50443a, 1.05);
    scene.add(this.hemi);
    this.pool = [];
    for (let i = 0; i < POOL; i++) {
      const l = new THREE.PointLight(0xffffff, 0, 9, 1.05);
      l.shadow.mapSize.set(512, 512); l.shadow.bias = -0.004; l.shadow.normalBias = 0.04; l.shadow.camera.near = 0.08;
      scene.add(l); this.pool.push(l);
    }
    this.flash = new THREE.SpotLight(0xfff1d8, 0, 16, 0.46, 0.55, 1.2);
    this.flash.shadow.mapSize.set(1024, 1024); this.flash.shadow.bias = -0.0008; this.flash.shadow.camera.near = 0.15;
    this.flash.position.set(0.18, -0.16, 0.05);
    this.flash.target.position.set(0, -0.05, -3);
    camera.add(this.flash, this.flash.target);
    this.lights = 4; this.flashOn = false; this.flashFault = 0; this.exposure = 1.2; this.time = 0; this.mode = 'normal';
  }

  add(id, { x, y, z, color = 0xffd7a0, intensity = 5, on = true, mesh = null, dist = 9 }) {
    this.fixtures.set(id, { id, pos: new THREE.Vector3(x, y, z), color: new THREE.Color(color), base: intensity, on, mesh, dist, flicker: 0, dead: false });
  }
  set(id, on) { const f = this.fixtures.get(id); if (f) f.on = on; }
  isOn(id) { return !!this.fixtures.get(id)?.on; }
  flicker(id, seconds) { const f = this.fixtures.get(id); if (f) f.flicker = seconds; }

  setMode(mode) {
    this.mode = mode;
    const m = { normal: [0xa6b2d4, 0x50443a, 1.05], wrong: [0x8a96b4, 0x3c2620, 0.85], other: [0x6fa4ac, 0x263436, 0.85], ward: [0x9fc4bc, 0x2c3a36, 0.8] }[mode];
    this.hemi.color.setHex(m[0]); this.hemi.groundColor.setHex(m[1]); this.hemi.intensity = m[2];
  }

  setShadows(quality) {
    const shadows = { high: 3, medium: 1, low: 0, potato: 0 }[quality] ?? 1;
    this.lights = { high: 4, medium: 4, low: 3, potato: 2 }[quality] ?? 3;
    this.pool.forEach((l, i) => { l.castShadow = i < shadows; l.visible = i < this.lights; });
    this.flash.castShadow = shadows > 0;
  }

  update(dt, playerPos) {
    this.time += dt;
    // re-picking the nearest bulbs a few times a second is plenty
    const list = (this.sortT = (this.sortT || 0) - dt) > 0 ? this.near : (this.sortT = 0.15, this.near = [...this.fixtures.values()]
      .filter((f) => Math.abs(f.pos.y - playerPos.y) < 4)
      .map((f) => [f.pos.distanceToSquared(playerPos) + (f.on ? 0 : 1000), f])
      .sort((a, b) => a[0] - b[0]));
    for (const f of this.fixtures.values()) {
      let k = f.on && !f.dead ? 1 : 0;
      if (f.flicker > 0) { f.flicker -= dt; if (k && Math.sin(this.time * 47) + Math.sin(this.time * 31) > 0.3) k = 0.08; }
      // old wiring: every bulb wavers a little
      k *= 1 + Math.sin(this.time * 7.3 + f.pos.x * 3) * 0.025 + Math.sin(this.time * 2.1 + f.pos.z) * 0.035;
      f.level = k;
      if (f.mesh) f.mesh.material.emissiveIntensity = k * 0.9;
    }
    this.pool.forEach((l, i) => {
      const f = list[i]?.[1];
      if (!f) { l.intensity = 0; return; }
      l.position.copy(f.pos); l.color.copy(f.color); l.distance = f.dist;
      if (this.mode === 'other') l.color.lerp(new THREE.Color(0x7fc8cc), 0.6);
      l.intensity = f.base * f.level * (this.lights < 3 ? 0.75 : 0.6);
    });
    // moonlight: the open yard is brighter than the rooms
    const base = { normal: 1.05, wrong: 0.85, other: 0.85, ward: 0.8 }[this.mode];
    this.hemi.intensity = (playerPos.z > 6.1 && playerPos.x < 20 ? base * 3 : base) * (this.lights < 3 ? 1.3 : 1);
    let i = this.flashOn ? 17 : 0;
    if (this.flashFault > 0) { this.flashFault -= dt; if (Math.sin(this.time * 53) + Math.sin(this.time * 17) > -0.2) i = 0; }
    this.flash.intensity = i;
    let lum = this.flashOn ? 0.5 : 0;
    for (const f of this.fixtures.values()) { const d = f.pos.distanceToSquared(playerPos); if (d < 30) lum += (f.base * (f.level || 0)) / (2 + d * 2); }
    const target = Math.max(0.95, Math.min(2.05, 2.05 - lum * 0.65));
    this.exposure += (target - this.exposure) * Math.min(1, dt * 1.4);
  }
}
