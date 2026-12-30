// Second map: St. Brigid's, night ward. A grid-built hospital with its own objectives
// and a hunter that patrols, listens, watches and path-finds. Unlocked by finishing the house.
// The Ward object plays the role the Story object plays in the house.
import * as THREE from 'three';
import { surface, tex } from './textures.js';

const W = 28, D = 24, CELL = 2, OX = 100, H = 2.7;
const cx = (i) => OX + i * CELL + 1, cz = (j) => j * CELL + 1;
const cellOf = (x, z) => [Math.floor((x - OX) / CELL), Math.floor(z / CELL)];

export const WARD_ROOMS = {
  ward6: { name: 'Ward 6', r: [1, 1, 6, 4] }, records: { name: 'Records', r: [11, 1, 16, 4] }, morgue: { name: 'Mortuary', r: [21, 1, 26, 4] },
  nurses: { name: "Nurses' station", r: [1, 9, 6, 13] }, pharmacy: { name: 'Pharmacy', r: [11, 9, 16, 13] }, theatre: { name: 'Theatre', r: [21, 9, 26, 13] },
  chapel: { name: 'Chapel', r: [1, 18, 6, 22] }, laundry: { name: 'Laundry', r: [11, 18, 16, 22] }, boiler: { name: 'Boiler room', r: [21, 18, 26, 22] },
};
const CORRIDORS = [[1, 6, 26, 7], [1, 15, 26, 16], [8, 1, 9, 22], [18, 1, 19, 22]];
// [cell i, cell j, id, locked]
const DOORS = [[4, 5, 'ward6'], [13, 5, 'records', true], [23, 5, 'morgue'], [3, 8, 'nurses'], [3, 14, 'nurses2'], [13, 8, 'pharmacy'], [23, 8, 'theatre'], [23, 14, 'theatre2'], [3, 17, 'chapel'], [13, 17, 'laundry'], [23, 17, 'boiler']];

export const WARD_NOTES = [
  ['w1', 4, 1, 'Night log', "01:10 — Patient E. (Ward 6) asking for sister again.\n01:40 — Patient E. says a tall man is in the corridor.\n02:47 — All call bells rang at once.\nDo not let the patient hear you running."],
  ['w2', 2, 10, 'Laminated card', "IF YOU ARE FOLLOWED\nCrouch. It hears running across the whole floor.\nIt sees your torch before it sees you.\nGet into a steel cabinet and hold your breath."],
  ['w3', 12, 11, 'Pharmacy slip', "Spare fuses are kept where nobody would look for them:\none with the drugs, one with the sheets, one under the surgeon's light."],
  ['w4', 22, 11, 'Operation note', "Procedure: removal of one memory.\nPatient consented. Patient does not remember consenting."],
  ['w5', 3, 20, 'Prayer card', "For those who were not answered.\nOn the back, in your writing: 'Ring it once. Then run.'"],
  ['w6', 14, 20, 'Laundry tag', "One red coat. Belongs to: VISITOR.\nReturned unclaimed. Returned unclaimed. Returned unclaimed."],
  ['w7', 24, 20, "Porter's note", "Boiler panel takes three fuses. Lights and drawers run off it. So do the front doors."],
  ['w8', 13, 2, "Psychiatrist's file", "Sam describes the night from both sides with equal conviction. I no longer ask which is true. I ask which one Sam can live in."],
  ['w9', 23, 2, 'Toe tag', "NAME: ______\nDATE: Feb 10\nSomeone has written both names, then torn the tag between them."],
  ['w10', 2, 2, 'Note under the pillow', "You've been here before. The cabinets are safe. It isn't angry. It only wants you to keep still long enough to be sure which one you are."],
];

export class Ward {
  constructor(game) {
    this.game = game;
    this.chapter = 3;
    this.flags = {};
    this.objective = '';
    this.timers = { tv: 0 };
    this.lightSeq = [];
    this.hunter = null;
    // what the rest of the engine expects from the house's "extras"
    this.extras = {
      hidden: null, visit: null, windows: [], breath: 1, enabled: true,
      use: () => false, update() {}, sync() {}, unhide: () => this.unhide(), tasks: () => this.tasks(),
    };
  }

