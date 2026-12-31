const { seg, eo, eob, eio, lerp, TextFx } = kit;
const rodaGear = (r, n, h, style) => {
  let d = '';
  for (let i = 0; i < n; i++) {
    const a0 = i * 2 * Math.PI / n, a1 = a0 + Math.PI / n * 0.45, a2 = a0 + Math.PI / n, a3 = a0 + Math.PI / n * 1.45;
    const P = (a, R) => (R * Math.cos(a)).toFixed(1) + ' ' + (R * Math.sin(a)).toFixed(1);
    d += (i ? ' L' : 'M') + P(a0, r) + ' L' + P(a1, r + h) + ' L' + P(a2, r + h) + ' L' + P(a3, r);
  }
  return '<path d="' + d + ' Z" style="' + style + '"/>';
};
kit.scene('roda', {
  init(kit) {
    const WX = 1340, WY = 560, IX = 560, CX = 411;
    let lugs = '', spokes = '';
    for (let k = 0; k < 10; k++) lugs += '<rect x="-12" y="318" width="24" height="62" rx="4" transform="rotate(' + k * 36 + ')" style="fill:var(--second)"/>';
    for (let k = 0; k < 6; k++) spokes += '<path d="M0 0 L' + (310 * Math.cos(k * Math.PI / 3)).toFixed(1) + ' ' + (310 * Math.sin(k * Math.PI / 3)).toFixed(1) + '" style="stroke:var(--steel);stroke-width:14"/>';
    const steel = 'fill:color-mix(in srgb, var(--steel) 70%, var(--ground));stroke:var(--second);stroke-width:3';
    const arrow = (cls, cx, cy, r, a0, a1, cw) => { const p = a => (cx + r * Math.cos(a)).toFixed(1) + ' ' + (cy + r * Math.sin(a)).toFixed(1); const e = a1, tip = [cx + r * Math.cos(e), cy + r * Math.sin(e)], tg = cw ? e + Math.PI / 2 : e - Math.PI / 2; return '<g class="' + cls + '"><path d="M' + p(a0) + ' A' + r + ' ' + r + ' 0 0 ' + (cw ? 1 : 0) + ' ' + p(a1) + '" style="fill:none;stroke:var(--accent);stroke-width:7;stroke-linecap:round"/><path d="M' + (tip[0] + 26 * Math.cos(tg)).toFixed(1) + ' ' + (tip[1] + 26 * Math.sin(tg)).toFixed(1) + ' L' + (tip[0] + 14 * Math.cos(tg + 2.2)).toFixed(1) + ' ' + (tip[1] + 14 * Math.sin(tg + 2.2)).toFixed(1) + ' L' + (tip[0] + 14 * Math.cos(tg - 2.2)).toFixed(1) + ' ' + (tip[1] + 14 * Math.sin(tg - 2.2)).toFixed(1) + ' Z" style="fill:var(--accent)"/></g>'; };
    const r = kit.rng(5); let clods = '';
    for (let i = 0; i < 40; i++) clods += '<ellipse cx="' + (r() * 2400).toFixed(0) + '" cy="' + (918 + r() * 150).toFixed(0) + '" rx="' + (8 + r() * 26).toFixed(0) + '" ry="' + (3 + r() * 6).toFixed(0) + '" style="fill:var(--mud);opacity:.5"/>';
    kit.stage.append(kit.h('<div class="ground"><div class="paper"></div>' +
      '<svg class="art roda-art" viewBox="0 0 1920 1080"><rect x="0" y="905" width="1920" height="180" style="fill:var(--mudlight)"/><g class="roda-clods">' + clods + '</g>' +
        '<path class="roda-chain" d="M' + WX + ' ' + (WY - 112) + ' L' + IX + ' ' + (WY - 37) + ' A37 37 0 0 0 ' + IX + ' ' + (WY + 37) + ' L' + WX + ' ' + (WY + 112) + '" style="fill:none;stroke:var(--second);stroke-width:12;stroke-dasharray:16 8"/>' +
        '<g transform="translate(' + WX + ' ' + WY + ')"><g class="roda-wheel">' + lugs + '<path d="M-330 0 a330 330 0 1 0 660 0 a330 330 0 1 0 -660 0 Z M-310 0 a310 310 0 1 0 620 0 a310 310 0 1 0 -620 0 Z" style="fill:var(--second);fill-rule:evenodd"/>' + spokes + rodaGear(106, 44, 10, 'fill:color-mix(in srgb, var(--accent) 35%, var(--ground));stroke:var(--accent);stroke-width:3') + '<circle r="40" style="' + steel + '"/></g></g>' +
        '<g transform="translate(' + IX + ' ' + WY + ')"><g class="roda-mid">' + rodaGear(104, 45, 10, steel) + rodaGear(32, 14, 8, 'fill:color-mix(in srgb, var(--accent) 35%, var(--ground));stroke:var(--accent);stroke-width:3') + '<circle r="12" style="fill:var(--second)"/></g></g>' +
        '<g transform="translate(' + CX + ' ' + WY + ')"><g class="roda-crank">' + rodaGear(36, 15, 8, steel) + '<path d="M0 0 L0 -82" style="stroke:var(--accent);stroke-width:18;stroke-linecap:round"/><circle cy="-82" r="10" style="fill:var(--ground);stroke:var(--second);stroke-width:3"/><circle r="11" style="fill:var(--second)"/></g></g>' +
        arrow('roda-aw', WX, WY, 400, -2.2, -1.2, true) + arrow('roda-ac', CX, WY, 130, -0.9, -2.1, false) +
        '<g class="roda-water"><rect x="0" y="880" width="1920" height="40" style="fill:color-mix(in srgb, var(--water) 75%, transparent)"/></g></svg>' +
      '<div class="tag roda-t1" style="left:1430px;top:120px"><b>44T</b>sprocket di poros roda</div>' +
      '<div class="tag roda-t2" style="left:440px;top:705px"><b>14T + 45T</b>poros antara</div>' +
      '<div class="tag roda-t3" style="left:70px;top:330px"><b>15T</b>engkol, arah dibalik</div>' +
      '<div class="tag roda-t4" style="left:1380px;top:955px"><b>Ø500</b>roda, 10 sirip</div>' +
      '<div class="words calm" style="left:70px;top:50px;max-width:980px"><h2 class="line roda-line" style="font-size:84px">Tenaga datang dari roda</h2><p class="sub roda-sub">Satu putaran roda, sekitar 9 kali tanam per baris</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    Object.assign(this, { WX, WY, IX, CX, art: q('.roda-art'), wheel: q('.roda-wheel'), mid: q('.roda-mid'), crank: q('.roda-crank'), chain: q('.roda-chain'), clods: q('.roda-clods'), aw: q('.roda-aw'), ac: q('.roda-ac'), tags: ['.roda-t1', '.roda-t2', '.roda-t3', '.roda-t4'].map(q), line: q('.roda-line'), sub: q('.roda-sub') });
  },
  render(t) {
    this.art.style.transform = 'scale(' + lerp(1.0, 1.035, eio(seg(t, 0, 9))) + ')';
    const ang = t * 0.26, deg = ang * 180 / Math.PI;
    this.wheel.setAttribute('transform', 'rotate(' + deg.toFixed(2) + ')');
    this.mid.setAttribute('transform', 'rotate(' + (deg * 44 / 14).toFixed(2) + ')');
    this.crank.setAttribute('transform', 'rotate(' + (-deg * 44 / 14 * 3).toFixed(2) + ')');
    this.chain.style.strokeDashoffset = (-ang * 106).toFixed(1);
    this.clods.setAttribute('transform', 'translate(' + (-((ang * 330) % 600)).toFixed(1) + ' 0)');
    this.aw.style.opacity = eo(seg(t, 1.6, 2.2)); this.ac.style.opacity = eo(seg(t, 4.2, 4.8));
    this.tags.forEach((g, i) => { const p = eo(seg(t, [1.0, 2.6, 4.4, 1.8][i], [1.5, 3.1, 4.9, 2.3][i])); g.style.opacity = p; g.style.marginTop = lerp(14, 0, p) + 'px'; });
    TextFx.fadeFromRight(this.line, t, 0.1, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.sub.style.opacity = eo(seg(t, 5.6, 6.2));
  },
});