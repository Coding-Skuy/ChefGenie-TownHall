const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('ambil', {
  init(kit) {
    const r = kit.rng(31);
    let mat = '', grit = '';
    for (let i = 0; i < 26; i++) mat += '<g transform="translate(' + (i * 16 + 8) + ' 0)">' + W.tuft(0, 0, 150 + r() * 40, (r() - 0.5) * 10) + '</g>';
    for (let i = 0; i < 60; i++) grit += '<ellipse cx="' + (r() * 3000 - 500).toFixed(0) + '" cy="' + (r() * 600).toFixed(0) + '" rx="' + (6 + r() * 20).toFixed(0) + '" ry="' + (3 + r() * 6).toFixed(0) + '" style="fill:var(--mud);opacity:.45"/>';
    kit.stage.append(kit.h('<div class="ground" style="background:color-mix(in srgb, var(--sky) 70%, var(--ground))">' +
      '<svg class="art ambil-world" viewBox="0 0 1920 1080"><g class="ambil-cam">' +
        '<g class="ambil-tray"><rect x="-30" y="-1500" width="30" height="1500" style="fill:var(--steel);stroke:var(--second);stroke-width:4"/><rect x="0" y="-1500" width="84" height="1500" style="fill:var(--mud);stroke:var(--second);stroke-width:4"/><g transform="translate(84 -40) rotate(90)"><g transform="scale(1 -1)">' + mat + '</g></g><rect x="-30" y="-6" width="120" height="12" rx="4" style="fill:var(--second)"/></g>' +
        '<rect class="ambil-water" x="-3000" y="0" width="8000" height="90" style="fill:color-mix(in srgb, var(--water) 80%, transparent)"/>' +
        '<rect class="ambil-mud" x="-3000" y="90" width="8000" height="1400" style="fill:var(--mudlight)"/><g class="ambil-grit">' + grit + '</g><path class="ambil-surface" style="stroke:var(--mud);stroke-width:5"/>' +
        '<path class="ambil-path" style="fill:none;stroke:var(--main);stroke-width:4;stroke-dasharray:14 12;opacity:.7"/>' +
        '<g class="ambil-planted"></g>' +
        '<path class="ambil-coup" style="fill:color-mix(in srgb, var(--accent) 22%, var(--ground));stroke:var(--accent);stroke-width:9;stroke-linejoin:round"/>' +
        '<g class="ambil-clump">' + W.tuft(0, 0, 190, 0) + W.tuft(10, 2, 170, 6) + '<ellipse cx="4" cy="6" rx="22" ry="10" style="fill:var(--mud)"/></g>' +
        '<path class="ambil-fork" style="fill:var(--ground);stroke:var(--second);stroke-width:5;stroke-linejoin:round"/></g></svg>' +
      '<div class="edge"></div>' +
      '<div class="words calm" style="right:70px;top:60px;max-width:640px"><h2 class="line ambil-line" style="font-size:92px">Ambil, lalu tancap</h2></div>' +
      '<div class="tag ambil-t1" style="right:70px;top:320px"><b>12 mm</b>diambil dari ujung mat bibit</div>' +
      '<div class="tag ambil-t2" style="right:70px;top:450px"><b>30 mm</b>ditancapkan ke lumpur</div></div>'));
    const q = s => kit.stage.querySelector(s);
    const dT = ((W.fb.thBottom - W.fb.thTop) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    Object.assign(this, { dT, cam: q('.ambil-cam'), tray: q('.ambil-tray'), water: q('.ambil-water'), mud: q('.ambil-mud'), grit: q('.ambil-grit'), surface: q('.ambil-surface'), path: q('.ambil-path'), coup: q('.ambil-coup'), fork: q('.ambil-fork'), clump: q('.ambil-clump'), planted: q('.ambil-planted'), line: q('.ambil-line'), t1: q('.ambil-t1'), t2: q('.ambil-t2') });
    this.pathPts = W.fb.path;
  },
  render(t) {
    const k = 3.0, f = W.fb, th = f.thTop - 0.55 + (this.dT + 1.4) * eio(seg(t, 0.4, 9.2));
    const camY = lerp(300, 286, eio(seg(t, 1.5, 6.5))), camZ = lerp(-55, -225, eio(seg(t, 1.6, 6.8)));
    const Sx = y => 820 + (y - camY) * k, Sy = z => 560 - (z - camZ) * k, P2 = p => Sx(p[0]).toFixed(1) + ' ' + Sy(p[1]).toFixed(1);
    const s = f.solve(th), P = s.P, B = s.B, A = s.A;
    // tanah bergeser mundur saat mesin maju: 150 mm per putaran engkol
    const travel = (th - f.thTop) * f.S / (2 * Math.PI), gz = Sy(-253);
    this.water.setAttribute('y', (gz - 30 * k).toFixed(1)); this.water.setAttribute('height', (30 * k).toFixed(1));
    this.mud.setAttribute('y', gz.toFixed(1));
    this.surface.setAttribute('d', 'M-100 ' + gz.toFixed(1) + ' H2100');
    this.grit.setAttribute('transform', 'translate(' + (-(travel * k) % 900).toFixed(1) + ' ' + (gz + 20).toFixed(1) + ')');
    this.tray.setAttribute('transform', 'translate(' + Sx(301.9).toFixed(1) + ' ' + Sy(-57.7).toFixed(1) + ') rotate(-25)');
    this.path.setAttribute('d', 'M' + this.pathPts.map(P2).join(' L') + ' Z');
    this.coup.setAttribute('d', 'M' + P2(A) + ' L' + P2(B) + ' L' + P2(P) + ' Z');
    const bx = Sx(B[0]) - Sx(P[0]), by = Sy(B[1]) - Sy(P[1]), m = Math.hypot(bx, by), ux = bx / m, uy = by / m, px = Sx(P[0]), py = Sy(P[1]);
    this.fork.setAttribute('d', 'M' + (px - uy * 6).toFixed(1) + ' ' + (py + ux * 6).toFixed(1) + ' L' + (px + ux * 170 - uy * 22).toFixed(1) + ' ' + (py + uy * 170 + ux * 22).toFixed(1) + ' L' + (px + ux * 170 + uy * 22).toFixed(1) + ' ' + (py + uy * 170 - ux * 22).toFixed(1) + ' L' + (px + uy * 6).toFixed(1) + ' ' + (py - ux * 6).toFixed(1) + ' Z');
    const picked = th > f.thTop + 0.05, planted = th > f.thTop + this.dT;
    if (!picked) { this.clump.setAttribute('transform', 'translate(' + Sx(310).toFixed(1) + ' ' + Sy(-50).toFixed(1) + ') rotate(-25)'); }
    else if (!planted) { this.clump.setAttribute('transform', 'translate(' + (px + ux * 30).toFixed(1) + ' ' + (py + uy * 30).toFixed(1) + ') rotate(' + (Math.atan2(uy, ux) * 180 / Math.PI + 90).toFixed(1) + ')'); }
    else { const back = (th - f.thTop - this.dT) * f.S / (2 * Math.PI); this.clump.setAttribute('transform', 'translate(' + (Sx(f.solve(f.thTop + this.dT).P[0] - back)).toFixed(1) + ' ' + (Sy(-283) + 0).toFixed(1) + ') rotate(' + (4 * Math.sin(t * 2)).toFixed(1) + ')'); }
    TextFx.fadeFromRight(this.line, t, 0.2, { stagger: 0.12, dur: 0.5, dx: 26 });
    const p1 = eo(seg(t, 1.6, 2.2)), p2 = eo(seg(t, 6.6, 7.2));
    this.t1.style.opacity = p1; this.t1.style.marginTop = lerp(14, 0, p1) + 'px';
    this.t2.style.opacity = p2; this.t2.style.marginTop = lerp(14, 0, p2) + 'px';
  },
});