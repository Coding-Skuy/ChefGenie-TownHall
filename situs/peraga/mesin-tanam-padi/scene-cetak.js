const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // Tampak samping mesin dalam mm (y maju, z naik, pusat engkol 0,0). Dibungkus scale(k,-k) oleh adegan.
  // mode 'line' = garis gambar kerja (pathLength 1, bisa digambar), 'fill' = mesin berwarna.
  machine(cls, mode) {
    const L = mode === 'line', pl = L ? ' pathLength="1"' : '';
    const st = (fill, sw) => L ? 'fill:none;stroke:var(--main);stroke-width:' + (sw || 5) : 'fill:' + fill + ';stroke:var(--second);stroke-width:' + (sw || 4) + ';stroke-linejoin:round';
    const ln = (c, w) => L ? 'fill:none;stroke:var(--main);stroke-width:5;stroke-linecap:round' : 'fill:none;stroke:' + c + ';stroke-width:' + w + ';stroke-linecap:round';
    const dn = [-0.423, 0.906], nn = [0.906, 0.423], E0 = [302, -58], pt = (o, a, b) => [o[0] + dn[0] * a + nn[0] * b, o[1] + dn[1] * a + nn[1] * b], P2 = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    let mat = '';
    if (!L) for (let s = 18; s < 440; s += 22) { const a = pt(E0, s, 34), b = pt(E0, s + 6, 70); mat += 'M' + P2(a) + ' L' + P2(b) + ' '; }
    let lugs = '';
    for (let k = 0; k < 10; k++) lugs += '<rect' + pl + ' x="-9" y="238" width="18" height="52" rx="3" transform="rotate(' + k * 36 + ')" style="' + st('var(--second)') + '"/>';
    let spokes = '';
    for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; spokes += 'M0 0 L' + (236 * Math.cos(a)).toFixed(1) + ' ' + (236 * Math.sin(a)).toFixed(1) + ' '; }
    return '<g class="' + cls + '">' +
      '<g class="' + cls + '-e"><path' + pl + ' d="M-110 92 L-820 727" style="' + ln('var(--second)', 30) + '"/>' + (L ? '' : '<path d="M-110 92 L-820 727" style="fill:none;stroke:var(--steel);stroke-width:14;stroke-linecap:round"/>') +
        '<circle' + pl + ' cx="-820" cy="727" r="26" style="' + st('var(--second)') + '"/>' +
        '<rect' + pl + ' x="-120" y="62" width="1180" height="30" rx="4" style="' + st('var(--steel)') + '"/>' +
        '<path' + pl + ' d="M60 30 L760 87 M60 -30 L760 -93" style="' + ln('var(--second)', 6) + '"/>' +
        '<circle' + pl + ' cx="60" cy="0" r="46" style="' + st('color-mix(in srgb, var(--steel) 60%, var(--ground))') + '"/><circle' + pl + ' cx="60" cy="0" r="30" style="' + st('var(--steel)') + '"/></g>' +
      '<g class="' + cls + '-a"><path' + pl + ' d="M365 -203 V62 H395 V-203 Z M805 -203 V62 H835 V-203 Z" style="' + st('color-mix(in srgb, var(--steel) 70%, var(--ground))') + '"/>' +
        '<path' + pl + ' d="M340 -263 H980 L1140 -143 L1120 -131 L970 -203 H340 Z" style="' + st('var(--steel)') + '"/>' + (L ? '' : '<path d="M350 -213 H965" style="fill:none;stroke:var(--ground);stroke-width:6;opacity:.6"/>') + '</g>' +
      '<g class="' + cls + '-d"><path' + pl + ' d="M' + P2(pt(E0, 0, 0)) + ' L' + P2(pt(E0, 450, 0)) + ' L' + P2(pt(E0, 450, 10)) + ' L' + P2(pt(E0, 0, 10)) + ' Z" style="' + st('var(--steel)') + '"/>' +
        (L ? '' : '<path d="M' + P2(pt(E0, 6, 10)) + ' L' + P2(pt(E0, 440, 10)) + ' L' + P2(pt(E0, 440, 36)) + ' L' + P2(pt(E0, 6, 36)) + ' Z" style="fill:var(--mud);stroke:var(--second);stroke-width:3"/><path d="' + mat + '" style="fill:none;stroke:var(--leaf);stroke-width:9;stroke-linecap:round"/>') +
        '<path' + pl + ' d="M' + P2(pt(E0, 300, -4)) + ' L60 150 M' + P2(pt(E0, 120, -4)) + ' L150 0" style="' + ln('var(--steel)', 10) + '"/></g>' +
      '<g class="' + cls + '-c"><rect' + pl + ' x="-44" y="-170" width="100" height="240" rx="14" style="' + st('color-mix(in srgb, var(--steel) 45%, var(--ground))') + '"/>' +
        '<path' + pl + ' class="' + cls + '-rock" style="' + ln('var(--accent)', 20) + '"/><path' + pl + ' class="' + cls + '-coup" style="' + st('var(--accent)', 5) + '"/><path' + pl + ' class="' + cls + '-crank" style="' + ln('color-mix(in srgb, var(--accent) 70%, var(--second))', 22) + '"/>' +
        '<path' + pl + ' class="' + cls + '-fork" style="' + st('var(--ground)', 4) + '"/>' +
        '<circle cx="0" cy="0" r="15" style="' + st('var(--ground)') + '"/><circle cx="2" cy="-142" r="12" style="' + st('var(--ground)') + '"/><circle class="' + cls + '-pa" r="9" style="' + st('var(--ground)', 3) + '"/><circle class="' + cls + '-pb" r="9" style="' + st('var(--ground)', 3) + '"/></g>' +
      '<g class="' + cls + '-b"><g transform="translate(760 -3)"><g class="' + cls + '-wheel">' + lugs +
        '<path' + pl + ' d="M-250 0 a250 250 0 1 0 500 0 a250 250 0 1 0 -500 0 Z M-234 0 a234 234 0 1 0 468 0 a234 234 0 1 0 -468 0 Z" style="' + st('var(--second)') + ';fill-rule:evenodd"/>' +
        '<path' + pl + ' d="' + spokes + '" style="' + ln('var(--steel)', 12) + '"/><circle' + pl + ' r="90" style="fill:none;stroke:' + (L ? 'var(--main)' : 'var(--accent)') + ';stroke-width:6;stroke-dasharray:14 10"/><circle' + pl + ' r="40" style="' + st('var(--steel)') + '"/></g></g></g></g>';
  },
  machineRig(root, cls) {
    const q = s => root.querySelector('.' + cls + '-' + s), P2 = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    const r = { crank: q('crank'), coup: q('coup'), rock: q('rock'), fork: q('fork'), pa: q('pa'), pb: q('pb'), wh: q('wheel'), mods: { a: q('a'), b: q('b'), c: q('c'), d: q('d'), e: q('e') } };
    r.pose = function (th) {
      const s = W.fb.solve(th), A = s.A, B = s.B, P = s.P;
      r.crank.setAttribute('d', 'M0 0 L' + P2(A));
      r.rock.setAttribute('d', 'M2 -142 L' + P2(B));
      r.coup.setAttribute('d', 'M' + P2(A) + ' L' + P2(B) + ' L' + P2(P) + ' Z');
      const dx = B[0] - P[0], dz = B[1] - P[1], m = Math.hypot(dx, dz), ux = dx / m, uz = dz / m;
      r.fork.setAttribute('d', 'M' + P2([P[0] - uz * 3, P[1] + ux * 3]) + ' L' + P2([P[0] + ux * 60 - uz * 9, P[1] + uz * 60 + ux * 9]) + ' L' + P2([P[0] + ux * 60 + uz * 9, P[1] + uz * 60 - ux * 9]) + ' L' + P2([P[0] + uz * 3, P[1] - ux * 3]) + ' Z');
      r.pa.setAttribute('cx', A[0].toFixed(1)); r.pa.setAttribute('cy', A[1].toFixed(1)); r.pb.setAttribute('cx', B[0].toFixed(1)); r.pb.setAttribute('cy', B[1].toFixed(1));
      return s;
    };
    r.wheel = deg => r.wh.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ')');
    r.explode = o => { for (const k in o) r.mods[k].setAttribute('transform', 'translate(' + o[k][0].toFixed(1) + ' ' + o[k][1].toFixed(1) + ')'); };
    return r;
  },
});
kit.scene('cetak', {
  init(kit) {
    const k = 0.62, X0 = 860, Y0 = 703, S = (y, z) => [X0 + y * k, Y0 - z * k];
    this.S = S;
    const g = '<g transform="translate(' + X0 + ' ' + Y0 + ') scale(' + k + ' ' + (-k) + ')">';
    const dim = 'style="fill:none;stroke:var(--accent);stroke-width:2.5"';
    const a = S(-840, -330), b = S(1140, -330), w0 = S(760, 280), w1 = S(760, -280);
    kit.stage.append(kit.h('<div class="ground"><div class="paper"></div>' +
      '<div class="cetak-cam" style="position:absolute;inset:0">' +
      '<svg class="art cetak-fill" viewBox="0 0 1920 1080"><path d="M200 ' + S(0, -253)[1] + ' H1720" style="stroke:var(--mud);stroke-width:4"/>' + g + W.machine('cetak-mf', 'fill') + '</g></svg>' +
      '<svg class="art cetak-line" viewBox="0 0 1920 1080">' + g + W.machine('cetak-ml', 'line') + '</g>' +
        '<g class="cetak-dims"><path pathLength="1" d="M' + a[0] + ' ' + a[1] + ' H' + b[0] + ' M' + a[0] + ' ' + (a[1] - 16) + ' v32 M' + b[0] + ' ' + (b[1] - 16) + ' v32" ' + dim + '/><path pathLength="1" d="M' + (w0[0] + 220) + ' ' + w0[1] + ' V' + w1[1] + ' M' + (w0[0] + 206) + ' ' + w0[1] + ' h28 M' + (w0[0] + 206) + ' ' + w1[1] + ' h28" ' + dim + '/></g></svg>' +
      '<div class="tag cetak-t1" style="left:' + (a[0] + b[0]) / 2 + 'px;top:' + (a[1] + 14) + 'px;transform:translateX(-50%)"><b>1960</b>mm panjang total</div>' +
      '<div class="tag cetak-t2" style="left:' + (w0[0] + 250) + 'px;top:' + ((w0[1] + w1[1]) / 2 - 30) + 'px"><b>Ø500</b>roda</div>' +
      '<div class="tag cetak-t3" style="left:' + (S(160, 330)[0] - 300) + 'px;top:' + (S(160, 330)[1] - 40) + 'px"><b>65°</b>tray bibit</div></div>' +
      '<div class="words calm" style="right:80px;top:70px;max-width:760px"><h2 class="line cetak-line" style="font-size:96px">Berawal dari gambar kerja</h2><p class="sub cetak-sub">Ukuran awal, siap diuji di sawah</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    this.lines = [...kit.stage.querySelectorAll('.cetak-line [pathLength]')];
    this.lines.forEach(e => { e.style.strokeDasharray = '1 1'; });
    this.rigL = W.machineRig(kit.stage, 'cetak-ml'); this.rigF = W.machineRig(kit.stage, 'cetak-mf');
    Object.assign(this, { cam: q('.cetak-cam'), fill: q('.cetak-fill'), lineSvg: q('.cetak-line'), tags: [q('.cetak-t1'), q('.cetak-t2'), q('.cetak-t3')], line: q('.cetak-line'), title: q('.cetak-line.line') || q('h2.cetak-line'), sub: q('.cetak-sub') });
    this.title = kit.stage.querySelector('h2.cetak-line');
  },
  render(t) {
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.04, eio(seg(t, 0, 10))) + ')';
    const n = this.lines.length;
    this.lines.forEach((e, i) => { const p = eio(seg(t, -0.4 + i * 3.6 / n, 0.6 + i * 3.6 / n)); e.style.strokeDashoffset = (1 - p).toFixed(3); });
    const fin = eo(seg(t, 5.0, 5.6));
    this.fill.style.opacity = fin;
    this.lineSvg.style.opacity = 1 - 0.75 * fin;
    const th = W.fb.thTop + Math.max(0, t - 6.2) * 2.2;
    this.rigL.pose(th); this.rigF.pose(th);
    const wd = -Math.max(0, t - 6.2) * 2.2 * (150 / (2 * Math.PI)) / 250 * 180 / Math.PI;
    this.rigL.wheel(wd); this.rigF.wheel(wd);
    this.tags.forEach((g, i) => { const p = eo(seg(t, 3.6 + i * 0.35, 4.1 + i * 0.35)); g.style.opacity = p; g.style.marginTop = lerp(14, 0, p) + 'px'; });
    TextFx.fadeFromRight(this.title, t, 0.2, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 1.5, 2.1));
  },
});