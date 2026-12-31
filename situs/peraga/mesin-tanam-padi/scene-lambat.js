const { seg, eo, eob, eio, lerp, TextFx } = kit;
kit.scene('lambat', {
  init(kit) {
    const hz = 380, f = 900, P = (X, Z) => [960 + X * f / Z, hz + 1440 / Z];
    let lines = '';
    for (let X = -7; X <= 7; X += 0.5) { const a = P(X, 2.6), b = P(X, 60); lines += '<path d="M' + a[0].toFixed(0) + ' ' + a[1].toFixed(0) + ' L' + b[0].toFixed(0) + ' ' + b[1].toFixed(0) + '"/>'; }
    this.spots = []; let tufts = '', rings = '';
    const order = [];
    for (let j = 0; j < 6; j++) for (let i = 0; i < 4; i++) order.push([-3.25 + i * 0.5 + (j % 2 ? 0 : 0), 3.2 + j * 0.42]);
    order.slice(0, 20).forEach(([X, Z], k) => {
      const p = P(X, Z), s = 900 * 0.32 / Z;
      tufts += '<g class="lambat-t" transform="translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')">' + W.tuft(0, 0, s, 2, 'color-mix(in srgb, var(--main) 80%, var(--second))') + '</g>';
      rings += '<ellipse class="lambat-r" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" rx="10" ry="3" style="fill:none;stroke:var(--ground);stroke-width:2.5"/>';
      this.spots.push({ at: 1.0 + k * 0.38 + (k % 3) * 0.06, s });
    });
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div>' +
      '<svg class="art lambat-far" viewBox="0 0 1920 1080">' + W.hills(kit, 9, hz) + '</svg>' +
      '<svg class="art lambat-mid" viewBox="0 0 1920 1080">' + W.paddy(kit, 9, hz, false) + '<g class="lambat-lines" style="stroke:color-mix(in srgb, var(--second) 22%, transparent);stroke-width:1.5">' + lines + '</g><g class="lambat-rings">' + rings + '</g><g class="lambat-tufts">' + tufts + '</g></svg>' +
      '<div class="edge"></div>' +
      '<div class="words calm" style="right:110px;top:110px;max-width:860px"><h2 class="line lambat-line" style="font-size:96px">Satu rumpun demi satu rumpun</h2><p class="sub lambat-sub">Tenaga dan kecepatan manusia jadi batasnya</p><p class="sub lambat-count" style="color:var(--accent);font-weight:600"><span class="num lambat-n">0</span> rumpun ditanam</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.t = [...kit.stage.querySelectorAll('.lambat-t')];
    this.r = [...kit.stage.querySelectorAll('.lambat-r')];
    Object.assign(this, { far: q('.lambat-far'), mid: q('.lambat-mid'), line: q('.lambat-line'), sub: q('.lambat-sub'), cnt: q('.lambat-count'), n: q('.lambat-n'), base: [...kit.stage.querySelectorAll('.lambat-t')].map(e => e.getAttribute('transform')) });
  },
  render(t) {
    const drift = eio(seg(t, 0, 9));
    this.far.style.transform = 'scale(' + lerp(1.02, 1.035, drift) + ')';
    this.mid.style.transform = 'translateY(' + lerp(0, -18, drift) + 'px) scale(' + lerp(1.04, 1.09, drift) + ')';
    let n = 0;
    this.spots.forEach((s, k) => {
      const p = seg(t, s.at, s.at + 0.45), sc = p > 0 ? eob(p, 1.7) : 0;
      if (t >= s.at) n++;
      this.t[k].setAttribute('transform', this.base[k] + ' scale(' + Math.max(0.001, sc).toFixed(3) + ')');
      const rp = seg(t, s.at, s.at + 1.3);
      this.r[k].setAttribute('rx', (8 + rp * s.s * 1.6).toFixed(1));
      this.r[k].setAttribute('ry', (2 + rp * s.s * 0.35).toFixed(1));
      this.r[k].style.opacity = rp > 0 && rp < 1 ? (1 - rp) * 0.8 : 0;
    });
    this.n.textContent = String(n);
    TextFx.fadeFromRight(this.line, t, 0.4, { stagger: 0.11, dur: 0.5, dx: 28 });
    this.sub.style.opacity = eo(seg(t, 1.6, 2.2));
    this.cnt.style.opacity = eo(seg(t, 2.4, 3.0));
  },
});