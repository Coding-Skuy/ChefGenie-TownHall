const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('pematang', {
  init(kit) {
    const d = 'M-140 900 C260 880 420 640 760 660 S1180 840 1420 620 S1700 300 2080 250';
    const r = kit.rng(21);
    let dikes = '';
    for (let i = 0; i < 7; i++) { const x = -100 + i * 330 + r() * 60; dikes += '<path d="M' + x + ' -40 Q' + (x + 40 + r() * 80) + ' 540 ' + (x - 30 + r() * 60) + ' 1120"/>'; }
    for (let i = 0; i < 4; i++) { const y = 120 + i * 280 + r() * 50; dikes += '<path d="M-40 ' + y + ' Q960 ' + (y + (r() - 0.5) * 140) + ' 1960 ' + (y + (r() - 0.5) * 80) + '"/>'; }
    kit.stage.append(kit.h('<div class="ground" style="background:var(--water)">' +
      '<svg class="art pematang-map" viewBox="0 0 1920 1080"><defs><pattern id="pematang-rice" width="26" height="26" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r="3.2" style="fill:var(--leaf)"/><circle cx="21" cy="21" r="3.2" style="fill:var(--leaf)"/></pattern></defs>' +
        '<rect x="-60" y="-60" width="700" height="560" fill="url(#pematang-rice)" style="opacity:.55"/><rect x="1300" y="700" width="700" height="420" fill="url(#pematang-rice)" style="opacity:.55"/>' +
        '<g class="pematang-glints">' + Array.from({ length: 18 }, () => '<rect x="' + (r() * 1920).toFixed(0) + '" y="' + (r() * 1080).toFixed(0) + '" width="' + (40 + r() * 120).toFixed(0) + '" height="4" rx="2" style="fill:var(--ground);opacity:.6"/>').join('') + '</g>' +
        '<g class="pematang-dikes" style="fill:none;stroke:var(--mudlight);stroke-width:16">' + dikes + '</g>' +
        '<path class="pematang-shadow" d="' + d + '" transform="translate(6 8)" style="fill:none;stroke:var(--shade);stroke-width:46"/>' +
        '<path class="pematang-path" d="' + d + '" style="fill:none;stroke:var(--soil);stroke-width:40;stroke-linecap:round"/>' +
        '<path d="' + d + '" style="fill:none;stroke:var(--mud);stroke-width:2;stroke-dasharray:6 18;opacity:.6"/>' +
        '<g class="pematang-palm" transform="translate(1640 820)">' + [0, 1, 2, 3, 4, 5, 6, 7].map(k => '<path d="M0 0 Q' + (Math.cos(k * 0.785) * 60).toFixed(0) + ' ' + (Math.sin(k * 0.785) * 60 - 20).toFixed(0) + ' ' + (Math.cos(k * 0.785) * 110).toFixed(0) + ' ' + (Math.sin(k * 0.785) * 110).toFixed(0) + '" style="fill:none;stroke:var(--palm);stroke-width:16;stroke-linecap:round"/>').join('') + '<circle r="14" style="fill:var(--mud)"/></g>' +
      '</svg>' +
      '<div class="pematang-crates">' + ['A', 'B', 'C', 'D', 'E'].map((k, i) => '<div class="pematang-crate" style="position:absolute;left:0;top:0;width:76px;height:60px;margin:-30px 0 0 -38px;border-radius:10px;border:3px solid var(--second);background:' + ['var(--steel)', 'var(--second)', 'var(--accent)', 'var(--leaf)', 'var(--main)'][i] + ';color:' + (i === 0 ? 'var(--second)' : 'var(--ground)') + ';font-family:var(--display, var(--sans, system-ui, sans-serif));font-weight:700;font-size:40px;line-height:54px;text-align:center;box-shadow:4px 6px 0 var(--shade)">' + k + '</div>').join('') + '</div>' +
      '<div class="edge"></div>' +
      '<div class="words calm" style="left:100px;top:90px;max-width:900px"><h2 class="line pematang-line" style="font-size:92px">Jalan ke sawah tidak selalu lebar</h2><p class="sub pematang-sub">Maka mesinnya dibongkar jadi lima modul, masing-masing bisa diangkat satu orang</p></div></div>'));
    const path = kit.stage.querySelector('.pematang-path'), L = path.getTotalLength();
    this.pts = Array.from({ length: 401 }, (_, i) => { const p = path.getPointAtLength(L * i / 400); return [p.x, p.y]; });
    const q = s => kit.stage.querySelector(s);
    Object.assign(this, { crates: [...kit.stage.querySelectorAll('.pematang-crate')], map: q('.pematang-map'), box: q('.pematang-crates'), line: q('.pematang-line'), sub: q('.pematang-sub'), palm: q('.pematang-palm') });
  },
  at(u) { const x = Math.min(399.999, Math.max(0, u * 400)), i = Math.floor(x), f = x - i, a = this.pts[i], b = this.pts[i + 1]; return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, Math.atan2(b[1] - a[1], b[0] - a[0])]; },
  render(t) {
    const cam = eio(seg(t, 0, 9)), tx = lerp(0, -120, cam), sc = lerp(1.04, 1.1, cam);
    const tf = 'translate(' + tx.toFixed(1) + 'px,' + lerp(0, 20, cam).toFixed(1) + 'px) scale(' + sc.toFixed(3) + ')';
    this.map.style.transform = tf; this.box.style.transform = tf; this.box.style.transformOrigin = '960px 540px'; this.map.style.transformOrigin = '960px 540px';
    this.palm.setAttribute('transform', 'translate(1640 820) rotate(' + (3 * Math.sin(t * 0.9)).toFixed(2) + ')');
    this.crates.forEach((c, i) => {
      const u = lerp(0.08, 0.7, seg(t, 0, 9)) - i * 0.045, p = this.at(u), bob = Math.sin(t * 7 + i * 1.3) * 3;
      c.style.transform = 'translate(' + p[0].toFixed(1) + 'px,' + (p[1] + bob).toFixed(1) + 'px) rotate(' + (p[2] * 180 / Math.PI * 0.35).toFixed(1) + 'deg)';
    });
    TextFx.fadeFromRight(this.line, t, 0.3, { stagger: 0.1, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 1.8, 2.5));
  },
});