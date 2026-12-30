const open = require('./shot');
(async () => {
  const { browser, page, errors } = await open();
  await page.getByRole('button', { name: 'New Game' }).click(); await page.waitForTimeout(1000);
  for (const q of (process.argv[2] || 'high,low').split(',')) {
    const r = await page.evaluate(async (q) => {
      const g = __game; g.settings.quality = q; g.applySettings(); g.extras.enabled = false; g.director.next = 1e9;
      g.renderer.setAnimationLoop(null);
      const out = {};
      for (const [n, p] of Object.entries({ hall: [0, 4.5, 0], kitchen: [1.9, -0.6, -2.5], living: [-1.8, 4.2, 0.8] })) {
        g.player.teleport(...p); g.update(0.05);
        g.renderer.info.autoReset = false;
        let calls = 0, tris = 0; const t = performance.now();
        for (let i = 0; i < 12; i++) { g.renderer.info.reset(); g.frame(0.016); calls += g.renderer.info.render.calls; tris += g.renderer.info.render.triangles; }
        g.renderer.getContext().finish();
        out[n] = `${Math.round(calls / 12)} draw calls, ${Math.round(tris / 12000)}k tris, ${Math.round((performance.now() - t) / 12)} ms/frame`;
      }
      return out;
    }, q);
    console.log(q, JSON.stringify(r, null, 1));
  }
  console.log(errors.filter((e) => !/GL Driver/.test(e)).slice(0, 5).join('\n') || 'clean');
  await browser.close();
})();
