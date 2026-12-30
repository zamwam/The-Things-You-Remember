// Player controller and camera: movement, collision, gravity, crouch, head bob.
import * as THREE from 'three';
import { CONFIG, groundAt } from './config.js';

const P = CONFIG.player;

export class Player {
  constructor(game, camera) {
    this.game = game; this.camera = camera;
    this.pos = new THREE.Vector3(-4.0, 0, -5.6);
    this.yaw = -Math.PI / 2; this.pitch = 0;
    this.smoothYaw = this.yaw; this.smoothPitch = 0;
    this.vy = 0; this.air = 0; this.eye = P.eye; this.bob = 0; this.keys = new Set();
    this.moved = 0; this.stillFor = 0;
    this.vx = this.vz = 0; this.dip = this.dipV = 0; this.amp = 0; this.roll = 0; this.breathT = 0;
    this.stamina = null; this.winded = false;
  }
  look(dx, dy) {
    const s = 0.0022 * this.game.settings.sensitivity;
    if (Math.abs(dx) > 600 || Math.abs(dy) > 600) return;   // browser pointer-lock spikes
    this.yaw -= dx * s;
    this.pitch = Math.max(-1.45, Math.min(1.45, this.pitch - dy * s));
  }
  teleport(x, z, yaw) {
    this.pos.set(x, groundAt(x, z), z); this.vy = 0; this.air = 0; this.vx = this.vz = 0;
    if (yaw !== undefined) this.yaw = this.smoothYaw = yaw;
  }
  forward() { return new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw)); }

  blocked(x, z) {
    const r = P.radius, feet = this.pos.y + this.air + 0.3, head = this.pos.y + this.air + (this.crouching ? 1.1 : 1.75);
    for (const c of this.game.env.colliders) {
      if (c.off || c.y1 < feet || c.y0 > head) continue;
      const nx = Math.max(c.x0, Math.min(x, c.x1)), nz = Math.max(c.z0, Math.min(z, c.z1));
      if ((x - nx) ** 2 + (z - nz) ** 2 < r * r) return c;
    }
    return null;
  }

  update(dt) {
    const k = this.keys;
    if (this.hidden) {
      const h = this.hidden;
      // limited head movement while squeezed into a hiding place
      this.yaw = Math.max(h.yaw - 0.8, Math.min(h.yaw + 0.8, this.yaw));
      this.pitch = Math.max(-0.5, Math.min(0.5, this.pitch));
      this.smoothYaw = this.yaw; this.smoothPitch = this.pitch;
      this.moved = 0; this.stillFor += dt;
      this.camera.position.set(h.x, h.y, h.z);
      this.camera.rotation.set(this.pitch, this.yaw, 0, 'YXZ');
      return;
    }
    let f = (k.has('KeyW') || k.has('ArrowUp') ? 1 : 0) - (k.has('KeyS') || k.has('ArrowDown') ? 1 : 0);
    let s = (k.has('KeyD') || k.has('ArrowRight') ? 1 : 0) - (k.has('KeyA') || k.has('ArrowLeft') ? 1 : 0);
    this.crouching = k.has('ControlLeft') || k.has('ControlRight') || k.has('KeyC');
    let sprint = (k.has('ShiftLeft') || k.has('ShiftRight')) && !this.crouching && (f || s);
    // stamina only matters where something can chase you
    if (this.stamina !== null) {
      if (this.winded && this.stamina > 0.35) this.winded = false;
      if (this.winded) sprint = false;
      this.stamina = Math.max(0, Math.min(1, this.stamina + (sprint ? -dt / 6 : dt / 7)));
      if (this.stamina === 0) this.winded = true;
    }
    const speed = this.crouching ? P.crouch : sprint ? P.sprint : P.walk;

    // ease toward the wanted velocity: quick to start, a little quicker to stop
    let wx = 0, wz = 0;
    if (f || s) {
      const len = Math.hypot(f, s); f /= len; s /= len;
      const sin = Math.sin(this.yaw), cos = Math.cos(this.yaw);
      wx = (-sin * f + cos * s) * speed; wz = (-cos * f - sin * s) * speed;
    }
    const ease = 1 - Math.exp(-dt * (f || s ? 11 : 14));
    this.vx += (wx - this.vx) * ease; this.vz += (wz - this.vz) * ease;
    if (!f && !s && Math.hypot(this.vx, this.vz) < 0.04) this.vx = this.vz = 0;

    let moved = 0;
    const steps = Math.max(1, Math.ceil(dt / 0.02));
    for (let i = 0; i < steps; i++) moved += this.slide(this.vx * dt / steps, this.vz * dt / steps);

    // gravity and jump
    const ground = groundAt(this.pos.x, this.pos.z);
    if (k.has('Space') && this.air <= 0.001 && !this.crouching) this.vy = P.jump;
    this.vy -= P.gravity * dt;
    this.air += this.vy * dt;
    if (this.air <= 0) {
      if (this.vy < -3) { this.game.audio.step(this.pos, false, 1.6); this.dipV = -0.7; }
      this.air = 0; this.vy = 0;
    }
    this.pos.y += (ground - this.pos.y) * (1 - Math.exp(-dt * 16));

    this.moved = moved;
    this.stillFor = moved > 0.001 ? 0 : this.stillFor + dt;
    const pace = moved / Math.max(dt, 1e-4);
    const before = Math.floor(this.bob / Math.PI);
    if (moved > 0.001 && this.air === 0) {
      this.bob += moved * 3.6;
      if (Math.floor(this.bob / Math.PI) !== before) {
        const hard = this.pos.x > 1.2 && this.pos.z > -1.5;
        this.game.audio.step({ x: this.pos.x, y: this.pos.y, z: this.pos.z }, hard, this.crouching ? 0.25 : sprint ? 1.3 : 0.7);
        this.game.story.onFootstep();
      }
    }
    this.sprinting = sprint && pace > 2.4;

    // camera feel
    const motion = this.game.settings.motion;
    this.eye += ((this.crouching ? P.crouchEye : P.eye) - this.eye) * (1 - Math.exp(-dt * 9));
    this.dipV += (-this.dip * 90 - this.dipV * 13) * dt; this.dip += this.dipV * dt;
    this.amp += (Math.min(1, pace / P.walk) * (sprint ? 1.6 : 1) - this.amp) * (1 - Math.exp(-dt * 7));
    this.breathT += dt;
    const bobY = motion ? Math.abs(Math.sin(this.bob)) * 0.036 * this.amp - 0.018 * this.amp + Math.sin(this.breathT * 1.6) * 0.004 : 0;
    const sway = motion ? Math.cos(this.bob) * 0.016 * this.amp : 0;
    const lean = motion ? -s * 0.012 - Math.cos(this.bob) * 0.0035 * this.amp : 0;
    this.roll += (lean - this.roll) * (1 - Math.exp(-dt * 8));
    const fov = 72 + (motion && this.sprinting ? 7 : 0);
    if (Math.abs(this.camera.fov - fov) > 0.05) { this.camera.fov += (fov - this.camera.fov) * (1 - Math.exp(-dt * 7)); this.camera.updateProjectionMatrix(); }
    // looking is applied directly: no lag between hand and eye
    this.smoothYaw = this.yaw; this.smoothPitch = this.pitch;
    this.camera.position.set(this.pos.x + Math.cos(this.yaw) * sway, this.pos.y + this.eye + this.air + bobY + (motion ? this.dip : 0), this.pos.z - Math.sin(this.yaw) * sway);
    this.camera.rotation.set(this.pitch, this.yaw, this.roll, 'YXZ');
  }

  // axis-separated movement slides along walls, and nudges around door frames
  slide(dx, dz) {
    // a collider we already overlap (a door swung shut on us) never traps us
    const stuck = this.blocked(this.pos.x, this.pos.z);
    const free = (x, z) => { const h = this.blocked(x, z); return !h || h === stuck; };
    let moved = 0;
    for (const [ax, az] of [[dx, 0], [0, dz]]) {
      if (!ax && !az) continue;
      if (free(this.pos.x + ax, this.pos.z + az)) { this.pos.x += ax; this.pos.z += az; moved += Math.hypot(ax, az); continue; }
      const d = Math.abs(ax || az);
      if (d < Math.abs(ax ? dz : dx)) continue;
      for (const n of [1, -1]) {          // clipped a corner: slip past it
        const ox = ax ? 0 : n * 0.16, oz = ax ? n * 0.16 : 0;
        const px = this.pos.x + (ax ? 0 : n * d), pz = this.pos.z + (ax ? n * d : 0);
        if (free(this.pos.x + ox + ax, this.pos.z + oz + az) && free(px, pz)) { this.pos.x = px; this.pos.z = pz; moved += d; break; }
      }
    }
    if (dx && !free(this.pos.x + Math.sign(dx) * 0.02, this.pos.z)) this.vx *= 0.6;
    if (dz && !free(this.pos.x, this.pos.z + Math.sign(dz) * 0.02)) this.vz *= 0.6;
    return moved;
  }
}
