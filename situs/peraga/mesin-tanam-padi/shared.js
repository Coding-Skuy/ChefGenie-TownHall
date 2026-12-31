// Sawah pagi dan mekanisme four-bar. Adegan memanggil gambar-gambar ini; tidak ada yang menggambar ulang.
window.W = {
  // Four-bar lengan penanam (mm, y maju, z naik, pusat engkol di 0,0). Ukuran sama dengan gambar kerja.
  fb: (function () {
    const a = 49, b = 131, c = 80, gx = 2, gz = -142, u = 318, f = 150;
    function solve(th) {
      const Ay = a * Math.cos(th), Az = a * Math.sin(th), dy = gx - Ay, dz = gz - Az, L = Math.hypot(dy, dz);
      const x = (b * b - c * c + L * L) / (2 * L), h = Math.sqrt(Math.max(b * b - x * x, 0)), ey = dy / L, ez = dz / L;
      const By = Ay + ey * x - ez * h, Bz = Az + ez * x + ey * h, uy = (By - Ay) / b, uz = (Bz - Az) / b;
      return { A: [Ay, Az], B: [By, Bz], P: [Ay + uy * u - uz * f, Az + uz * u + uy * f] };
    }
    const path = []; let lo = 1e9, hi = -1e9, thBottom = 0, thTop = 0;
    for (let i = 0; i < 360; i++) { const th = i * Math.PI / 180, p = solve(th).P; path.push(p); if (p[1] < lo) { lo = p[1]; thBottom = th; } if (p[1] > hi) { hi = p[1]; thTop = th; } }
    const pathD = 'M' + path.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' L') + ' Z';
    return { a, b, c, gx, gz, u, f, S: 150, zc: 253, solve, path, pathD, thBottom, thTop, zmin: lo, zmax: hi };
  })(),
  // Satu rumpun bibit muda: tiga daun, tumbuh dari (x,y). s = tinggi px.
  tuft(x, y, s, lean, tone) {
    const l = lean || 0, c = tone || 'var(--leaf)';
    return '<path d="M' + x + ' ' + y + ' q' + (-s * 0.25 + l) + ' ' + (-s * 0.55) + ' ' + (-s * 0.42 + l) + ' ' + (-s * 0.9) + ' M' + x + ' ' + y + ' q' + (l * 0.6) + ' ' + (-s * 0.6) + ' ' + (s * 0.06 + l) + ' ' + (-s) + ' M' + x + ' ' + y + ' q' + (s * 0.22 + l) + ' ' + (-s * 0.5) + ' ' + (s * 0.4 + l) + ' ' + (-s * 0.8) + '" style="fill:none;stroke:' + c + ';stroke-width:' + Math.max(2, s * 0.09).toFixed(1) + ';stroke-linecap:round"/>';
  },
  // Bukit jauh dan pohon kelapa dari loop berbenih: sama di setiap frame.
  hills(kit, seed, y0) {
    const r = kit.rng(seed); let s = '<path class="hill-far" d="M0 ' + (y0 - 60) + ' Q300 ' + (y0 - 190) + ' 620 ' + (y0 - 90) + ' T1240 ' + (y0 - 120) + ' T1920 ' + (y0 - 80) + ' V' + (y0 + 10) + ' H0 Z" style="fill:var(--hill)"/>';
    s += '<path class="hill-near" d="M0 ' + (y0 - 10) + ' Q420 ' + (y0 - 70) + ' 900 ' + (y0 - 24) + ' T1920 ' + (y0 - 36) + ' V' + (y0 + 10) + ' H0 Z" style="fill:var(--hill2)"/><g class="palms">';
    for (let x = 40 + r() * 80; x < 1900; x += 140 + r() * 260) {
      const h = 90 + r() * 90, lean = (r() - 0.5) * 30, tx = x + lean, ty = y0 - 14 - h;
      s += '<path d="M' + x + ' ' + (y0 - 10) + ' Q' + (x + lean * 0.2) + ' ' + (y0 - h * 0.6) + ' ' + tx + ' ' + ty + '" style="fill:none;stroke:var(--palm);stroke-width:5"/>';
      for (let k = 0; k < 7; k++) { const ang = -Math.PI + k * Math.PI / 6 + (r() - 0.5) * 0.3, L = 34 + r() * 18, ex = tx + Math.cos(ang) * L, ey = ty + Math.sin(ang) * L * 0.6 + 14; s += '<path d="M' + tx + ' ' + ty + ' Q' + ((tx + ex) / 2) + ' ' + (ty - 12) + ' ' + ex.toFixed(1) + ' ' + ey.toFixed(1) + '" style="fill:none;stroke:var(--palm);stroke-width:6;stroke-linecap:round"/>'; }
    }
    return s + '</g>';
  },
  // Petak tergenang dari cakrawala ke depan: kilau air, pematang, dan rumpun padi jauh.
  paddy(kit, seed, y0, rows) {
    const r = kit.rng(seed + 7); let s = '<rect class="paddy-water" x="0" y="' + y0 + '" width="1920" height="' + (1080 - y0) + '" style="fill:var(--water)"/><g class="paddy-glints">';
    for (let i = 0; i < 26; i++) { const y = y0 + 8 + Math.pow(r(), 1.6) * (1080 - y0 - 20), w = 30 + r() * 140 * (0.4 + (y - y0) / 400); s += '<rect x="' + (r() * 1920).toFixed(0) + '" y="' + y.toFixed(0) + '" width="' + w.toFixed(0) + '" height="' + (2 + (y - y0) / 160).toFixed(1) + '" rx="2" style="fill:var(--ground);opacity:.7"/>'; }
    s += '</g><path class="paddy-dike" d="M0 ' + (y0 + 12) + ' L1920 ' + (y0 + 4) + ' L1920 ' + (y0 + 14) + ' L0 ' + (y0 + 22) + ' Z" style="fill:var(--mudlight)"/>';
    if (rows) { s += '<g class="paddy-far">'; for (let x = 0; x < 1940; x += 18) s += W.tuft(x + r() * 6, y0 - 2, 10 + r() * 5, 0, 'var(--hill2)'); s += '</g>'; }
    return s;
  },
};