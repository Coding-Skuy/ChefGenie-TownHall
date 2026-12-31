const { seg, eo, ei, eob, eio, lerp, TextFx } = kit;
kit.scene('rakit', {
  init(kit) {
    const k = 0.62, X0 = 860, Y0 = 690, S = (y, z) => [X0 + y * k, Y0 - z * k], gy = S(0, -253)[1];
    const tag = (cls, l, txt, x, y) => '<div class="tag ' + cls + '" style="left:' + x + 'px;top:' + y + 'px"><b>' + l + '</b>' + txt + '</div>';
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div>' +
      '<svg class="art rakit-far" viewBox="0 0 1920 1080">' + W.hills(kit, 5, 600) + W.paddy(kit, 5, 600, true) + '</svg>' +
      '<svg class="art rakit-mid" viewBox="0 0 1920 1080"><path class="rakit-bank" d="M-20 ' + (gy - 6) + ' Q960 ' + (gy - 22) + ' 1940 ' + (gy - 4) + ' V1100 H-20 Z" style="fill:var(--soil)"/><path d="M-20 ' + (gy + 40) + ' Q960 ' + (gy + 26) + ' 1940 ' + (gy + 44) + '" style="fill:none;stroke:var(--mud);stroke-width:3;opacity:.5"/>' +
        '<ellipse class="rakit-shadow" cx="' + S(150, 0)[0] + '" cy="' + (gy + 6) + '" rx="560" ry="18" style="fill:var(--shade)"/>' +
        '<g transform="translate(' + X0 + ' ' + Y0 + ') scale(' + k + ' ' + (-k) + ')">' + W.machine('rakit-m', 'fill') + '</g></svg>' +
      tag('rakit-te', 'E', 'Rangka, transmisi, gagang', 170, 330) + tag('rakit-td', 'D', 'Tray bibit miring 65°', 900, 300) + tag('rakit-tb', 'B', 'Roda bersirip Ø500', 1440, 380) +
      tag('rakit-tc', 'C', 'Unit penanam four-bar', 470, 900) + tag('rakit-ta', 'A', 'Pelampung + rangka bawah', 1180, 900) +
      '<div class="edge"></div>' +
      '<div class="words calm" style="left:90px;top:60px;max-width:1000px"><h2 class="line rakit-line" style="font-size:92px">Lima modul, satu mesin</h2><p class="sub rakit-sub">Disambung pin dan klip, tanpa kunci pas</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.rig = W.machineRig(kit.stage, 'rakit-m');
    this.order = [
      { m: 'a', from: [-2300, 0], at: 0.8, tag: q('.rakit-ta') },
      { m: 'e', from: [0, 1100], at: 3.2, tag: q('.rakit-te') },
      { m: 'b', from: [1700, 0], at: 5.6, tag: q('.rakit-tb'), roll: true },
      { m: 'c', from: [-1500, -420], at: 8.0, tag: q('.rakit-tc') },
      { m: 'd', from: [200, 1200], at: 10.4, tag: q('.rakit-td') },
    ];
    Object.assign(this, { far: q('.rakit-far'), mid: q('.rakit-mid'), line: q('.rakit-line'), sub: q('.rakit-sub'), shadow: q('.rakit-shadow') });
  },
  render(t) {
    const cam = eio(seg(t, 0, 16));
    this.far.style.transform = 'scale(' + lerp(1.0, 1.02, cam) + ')';
    this.mid.style.transform = 'scale(' + lerp(1.0, 1.05, cam) + ')';
    const off = {}; let wheelDeg = 0, landed = 0;
    for (const o of this.order) {
      const p = seg(t, o.at, o.at + 1.5), e = p <= 0 ? 0 : eob(p, 1.5);
      off[o.m] = [o.from[0] * (1 - e), o.from[1] * (1 - e)];
      if (o.roll) wheelDeg = (o.from[0] * (1 - e)) / 250 * 180 / Math.PI;
      const tp = eo(seg(t, o.at + 1.1, o.at + 1.6));
      o.tag.style.opacity = tp; o.tag.style.marginTop = lerp(16, 0, tp) + 'px';
      if (t > o.at + 1.2) landed++;
    }
    this.rig.explode(off);
    const spin = Math.max(0, t - 12.6) * 1.8;
    this.rig.wheel(wheelDeg - spin * (150 / (2 * Math.PI)) / 250 * 180 / Math.PI);
    this.rig.pose(W.fb.thTop + spin);
    this.shadow.style.opacity = 0.2 + 0.16 * landed;
    TextFx.fadeFromRight(this.line, t, 0.2, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 12.4, 13.0));
  },
});