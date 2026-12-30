// Screenshots of each area, with measured brightness, plus the new scares.
const open = require('./shot');
(async () => {
  const { browser, page, errors } = await open();
  const S = process.argv[2];
  await page.getByRole('button', { name: 'New Game' }).click(); await page.waitForTimeout(800);
  await page.evaluate(() => { __game.extras.enabled = false; });
  const shots = {
    bed: [-2.2, -4.2, 0.85, -0.25], hall: [0, 4.5, 0, -0.05], kitchen: [1.9, -0.6, -2.55, -0.2], living: [-1.8, 4.2, 0.8, -0.15],
    bath: [1.8, -6.2, -1.2, -0.15], base: [0, -12.6, 0, -0.1], yard: [1, 7, -2.3, 0], garage: [7, 0, -2.0, -0.2],
    attic: [57, 1.5, -1.57, -0.1], shed: [6.9, 10.8, -1.57, -0.2], storage: [1.7, -2.2, -0.9, -0.2],
  };
  for (const [n, [x, z, yaw, pitch]] of Object.entries(shots)) {
    await page.evaluate(([x, z, yaw, pitch]) => { const g = __game; g.director.next = 1e9; g.player.teleport(x, z, yaw); g.player.pitch = g.player.smoothPitch = pitch; }, [x, z, yaw, pitch]);
    await page.waitForTimeout(2200);
    await page.screenshot({ path: `${S}/v_${n}.png` });
  }
  const scare = async (n, fn, ms = 1500) => { await page.evaluate(fn); await page.waitForTimeout(ms); await page.screenshot({ path: `${S}/v_${n}.png` }); };
  await scare('window', () => { const g = __game; g.story.chapter = 3; g.player.teleport(3.2, 3.2, Math.PI); g.player.pitch = g.player.smoothPitch = 0; const w = g.extras.windows.find((w) => w.id === 'win_kit'); g.extras.showAtWindow(w); w.life = 999; w.seen = -999; });
  await scare('under_bed', () => { const g = __game; g.extras.use('hide_bed'); g.entity.appear(g.camera.position.clone().set(-3.2, 0, -6.6), { life: 99, hold: 99, silent: true }); g.entity.active.scripted = true; });
  await scare('closet', () => { const g = __game; g.extras.unhide(); g.entity.body.position.set(-4.3, 0, -4.4); g.extras.use('hide_closet'); });
  console.log(errors.filter((e) => !/GL Driver/.test(e)).join('\n') || 'CONSOLE clean');
  await browser.close();
})();
