// The presence. It has five behaviours that unlock with the story:
// observation -> communication -> interference -> imitation -> confrontation.
import * as THREE from 'three';
import { createMonster, animateMonster } from './monster.js';
import { groundAt } from './config.js';

export class Entity {
  constructor(game) {
    this.game = game;
    this.body = createMonster(); this.body.visible = false; game.scene.add(this.body);
    this.ghost = createMonster(); this.ghost.visible = false; game.scene.add(this.ghost);  // mirror / screen only
    this.mirrorUntil = 0; this.time = 0; this.seenFor = 0; this.active = null; this.sightings = 0; this.lastSighting = -999;
  }
  get state() { return ['observation', 'observation', 'communication', 'interference', 'interference', 'imitation', 'confrontation'][this.game.story.chapter]; }

  visibleToPlayer(point) {
    const cam = this.game.camera, to = point.clone().sub(cam.position), dist = to.length();
    to.normalize();
    if (to.dot(cam.getWorldDirection(new THREE.Vector3())) < 0.62) return false;
    const ray = new THREE.Raycaster(cam.position, to, 0, dist - 0.25);
    return ray.intersectObjects(this.game.env.solids, false).length === 0;
  }
  // pick the first candidate spot the player cannot currently see (or can, if wanted)
  spot(points, seen = false) {
    const p = this.game.player.pos;
    return points.map(([x, z]) => new THREE.Vector3(x, groundAt(x, z), z))
      .find((v) => Math.hypot(v.x - p.x, v.z - p.z) > 2.2 && this.visibleToPlayer(v.clone().setY(v.y + 1.5)) === seen);
  }
  appear(at, { hold = 0.55, life = 45, onGone, stalk = false, silent = false } = {}) {
    this.body.position.copy(at); this.body.visible = true; this.body.scale.setScalar(1);
    this.last = at.clone(); this.speed = 0; this.pose = {};
    this.active = { hold, life, onGone, stalk, silent };
    this.seenFor = 0; this.lastSighting = this.time;
  }
  // fill the screen with it
  lungeAt(p, f) {
    this.appear(new THREE.Vector3(p.x + f.x, p.y, p.z + f.z), { life: 99, hold: 99, silent: true });
    this.active.scripted = true; this.pose.lunge = true;
    this.body.rotation.y = Math.atan2(-f.x, -f.z);
    for (let i = 0; i < 12; i++) animateMonster(this.body, 0.05, { lunge: true });
    this.body.updateMatrixWorld(true);
    const head = this.body.userData.head.getWorldPosition(new THREE.Vector3());
    const want = this.game.camera.position.clone().addScaledVector(f, 0.52);
    this.body.position.add(want.sub(head));
    this.last.copy(this.body.position);
  }
  vanish() {
    const a = this.active;
    this.body.visible = false; this.active = null;
    a?.onGone?.();
  }
  // show only inside reflections, placed behind the player
  haunt(seconds) {
    const p = this.game.player, f = p.forward();
    this.ghost.position.set(p.pos.x - f.x * 0.85, p.pos.y, p.pos.z - f.z * 0.85);
    this.ghost.rotation.y = Math.atan2(f.x, f.z);
    this.mirrorUntil = this.time + seconds;
  }
  mirrorPass(on) { this.ghost.visible = on && this.time < this.mirrorUntil; }

  update(dt) {
    this.time += dt;
    const p = this.game.player.pos;
    if (this.time < this.mirrorUntil || this.game.story.timers?.tv > 0) animateMonster(this.ghost, dt, {});
    const a = this.active;
    if (!a) return;
    const b = this.body.position;
    const moving = Math.hypot(b.x - this.last.x, b.z - this.last.z) / Math.max(dt, 1e-3);
    this.speed += (Math.min(4, moving) - this.speed) * Math.min(1, dt * 10);
    const hx = b.x - this.last.x, hz = b.z - this.last.z;
    this.last.copy(b);
    const eye = this.game.extras.hidden ? this.game.camera.position : p;
    // a free-roaming hunter faces where it walks; otherwise it faces you
    const want = a.free && moving > 0.2 ? Math.atan2(hx, hz) : Math.atan2(eye.x - b.x, eye.z - b.z);
    let turn = want - this.body.rotation.y; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    this.body.rotation.y += a.free ? turn * Math.min(1, dt * 8) : turn;
    animateMonster(this.body, dt, { speed: this.speed, lunge: this.pose.lunge, stoop: this.pose.stoop });
    if (a.free) return;
    const seen = this.visibleToPlayer(b.clone().setY(b.y + 1.6));
    const d = Math.hypot(p.x - b.x, p.z - b.z);
    a.life -= dt;
    if (a.scripted) return;   // moved by the visit sequence
    if (a.stalk) {
      // it only moves when you are not looking, and mirrors you when you are
      if (!seen && d > 1.1) {
        const step = Math.min(d - 1.05, dt * 1.5);
        b.x += ((p.x - b.x) / d) * step; b.z += ((p.z - b.z) / d) * step; b.y = groundAt(b.x, b.z);
        this.stepAcc = (this.stepAcc || 0) + step;
        if (this.stepAcc > 0.75) { this.stepAcc = 0; this.game.audio.step(b, false, 1.5); }
      }
      this.body.scale.y = this.game.player.crouching ? 0.72 : 1;
      if (seen && d < 1.3) { this.seenFor += dt; if (this.seenFor > 1.4) { this.game.story.confronted(); this.vanish(); } }
      return;
    }
    if (seen) {
      if (this.seenFor === 0) { this.sightings++; if (!a.silent) { this.game.audio.silence(5); this.game.audio.heartbeat(); this.game.audio.stinger(0.6); } this.game.director.onSighting(); }
      this.seenFor += dt;
    }
    if (this.seenFor > a.hold || a.life <= 0 || d < 2 || (this.seenFor > 0 && !seen && this.seenFor > 0.12)) this.vanish();
  }
}
