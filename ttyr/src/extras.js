// Second layer of gameplay: the shed and attic, the five bells, hiding from the visitor,
// power cuts, the storm, and the figure at the windows. All progress lives in story.flags.
import * as THREE from 'three';
import { NOTES, BELLS, ITEMS, DOCS } from './content.js';
import { roomAt, groundAt } from './config.js';
import { tex, surface } from './textures.js';

const PI = Math.PI;

// the face and hands seen through glass
function apparitionTexture() {
  const c = document.createElement('canvas'); c.width = 384; c.height = 320;
  const g = c.getContext('2d');
  g.fillStyle = '#020203';
  g.beginPath(); g.moveTo(96, 320); g.quadraticCurveTo(120, 180, 170, 165); g.lineTo(214, 165); g.quadraticCurveTo(264, 180, 288, 320); g.fill();
  g.beginPath(); g.ellipse(196, 108, 56, 76, 0.22, 0, 7); g.fill();
  g.save(); g.translate(200, 112); g.rotate(0.22);
  g.fillStyle = '#d9d4c6'; g.fillRect(-36, -50, 72, 100);
  g.strokeStyle = '#090909';
  for (let i = 0; i < 90; i++) {
    g.lineWidth = Math.random() * 3; g.beginPath();
    g.moveTo(-32 + Math.random() * 64, -44 + Math.random() * 88); g.lineTo(-32 + Math.random() * 64, -44 + Math.random() * 88); g.stroke();
  }
  g.fillStyle = '#000'; g.beginPath(); g.ellipse(0, 62, 17, 34, 0, 0, 7); g.fill();
  g.fillStyle = '#cfc5a8';
  for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(i * 4.6 - 2.5, 36 + Math.abs(i)); g.lineTo(i * 4.6, 47 + (i % 2) * 5); g.lineTo(i * 4.6 + 2.5, 36 + Math.abs(i)); g.fill(); }
  for (const x of [-15, 17]) { g.fillStyle = '#000'; g.beginPath(); g.arc(x, -12, 10, 0, 7); g.fill(); g.fillStyle = '#fff6da'; g.beginPath(); g.arc(x + 1, -11, 2.6, 0, 7); g.fill(); }
  g.restore();
  // long pale fingers flat against the pane
  g.strokeStyle = 'rgba(196,190,176,0.9)'; g.lineCap = 'round';
  for (const [x, s] of [[62, 1], [322, -1]]) {
    g.lineWidth = 26; g.beginPath(); g.moveTo(x, 250); g.lineTo(x - s * 14, 300); g.stroke();
    for (let f = -2; f <= 2; f++) { g.lineWidth = 9; g.beginPath(); g.moveTo(x + f * 9, 250); g.lineTo(x + f * 22, 160 + Math.abs(f) * 16); g.stroke(); }
  }
  return tex(c);
}

export class Extras {
  constructor(game) {
    this.game = game;
    this.enabled = true;            // timed events (visits, power cuts, windows, storm)
    this.hidden = null;
    this.visit = null;
    this.breath = 1;
    this.lastChapter = 0; this.visitTimer = 70; this.cutTimer = 140;
    this.windowTimer = 35; this.boltTimer = 18; this.tollTimer = 70;
    this.flash = 0;
    this.build();
  }
  get F() { return this.game.story.flags; }

