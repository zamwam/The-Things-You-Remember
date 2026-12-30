// Game engine: renderer, session lifecycle, main loop and input.
import * as THREE from 'three';
import { Environment } from './environment.js';
import { Player } from './player.js';
import { Interaction, Inspector } from './interaction.js';
import { Inventory, Journal } from './inventory.js';
import { Distortion } from './distortion.js';
import { Director } from './director.js';
import { Entity } from './entity.js';
import { AudioManager } from './audio.js';
import { LightingManager } from './lighting.js';
import { Story } from './story.js';
import { Extras } from './extras.js';
import { Ward } from './ward.js';
import { Ambience } from './ambience.js';
import { mergeStatic, setMaterialTier } from './optimize.js';
import { SaveManager } from './save.js';
import { UI } from './ui.js';
import { ITEMS, FRAGMENTS } from './content.js';

class Game {
  constructor() {
    this.save = new SaveManager(this);
    this.settings = this.save.loadSettings();
    this.meta = this.save.loadMeta();
    this.renderer = new THREE.WebGLRenderer({ antialias: this.settings.quality !== 'potato' && this.settings.quality !== 'low', powerPreference: 'high-performance' });
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.shadowMap.autoUpdate = false;   // redrawn on a schedule in frame()
    this.canvas = this.renderer.domElement;
    document.body.prepend(this.canvas);
    this.audio = new AudioManager();
    this.inspector = new Inspector(this.renderer);
    this.ui = new UI(this, document.getElementById('ui'));
    this.grain = document.getElementById('grain');
    this.timers = [];
    this.playing = false; this.ended = false;
    this.layout = [0, 0, 0, 0, 0, 0, 0];
    this.bind();
    this.toMenu();
    let last = performance.now();
    this.renderer.setAnimationLoop((now) => {
      // optional frame cap keeps weak machines cool and steady
      const cap = this.settings.fpsCap;
      if (cap && now - last < 1000 / cap - 2) return;
      const dt = Math.min(0.1, Math.max(0, now - last) / 1000); last = now;
      this.watchSpeed(dt);
      this.frame(dt);
    });
  }

