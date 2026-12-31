const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('lengan', {
  init(kit) {
    const k = 1.9, X0 = 560, Y0 = 331, S = (y, z) => [X0 + y * k, Y0 - z * k], P2 = p => p[0].toFixed(1) + ' ' + p[1].toFixed(1);
    this.S = S; this.P2 = P2; this.k = k;
    const iTop = Math.round(W.fb.thTop * 180 / Math.PI) % 360, pts = [];
    for (let i = 0; i <= 360; i++) pts.push(S(...W.fb.path[(iTop + i) % 360]));
    const gy = S(0, -253)[1], o2 = S(0, 0), o4 = S(W.fb.gx, W.fb.gz);
    const hatch = (p) => '<path d="M' + (p[0] - 34) + ' ' + (p[1] + 26) + ' H' + (p[0] + 34) + ' M' + (p[0] - 30) + ' ' + (p[1] + 26) + ' l-12 14 M' + (p[0] - 10) + ' ' + (p[1] + 26) + ' l-12 14 M' + (p[0] + 10) + ' ' + (p[1] + 26) + ' l-12 14 M' + (p[0] + 30) + ' ' + (p[1] + 26) + ' l-12 14 M' + p[0] + ' ' + p[1] + ' L' + (p[0] - 18) + ' ' + (p[1] + 26) + ' M' + p[0] + ' ' + p[1] + ' L' + (p[0] + 18) + ' ' + (p[1] + 26) + '" style="fill:none;stroke:var(--second);stroke-width:3"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="paper"></div>' +
      '<div class="lengan-cam" style="position:absolute;inset:0"><svg class="art" viewBox="0 0 1920 1080">' +
        '<rect x="0" y="' + gy + '" width="1920" height="' + (1080 - gy) + '" style="fill:color-mix(in srgb, var(--mudlight) 85%, transparent)"/><path d="M0 ' + gy + ' H1920" style="stroke:var(--mud);stroke-width:4"/>' +
        '<circle cx="' + o2[0] + '" cy="' + o2[1] + '" r="' + (49 * k) + '" style="fill:none;stroke:var(--second);stroke-width:2;stroke-dasharray:6 8;opacity:.5"/>' +
        '<path class="lengan-path" pathLength="1" d="M' + pts.map(P2).join(' L') + '" style="fill:none;stroke:var(--main);stroke-width:5;stroke-dasharray:1 1;stroke-linecap:round"/>' +
        '<g class="lengan-trail"></g>' + hatch(o2) + hatch(o4) +
        '<path class="lengan-rock" style="fill:none;stroke:color-mix(in srgb, var(--accent) 75%, var(--second));stroke-width:20;stroke-linecap:round"/>' +
        '<path class="lengan-coup" style="fill:color-mix(in srgb, var(--accent) 22%, var(--ground));stroke:var(--accent);stroke-width:7;stroke-linejoin:round"/>' +
        '<path class="lengan-crank" style="fill:none;stroke:color-mix(in srgb, var(--accent) 60%, var(--second));stroke-width:22;stroke-linecap:round"/>' +
        '<path class="lengan-fork" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/>' +
        '<circle cx="' + o2[0] + '" cy="' + o2[1] + '" r="14" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/><circle cx="' + o4[0] + '" cy="' + o4[1] + '" r="12" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/>' +
        '<circle class="lengan-pa" r="10" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/><circle class="lengan-pb" r="10" style="fill:var(--ground);stroke:var(--second);stroke-width:4"/><circle class="lengan-tip" r="9" style="fill:var(--main)"/></svg></div>' +
      '<div class="words calm lengan-card" style="left:60px;bottom:40px;gap:6px;padding:26px 34px"><p class="sub lengan-l1">Engkol <span class="dimtxt">49 mm</span></p><p class="sub lengan-l2">Coupler <span class="dimtxt">131 mm</span></p><p class="sub lengan-l3">Rocker <span class="dimtxt">80 mm</span></p><p class="sub lengan-l4">Garpu <span class="dimtxt">318 dan 150 mm</span></p></div>' +
      '<div class="words calm" style="right:60px;top:60px;max-width:560px"><h2 class="line lengan-line" style="font-size:86px">Satu putaran engkol, satu tanaman</h2><p class="sub lengan-s1">Dalam tanam <span class="dimtxt">30 mm</span></p><p class="sub lengan-s2">Langkah naik turun <span class="dimtxt">213 mm</span></p><p class="sub lengan-s3">Geser garpu di tanah <span class="dimtxt">sekitar 5 mm</span></p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    Object.assign(this, { cam: q('.lengan-cam'), path: q('.lengan-path'), rock: q('.lengan-rock'), coup: q('.lengan-coup'), crank: q('.lengan-crank'), fork: q('.lengan-fork'), pa: q('.lengan-pa'), pb: q('.lengan-pb'), tip: q('.lengan-tip'), card: [q('.lengan-l1'), q('.lengan-l2'), q('.lengan-l3'), q('.lengan-l4')], stats: [q('.lengan-s1'), q('.lengan-s2'), q('.lengan-s3')], line: q('.lengan-line') });
  },
  render(t) {
    const S = this.S, P2 = this.P2;
    this.cam.style.transform = 'scale(' + lerp(1.0, 1.035, eio(seg(t, 0, 14))) + ')';
    const run = Math.max(0, t - 1.0) * 1.6, th = W.fb.thTop + run, s = W.fb.solve(th);
    const A = S(...s.A), B = S(...s.B), P = S(...s.P), O2 = S(0, 0), O4 = S(W.fb.gx, W.fb.gz);
    const hi = [seg(t, 2.0, 2.8), seg(t, 2.6, 3.4), seg(t, 3.2, 4.0), seg(t, 3.8, 4.6)].map(p => Math.sin(Math.PI * p));
    this.crank.setAttribute('d', 'M' + P2(O2) + ' L' + P2(A)); this.crank.style.strokeWidth = 22 + 10 * hi[0];
    this.coup.setAttribute('d', 'M' + P2(A) + ' L' + P2(B) + ' L' + P2(P) + ' Z'); this.coup.style.strokeWidth = 7 + 6 * hi[1] + 6 * hi[3];
    this.rock.setAttribute('d', 'M' + P2(O4) + ' L' + P2(B)); this.rock.style.strokeWidth = 20 + 10 * hi[2];
    const dx = B[0] - P[0], dy = B[1] - P[1], m = Math.hypot(dx, dy), ux = dx / m, uy = dy / m;
    this.fork.setAttribute('d', 'M' + P2([P[0] - uy * 5, P[1] + ux * 5]) + ' L' + P2([P[0] + ux * 110 - uy * 16, P[1] + uy * 110 + ux * 16]) + ' L' + P2([P[0] + ux * 110 + uy * 16, P[1] + uy * 110 - ux * 16]) + ' L' + P2([P[0] + uy * 5, P[1] - ux * 5]) + ' Z');
    this.pa.setAttribute('cx', A[0]); this.pa.setAttribute('cy', A[1]); this.pb.setAttribute('cx', B[0]); this.pb.setAttribute('cy', B[1]);
    this.tip.setAttribute('cx', P[0]); this.tip.setAttribute('cy', P[1]);
    this.path.style.strokeDashoffset = (1 - Math.min(1, run / (2 * Math.PI))).toFixed(4);
    this.card.forEach((e, i) => { const p = eo(seg(t, 2.0 + i * 0.6, 2.5 + i * 0.6)); e.style.opacity = p; e.style.transform = 'translateX(' + lerp(-24, 0, p) + 'px)'; });
    TextFx.fadeFromRight(this.line, t, 5.2, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.stats.forEach((e, i) => { const p = eo(seg(t, 7.0 + i * 1.3, 7.5 + i * 1.3)); e.style.opacity = p; e.style.transform = 'translateY(' + lerp(14, 0, p) + 'px)'; });
  },
});