const { seg, eo, eob, eio, lerp, TextFx } = kit;
kit.scene('jarak', {
  init(kit) {
    const k = 1.1, R1 = 470, R2 = R1 + 300 * k, mid = (R1 + R2) / 2;
    const top = (cx) => { const S = (y, x) => (cx + y * k).toFixed(1) + ' ' + (mid + x * k).toFixed(1); return ''; };
    const box = (y0, y1, x0, x1, st) => '<rect x="' + (y0 * k).toFixed(1) + '" y="' + (x0 * k).toFixed(1) + '" width="' + ((y1 - y0) * k).toFixed(1) + '" height="' + ((x1 - x0) * k).toFixed(1) + '" rx="6" style="' + st + '"/>';
    const steel = 'fill:var(--steel);stroke:var(--second);stroke-width:3', dark = 'fill:var(--second)';
    const mach = '<g class="jarak-m">' + box(340, 1140, -280, 280, 'fill:color-mix(in srgb, var(--steel) 75%, var(--ground));stroke:var(--second);stroke-width:3') +
      box(510, 1010, -360, -320, dark) + box(510, 1010, 320, 360, dark) + box(750, 770, -340, 340, dark) +
      box(-120, 1060, -265, -235, steel) + box(-120, 1060, 235, 265, steel) + box(-135, -105, -265, 265, steel) +
      '<path d="M' + (-110 * k) + ' ' + (-250 * k) + ' L' + (-820 * k) + ' ' + (-280 * k) + ' M' + (-110 * k) + ' ' + (250 * k) + ' L' + (-820 * k) + ' ' + (280 * k) + ' M' + (-820 * k) + ' ' + (-300 * k) + ' V' + (300 * k) + '" style="fill:none;stroke:var(--second);stroke-width:14;stroke-linecap:round"/>' +
      box(112, 302, -220, -80, 'fill:var(--leaf);stroke:var(--second);stroke-width:3') + box(112, 302, 80, 220, 'fill:var(--leaf);stroke:var(--second);stroke-width:3') +
      box(-10, 330, -170, -130, 'fill:var(--accent)') + box(-10, 330, 130, 170, 'fill:var(--accent)') + '</g>';
    const star = (cls) => '<g class="' + cls + '">' + [0, 1, 2, 3, 4].map(i => { const a = i * 1.257 + 0.3; return '<path d="M0 0 Q' + (Math.cos(a) * 14).toFixed(1) + ' ' + (Math.sin(a) * 14 - 6).toFixed(1) + ' ' + (Math.cos(a) * 30).toFixed(1) + ' ' + (Math.sin(a) * 30).toFixed(1) + '" style="fill:none;stroke:var(--leaf);stroke-width:6;stroke-linecap:round"/>'; }).join('') + '<circle r="5" style="fill:var(--mud)"/></g>';
    let plants = '';
    for (let i = 0; i < 16; i++) plants += star('jarak-p1') + star('jarak-p2');
    const r = kit.rng(51); let glint = '';
    for (let i = 0; i < 22; i++) glint += '<rect x="' + (r() * 1920).toFixed(0) + '" y="' + (r() * 1080).toFixed(0) + '" width="' + (40 + r() * 100).toFixed(0) + '" height="4" rx="2" style="fill:var(--ground);opacity:.6"/>';
    const dm = 'style="fill:none;stroke:var(--accent);stroke-width:3"';
    kit.stage.append(kit.h('<div class="ground" style="background:var(--water)"><svg class="art jarak-art" viewBox="0 0 1920 1080">' + glint +
      '<path d="M0 ' + R1 + ' H1920 M0 ' + R2 + ' H1920" style="stroke:color-mix(in srgb, var(--second) 18%, transparent);stroke-width:2;stroke-dasharray:10 12"/>' + plants +
      '<g class="jarak-dims"><path d="M150 ' + R1 + ' V' + R2 + ' M136 ' + R1 + ' h28 M136 ' + R2 + ' h28" ' + dm + '/><path class="jarak-dh" ' + dm + '/></g>' +
      '<g class="jarak-mach">' + mach + '</g></svg>' +
      '<div class="tag jarak-tr" style="left:176px;top:' + (mid - 34) + 'px"><b>300</b>mm antar baris</div>' +
      '<div class="tag jarak-tp" style="left:0;top:' + (R1 - 120) + 'px"><b>150</b>mm jarak tanam</div>' +
      '<div class="words calm" style="left:70px;top:44px;max-width:1100px;padding:24px 36px"><h2 class="line jarak-line" style="font-size:80px">Jarak tanam bisa disetel</h2></div>' +
      '<div class="words calm jarak-opts" style="right:60px;bottom:40px;flex-direction:row;gap:14px;padding:20px 26px;align-items:center"><p class="sub" style="font-size:32px">Ganti sprocket antara:</p><p class="tag jarak-o" style="position:static"><b>12T</b>129 mm</p><p class="tag jarak-o" style="position:static"><b>14T</b>150 mm</p><p class="tag jarak-o" style="position:static"><b>16T</b>171 mm</p><p class="tag jarak-o" style="position:static"><b>18T</b>193 mm</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    Object.assign(this, { k, R1, R2, p1: [...kit.stage.querySelectorAll('.jarak-p1')], p2: [...kit.stage.querySelectorAll('.jarak-p2')], mach: q('.jarak-mach'), dh: q('.jarak-dh'), tr: q('.jarak-tr'), tp: q('.jarak-tp'), line: q('.jarak-line'), opts: q('.jarak-opts'), o: [...kit.stage.querySelectorAll('.jarak-o')], art: q('.jarak-art') });
  },
  render(t) {
    const k = this.k, cx = lerp(160, 760, seg(t, 0, 8)), fork = cx + 280 * k, x0 = 330;
    this.art.style.transform = 'scale(' + lerp(1.0, 1.03, eio(seg(t, 0, 8))) + ')';
    this.mach.setAttribute('transform', 'translate(' + cx.toFixed(1) + ' ' + ((this.R1 + this.R2) / 2) + ')');
    for (let i = 0; i < this.p1.length; i++) {
      const x = x0 + i * 150 * k, g = x <= fork ? eob(Math.min(1, (fork - x) / 60), 1.6) : 0, rot = 'rotate(' + (i * 37 % 360) + ')';
      this.p1[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + this.R1 + ') ' + rot + ' scale(' + Math.max(0.001, g).toFixed(3) + ')');
      this.p2[i].setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + this.R2 + ') ' + rot + ' scale(' + Math.max(0.001, g).toFixed(3) + ')');
    }
    const xa = x0 + 150 * k, xb = x0 + 300 * k, yd = this.R1 - 60;
    this.dh.setAttribute('d', 'M' + xa + ' ' + yd + ' H' + xb + ' M' + xa + ' ' + (yd - 14) + ' v28 M' + xb + ' ' + (yd - 14) + ' v28');
    const pd = eo(seg(t, 1.8, 2.4)); this.dh.style.opacity = pd; this.tp.style.opacity = pd; this.tp.style.left = (xa + 10) + 'px';
    this.tr.style.opacity = eo(seg(t, 1.0, 1.6));
    TextFx.fadeFromRight(this.line, t, 0.1, { stagger: 0.11, dur: 0.5, dx: 26 });
    this.opts.style.opacity = eo(seg(t, 3.2, 3.8));
    this.o.forEach((e, i) => { const on = i === 1; const p = eo(seg(t, 3.4 + i * 0.25, 3.9 + i * 0.25)); e.style.opacity = p; e.style.borderColor = on ? 'var(--accent)' : 'var(--second)'; e.style.transform = 'translateY(' + lerp(12, on ? -6 : 0, p) + 'px)'; });
  },
});