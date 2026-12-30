// Plays the second map: reachability, full progression, both endings, hunter and hiding.
const open = require('./shot');
const out = process.argv[2];
(async () => {
  const { browser, page, errors } = await open();
  let bad = 0;
  const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
  ok(await page.getByRole('button', { name: /locked/ }).isDisabled(), 'map 2 locked on a fresh save');
  await page.evaluate(() => { __game.meta.plays = 1; __game.meta.endings = ['bells']; __game.save.saveMeta(); __game.ui.closeAll(); __game.ui.mainMenu(); });
  await page.getByRole('button', { name: "Map 2: St. Brigid's" }).click();
  await page.waitForTimeout(1500);
  ok(await page.evaluate(() => __game.map === 'ward' && __game.playing), 'map 2 starts from the menu');
  await page.evaluate(() => {
    const g = __game; g.renderer.setAnimationLoop(null); g.story.extras.enabled = false;
    window.T = {
      step(sec) { for (let i = 0; i < sec * 20; i++) g.update(0.05); },
      shut() { g.ui.closeAll(); },
      // stand next to the object and look straight at it
      reach(id) {
        const it = g.env.interactables.get(id);
        it.mesh.updateWorldMatrix(true, true);
        const e = it.mesh.matrixWorld.elements, tx = e[12], tz = e[14];
        const box = it.mesh.geometry ? (it.mesh.geometry.computeBoundingBox(), it.mesh.geometry.boundingBox) : null;
        const ty = e[13] + (box ? (box.max.y + box.min.y) / 2 : 0);
        for (let r = 0.5; r <= 2.0; r += 0.25) for (let a = 0; a < 32; a++) {
          const x = tx + Math.cos(a / 32 * 6.283) * r, z = tz + Math.sin(a / 32 * 6.283) * r;
          if (g.env.colliders.some((c) => c.y0 < 1.6 && x > c.x0 - 0.3 && x < c.x1 + 0.3 && z > c.z0 - 0.3 && z < c.z1 + 0.3)) continue;
          g.camera.position.set(x, 1.6, z); g.camera.lookAt(tx, ty, tz); g.camera.updateMatrixWorld();
          g.scene.updateMatrixWorld();
          if (g.interaction.find(g.camera) === it) return true;
        }
        return false;
      },
      use(id) { g.story.use(id); },
    };
  });
  const ev = (f, a) => page.evaluate(f, a);
  const unreachable = await ev(() => [...__game.env.interactables.values()].filter((i) => i.enabled && !T.reach(i.id)).map((i) => i.id));
  ok(!unreachable.length, 'every object can be reached and targeted ' + unreachable.join(' '));
  const cut = await ev(() => {
    const g = __game, w = g.story, seen = new Set(['3,2']), q = [[3, 2]];
    while (q.length) { const [i, j] = q.shift(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + b]; if (!seen.has(k + '') && w.passable(...k)) { seen.add(k + ''); q.push(k); } } }
    let n = 0; for (let j = 0; j < 24; j++) for (let i = 0; i < 28; i++) if (w.passable(i, j) && !seen.has(i + ',' + j)) n++;
    return n;
  });
  ok(cut === 0, 'whole floor is connected, cut off cells: ' + cut);

  // progression
  const r = await ev(() => {
    const g = __game, S = g.story, res = [];
    const t = (c, m) => res.push([!!c, m]);
    T.use('door_records'); t(g.env.doors.get('door_records').locked, 'records locked without card');
    T.use('drawers'); t(!S.flags.wristband, 'drawers dead without power'); T.shut();
    T.use('keycard'); t(g.inventory.has('keycard'), 'keycard taken');
    T.use('door_records'); t(g.env.doors.get('door_records').open, 'card opens records');
    for (const f of ['fuse1', 'fuse2', 'fuse3']) T.use(f);
    T.use('fusepanel'); t(S.flags.power, 'fuses restore power');
    T.use('chart'); t(S.flags.drawer >= 1, 'file names a drawer'); T.shut();
    T.use('drawers');
    [...document.querySelectorAll('button')].find((b) => b.textContent === 'Drawer ' + S.flags.drawer).click();
    t(S.flags.wristband, 'right drawer gives wristband'); T.shut();
    T.use('frontdoors'); t(!g.ended, 'doors shut before the bell');
    g.save.autosave();
    return res;
  });
  r.forEach(([c, m]) => ok(c, m));
  ok(await ev(() => { const g = __game; g.continueWard(); g.renderer.setAnimationLoop(null); g.story.extras.enabled = false; return g.story.flags.wristband && g.story.flags.power && !g.env.interactables.get('keycard').enabled && g.inventory.has('wristband'); }), 'save and continue keeps progress');

  // hunter: spawns, patrols, sees, chases, catches
  const h = await ev(async () => {
    const g = __game, S = g.story, res = [], t = (c, m) => res.push([!!c, m]);
    S.extras.enabled = true; S.spawnAt = 0.1; g.player.teleport(107, 5.5, 0); T.step(0.5);
    t(S.hunter && g.entity.active, 'hunter appears');
    const b = g.entity.body.position, a = b.clone();
    T.step(6); t(b.distanceTo(a) > 3, 'hunter walks, ' + b.distanceTo(a).toFixed(1) + ' m');
    // long soak: stays inside the walkable grid
    let outside = 0; for (let i = 0; i < 2400; i++) { g.update(0.05); if (!S.hunter) break; const ci = Math.floor((b.x - 100) / 2), cj = Math.floor(b.z / 2); if (S.grid[cj]?.[ci] === '#') outside++; }
    t(outside === 0, 'never walks through walls (' + outside + ')');
    // put it in front of the player in a corridor (let any catch from the soak finish first)
    S.spawnAt = 1e9; T.step(2); await new Promise((r) => setTimeout(r, 2500)); T.step(2); T.shut();
    S.spawnAt = 1e9; if (!S.hunter) { S.spawn(); }
    g.player.teleport(113, 13, Math.PI / 2); b.set(125, 0, 13); g.entity.body.rotation.y = -Math.PI / 2;
    S.hunter.state = 'patrol'; S.hunter.path = null; S.hunter.goal = [8, 6];
    let chased = false; for (let i = 0; i < 400 && S.hunter; i++) { g.update(0.05); chased ||= S.hunter?.state === 'chase'; }
    t(chased, 'spots the player and chases');
    t(!S.hunter, 'catches a player who stands still');
    return res;
  });
  h.forEach(([c, m]) => ok(c, m));
  await page.waitForTimeout(100);
  const back = await ev(() => { const g = __game; g.story.extras.enabled = false; for (let i = 0; i < 80; i++) g.update(0.05); return new Promise((res) => setTimeout(() => { for (let i = 0; i < 20; i++) g.update(0.05); res([g.player.pos.x, g.player.pos.z]); }, 2500)); });
  ok(Math.abs(back[0] - 107) < 1.5 && back[1] < 8, 'caught player wakes in Ward 6 ' + back.map((v) => v.toFixed(1)));

  const hide = await ev(() => {
    const g = __game, S = g.story, res = [], t = (c, m) => res.push([!!c, m]);
    T.shut(); S.hunter = null; g.entity.vanish(); S.extras.enabled = true; S.spawnAt = 1e9;
    for (const breathe of [true, false]) {
      S.spawn(); const b = g.entity.body.position;
      S.hide(0); S.extras.hidden.seenEntering = true; const h = S.hunter;
      h.state = 'check'; h.goal = [1, 6]; h.path = null; b.set(107, 0, 13);
      if (breathe) g.player.keys.add('Space'); else g.player.keys.delete('Space');
      S.extras.breath = 1;
      for (let i = 0; i < 260 && S.hunter && (!breathe || S.hunter.state === 'check'); i++) g.update(0.05);
      if (breathe) { t(S.hunter && S.extras.hidden, 'holding breath in a cabinet survives a search'); S.unhide(); S.hunter = null; g.entity.vanish(); }
      else t(!S.hunter, 'breathing in a searched cabinet gets you caught');
      g.player.keys.delete('Space');
    }
    return res;
  });
  hide.forEach(([c, m]) => ok(c, m));
  await page.waitForTimeout(2500);

  for (const [id, prep] of [['discharged', 'frontdoors'], ['visiting', 'visitbed']]) {
    const got = await ev(([id, use]) => {
      const g = __game;
      if (id === 'visiting') { g.ui.closeAll(); g.continueWard(); g.renderer.setAnimationLoop(null); }
      g.story.extras.enabled = false; T.shut();
      if (!g.story.flags.bell) g.story.use('altarbell');
      g.story.use(use);
      const b = [...document.querySelectorAll('button')].find((b) => b.textContent === 'Do it'); const info = [!!b, !!g.story.flags.bell, !!g.story.flags.wristband, g.map, g.playing]; b?.click();
      for (let i = 0; i < 200; i++) g.update(0.05);
      return new Promise((res) => setTimeout(() => res({ e: g.meta.ward, house: g.meta.endings.length, ended: g.ended, info }), 5000));
    }, [id, prep]);
    ok(got.e.includes(id) && got.house === 1, `ending: ${id} ${JSON.stringify(got)}`);
    if (id === 'discharged') await ev(() => { __game.ui.closeAll(); __game.save.clearWard(); __game.newWard(); __game.renderer.setAnimationLoop(null); Object.assign(__game.story.flags, { wristband: true, power: true }); __game.save.autosave(); });
  }
  // back to the house afterwards
  ok(await ev(() => { const g = __game; g.ui.closeAll(); g.newGame(); g.renderer.setAnimationLoop(null); for (let i = 0; i < 100; i++) g.update(0.05); g.frame(0.016); return g.map === 'house' && g.story.chapter === 1; }), 'house still starts after the hospital');
  // screenshots
  if (out) {
    await ev(() => { const g = __game; g.ui.closeAll(); g.newWard(); g.renderer.setAnimationLoop(null); g.story.extras.enabled = false; });
    await page.waitForTimeout(6000);
    for (const [n, x, z, yaw, p] of [['ward6', 107, 8.6, 0, -0.15], ['corridor', 103, 13, -Math.PI / 2, 0], ['chapel', 109, 37, Math.PI, -0.05], ['monster', 111, 13, -Math.PI / 2, 0.08]]) {
      await ev(([n, x, z, yaw, p]) => {
        const g = __game; g.ui.closeAll(); g.ui.card.classList.remove('on', 'show');
        g.player.teleport(x, z, yaw); g.player.pitch = g.player.smoothPitch = p;
        if (n === 'monster') { g.lighting.flashOn = true; g.entity.appear(g.player.pos.clone().set(113.3, 0, 13), { life: 1e9, hold: 1e9, silent: true }); g.entity.active.free = true; g.entity.body.rotation.y = -Math.PI / 2; }
        for (let i = 0; i < 30; i++) g.update(0.05); g.frame(0.016);
      }, [n, x, z, yaw, p]);
      await page.screenshot({ path: `${out}/${n}.png` });
    }
  }
  const e = errors.filter((x) => !/GL Driver/.test(x));
  ok(!e.length, 'console clean ' + e.slice(0, 4).join('\n'));
  console.log(bad ? `${bad} FAILED` : 'all passed');
  await browser.close();
})();