  // ---------------------------------------------------------------- world
  build() {
    const g = this.game, env = g.env;
    const B = (w, h, d, c, x, y, z, o) => env.box(w, h, d, c, x, y, z, o);

    // loose documents
    for (const n of NOTES) env.note('note_' + n.id, ...n.at, n.label || 'Read the paper', { color: n.color });

    // ---- the shed ----
    const planks = env.texMat(surface.wood('#3f352b'), 2, 1.4);
    env.floor(6.5, 10, 9, 12.5, planks, 0.004, false);
    env.wall('z', 6.5, 9, 12.5, '#4a4136', '#3b362e', [{ c: 10.75, w: 1 }]);
    env.wall('z', 10, 9, 12.5, '#3b362e', '#4a4136');
    env.wall('x', 9, 6.5, 10, '#4a4136', '#3b362e');
    env.wall('x', 12.5, 6.5, 10, '#3b362e', '#4a4136');
    B(3.8, 0.12, 3.8, 0x231c16, 8.25, 2.7, 10.75);
    env.door('door_shed', 'z', 6.5, 10.75, { label: 'shed door', locked: true, color: '#40382c' });
    env.ceilingLight('shed', 8.3, 10.75, { intensity: 4, color: 0xffc080, on: false, dist: 5 }, 2.6);
    env.switchPlate('shed', 6.6, 1.25, 9.9, PI / 2);
    B(0.5, 0.05, 2.6, 0x54432e, 9.65, 0.9, 10.75);
    B(0.5, 0.9, 0.05, 0x54432e, 9.65, 0, 9.5); B(0.5, 0.9, 0.05, 0x54432e, 9.65, 0, 12);
    env.pickup('hook', new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.5, 8), env.mat(0x8a7450)), 8.0, 0.8, 12.3, 'Take the hooked pole');
    for (let i = 0; i < 4; i++) B(0.2, 0.25, 0.2, [0x6b4a3a, 0x55606a][i % 2], 9.7, 0.95, 9.7 + i * 0.35);

    // ---- hatch ----
    B(0.9, 0.02, 0.9, 0x4a3a2a, 0, 2.68, -3.9);
    B(0.012, 0.6, 0.012, 0x999080, 0.3, 2.08, -3.9);
    env.simple('hatch', B(0.09, 0.09, 0.09, 0xb59a58, 0.3, 2.0, -3.9), 'Pull cord (attic)');

    // ---- attic (lives far from the house; reached through the hatch) ----
    const boards = env.texMat(surface.wood('#4d3a28'), 5, 5);
    env.floor(56, 68, -6, 6, boards, 0, false);
    env.wall('z', 56, -6, 6, '#4b3f33', '#4b3f33'); env.wall('z', 68, -6, 6, '#4b3f33', '#4b3f33');
    env.wall('x', -6, 56, 68, '#4b3f33', '#4b3f33'); env.wall('x', 6, 56, 68, '#4b3f33', '#4b3f33');
    env.plane(12, 12, env.mat(0x2a2119, 1), 62, 2.7, 0).rotation.x = PI / 2;
    for (let x = 57; x < 68; x += 2.2) B(0.14, 0.16, 12, 0x2f241a, x, 2.54, 0);
    env.lamp('attic1', 59, 1.0, 0.6, { intensity: 4.5, color: 0xffb060, on: true, dist: 9 });
    env.lamp('attic2', 65.5, 1.0, -0.8, { intensity: 3.5, color: 0xff9a50, on: true, dist: 8 });
    B(0.4, 0.67, 0.4, 0x3d2c1f, 59, 0, 0.6, { solid: true }); B(0.4, 0.67, 0.4, 0x3d2c1f, 65.5, 0, -0.8, { solid: true });
    // box aisles
    for (const [x, z, n] of [[60.5, -2.8, 3], [60.5, -2.1, 2], [60.5, 2.4, 3], [60.5, 3.1, 3], [63.2, -0.2, 2], [63.2, 0.5, 3], [63.2, 1.2, 2], [65.8, -3.2, 3], [65, -3.2, 2], [57.4, 3.8, 2], [66.6, 2.2, 1]])
      for (let i = 0; i < n; i++) B(0.66, 0.5, 0.66, i % 2 ? 0x7a6040 : 0x8a6f4a, x + (i % 2) * 0.05, i * 0.51, z, { solid: i === 0, sight: i < 3 });
    env.simple('atticExit', B(0.9, 0.06, 0.9, 0x1a120b, 57, 0, -0.2), 'Climb down');
    env.windowPane('win_attic', 67.9, 1.45, 2.8, -PI / 2);
    // bell rack
    B(1.6, 0.08, 0.14, 0x3a2a1a, 62, 1.5, -5.85);
    for (const x of [61.25, 62.75]) B(0.08, 1.5, 0.12, 0x3a2a1a, x, 0, -5.85);
    this.rackBells = BELLS.map((_, i) => { const m = this.bellMesh(); m.position.set(61.45 + i * 0.28, 1.36, -5.78); m.visible = false; env.scene.add(m); return m; });
    env.simple('rack', B(1.4, 0.5, 0.05, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 62, 1.05, -5.72, { shadow: false }), 'The bell rack');
    // rocking chair
    const chair = new THREE.Group(); chair.position.set(57.6, 0, -4.4); chair.rotation.y = PI / 4; env.scene.add(chair);
    B(0.55, 0.07, 0.5, 0x4a3020, 0, 0.42, 0, { parent: chair }); B(0.55, 0.8, 0.06, 0x4a3020, 0, 0.45, -0.24, { parent: chair });
    for (const x of [-0.25, 0.25]) { B(0.05, 0.42, 0.05, 0x3d2c1f, x, 0.04, 0.2, { parent: chair }); B(0.05, 0.42, 0.05, 0x3d2c1f, x, 0.04, -0.2, { parent: chair }); B(0.06, 0.04, 0.7, 0x3d2c1f, x, 0, 0, { parent: chair }); }
    this.chair = chair; this.rock = 0;
    env.simple('rocker', chair, 'The rocking chair');
    // music box + trunk
    B(0.5, 0.55, 0.5, 0x4d3824, 67.3, 0, -5.3, { solid: true });
    env.simple('musicbox', B(0.26, 0.16, 0.18, 0x7a2f38, 67.3, 0.55, -5.3), 'Wind the music box');
    env.simple('trunk', B(1.0, 0.5, 0.55, 0x2f3b33, 67.3, 0, 4.9, { solid: true }), 'Open the trunk');

    // ---- the five bells ----
    BELLS.forEach((b, i) => {
      const m = this.bellMesh(); const hit = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.22), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
      m.add(hit); env.pickup('bell' + (i + 1), m, ...b.at, 'Take the little brass bell');
    });

    // ---- breaker box ----
    B(0.08, 0.55, 0.45, 0x5d666a, 6.63, 1.15, -0.4);
    env.simple('breakers', B(0.03, 0.45, 0.36, 0x9aa4a8, 6.68, 1.2, -0.4), 'Breaker box');

    // ---- things to play with ----
    B(0.55, 1.05, 1.4, 0x1c130d, -6.6, 0, 3.55, { solid: true });
    const keys = B(0.18, 0.04, 1.3, 0xd8d2c0, -6.27, 0.75, 3.55);
    env.simple('piano', keys, 'Press a piano key');
    B(0.5, 2.1, 0.34, 0x2b1a10, -1.55, 0, -2.6, { solid: true });
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.17, 24), env.mat(0xd8cfb8)); face.position.set(-1.55, 1.75, -2.42); env.scene.add(face);
    env.simple('grandfather', B(0.36, 0.9, 0.03, 0x4a2c18, -1.55, 0.3, -2.41), 'Grandfather clock');

    // ---- hiding places ----
    this.spots = {
      hide_bed: { name: 'Hide under the bed', view: [-4.28, 0.24, -6.7, -PI / 2], from: [-1.7, -5.5], to: [-3.3, -6.4], overlay: 'bed' },
      hide_closet: { name: 'Hide among the coats', view: [-5.5, 1.45, -4.2, -PI / 2], from: [-1.8, -5.5], to: [-4.4, -4.4], overlay: 'slats' },
      hide_wardrobe: { name: 'Hide in the wardrobe', view: [-5.5, 1.45, 5.6, 0], from: [-2.2, 1], to: [-5.3, 4.4], overlay: 'slats' },
      hide_pantry: { name: 'Hide in the pantry', view: [1.55, 1.45, 4.6, -PI / 2], from: [2.2, 0], to: [2.6, 4.4], overlay: 'slats' },
      hide_locker: { name: 'Hide in the old wardrobe', view: [-3.6, -1.55, -16.5, -PI / 2], from: [0, -12.6], to: [-2.5, -16.4], overlay: 'slats' },
      hide_attic: { name: 'Hide in the armoire', view: [56.45, 1.45, 1.8, -PI / 2], from: [61.8, 1.8], to: [57.5, 1.8], overlay: 'slats' },
    };
    const tall = (x, z, w, d, y = 0) => B(w, 2.05, d, 0x35251a, x, y, z, { solid: true });
    env.simple('hide_wardrobe', tall(-5.5, 5.6, 0.95, 0.55), this.spots.hide_wardrobe.name);
    env.simple('hide_pantry', tall(1.57, 4.6, 0.55, 0.8), this.spots.hide_pantry.name);
    env.simple('hide_locker', tall(-3.6, -16.5, 0.65, 0.95, -3), this.spots.hide_locker.name);
    env.simple('hide_attic', tall(56.45, 1.8, 0.65, 0.95), this.spots.hide_attic.name);
    env.simple('hide_bed', B(0.05, 0.3, 1.1, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), -4.085, 0.03, -6.75, { shadow: false }), this.spots.hide_bed.name);
    env.simple('hide_closet', B(0.05, 0.9, 0.9, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), -5.55, 0.85, -4.2, { shadow: false }), this.spots.hide_closet.name);

    // ---- windows that something can stand behind ----
    env.windowPane('win_bath', 3.5, 1.75, -7.91, 0, 0.8, 0.6);
    env.windowPane('win_gar', 11.41, 1.6, 3.6, -PI / 2, 1.1, 0.8);
    const face2 = apparitionTexture();
    this.windows = ['win_bed', 'win_liv', 'win_kit', 'win_bath', 'win_gar', 'win_attic'].map((id) => {
      const w = env.props[id], p = w.glass.geometry.parameters;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(p.width, p.height), new THREE.MeshBasicMaterial({ map: face2, transparent: true, depthWrite: false, color: 0x9a9a9a }));
      m.position.z = 0.012; m.visible = false; w.group.add(m);
      const pos = w.group.getWorldPosition(new THREE.Vector3());
      return { id, group: w.group, glass: w.glass, ghost: m, pos, room: roomAt(pos.x, pos.z), attic: pos.x > 50, seen: 0, life: 0 };
    });

    this.bolt = new THREE.DirectionalLight(0xbfd2ff, 0); this.bolt.position.set(-4, 6, 10); env.scene.add(this.bolt);
  }

  bellMesh() {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.07, 0.1, 14), new THREE.MeshStandardMaterial({ color: 0xc9a64a, metalness: 0.7, roughness: 0.3, emissive: 0x3a2a05 }));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), m.material); knob.position.y = 0.065; m.add(knob);
    return m;
  }

  // put transient visuals in agreement with saved flags
  sync() {
    this.rackBells.forEach((m, i) => (m.visible = !!this.F['rack' + (i + 1)]));
    if (this.F.blackout) this.power(false);
  }

  // ---------------------------------------------------------------- use
  use(id) {
    const g = this.game, S = g.story, au = g.audio, F = this.F, inv = g.inventory;
    if (this.spots[id]) { this.hide(id); return true; }
    if (id.startsWith('note_')) {
      const n = NOTES.find((x) => 'note_' + x.id === id);
      F['n_' + n.id] = true;
      g.journal.add(id, n.cat, n.title, n.text);
      g.ui.document(n.title, n.text);
      return true;
    }
    if (/^bell\d$/.test(id)) {
      const i = +id.slice(4) - 1;
      S.take(id, id);
      au.bell({ x: BELLS[i].at[0], y: BELLS[i].at[1], z: BELLS[i].at[2] }, BELLS[i].pitch, 0.7);
      g.journal.add('i_' + id, 'discoveries', ITEMS[id].name, ITEMS[id].desc, true);
      const found = [1, 2, 3, 4, 5].filter((k) => S.taken.includes('bell' + k)).length;
      g.after(1.2, () => S.say(`A small bell, engraved "${BELLS[i].word}". ${found} of 5.`));
      return true;
    }
    switch (id) {
      case 'door_shed':
        if (!g.env.doors.get('door_shed').locked) return false;
        this.padlock();
        return true;
      case 'hook':
        S.take('hook', 'hook'); S.say('A pole with a hook on the end. For reaching something high.');
        return true;
      case 'hatch':
        if (!inv.has('hook') && !F.hatch) { au.click(); S.say('The cord is rotten. It needs something with a hook.'); return true; }
        if (!F.hatch) { F.hatch = true; au.bang({ x: 0, y: 2.6, z: -3.9 }, 0.8); g.journal.add('e_attic', 'events', 'The hatch', 'I did not know this house had an attic. There is a lamp already on up there.'); inv.remove('hook'); }
        g.ui.fade(() => { g.player.teleport(58, -0.2, -PI / 2); au.creak({ x: 57, y: 1, z: 0 }, 2); g.after(2.5, () => { au.footsteps({ x: 67, z: 3 }, { x: 62, z: 3 }, 6, 0.5, 2.5); S.say('[Someone else is up here]'); }); });
        return true;
      case 'atticExit': g.ui.fade(() => { g.player.teleport(0, -3.2, PI); au.bang({ x: 0, y: 2.6, z: -3.9 }, 1); }); return true;
      case 'rocker': this.rock = 9; au.creak({ x: 57.6, y: 0.5, z: -4.4 }, 3); S.say('It was already moving.'); return true;
      case 'musicbox': this.musicBox(); return true;
      case 'trunk':
        F.trunk = true; au.creak({ x: 67.3, y: 0.4, z: 4.9 }, 1.5);
        g.journal.add('d_rhyme', 'discoveries', DOCS.rhyme.title, DOCS.rhyme.text);
        g.ui.document(DOCS.rhyme.title, DOCS.rhyme.text);
        return true;
      case 'rack': this.rack(); return true;
      case 'breakers': this.breakers(); return true;
      case 'piano': {
        const notes = [220, 261.6, 293.7, 329.6, 349.2, 415.3];
        const f = notes[(F.piano = (F.piano || 0) + 1) % notes.length];
        au.piano({ x: -6.3, y: 0.8, z: 3.55 }, f);
        if (F.piano % 7 === 0) g.after(1.6, () => { au.piano({ x: -6.3, y: 0.8, z: 3.55 }, 58, 2.2); S.say('[A key you did not touch]'); });
        return true;
      }
      case 'grandfather': au.bell({ x: -1.55, y: 1.7, z: -2.5 }, 98, 1); S.say('The pendulum is still. It strikes anyway.'); return true;
    }
    return false;
  }

  musicBox() {
    const g = this.game, pos = { x: 67.3, y: 0.7, z: -5.3 };
    if (this.playing) return;
    this.playing = true;
    const tune = [659, 784, 880, 784, 659, 587, 523, 587, 659, 523];
    tune.forEach((f, i) => g.after(0.2 + i * 0.42 + (i > 6 ? (i - 6) * 0.3 : 0), () => g.audio.tone({ pos, type: 'triangle', freq: f, gain: 0.25, dur: 0.7 })));
    g.after(6.5, () => {
      this.playing = false;
      g.audio.silence(5); g.story.say('The tune stops one note early. Someone behind you hums it.');
      const f = g.player.forward(), p = g.player.pos;
      g.audio.murmur({ x: p.x - f.x * 0.6, y: 1.6, z: p.z - f.z * 0.6 }, 3, 260);
    });
  }

  padlock() {
    const g = this.game, ui = g.ui;
    const d = [0, 0, 0, 0];
    const p = ui.panel('clock');
    const msg = el('p', 'hint', 'Scratched into the lock: "the day of the dinner. month first."');
    const row = el('div', 'row');
    d.forEach((_, i) => { const b = ui.button(row, '0', () => { d[i] = (d[i] + 1) % 10; b.textContent = d[i]; }, 'wheel'); });
    p.box.append(el('h3', '', 'Shed padlock'), row, msg);
    const f = ui.footer(p, 'Step back');
    ui.button(f, 'Pull', () => {
      if (d.join('') !== '0209') { msg.textContent = 'It holds. From inside the shed, something pulls back.'; g.audio.bang({ x: 6.5, y: 1, z: 10.75 }, 0.6); return; }
      ui.close(p);
      const door = g.env.doors.get('door_shed'); door.locked = false; g.env.setDoor('door_shed', true);
      g.audio.click(door.pos);
      g.journal.add('e_shed', 'events', 'The shed', '02-09. It opened on the first try, as if I had set it myself.');
    });
  }

  rack() {
    const g = this.game, ui = g.ui, F = this.F, inv = g.inventory;
    for (let k = 1; k <= 5; k++) if (inv.has('bell' + k)) { inv.remove('bell' + k); F['rack' + k] = true; g.audio.click({ x: 62, y: 1.4, z: -5.8 }); }
    this.sync();
    const count = [1, 2, 3, 4, 5].filter((k) => F['rack' + k]).length;
    if (count < 5) return g.story.say(`Five hooks. ${count} bell${count === 1 ? '' : 's'} hanging.`);
    let seq = [];
    const p = ui.panel('clock');
    const msg = el('p', 'hint', 'Five bells. Ring them in the order it happened.');
    const row = el('div', 'row');
    for (const i of [2, 4, 0, 3, 1]) ui.button(row, BELLS[i].word, () => {
      g.audio.bell({ x: 62, y: 1.4, z: -5.7 }, BELLS[i].pitch, 1);
      seq.push(i);
      if (seq.some((v, n) => v !== n)) { seq = []; msg.textContent = 'Wrong. Something downstairs answers.'; g.audio.bang({ x: 57, y: 0, z: 0 }, 1); return; }
      msg.textContent = '● '.repeat(seq.length);
      if (seq.length === 5) { ui.close(p); this.bellsRung(); }
    });
    p.box.append(el('h3', '', 'The bell rack'), row, msg);
    ui.footer(p, 'Step back');
  }
  bellsRung() {
    const g = this.game;
    g.audio.silence(10);
    for (let i = 0; i < 5; i++) g.after(1.5 + i * 0.9, () => g.audio.bell({ x: 62, y: 1.6, z: 0 }, 73, 1.2));
    g.after(7, () => {
      if (g.story.chapter >= 6) return g.ending('bells');
      this.F.rang = true;
      g.journal.add('d_bells', 'discoveries', 'What the bells said', DOCS.bells.text);
      g.ui.document(DOCS.bells.title, DOCS.bells.text);
    });
  }

  // ---------------------------------------------------------------- power
  power(on) {
    for (const f of this.game.lighting.fixtures.values()) if (!['porch', 'moon', 'attic1', 'attic2'].includes(f.id)) f.dead = !on;
  }
  blackout() {
    const g = this.game, F = this.F;
    F.blackout = true;
    // puzzle: each switch also flips its neighbours; scramble from the solution so it is always solvable
    F.goal = Array.from({ length: 5 }, () => (Math.random() < 0.5 ? 1 : 0));
    const s = [...F.goal];
    const flip = (i) => { for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < 5) s[k] ^= 1; };
    [0, 2, 4].sort(() => Math.random() - 0.5).slice(0, 2).forEach(flip); flip(1);
    F.switches = s;
    this.power(false);
    g.audio.bang({ x: 8, y: 1.4, z: 0 }, 1.3); g.audio.stinger(0.7); g.audio.silence(9);
    g.story.say('[The power is gone. The breaker box is in the garage.]');
    g.journal.add('e_black' + g.story.chapter, 'events', 'Power cut', 'Every light at once. The breaker box is on the garage wall.');
    g.after(8, () => g.audio.footsteps({ x: 0, z: -7 }, { x: 0, z: 4 }, 9, 0.4, 3));
  }
  breakers() {
    const g = this.game, ui = g.ui, F = this.F;
    if (!F.blackout) return g.story.say('Five breakers. One is labelled NORA in marker.');
    const p = ui.panel('clock');
    const show = (a) => a.map((v) => (v ? '▲' : '▼')).join('  ');
    const goal = el('p', 'hint', `Written inside the lid: ${show(F.goal)}. Each switch also moves the ones beside it.`);
    const state = el('div', 'digits', show(F.switches));
    const row = el('div', 'row');
    for (let i = 0; i < 5; i++) ui.button(row, `Switch ${i + 1}`, () => {
      const s = [...F.switches];
      for (const k of [i - 1, i, i + 1]) if (k >= 0 && k < 5) s[k] ^= 1;
      F.switches = s; state.textContent = show(s);
      if (s.join() === F.goal.join()) {
        F.blackout = false; this.power(true); ui.close(p);
        g.audio.bell({ x: 6.7, y: 1.4, z: -0.4 }, 196, 0.6); g.story.say('The house comes back. One light is still on that you did not leave on.');
        g.lighting.set('bedroom', true);
      }
    });
    p.box.append(el('h3', '', 'Breaker box'), goal, state, row);
    ui.footer(p, 'Step back');
  }

  // ---------------------------------------------------------------- hiding
  hide(id) {
    const g = this.game, s = this.spots[id];
    this.hidden = { id, ...s };
    const [x, y, z, yaw] = s.view;
    g.player.hidden = { x, y, z, yaw };
    g.player.yaw = g.player.smoothYaw = yaw; g.player.pitch = g.player.smoothPitch = 0;
    g.lighting.flashOn = false;
    if (id === 'hide_closet') g.env.props.closet.group.visible = false;
    g.audio.creak({ x, y, z }, 0.5);
    g.ui.hiding(s.overlay);
  }
  unhide() {
    const g = this.game;
    if (!this.hidden) return;
    if (this.hidden.id === 'hide_closet') g.env.props.closet.group.visible = true;
    this.hidden = null; g.player.hidden = null;
    g.ui.hiding(null); g.audio.creak(g.player.pos, 0.4);
  }

  // ---------------------------------------------------------------- the visit
  startVisit() {
    const g = this.game;
    const p = g.player.pos;
    this.visit = { phase: 'warn', t: p.y < -1 || p.z > 6 || p.x > 20 ? 20 : 15, ch: g.story.chapter };
    for (let i = 0; i < 3; i++) g.after(i * 1.7, () => g.audio.bell({ x: 0, y: 2.4, z: -1 }, 87, 1.4));
    g.ui.warn('THREE BELLS. HIDE.');
    g.journal.add('e_visit', 'events', 'Three bells', 'Three bells means it is coming. Under the bed, in the coats, in a wardrobe or the pantry. Hold my breath (Space) when it is close.');
  }
  caught() {
    const g = this.game;
    this.visit = null;
    this.unhide();
    const p = g.player.pos, f = g.player.forward();
    g.lighting.flashOn = true;
    g.entity.lungeAt(p, f);
    g.audio.scream(); g.ui.shake(1.2);
    g.after(1.1, () => g.ui.fade(() => {
      g.entity.vanish(); g.lighting.flashOn = false;
      g.player.teleport(-3.6, -5.5, -PI / 2);
      g.story.say('You wake on the bedroom floor. "Tell it properly," it said.');
      g.journal.add('x_caught', 'unexplained', 'Found', 'It found me. Then I was in the bedroom, and my fingernails were full of carpet.');
    }));
  }
  updateVisit(dt) {
    const g = this.game, v = this.visit, E = g.entity;
    v.t -= dt;
    if (v.phase === 'warn') {
      if (v.t > 0) return;
      if (!this.hidden) return this.caught();
      const h = this.hidden, y = groundAt(...h.from);
      E.appear(new THREE.Vector3(h.from[0], y, h.from[1]), { life: 99, hold: 99, silent: true });
      E.active.scripted = true;
      v.phase = 'approach'; v.spot = h; v.t = 0; v.step = 0;
      g.audio.silence(20); g.audio.bang({ x: h.from[0], y: 1, z: h.from[1] }, 1);
      g.ui.warn('');
      return;
    }
    if (!this.hidden) return this.caught();   // climbing out while it is in the room
    const h = v.spot, b = E.body.position;
    const move = (tx, tz) => {
      const dx = tx - b.x, dz = tz - b.z, d = Math.hypot(dx, dz), s = Math.min(d, dt * 0.85);
      if (d > 0.02) { b.x += (dx / d) * s; b.z += (dz / d) * s; }
      v.step += s;
      if (v.step > 0.6) { v.step = 0; g.audio.step(b, false, 3); g.audio.creak(b, 0.4); g.ui.shake(0.12); }
      return d < 0.05;
    };
    if (v.phase === 'approach' && move(...h.to)) { v.phase = 'listen'; g.entity.pose.stoop = true; v.t = 5; v.air = 0; g.audio.breath({ x: b.x, y: b.y + 1.9, z: b.z }, 2.5); g.ui.warn('HOLD YOUR BREATH  [Space]'); }
    else if (v.phase === 'listen') {
      // a little mercy: half a second to react before it hears you
      if (!g.player.keys.has('Space') || this.breath <= 0) v.air += dt; else v.air = 0;
      g.audio.pulse(dt);
      if (v.air > 1.3) return this.caught();
      if (v.t <= 0) { v.phase = 'leave'; g.entity.pose.stoop = false; g.ui.warn(''); g.audio.whisper({ x: b.x, y: b.y + 1.9, z: b.z }, 6); }
    } else if (v.phase === 'leave' && move(...h.from)) {
      E.vanish(); this.visit = null; this.F['visit' + v.ch] = true;
      g.audio.slam({ x: h.from[0], y: 1, z: h.from[1] });
      g.story.say('It has gone. You can come out.');
    }
  }

  // ---------------------------------------------------------------- windows and storm
  showAtWindow(w) { w.ghost.visible = true; w.seen = 0; w.life = 22; }
  lightning() {
    const g = this.game;
    this.flash = 0.55;
    if (g.story.chapter >= 2 && Math.random() < 0.35) {
      const room = roomAt(g.player.pos.x, g.player.pos.z);
      const w = this.windows.find((w) => w.room === room && !w.ghost.visible);
      if (w) { this.showAtWindow(w); w.life = 1.6; }
    }
    g.after(0.3 + Math.random() * 1.2, () => g.audio.thunder());
  }
  windowEvent() {
    const g = this.game, p = g.player.pos;
    const attic = p.x > 50;
    const near = this.windows.filter((w) => w.attic === attic && w.pos.distanceTo(p) < 9 && !g.entity.visibleToPlayer(w.pos.clone()));
    if (!near.length) return false;
    const w = near[Math.floor(Math.random() * near.length)];
    this.showAtWindow(w);
    g.audio.knock(w.pos, 2 + Math.floor(Math.random() * 2), 0.5);
    return true;
  }

  update(dt) {
    const g = this.game, S = g.story, p = g.player.pos, au = g.audio;

    if (this.rock > 0) { this.rock -= dt; this.chair.rotation.x = Math.sin(this.rock * 2.6) * 0.12 * Math.min(1, this.rock / 3); }

    // lightning
    this.flash = Math.max(0, this.flash - dt);
    const f = this.flash;
    const k = f > 0 ? (f > 0.45 || (f > 0.2 && f < 0.32) ? 1 : 0.12) : 0;
    const outside = p.z > 6.1 && p.x < 20;
    this.bolt.intensity = k * (outside ? 3.5 : 0.25);
    for (const w of this.windows) w.glass.material.emissiveIntensity = 0.5 + k * 9;

    // apparitions vanish with a bang once properly seen
    for (const w of this.windows) {
      if (!w.ghost.visible) continue;
      w.life -= dt;
      const seen = w.pos.distanceTo(p) < 9 && g.entity.visibleToPlayer(w.pos.clone());
      if (seen) {
        if (w.seen === 0) au.stinger(0.55);
        w.seen += dt;
      }
      if (w.seen > 1.1 || w.life <= 0 || w.pos.distanceTo(p) < 1.3) {
        w.ghost.visible = false;
        if (w.seen > 0) {
          au.bang(w.pos, 1.4); g.ui.shake(0.5);
          g.journal.add('x_window2', 'unexplained', 'At the glass', 'It was at the window with its hands flat on the pane. This floor of the house has no ledge.');
        }
      }
    }

    if (!this.enabled) return;
    if (S.chapter !== this.lastChapter) { this.lastChapter = S.chapter; this.visitTimer = 70; this.cutTimer = 140; }

    this.boltTimer -= dt;
    if (this.boltTimer <= 0) { this.boltTimer = 22 + Math.random() * 35; this.lightning(); }

    if (this.visit) return this.updateVisit(dt);
    this.breath = Math.min(1, this.breath + dt * 0.3);

    const calm = !g.entity.active && !S.flags.scripted && !S.playingTape && !S.flags.leaving;
    const home = p.x < 20;

    this.windowTimer -= dt;
    if (this.windowTimer <= 0) this.windowTimer = S.chapter >= 2 && calm && this.windowEvent() ? 70 + Math.random() * 60 : 8;

    this.tollTimer -= dt;
    if (this.tollTimer <= 0 && S.chapter >= 2 && calm) {
      this.tollTimer = 80 + Math.random() * 70;
      const roll = Math.floor(Math.random() * 3);
      if (roll === 0) { for (let i = 0; i < 2; i++) g.after(i * 2, () => au.bell({ x: -1.55, y: 1.8, z: -2.5 }, 98, 1.1)); }
      else if (roll === 1) { au.doorbell({ x: 0, y: 2, z: 5.9 }); S.say('[The doorbell. It is the middle of the night.]'); }
      else { au.bang({ x: p.x + (Math.random() - 0.5) * 6, y: 1, z: p.z + (Math.random() - 0.5) * 6 }, 1.5); g.ui.shake(0.4); }
    }

    if (!calm || !home || S.chapter < 2 || S.chapter === 5) return;
    const lit = S.flags.tape2 && !S.flags.shelf;   // never interrupt the light puzzle
    if (lit || S.flags.blackout) return;
    this.visitTimer -= dt; this.cutTimer -= dt;
    if (this.visitTimer <= 0) { this.visitTimer = 220 + Math.random() * 80; this.startVisit(); }
    else if (S.chapter < 5 && !S.flags['cut' + S.chapter] && this.cutTimer <= 0) { S.flags['cut' + S.chapter] = true; this.blackout(); }
  }

  // optional goals shown in the journal
  tasks() {
    const S = this.game.story, F = this.F;
    const bells = [1, 2, 3, 4, 5].filter((k) => S.taken.includes('bell' + k)).length;
    const notes = NOTES.filter((n) => F['n_' + n.id]).length;
    return [
      F.blackout && 'Restore the power: breaker box, garage wall.',
      `Little brass bells found: ${bells} of 5.${bells ? ' There must be somewhere to hang them.' : ''}`,
      `Loose papers read: ${notes} of ${NOTES.length}.`,
      this.game.env.doors.get('door_shed').locked ? 'The shed in the yard is padlocked.' : 'The shed is open.',
      F.hatch ? 'The attic is open (hatch in the hallway).' : 'There is a cord hanging from the hallway ceiling.',
      `Torn page scraps: ${this.game.meta.fragments.length} of 7.`,
    ].filter(Boolean);
  }
}

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