  // build a brand-new world
  build(layout, map = 'house') {
    this.map = map;
    this.ui.closeAll();
    this.ui.hiding(null); this.ui.warn('');
    this.disposeScene();
    for (const name of [...this.audio.loops.keys()]) if (!['wind', 'rain', 'fridge', 'furnace', 'lampbuzz'].includes(name)) this.audio.stopLoop(name);
    if (this.audio.ctx) {
      if (map === 'house') { this.audio.stopLoop('wardhum'); this.audio.stopLoop('wardair'); this.audio.startBed(); }
      else this.startWardAudio();
    }
    this.audio.ducked = 0.01;
    this.timers = []; this.ended = false;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x05070b);
    this.scene.fog = new THREE.FogExp2(0x07080b, 0.035);
    this.camera = new THREE.PerspectiveCamera(72, 1, 0.05, 80);
    this.scene.add(this.camera);
    this.layout = layout || Array.from({ length: 7 }, () => Math.floor(Math.random() * 2));
    this.lighting = new LightingManager(this.scene, this.camera);
    this.inventory = new Inventory(this);
    this.journal = new Journal(this);
    this.entity = new Entity(this);
    if (map === 'ward') {
      this.story = new Ward(this);
      this.extras = this.story.extras;
      this.env = new Environment(this, this.story);
      this.lighting.setMode('ward');
    } else {
      this.story = new Story(this);
      this.env = new Environment(this);
      this.env.placeFragments(this.layout);
      this.extras = new Extras(this);
    }
    this.player = new Player(this, this.camera);
    this.interaction = new Interaction(this);
    if (map === 'ward') {
      // the hospital has its own hunter instead of the house's anomaly systems
      this.distortion = { history: [], moved: [], restore() {} };
      this.director = { next: 0, time: 0, noteUse() {}, update() {}, onSighting() {}, reset() {}, serialize: () => ({}) };
    } else {
      this.distortion = new Distortion(this);
      this.director = new Director(this);
    }
    this.ambience = new Ambience(this);
    if (map === 'house') this.ambience.dressHouse();
    this.optimise();
    this.applySettings();
    this.resize();
  }
  // fold the static scenery into a handful of draw calls
  optimise() {
    const keep = new Set(Object.values(this.env.props).filter((p) => p?.isMesh));
    this.extras.rackBells?.forEach((m) => keep.add(m));
    for (const f of this.lighting.fixtures.values()) if (f.mesh) keep.add(f.mesh);
    this.merged = mergeStatic(this.scene, keep);
  }
  startWardAudio() {
    for (const n of ['wind', 'rain', 'fridge', 'furnace', 'lampbuzz']) this.audio.stopLoop(n);
    this.audio.loop('wardhum', null, { kind: 'hum', gain: 0.012 });
    this.audio.loop('wardair', null, { kind: 'rumble', gain: 0.22 });
  }
  // second map: unlocked by reaching any ending in the house
  get wardUnlocked() { return this.meta.plays > 0 || this.meta.endings.some((e) => e !== 'discharged' && e !== 'visiting'); }
  newWard() {
    this.build(undefined, 'ward');
    this.save.clearWard();
    this.startPlaying();
    this.startWardAudio();
    this.story.begin();
    this.save.autosave();
  }
  continueWard() {
    const s = this.save.loadWard();
    if (!s) return this.newWard();
    this.build(undefined, 'ward');
    this.startPlaying();
    this.startWardAudio();
    this.save.apply(s);
  }
  // offer potato mode when the machine is clearly struggling
  watchSpeed(dt) {
    if (!this.playing || this.ui.blocking || this.warnedSlow || this.settings.quality === 'potato') return;
    this.slowFrames = (this.slowFrames || 0) + 1; this.slowTime = (this.slowTime || 0) + dt;
    if (this.slowTime < 8) return;
    if (this.slowFrames / this.slowTime < 26) { this.warnedSlow = true; this.ui.toast('Running slowly? Press Esc and choose Potato PC mode.'); }
    this.slowFrames = this.slowTime = 0;
  }
  potato(on) {
    this.settings.quality = on ? 'potato' : 'high';
    this.settings.resolution = on ? 0.75 : 1;
    this.applySettings(); this.save.saveSettings();
  }
  disposeScene() {
    if (!this.scene) return;
    this.story.tvTarget?.dispose();
    this.env.mirrors.forEach((m) => m.dispose());
    setMaterialTier(this.scene, false);
    this.scene.traverse((o) => {
      o.geometry?.dispose();
      [].concat(o.material || []).forEach((m) => { m.map?.dispose(); m.dispose(); });
      o.shadow?.map?.dispose();
    });
  }

  toMenu() {
    this.playing = false;
    this.releaseLock();
    this.build();
    this.ui.mainMenu();
    this.menuTime = 0;
  }
  startPlaying() {
    this.audio.start(this.settings);
    this.playing = true;
    this.ui.closeAll();
    this.ui.showHud(true);
    this.requestLock();
  }
  newGame() {
    this.build();
    this.save.clearRun();
    this.startPlaying();
    for (const i of this.meta.fragments) {      // evidence you already found stays found
      this.env.setEnabled('frag' + i, false);
      this.inventory.add('fragments', true);
      this.journal.add('f' + i, 'discoveries', 'Paper scrap', FRAGMENTS[i], true);
    }
    this.story.begin();
    this.save.autosave();
  }
  restoreFrom(s) {
    this.build(s.layout);
    this.startPlaying();
    this.save.apply(s);
    if (this.meta.fragments.length) this.inventory.add('fragments', true);
  }
  continueGame() {
    if (this.map === 'ward' && this.playing) return this.continueWard();
    const s = this.save.loadRun(); if (s) this.restoreFrom(s);
  }
  loadChapter(n) { const s = this.meta.snapshots[n]; if (s) { this.restoreFrom(s); this.save.autosave(); } }

  after(seconds, fn) { this.timers.push({ t: seconds, fn }); }

  ending(id) {
    if (this.ended) return;
    this.ended = true; this.playing = false; this.timers = [];
    const list = this.map === 'ward' ? this.meta.ward : this.meta.endings;
    if (list.includes(id)) list.splice(list.indexOf(id), 1);
    list.push(id);
    if (this.map === 'ward') this.save.clearWard();
    else { this.meta.plays++; this.save.clearRun(); }
    this.save.saveMeta();
    this.releaseLock();
    this.audio.stopLoop('radio'); this.audio.stopLoop('hiss'); this.audio.stopLoop('tvstatic');
    this.audio.silence(6);
    this.ui.ending(id);
  }

  // ---- settings / window ----
  applySettings() {
    const s = this.settings;
    this.audio.apply(s);
    this.renderer.toneMappingExposure = 1.2 * s.brightness;
    const potato = s.quality === 'potato';
    this.lighting?.setShadows(s.quality);
    this.pixelRatio = (potato ? 0.66 : Math.min(window.devicePixelRatio, s.quality === 'high' ? 1.5 : 1)) * s.resolution;
    this.grain.style.display = s.motion && !potato ? 'block' : 'none';
    document.body.classList.toggle('potato', potato);
    if (this.scene) setMaterialTier(this.scene, potato);
    if (this.ambience) this.ambience.fancy.visible = s.quality === 'high' || s.quality === 'medium';
    this.renderer.shadowMap.needsUpdate = true;
    this.resize();
  }
  resize() {
    if (!this.camera) return;
    const w = window.innerWidth, h = window.innerHeight;
    this.renderer.setPixelRatio(this.pixelRatio || 1);
    this.renderer.setSize(w, h);
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
  }
  async toggleFullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else {
        await document.documentElement.requestFullscreen();
        // lets Ctrl+W crouch-walk without closing the tab (Chromium, fullscreen only)
        await navigator.keyboard?.lock?.(['ControlLeft', 'ControlRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);
      }
    } catch { this.ui.toast('Fullscreen is not available here.'); }
  }
  requestLock() {
    if (!this.playing) return;
    // raw input avoids the operating system's mouse acceleration where supported
    try {
      this.canvas.requestPointerLock({ unadjustedMovement: true })?.catch?.((e) => {
        // fall back only where raw input is unsupported, and only if the game still wants the mouse
        if (e?.name === 'NotSupportedError' && this.playing && !this.ui.blocking) this.canvas.requestPointerLock()?.catch?.(() => {});
      });
    } catch { try { this.canvas.requestPointerLock(); } catch { /* needs a click */ } }
  }
  releaseLock() { if (document.pointerLockElement) { this.expectUnlock = true; document.exitPointerLock(); } }

  bind() {
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('beforeunload', (e) => { if (this.playing) { e.preventDefault(); e.returnValue = ''; } });
    document.addEventListener('pointerlockchange', () => {
      if (document.pointerLockElement) {
        // lock requests resolve late: never keep the cursor captured under a menu
        if (!this.playing || this.ui.blocking) this.releaseLock();
        return;
      }
      if (this.expectUnlock) { this.expectUnlock = false; return; }
      if (this.playing && !this.ui.blocking) this.ui.pause();
    });
    this.canvas.addEventListener('click', () => { if (this.playing && !this.ui.blocking) this.requestLock(); });
    let drag = false;
    window.addEventListener('mousedown', (e) => (drag = e.target.tagName !== 'BUTTON'));
    window.addEventListener('mouseup', () => (drag = false));
    window.addEventListener('mousemove', (e) => {
      if (this.inspector.obj && drag) return this.inspector.rotate(e.movementX, e.movementY);
      if (!this.playing || this.ui.blocking) return;
      if (document.pointerLockElement || drag) this.player.look(e.movementX, e.movementY);
    });
    window.addEventListener('wheel', (e) => this.inspector.wheel(e.deltaY), { passive: true });
    window.addEventListener('keyup', (e) => this.player?.keys.delete(e.code));
    window.addEventListener('blur', () => this.player?.keys.clear());
    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' && e.target.type !== 'range' && e.code !== 'Escape') return;
      if (this.playing && (e.code === 'Tab' || e.code === 'Space' || (e.ctrlKey && e.code !== 'F5'))) e.preventDefault();
      if (e.repeat) return;
      const top = this.ui.stack.at(-1);
      if (top) {
        if (top.closable && (e.code === 'Escape' || e.code === 'KeyE' || (e.code === 'Tab' && top.wrap.classList.contains('notebook')))) { e.preventDefault(); this.ui.close(top); }
        return;
      }
      if (!this.playing) return;
      this.player.keys.add(e.code);
      if (e.code === 'KeyE') this.interaction.use();
      if (e.code === 'KeyF') { this.lighting.flashOn = !this.lighting.flashOn; this.audio.click(); }
      if (e.code === 'Tab' || e.code === 'KeyI') this.ui.notebook('inventory');
      if (e.code === 'KeyJ') this.ui.notebook('journal');
      if (e.code === 'Escape' || e.code === 'KeyP') this.ui.pause();
    });
  }

  // ---- loop ----
  update(dt) {
    for (const t of [...this.timers]) {
      if (!this.timers.includes(t)) continue;
      t.t -= dt;
      if (t.t <= 0) { this.timers.splice(this.timers.indexOf(t), 1); t.fn(); }
    }
    this.player.update(dt);
    this.env.update(dt);
    this.extras.update(dt);
    if (this.ended) return;
    this.story.update(dt);
    if (this.ended) return;
    this.director.update(dt);
    this.entity.update(dt);
    this.camera.updateMatrixWorld();
    this.audio.update(this.camera, dt);
    if ((this.tick = (this.tick || 0) + 1) % 2 === 0) this.interaction.update(this.camera);
    // breath meter
    const ex = this.extras, holding = ex.hidden && this.player.keys.has('Space') && ex.breath > 0;
    if (holding) ex.breath = Math.max(0, ex.breath - dt / 8);
    this.ui.breath(ex.hidden ? ex.breath : null);
    this.saveClock = (this.saveClock || 0) + dt;
    if (this.saveClock > 45 && (this.map === 'ward' || !this.entity.active) && !this.story.flags.scripted && !this.extras.visit) { this.saveClock = 0; this.save.autosave(); }
  }

  frame(dt) {
    if (this.playing) {
      if (!this.ui.blocking) this.update(dt);
      else this.player.keys.clear();
      this.ui.lockEl.style.display = !document.pointerLockElement && !this.ui.blocking ? 'block' : 'none';
    } else if (!this.ended) {
      // menu backdrop: slow drift down the hallway
      this.menuTime = (this.menuTime || 0) + dt;
      this.camera.position.set(Math.sin(this.menuTime * 0.13) * 0.3, 1.6, 4.6);
      this.camera.rotation.set(-0.04, Math.sin(this.menuTime * 0.09) * 0.13, 0, 'YXZ');
    }
    this.lighting.update(dt, this.camera.position);
    // eyes adapt: dim places open up, bright places are held back
    this.renderer.toneMappingExposure = this.lighting.exposure * this.settings.brightness;
    const q = this.settings.quality, potato = q === 'potato';
    for (const m of this.env.mirrors) m.visible = !potato && m.position.distanceTo(this.camera.position) < (q === 'low' ? 3.5 : 6.5);
    if (this.playing && !potato) this.story.renderTV();
    this.ambience.update(dt, this.camera.position);
    // shadows move slowly here: redraw them a few times a second, not every frame
    this.shadowTick = (this.shadowTick || 0) + 1;
    if (this.shadowTick % (q === 'high' ? 3 : 6) === 0 || this.shadowTick < 4) this.renderer.shadowMap.needsUpdate = true;
    this.renderer.render(this.scene, this.camera);
    this.inspector.render(window.innerWidth / window.innerHeight);
    // subtle visual distortion while it is in view
    const warped = this.settings.motion && !potato && this.playing && this.entity.active && this.entity.seenFor > 0;
    if (warped !== this.warped) { this.warped = warped; this.canvas.style.filter = warped ? 'saturate(0.35) contrast(1.25) blur(0.6px)' : ''; }
  }
}

window.__game = new Game();
window.__ITEMS = ITEMS;
