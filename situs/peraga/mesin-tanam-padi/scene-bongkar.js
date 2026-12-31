const { seg, eo, ei, eio, lerp, TextFx } = kit;
kit.scene('bongkar', {
  init(kit) {
    const k = 0.62, X0 = 860, Y0 = 690, gy = Y0 + 253 * k;
    const r = kit.rng(61); let rows = '';
    for (let x = 10; x < 1940; x += 34) rows += W.tuft(x + r() * 6, 600 + 40, 22 + r() * 6, 1, 'color-mix(in srgb, var(--main) 70%, var(--ground))') + W.tuft(x + 17 + r() * 6, 600 + 90, 30 + r() * 6, 1, 'color-mix(in srgb, var(--main) 75%, var(--ground))');
    const chip = (l, i) => '<div class="bongkar-chip" style="position:absolute;left:0;top:0;width:70px;height:70px;margin:-35px 0 0 -35px;border-radius:50%;border:3px solid var(--second);background:var(--ground);color:var(--accent);font-family:var(--display, var(--sans, system-ui, sans-serif));font-weight:700;font-size:44px;line-height:64px;text-align:center">' + l + '</div>';
    kit.stage.append(kit.h('<div class="ground" style="--sky:color-mix(in srgb, var(--ground) 78%, var(--accent));--water:color-mix(in srgb, var(--main) 12%, color-mix(in srgb, var(--ground) 85%, var(--accent)))"><div class="air"></div><div class="glow" style="right:-260px;top:-200px;width:1100px;height:900px"></div>' +
      '<svg class="art bongkar-far" viewBox="0 0 1920 1080">' + W.hills(kit, 5, 600) + W.paddy(kit, 5, 600, true) + '<g class="bongkar-rows">' + rows + '</g></svg>' +
      '<svg class="art bongkar-mid" viewBox="0 0 1920 1080"><path d="M-20 ' + (gy - 6) + ' Q960 ' + (gy - 22) + ' 1940 ' + (gy - 4) + ' V1100 H-20 Z" style="fill:var(--soil)"/>' +
        '<ellipse class="bongkar-shadow" cx="953" cy="' + (gy + 6) + '" rx="560" ry="18" style="fill:var(--shade)"/>' +
        '<g transform="translate(' + X0 + ' ' + Y0 + ') scale(' + k + ' ' + (-k) + ')">' + W.machine('bongkar-m', 'fill') + '</g></svg>' +
      '<div class="bongkar-chips">' + ['A', 'B', 'C', 'D', 'E'].map(chip).join('') + '</div>' +
      '<div class="edge"></div>' +
      '<div class="words calm" style="left:80px;top:60px;max-width:1000px"><h2 class="line bongkar-line" style="font-size:88px">Selesai, bongkar, bawa pulang</h2><p class="sub bongkar-sub">Target kurang dari 15 menit, satu orang per modul</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.rig = W.machineRig(kit.stage, 'bongkar-m');
    this.parts = [
      { m: 'a', to: [0, -40], c: [740, -230] },
      { m: 'b', to: [1150, 60], c: [760, -3], roll: true },
      { m: 'c', to: [-980, -60], c: [80, -100] },
      { m: 'd', to: [380, 760], c: [210, 150] },
      { m: 'e', to: [-640, 560], c: [-460, 400] },
    ];
    Object.assign(this, { k, X0, Y0, chips: [...kit.stage.querySelectorAll('.bongkar-chip')], line: q('.bongkar-line'), sub: q('.bongkar-sub'), far: q('.bongkar-far'), mid: q('.bongkar-mid'), shadow: q('.bongkar-shadow') });
  },
  render(t) {
    const cam = eio(seg(t, 0, 8));
    this.far.style.transform = 'scale(' + lerp(1.03, 1.0, cam) + ')';
    this.mid.style.transform = 'scale(' + lerp(1.05, 1.0, cam) + ')';
    const off = {}; let wd = 0;
    this.parts.forEach((p, i) => {
      const a = 1.4 + i * 0.45, s = seg(t, a, a + 1.6), pre = Math.sin(Math.PI * seg(t, a - 0.3, a + 0.2)) * 0.04, e = eio(s) - pre;
      off[p.m] = [p.to[0] * e, p.to[1] * e];
      if (p.roll) wd = -(p.to[0] * e) / 250 * 180 / Math.PI;
      const cx = this.X0 + (p.c[0] + off[p.m][0]) * this.k, cy = this.Y0 - (p.c[1] + off[p.m][1]) * this.k, cp = eo(seg(t, a + 1.4, a + 1.9));
      const ch = this.chips[['a', 'b', 'c', 'd', 'e'].indexOf(p.m)];
      ch.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px) scale(' + lerp(0.6, 1, cp).toFixed(3) + ')';
      ch.style.opacity = cp;
    });
    this.rig.explode(off);
    this.rig.wheel(wd);
    this.rig.pose(W.fb.thTop);
    this.shadow.style.opacity = 1 - eo(seg(t, 1.6, 3.0)) * 0.6;
    TextFx.fadeFromRight(this.line, t, 0.2, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 4.6, 5.2));
  },
});