  // ================================================================ map
  build(env) {
    this.env = env;
    const g = this.game;
    this.grid = Array.from({ length: D }, () => Array(W).fill('#'));
    this.blockedCells = new Set();
    const carve = ([x0, z0, x1, z1]) => { for (let j = z0; j <= z1; j++) for (let i = x0; i <= x1; i++) this.grid[j][i] = '.'; };
    Object.values(WARD_ROOMS).forEach((r) => carve(r.r));
    CORRIDORS.forEach(carve);
    for (const [i, j] of DOORS) this.grid[j][i] = 'D';

    const tileMat = env.texMat(surface.tile('#6f8078', '#9aa89e'), 28, 24, 0.4);
    env.floor(OX, OX + W * CELL, 0, D * CELL, tileMat, 0, false);
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(W * CELL, D * CELL), env.mat(0x8d938c, 1));
    ceil.rotation.x = Math.PI / 2; ceil.position.set(OX + W, H, D); env.scene.add(ceil);

    // walls: merge runs of wall cells that border open space
    const open = (i, j) => i >= 0 && j >= 0 && i < W && j < D && this.grid[j][i] !== '#';
    const edge = (i, j) => this.grid[j][i] === '#' && [-1, 0, 1].some((a) => [-1, 0, 1].some((b) => open(i + a, j + b)));
    const wallMat = env.wallMat('#8a9a8e');
    for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) {
      if (!edge(i, j)) continue;
      let n = 1; while (i + n < W && n < 7 && edge(i + n, j)) n++;
      const len = n * CELL, geo = new THREE.BoxGeometry(len, H, CELL), uv = geo.attributes.uv;
      for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * len / 2.4, uv.getY(k));
      const m = new THREE.Mesh(geo, wallMat);
      m.position.set(OX + i * CELL + len / 2, H / 2, cz(j)); m.castShadow = true; m.receiveShadow = true;
      env.scene.add(m); env.solids.push(m);
      env.colliders.push({ x0: m.position.x - len / 2, x1: m.position.x + len / 2, z0: j * CELL, z1: j * CELL + CELL, y0: 0, y1: H });
      // dado rail
      env.box(len, 0.09, CELL + 0.04, 0x3f5a50, m.position.x, 0.92, cz(j), { shadow: false });
      i += n - 1;
    }

    // doors
    for (const [i, j, id, locked] of DOORS) {
      env.door('door_' + id, 'x', cz(j), cx(i), { w: 1.96, locked: !!locked, label: `${WARD_ROOMS[id.replace('2', '')].name} door`, color: '#56655e' });
      env.box(2, H - 2.14, 0.3, 0x66766c, cx(i), 2.14, cz(j), { shadow: false });
    }

    // lights
    const lamp = (id, i, j, on, color = 0xcfe8dc, intensity = 4) => env.ceilingLight(id, cx(i), cz(j), { intensity, color, on, dist: 11 });
    let n = 0;
    for (const [x, z] of [[3, 6], [8, 3], [8, 11], [8, 19], [13, 6], [13, 15], [18, 3], [18, 11], [18, 19], [23, 6], [23, 15], [3, 15]]) lamp('hall' + n++, x, z, true, n % 4 === 0 ? 0xd4584a : 0xbfe0d4, 3.4);
    for (const [key, r] of Object.entries(WARD_ROOMS)) lamp(key, (r.r[0] + r.r[2]) >> 1, (r.r[1] + r.r[3]) >> 1, ['ward6', 'nurses', 'chapel'].includes(key), key === 'chapel' ? 0xffb060 : key === 'boiler' ? 0xff8050 : 0xd8ecd8);

    // ---- furniture ----
    const B = (w, h, d, c, i, y, j, o = {}, ox = 0, oz = 0) => env.box(w, h, d, c, cx(i) + ox, y, cz(j) + oz, o);
    const block = (...cells) => cells.forEach(([i, j]) => this.blockedCells.add(i + ',' + j));
    const bed = (i, j, linen = 0xbfc4bd) => {
      B(1.0, 0.45, 1.9, 0x67706c, i, 0.08, j, { solid: true }); B(0.96, 0.14, 1.85, linen, i, 0.52, j);
      B(0.7, 0.1, 0.36, 0xd9d6cc, i, 0.66, j, {}, 0, -0.68); B(1.0, 0.5, 0.06, 0x56605c, i, 0.5, j, {}, 0, -0.95);
      block([i, j]);
    };
    const shelf = (i, j) => {
      B(1.8, 2.0, 0.5, 0x5a625a, i, 0, j, { solid: true, sight: true });
      for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) B(0.2, 0.22 + ((k + r) % 3) * 0.05, 0.56, [0x8a7a54, 0x6a4a40, 0x50626a][(k * 2 + r) % 3], i, 0.18 + r * 0.46, j, { shadow: false }, -0.72 + k * 0.29, 0);
      block([i, j]);
    };
    const table = (i, j, w = 1.6) => { B(w, 0.07, 0.8, 0x6d6252, i, 0.75, j, { solid: true }); for (const s of [-1, 1]) B(0.07, 0.75, 0.7, 0x4d453a, i, 0, j, {}, s * (w / 2 - 0.08), 0); block([i, j]); };

    for (const i of [1, 6]) { bed(i, 1); bed(i, 4); }
    bed(3, 1);
    env.simple('startbed', B(0.3, 0.12, 0.3, 0x4a5a66, 3, 0.66, 1, {}, 0, 0.55), 'Your bed');
    bed(5, 1, 0x8a3a30);
    env.simple('visitbed', B(0.4, 0.14, 0.4, 0x8a3a30, 5, 0.66, 1, {}, 0, 0.55), 'The other bed');
    for (const i of [2, 4]) B(0.04, 1.9, 1.7, 0x6f8a84, i, 0.3, 1, {});          // curtains
    table(2, 10); table(4, 10);
    env.pickup('keycard', new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.01, 0.09), env.mat(0xd8d23a, 0.4)), cx(4), 0.83, cz(10), 'Take keycard');
    for (const [i, j] of [[12, 2], [12, 3], [15, 2], [15, 3]]) shelf(i, j);
    env.simple('chart', B(0.7, 1.35, 0.55, 0x7a847c, 16, 0, 1, { solid: true }), 'Search the patient files'); block([16, 1]);
    for (let i = 21; i <= 26; i++) for (let r = 0; r < 3; r++) { B(1.86, 0.62, 0.3, 0x9aa4a4, i, 0.12 + r * 0.66, 1, {}, 0, -0.85); B(0.3, 0.05, 0.06, 0x333a3c, i, 0.42 + r * 0.66, 1, { shadow: false }, 0, -0.67); }
    env.simple('drawers', B(3.6, 2.0, 0.06, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }), 23, 0.1, 1, { shadow: false }, 0, -0.66), 'Mortuary drawers');
    for (const [i, j] of [[23, 3], [25, 3]]) { B(0.7, 0.08, 1.9, 0xaab2b0, i, 0.8, j, { solid: true }); B(0.62, 0.22, 1.7, 0xc8c8c0, i, 0.88, j); B(0.06, 0.8, 1.6, 0x666e70, i, 0, j); block([i, j]); }
    for (const i of [12, 13, 15]) shelf(i, 11);
    env.pickup('fuse1', this.fuse(env), cx(16), 0.07, cz(9), 'Take fuse');
    table(23, 11, 0.8);
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.3, 0.16, 20), env.mat(0xaab4b4, 0.3)); disc.position.set(cx(23), 2.15, cz(11)); env.scene.add(disc);
    env.pickup('fuse2', this.fuse(env), cx(26), 0.07, cz(13), 'Take fuse');
    for (const i of [2, 3, 5, 6]) for (const j of [19, 20]) { B(1.5, 0.45, 0.4, 0x3d2a1c, i, 0, j, { solid: true }); B(1.5, 0.5, 0.07, 0x3d2a1c, i, 0.45, j, {}, 0, -0.18); block([i, j]); }
    B(1.6, 0.95, 0.6, 0x4a2a26, 4, 0, 22, { solid: true }); block([4, 22]);
    B(0.09, 1.1, 0.05, 0xb59a58, 4, 1.2, 22, {}, 0, 0.6); B(0.6, 0.09, 0.05, 0xb59a58, 4, 1.9, 22, {}, 0, 0.6);
    const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.17, 0.24, 16), env.mat(0xc9a64a, 0.3)); bell.position.set(cx(4), 1.07, cz(22)); env.scene.add(bell);
    env.simple('altarbell', bell, 'Ring the bell');
    for (const i of [11, 12, 13, 15, 16]) { B(0.9, 1.0, 0.8, 0xbcc4c4, i, 0, 22, { solid: true }); B(0.5, 0.5, 0.05, 0x1a2428, i, 0.3, 22, {}, 0, -0.42); block([i, 22]); }
    env.pickup('fuse3', this.fuse(env), cx(16), 0.07, cz(18), 'Take fuse');
    for (const i of [22, 25]) { B(1.4, 2.2, 1.2, 0x5f5a54, i, 0, 20, { solid: true, sight: true }); B(0.4, 2.7, 0.4, 0x4c463f, i, 0, 20, {}, 0.3, 0); block([i, 20]); }
    env.simple('fusepanel', B(0.8, 0.9, 0.14, 0x6d7478, 26, 0.9, 22, {}, 0, 0.86), 'Fuse panel');
    // front doors at the foot of the west corridor
    const exit = B(2.8, 2.4, 0.12, 0x2e4a44, 8, 0, 22, { sight: true }, 1, 0.94);
    for (const s of [-0.6, 0.6]) B(0.7, 0.9, 0.04, 0x0b1220, 8, 1.2, 22, {}, 1 + s, 0.86);
    env.simple('frontdoors', exit, 'Front doors');
    // corridor clutter
    for (const [i, j] of [[11, 6], [21, 16], [8, 12]]) { B(0.65, 0.07, 1.6, 0xaab2b0, i, 0.75, j, { solid: true }, 0, 0); B(0.05, 0.75, 1.4, 0x666e70, i, 0, j); }
    const chair = new THREE.Group();
    const part = (w, h, d, x, y, z) => env.box(w, h, d, 0x38444a, x, y, z, { parent: chair });
    part(0.5, 0.08, 0.5, 0, 0.45, 0); part(0.5, 0.55, 0.06, 0, 0.53, -0.25);
    for (const s of [-0.3, 0.3]) { const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.025, 6, 20), env.mat(0x15181a, 0.6)); wheel.position.set(s, 0.3, -0.05); wheel.rotation.y = Math.PI / 2; chair.add(wheel); }
    chair.position.set(cx(24), 0, cz(7)); chair.rotation.y = -Math.PI / 2; env.scene.add(chair); this.chair = chair;

    // notes
    for (const [id, i, j, title] of WARD_NOTES) {
      const onFloor = !this.blockedCells.has(i + ',' + j);
      const tops = { w2: 0.83, w10: 0.67, w3: 0.02 };
      const y = tops[id] ?? (onFloor ? 0.02 : 0.83);
      env.note('wn_' + id, cx(i) + (id === 'w10' ? 1.2 : 0), id === 'w10' ? 0.02 : y, cz(j) + (id === 'w3' ? 0.9 : 0), `Read: ${title.toLowerCase()}`);
    }

    // steel cabinets to hide in: [cell i, j, facing x, facing z]
    this.lockers = [[1, 6, 1, 0], [15, 7, 0, -1], [26, 6, -1, 0], [1, 15, 1, 0], [15, 16, 0, -1], [26, 15, -1, 0], [8, 1, 0, 1], [19, 10, -1, 0], [9, 19, -1, 0], [18, 22, 0, -1],
      [1, 13, 1, 0], [11, 1, 1, 0], [26, 4, -1, 0], [11, 13, 1, 0], [21, 9, 1, 0], [1, 22, 1, 0], [11, 18, 1, 0], [21, 18, 1, 0]];
    this.lockers.forEach(([i, j, fx, fz], k) => {
      const x = cx(i) - fx * 0.66, z = cz(j) - fz * 0.66;
      const m = env.box(fx ? 0.62 : 0.85, 2.05, fz ? 0.62 : 0.85, 0x3f5358, x, 0, z, { solid: true });
      for (let s = 0; s < 3; s++) env.box(fx ? 0.02 : 0.5, 0.03, fz ? 0.02 : 0.5, 0x10181a, x + fx * 0.32, 1.45 + s * 0.1, z + fz * 0.32, { shadow: false });
      env.simple('locker' + k, m, 'Hide in the cabinet');
    });
    env.windowPane('win_w1', OX + 2.01, 1.6, cz(2), Math.PI / 2, 1.2, 0.9);
  }

  fuse(env) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 12), env.mat(0xd8c48a, 0.3));
    m.rotation.z = Math.PI / 2;
    return m;
  }

  // ================================================================ story interface
  begin() {
    const g = this.game;
    g.player.teleport(cx(3), cz(2) + 0.6, Math.PI);
    g.lighting.flashOn = false;
    this.setObjective('Ward 6. Find the night nurse\'s keycard.');
    g.journal.add('e_ward', 'events', 'St. Brigid\'s', 'I woke in a hospital bed. The wristband on the other bed is blank.', true);
    g.ui.chapterCard('', "ST. BRIGID'S");
    g.after(4, () => g.ui.subtitle('[Somewhere down the corridor, a cabinet door closes]'));
    this.spawnAt = 45;
  }
  setObjective(t) { this.objective = t; this.game.ui.objective(t); }
  say(t) { this.game.ui.subtitle(t); }
  quiet() { return true; }
  onFootstep() {}
  checkFirst() {}
  checkLeave() {}
  renderTV() {}
  backText() { return ''; }
  toggleLight(id, pos) { const L = this.game.lighting; L.set(id, !L.isOn(id)); this.game.audio.click(pos); }
  confronted() {}
  serialize() { return { flags: { ...this.flags }, objective: this.objective }; }
  restore(s) {
    this.flags = { ...s.flags }; this.objective = s.objective;
    const g = this.game;
    for (const id of ['keycard', 'fuse1', 'fuse2', 'fuse3']) if (this.flags['got_' + id]) this.env.setEnabled(id, false);
    this.game.ui.objective(this.objective);
    this.spawnAt = this.flags.got_keycard ? 12 : 45;
    g.lighting.flashOn = false;
  }
  hint() {
    const F = this.flags;
    if (!F.got_keycard) return "The nurses' station is south of your ward. The card is on a desk.";
    if (!F.power) return 'Three fuses: pharmacy, theatre, laundry. They go in the panel in the boiler room.';
    if (!F.wristband) return 'Your file in Records names a drawer. The drawers are in the mortuary.';
    if (!F.bell) return 'The chapel. Ring the bell, then be somewhere else.';
    return 'The front doors are at the far south of the west corridor. Or go back to Ward 6.';
  }
  tasks() {
    const F = this.flags;
    const fuses = [1, 2, 3].filter((k) => F['got_fuse' + k]).length;
    return [`Fuses found: ${fuses} of 3.`, `Papers read: ${WARD_NOTES.filter((n) => F['n_' + n[0]]).length} of ${WARD_NOTES.length}.`, 'Steel cabinets are safe if you hold your breath.'];
  }

  use(id) {
    const g = this.game, F = this.flags, au = g.audio, inv = g.inventory;
    if (id.startsWith('door_')) return this.useDoor(id);
    if (id.startsWith('mirror')) return;
    if (id.startsWith('locker')) return this.hide(+id.slice(6));
    if (id.startsWith('wn_')) {
      const [key, , , title, text] = WARD_NOTES.find((n) => 'wn_' + n[0] === id);
      F['n_' + key] = true;
      g.journal.add('wn_' + key, 'messages', title, text);
      return g.ui.document(title, text);
    }
    if (id === 'keycard' || id.startsWith('fuse') && id !== 'fusepanel') {
      F['got_' + id] = true; this.env.setEnabled(id, false); inv.add(id);
      if (id === 'keycard') {
        this.setObjective('Restore the power. Three fuses, then the boiler room.');
        this.spawnAt = Math.min(this.spawnAt, 6);
        g.journal.add('d_card', 'discoveries', 'Keycard', 'It opens Records. The photo on it has been scratched out.');
      } else {
        au.bang({ x: g.player.pos.x + 8, y: 1, z: g.player.pos.z }, 0.8);
        this.hearAt(g.player.pos);
      }
      return g.save.autosave();
    }
    switch (id) {
      case 'startbed': return this.say('The sheets are still warm. The pillow has two dents.');
      case 'visitbed':
        if (F.bell && F.wristband) return g.ui.confirm('The other bed', 'Lie down beside her, and stay until visiting hours are over?', () => g.ending('visiting'));
        return this.say(F.wristband ? 'Not yet. She cannot hear you.' : 'A red blanket. Nobody in it.');
      case 'chart': {
        F.drawer ||= 1 + Math.floor(Math.random() * 9);
        const text = `PATIENT: ELLIS, S.\n\nSister's effects were not collected. They are held in the mortuary, drawer ${F.drawer}.\n\nDrawers are electrically locked. No power, no access.`;
        g.journal.add('d_chart', 'discoveries', 'Your chart', text);
        return g.ui.document('Your chart', text);
      }
      case 'fusepanel': {
        const have = [1, 2, 3].filter((k) => inv.has('fuse' + k));
        for (const k of have) { inv.remove('fuse' + k); F['in' + k] = true; au.click(g.player.pos); }
        const n = [1, 2, 3].filter((k) => F['in' + k]).length;
        if (F.power) return this.say('All three seated. It hums.');
        if (n < 3) return this.say(`Three empty sockets. ${n} filled.`);
        this.power();
        return;
      }
      case 'drawers': return this.openDrawers();
      case 'altarbell':
        au.bell(g.player.pos, 130, 1.5); g.ui.shake(0.6);
        if (!F.wristband) return this.say('It rings. Something answers from a long way off.');
        if (!F.bell) {
          F.bell = true;
          this.setObjective('It is coming. The front doors are open. So is Ward 6.');
          for (let i = 1; i < 4; i++) g.after(i * 1.4, () => au.bell(g.player.pos, 87, 1.3));
          g.after(1.5, () => { this.spawn(true); if (this.hunter) { this.hunter.state = 'investigate'; this.hunter.goal = cellOf(g.player.pos.x, g.player.pos.z); this.hunter.path = null; this.hunter.boost = 1.35; au.scream(); } });
          g.save.autosave();
        } else this.hearAt(g.player.pos);
        return;
      case 'frontdoors':
        if (!F.bell) { au.bang(g.player.pos, 0.7); this.hearAt(g.player.pos); return this.say(F.power ? 'Unpowered no longer. Still shut. Something has to be rung first.' : 'Electric doors. Dead.'); }
        return g.ui.confirm('Front doors', 'Walk out, and leave her things behind?', () => g.ending('discharged'));
      case 'win_w1': return this.say('Your house, across the car park. The attic light is on.');
    }
  }

  useDoor(id) {
    const g = this.game, d = this.env.doors.get(id);
    if (d.locked) {
      if (this.game.inventory.has('keycard')) { d.locked = false; g.audio.beep(d.pos, 2); this.env.setDoor(id, true); return; }
      g.audio.beep(d.pos, 1); return this.say('A card reader. Red light.');
    }
    this.env.setDoor(id, !d.open);
    this.hearAt(g.player.pos, 9);
  }

  power() {
    const g = this.game, F = this.flags;
    F.power = true;
    for (const f of g.lighting.fixtures.values()) if (!f.id.startsWith('hall') || Math.random() < 0.8) f.on = true;
    g.audio.bang(g.player.pos, 1.2); g.ui.shake(0.6); g.audio.stinger(0.7);
    this.say('Every light on the floor at once. Including the ones over something standing.');
    this.setObjective('Find your file in Records. Then the mortuary.');
    this.hearAt(g.player.pos, 80);
    g.save.autosave();
  }

  openDrawers() {
    const g = this.game, F = this.flags, ui = g.ui;
    if (!F.power) return this.say('Electric locks. No power.');
    if (F.wristband) return this.say('Your drawer is empty. Another one is breathing.');
    const p = ui.panel('clock');
    const row = document.createElement('div'); row.className = 'row';
    const msg = document.createElement('p'); msg.className = 'hint'; msg.textContent = F.drawer ? 'Nine drawers.' : 'Nine drawers. You do not know which is hers. Your file would.';
    for (let n = 1; n <= 9; n++) ui.button(row, `Drawer ${n}`, () => {
      F.drawer ||= 1 + Math.floor(Math.random() * 9);
      if (n !== F.drawer) { msg.textContent = 'Not this one. It was occupied.'; g.audio.bang(g.player.pos, 1.1); g.ui.shake(0.4); this.hearAt(g.player.pos, 60); return; }
      ui.close(p);
      F.wristband = true; g.inventory.add('wristband');
      g.journal.add('p_band', 'discoveries', 'Wristband', 'ELLIS, N. Admitted 07:58. Discharged: ______');
      this.setObjective('The chapel. Ring the bell.');
      g.save.autosave();
    });
    const h = document.createElement('h3'); h.textContent = 'Mortuary drawers';
    p.box.append(h, row, msg);
    ui.footer(p, 'Step back');
  }

  // ================================================================ hiding
  hide(k) {
    const g = this.game, [i, j, fx, fz] = this.lockers[k];
    const x = cx(i) - fx * 0.62, z = cz(j) - fz * 0.62, yaw = Math.atan2(-fx, -fz);
    const h = this.hunter;
    this.extras.hidden = { k, i, j, seenEntering: !!h && h.state === 'chase' && h.lost < 0.6 };
    g.player.hidden = { x, y: 1.48, z, yaw };
    g.player.yaw = g.player.smoothYaw = yaw; g.player.pitch = g.player.smoothPitch = 0;
    g.lighting.flashOn = false;
    this.env.interactables.get('locker' + k).mesh.visible = false;
    g.ui.hiding('slats'); g.audio.bang({ x, y: 1, z }, 0.35);
  }
  unhide() {
    const g = this.game, h = this.extras.hidden;
    if (!h) return;
    this.env.interactables.get('locker' + h.k).mesh.visible = true;
    this.extras.hidden = null; g.player.hidden = null;
    g.ui.hiding(null); g.audio.creak(g.player.pos, 0.4);
  }

  // ================================================================ the hunter
  passable(i, j) { return i >= 0 && j >= 0 && i < W && j < D && this.grid[j][i] !== '#' && !this.blockedCells.has(i + ',' + j); }

  path(from, to) {
    const key = (i, j) => j * W + i, goal = key(...to), start = key(...from);
    const open = [[0, start]], cost = new Map([[start, 0]]), came = new Map();
    while (open.length) {
      let b = 0; for (let k = 1; k < open.length; k++) if (open[k][0] < open[b][0]) b = k;
      const [, cur] = open.splice(b, 1)[0];
      if (cur === goal) { const out = []; for (let c = cur; c !== start; c = came.get(c)) out.unshift([c % W, Math.floor(c / W)]); return out; }
      const i = cur % W, j = Math.floor(cur / W);
      for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const ni = i + a, nj = j + c, nk = key(ni, nj);
        if (!this.passable(ni, nj) && nk !== goal) continue;
        const nc = cost.get(cur) + 1;
        if (nc < (cost.get(nk) ?? 1e9)) { cost.set(nk, nc); came.set(nk, cur); open.push([nc + Math.abs(ni - to[0]) + Math.abs(nj - to[1]), nk]); }
      }
    }
    return [];
  }

  sight(a, b) {
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    for (let t = 0.5; t < d; t += 0.45) {
      const [i, j] = cellOf(a.x + (b.x - a.x) * (t / d), a.z + (b.z - a.z) * (t / d));
      const c = this.grid[j]?.[i];
      if (c === '#' || c === undefined) return false;
      if (c === 'D') { const door = DOORS.find((q) => q[0] === i && q[1] === j); if (!this.env.doors.get('door_' + door[2]).open) return false; }
    }
    return true;
  }

  farCell() {
    const p = this.game.player.pos;
    const spots = [[2, 6], [13, 7], [25, 6], [2, 16], [13, 16], [25, 15], [8, 2], [8, 21], [19, 2], [19, 21], [19, 11], [9, 11]];
    const far = spots.filter(([i, j]) => Math.hypot(cx(i) - p.x, cz(j) - p.z) > 18);
    return far[Math.floor(Math.random() * far.length)] || spots[0];
  }

  spawn(force) {
    const g = this.game;
    if (this.hunter && !force) return;
    if (this.hunter) return;
    const [i, j] = this.farCell();
    g.entity.appear(new THREE.Vector3(cx(i), 0, cz(j)), { life: 1e9, hold: 1e9, silent: true });
    g.entity.active.free = true;
    this.hunter = { state: 'patrol', goal: this.farCell(), path: null, repath: 0, aware: 0, lost: 0, wait: 0, stride: 0, listen: 0, air: 0, boost: 1 };
    g.audio.bell({ x: cx(i), y: 2, z: cz(j) }, 65, 1.2);
    this.say('[Something has started walking]');
  }

  hearAt(pos, range = 16) {
    const h = this.hunter, b = this.game.entity.body.position;
    if (!h || h.state === 'chase' || h.state === 'check') return;
    if (Math.hypot(pos.x - b.x, pos.z - b.z) > range) return;
    h.state = 'investigate'; h.goal = cellOf(pos.x, pos.z); h.path = null; h.wait = 0;
  }

  caught() {
    const g = this.game, p = g.player.pos, f = g.player.forward();
    this.unhide();
    this.hunter = null;
    g.lighting.flashOn = true;
    g.entity.lungeAt(p, f);
    g.audio.scream(); g.ui.shake(1.2);
    this.spawnAt = 1e9;
    g.after(1.1, () => g.ui.fade(() => {
      g.entity.vanish(); g.lighting.flashOn = false;
      g.player.teleport(cx(3), cz(2) + 0.6, Math.PI);
      this.say('Ward 6 again. Someone has tucked you in very tightly.');
      g.journal.add('x_ward', 'unexplained', 'Caught', 'It put me back to bed. It was gentle about it, afterwards.');
      this.spawnAt = 18;
    }));
  }

  update(dt) {
    const g = this.game, P = g.player, p = P.pos, au = g.audio;
    if (P.stamina === null) P.stamina = 1;
    this.extras.breath = Math.min(1, this.extras.breath + (this.extras.hidden && P.keys.has('Space') ? 0 : dt * 0.3));

    // the empty wheelchair takes a turn now and then
    this.roll = (this.roll ?? 20) - dt;
    if (this.roll < 0) {
      if (this.roll > -5) { this.chair.position.x -= dt * 1.1; if (this.chair.position.x < cx(20)) this.roll = -5; }
      else { this.roll = 40 + Math.random() * 30; if (this.chair.position.x < cx(22)) this.chair.position.x = cx(24); }
      if (!this.squeak) { this.squeak = true; au.creak(this.chair.position, 2.5); }
    } else this.squeak = false;

    if (!this.hunter) {
      if (this.extras.enabled && this.spawnAt < 1e8 && (this.spawnAt -= dt) <= 0) this.spawn();
      au.setTension(0.2);
      return;
    }
    const h = this.hunter, E = g.entity, b = E.body.position, hidden = this.extras.hidden;
    const d = Math.hypot(p.x - b.x, p.z - b.z);

    // ---- senses ----
    let sees = false;
    if (!hidden && d < (g.lighting.flashOn ? 17 : P.crouching ? 7 : 11) && this.sight(b, p)) {
      const ry = E.body.rotation.y, dot = (Math.sin(ry) * (p.x - b.x) + Math.cos(ry) * (p.z - b.z)) / (d || 1);
      sees = d < 2.6 || dot > 0.45;
    }
    if (sees) h.aware = Math.min(1.2, h.aware + dt * (d < 6 ? 2 : 0.9)); else h.aware = Math.max(0, h.aware - dt * 0.4);
    if (!hidden && P.moved > 0.001) {
      if (P.sprinting && d < 16) this.hearAt(p, 16);
      else if (!P.crouching && d < 4.5) this.hearAt(p, 4.5);
    }
    if (h.state !== 'chase' && h.aware >= 1) { h.state = 'chase'; h.lost = 0; h.path = null; au.stinger(1); g.ui.shake(0.4); this.say('[IT HAS SEEN YOU]'); }

    // ---- decisions ----
    let speed = 1.15;
    if (h.state === 'chase') {
      speed = 2.75;
      if (sees) { h.lost = 0; h.goal = cellOf(p.x, p.z); } else h.lost += dt;
      if (hidden) {
        if (hidden.seenEntering) { h.state = 'check'; h.goal = [hidden.i, hidden.j]; h.path = null; h.listen = 0; h.air = 0; }
        else h.state = 'investigate';
      } else if (h.lost > 4) h.state = 'investigate';
    } else if (h.state === 'investigate' || h.state === 'check') speed = 1.8;
    speed *= h.boost;

    // ---- movement ----
    h.repath -= dt;
    if (!h.path || (h.state === 'chase' && h.repath <= 0)) { h.path = this.path(cellOf(b.x, b.z), h.goal); h.repath = 0.4; }
    let tx = null, tz = null;
    if (h.path.length) { tx = cx(h.path[0][0]); tz = cz(h.path[0][1]); }
    // close the last gap directly
    if (h.state === 'chase' && d < 3 && this.sight(b, p)) { tx = p.x; tz = p.z; }
    if (h.wait > 0) h.wait -= dt;
    else if (tx !== null) {
      const next = h.path[0];
      if (next && this.grid[next[1]][next[0]] === 'D') {
        const id = 'door_' + DOORS.find((q) => q[0] === next[0] && q[1] === next[1])[2];
        const door = this.env.doors.get(id);
        if (!door.open && Math.hypot(tx - b.x, tz - b.z) < 2) { this.env.setDoor(id, true, { quiet: true }); au.bang(door.pos, 1); h.wait = 0.7; }
      }
      if (h.wait <= 0) {
        const dx = tx - b.x, dz = tz - b.z, dist = Math.hypot(dx, dz), s = Math.min(dist, speed * dt);
        if (dist > 0.001) { b.x += (dx / dist) * s; b.z += (dz / dist) * s; }
        h.stride += s;
        if (h.stride > 0.8) { h.stride = 0; au.step(b, true, 2.6); if (h.state === 'chase') au.creak(b, 0.3); if (d < 7) g.ui.shake(0.15); }
        if (dist < 0.15 && h.path.length) h.path.shift();
      }
    }
    const arrived = h.path && !h.path.length;
    E.pose.stoop = false;
    if (arrived && h.state === 'investigate') { h.listen += dt; E.pose.stoop = true; if (h.listen > 3) { h.state = 'patrol'; h.goal = this.farCell(); h.path = null; h.listen = 0; h.boost = 1; } }
    else if (arrived && h.state === 'patrol') { h.goal = Math.random() < 0.45 ? cellOf(p.x, p.z) : this.farCell(); h.path = null; h.wait = 1.5; }
    else if (h.state === 'check' && arrived) {
      E.pose.stoop = true; h.listen += dt;
      E.body.rotation.y = Math.atan2(p.x - b.x, p.z - b.z);
      if (h.listen < 0.1) { au.breath({ x: b.x, y: 1.9, z: b.z }, 2.5); g.ui.warn('HOLD YOUR BREATH  [Space]'); }
      au.pulse(dt);
      if (!hidden || !P.keys.has('Space') || this.extras.breath <= 0) h.air += dt; else h.air = 0;
      if (h.air > 1.4) { g.ui.warn(''); return this.caught(); }
      if (h.listen > 4.5) { g.ui.warn(''); h.state = 'patrol'; h.goal = this.farCell(); h.path = null; h.listen = 0; h.wait = 0.5; hidden && (hidden.seenEntering = false); }
    }

    if (!hidden && d < 0.95 && this.sight(b, p)) return this.caught();
    if (d < 9) au.pulse(dt * (h.state === 'chase' ? 1.4 : 0.8));
    au.setTension(h.state === 'chase' ? 1 : d < 12 ? 0.6 : 0.3);
  }
}
