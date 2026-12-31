const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('melaju', {
  init(kit) {
    const k = 0.5, gy = 820, Xm = 900, Y0 = gy - 253 * k;
    const r = kit.rng(41);
    let back = '', front = '', ripples = '';
    for (let i = 0; i < 30; i++) {
      back += '<g class="melaju-b">' + W.tuft(0, 0, 52, 2, 'color-mix(in srgb, var(--main) 65%, var(--ground))') + '</g>';
      front += '<g class="melaju-f">' + W.tuft(0, 0, 66, 3, 'color-mix(in srgb, var(--main) 85%, var(--second))') + '</g>';
    }
    for (let i = 0; i < 4; i++) ripples += '<ellipse class="melaju-rip" rx="40" ry="6" style="fill:none;stroke:var(--ground);stroke-width:3"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div><div class="glow" style="left:-160px;top:-240px;width:1000px;height:820px"></div>' +
      '<svg class="art melaju-far" viewBox="0 0 1920 1080"><g class="melaju-hills">' + W.hills(kit, 17, 520) + '<g transform="translate(1920 0)">' + W.hills(kit, 17, 520) + '</g></g></svg>' +
      '<svg class="art melaju-mid" viewBox="0 0 1920 1080"><rect x="0" y="520" width="1920" height="560" style="fill:var(--water)"/><g class="melaju-glints">' + Array.from({ length: 30 }, () => { const y = 530 + Math.pow(r(), 1.4) * 270; return '<rect x="' + (r() * 3840).toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + (30 + r() * 120).toFixed(0) + '" height="3" rx="2" style="fill:var(--ground);opacity:.7"/>'; }).join('') + '</g>' +
        '<g class="melaju-back">' + back + '</g><rect x="0" y="' + gy + '" width="1920" height="' + (1080 - gy) + '" style="fill:var(--mud)"/>' +
        '<g class="melaju-ripples">' + ripples + '</g>' +
        '<g transform="translate(' + Xm + ' ' + Y0 + ') scale(' + k + ' ' + (-k) + ')">' + W.machine('melaju-m', 'fill') + '</g>' +
        '<g class="melaju-front">' + front + '</g>' +
        '<rect x="0" y="' + (gy - 14) + '" width="1920" height="22" style="fill:color-mix(in srgb, var(--water) 70%, transparent)"/><path d="M0 ' + gy + ' H1920" style="stroke:var(--ground);stroke-width:3;opacity:.6"/></svg>' +
      '<div class="edge"></div>' +
      '<div class="words calm" style="left:70px;top:50px;max-width:1000px"><h2 class="line melaju-line" style="font-size:84px">Didorong pelan, menanam sendiri</h2><p class="sub melaju-sub">Dua baris sekaligus, jarak tanam tetap</p></div>' +
      '<div class="tag melaju-tag" style="left:70px;bottom:60px"><b class="num melaju-n">0</b>rumpun per baris</div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.rig = W.machineRig(kit.stage, 'melaju-m');
    const f = W.fb, dB = ((f.thBottom - f.thTop) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    Object.assign(this, { k, gy, Xm, dB, pb: f.solve(f.thBottom).P[0], hills: q('.melaju-hills'), glints: q('.melaju-glints'), b: [...kit.stage.querySelectorAll('.melaju-b')], f: [...kit.stage.querySelectorAll('.melaju-f')], rips: [...kit.stage.querySelectorAll('.melaju-rip')], line: q('.melaju-line'), sub: q('.melaju-sub'), tag: q('.melaju-tag'), n: q('.melaju-n') });
  },
  render(t) {
    const f = W.fb, k = this.k, v = 220, d0 = 260, d = d0 + v * t, th = f.thTop + 2 * Math.PI * d / f.S;
    this.rig.pose(th);
    this.rig.wheel(-(d / 250) * 180 / Math.PI);
    this.hills.setAttribute('transform', 'translate(' + (-((d * k * 0.08) % 1920)).toFixed(1) + ' 0)');
    this.glints.setAttribute('transform', 'translate(' + (-((d * k * 0.5) % 1920)).toFixed(1) + ' 0)');
    const X = xw => this.Xm + (xw - d) * k;
    let n = 0;
    for (let i = 0; i < this.f.length; i++) {
      const dn = (this.dB / (2 * Math.PI) + i) * f.S, xw = dn + this.pb, on = dn <= d;
      if (on) n++;
      const grow = on ? eo(Math.min(1, (d - dn) / 80)) : 0, sw = 3 * Math.sin(t * 1.6 + i);
      this.f[i].setAttribute('transform', 'translate(' + X(xw).toFixed(1) + ' ' + (this.gy + 4) + ') rotate(' + sw.toFixed(1) + ') scale(' + Math.max(0.001, grow).toFixed(3) + ')');
      this.f[i].style.opacity = on ? 1 : 0;
      this.b[i].setAttribute('transform', 'translate(' + (X(xw) + 10).toFixed(1) + ' ' + (this.gy - 10) + ') rotate(' + (sw * 0.8).toFixed(1) + ') scale(' + Math.max(0.001, grow).toFixed(3) + ')');
      this.b[i].style.opacity = on ? 0.9 : 0;
    }
    this.n.textContent = String(n);
    this.rips.forEach((e, i) => { const q = ((t * 0.6 + i / 4) % 1); e.setAttribute('cx', (X(d + 330) - q * 260).toFixed(1)); e.setAttribute('cy', (this.gy - 4).toFixed(1)); e.setAttribute('rx', (30 + q * 90).toFixed(1)); e.style.opacity = (1 - q) * 0.7; });
    TextFx.fadeFromRight(this.line, t, 0.3, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 1.6, 2.2));
    const tp = eo(seg(t, 2.6, 3.2)); this.tag.style.opacity = tp;
  },
});