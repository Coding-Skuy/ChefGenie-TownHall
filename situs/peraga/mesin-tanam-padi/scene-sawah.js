const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // Kuntul putih dari samping, kaki di (0,0); leher dan kaki di grup sendiri agar bisa digerakkan.
  egret(cls) {
    return '<g class="' + cls + '">' +
      '<g class="' + cls + '-legb"><path d="M6 -70 L14 0 M14 0 h-16" style="fill:none;stroke:var(--second);stroke-width:4;stroke-linecap:round"/></g>' +
      '<g class="' + cls + '-legf"><path d="M-4 -70 L-12 0 M-12 0 h-18" style="fill:none;stroke:var(--second);stroke-width:4;stroke-linecap:round"/></g>' +
      '<path d="M-40 -96 Q-30 -128 10 -124 Q52 -120 74 -96 Q60 -86 64 -78 Q30 -66 -6 -72 Q-36 -76 -40 -96 Z" style="fill:var(--ground);stroke:color-mix(in srgb, var(--second) 40%, var(--ground));stroke-width:2"/>' +
      '<path d="M8 -120 Q36 -112 62 -92" style="fill:none;stroke:color-mix(in srgb, var(--second) 25%, var(--ground));stroke-width:3"/>' +
      '<g class="' + cls + '-neck" transform="translate(-30 -108)"><path d="M0 0 Q-26 -22 -6 -44 Q14 -64 -8 -86" style="fill:none;stroke:var(--ground);stroke-width:13;stroke-linecap:round"/><path d="M0 0 Q-26 -22 -6 -44 Q14 -64 -8 -86" style="fill:none;stroke:color-mix(in srgb, var(--second) 30%, var(--ground));stroke-width:1.5;opacity:.6"/>' +
      '<path d="M-10 -96 Q2 -100 4 -88 Q-2 -80 -12 -80 Z" style="fill:var(--ground)"/><path d="M-12 -90 L-54 -84 L-12 -84 Z" style="fill:color-mix(in srgb, var(--accent) 45%, var(--soil))"/><circle cx="-6" cy="-90" r="2.2" style="fill:var(--second)"/></g></g>';
  },
});
kit.scene('sawah', {
  init(kit) {
    const y0 = 560, r = kit.rng(11);
    let mist = '';
    for (let i = 0; i < 5; i++) mist += '<rect x="' + (-300 + r() * 600).toFixed(0) + '" y="' + (y0 - 30 + i * 26) + '" width="' + (900 + r() * 700).toFixed(0) + '" height="' + (26 + r() * 20).toFixed(0) + '" rx="20" style="fill:var(--ground);opacity:' + (0.35 + r() * 0.25).toFixed(2) + '"/>';
    let near = '';
    for (let i = 0; i < 9; i++) near += W.tuft(1500 + i * 46 + r() * 20, 1080 - r() * 30, 70 + r() * 40, (r() - 0.5) * 14, 'color-mix(in srgb, var(--main) 70%, var(--second))');
    kit.stage.append(kit.h('<div class="ground"><div class="air"></div><div class="glow sawah-glow" style="left:-200px;top:-260px;width:1100px;height:900px"></div>' +
      '<svg class="art sawah-far" viewBox="0 0 1920 1080">' + W.hills(kit, 3, y0) + '<g class="sawah-mist">' + mist + '</g></svg>' +
      '<svg class="art sawah-mid" viewBox="0 0 1920 1080">' + W.paddy(kit, 3, y0, true) +
        '<g class="sawah-stake"><path d="M420 900 V700" style="stroke:var(--mud);stroke-width:9"/><path d="M420 712 L1920 690" style="stroke:var(--second);stroke-width:1.5;opacity:.5"/></g>' +
        '<ellipse class="sawah-ripple" cx="1380" cy="778" rx="60" ry="8" style="fill:none;stroke:var(--ground);stroke-width:3"/>' +
        '<g class="sawah-bird" transform="translate(1380 776)">' + W.egret('sawah-egret') + '</g>' +
        '<g class="sawah-refl" transform="translate(1380 780) scale(1 -0.5)" style="opacity:.18">' + W.egret('sawah-egret2') + '</g></svg>' +
      '<svg class="art sawah-near" viewBox="0 0 1920 1080"><path d="M1300 1080 Q1500 1010 1920 1000 V1080 Z" style="fill:var(--mud)"/><g class="sawah-tufts">' + near + '</g></svg>' +
      '<div class="edge"></div>' +
      '<div class="words" style="left:120px;top:120px;width:1300px"><h1 class="line sawah-title" style="font-size:150px">Mesin Tanam Padi v1</h1><p class="sub sawah-sub">Dari modul ke gerak: riset di sawah sendiri</p></div></div>'));
    const q = s => kit.stage.querySelector(s);
    Object.assign(this, { far: q('.sawah-far'), mid: q('.sawah-mid'), near: q('.sawah-near'), mist: q('.sawah-mist'), bird: q('.sawah-bird'), neck: q('.sawah-egret-neck'), legf: q('.sawah-egret-legf'), legb: q('.sawah-egret-legb'), refl: q('.sawah-refl'), rip: q('.sawah-ripple'), title: q('.sawah-title'), sub: q('.sawah-sub'), glow: q('.sawah-glow'), tufts: q('.sawah-tufts') });
  },
  render(t) {
    const push = eio(seg(t, 0, 8));
    this.far.style.transform = 'scale(' + lerp(1.0, 1.02, push) + ')';
    this.mid.style.transform = 'scale(' + lerp(1.01, 1.045, push) + ')';
    this.near.style.transform = 'translateX(' + lerp(0, -40, push) + 'px) scale(' + lerp(1.03, 1.08, push) + ')';
    this.mist.setAttribute('transform', 'translate(' + (t * 14).toFixed(1) + ' 0)');
    this.glow.style.opacity = 0.75 + 0.15 * Math.sin(t * 0.8);
    // kuntul melangkah pelan ke kiri, berhenti, lalu menunduk
    const walk = seg(t, 0.5, 5.5), x = 1380 - 120 * eio(walk), step = Math.sin(walk * Math.PI * 6) * (walk < 1 ? 1 : 0);
    this.bird.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + (776 - Math.abs(step) * 3).toFixed(1) + ')');
    this.refl.setAttribute('transform', 'translate(' + x.toFixed(1) + ' 780) scale(1 -0.5)');
    this.legf.setAttribute('transform', 'rotate(' + (step * 14).toFixed(1) + ' 0 -70)');
    this.legb.setAttribute('transform', 'rotate(' + (-step * 14).toFixed(1) + ' 0 -70)');
    const dip = eio(seg(t, 5.8, 7.0)) - eio(seg(t, 7.1, 7.9));
    this.neck.setAttribute('transform', 'translate(-30 -108) rotate(' + (-6 * Math.sin(t * 3) * (walk < 1 ? 1 : 0.2) - 38 * dip).toFixed(1) + ')');
    this.rip.setAttribute('cx', (x - 10).toFixed(1));
    this.rip.setAttribute('rx', (50 + 16 * Math.sin(t * 2.4)).toFixed(1));
    this.rip.style.opacity = 0.5 + 0.3 * Math.sin(t * 2.4);
    this.tufts.setAttribute('transform', 'skewX(' + (1.5 * Math.sin(t * 1.3)).toFixed(2) + ')');
    TextFx.fadeFromRight(this.title, t, -0.6, { stagger: 0.12, dur: 0.6, dx: 30 });
    this.sub.style.opacity = eo(seg(t, 0.9, 1.6));
    this.sub.style.transform = 'translateY(' + lerp(16, 0, eo(seg(t, 0.9, 1.6))) + 'px)';
  },
});