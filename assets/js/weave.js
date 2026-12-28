/* Draws a Sudanese woven tabag (dyed palm coils) on a canvas. Used by the site and by the picture maker. */
(function (w) {
  const P = {
    karkade: ['#E8C98A', '#8E1238', '#D9601A', '#2A1020', '#1E6B4A'],
    night: ['#E8C98A', '#5B2A78', '#C2185B', '#2A1020', '#E0A326'],
    green: ['#E8C98A', '#1E6B4A', '#D9601A', '#2A1020', '#8E1238'],
    sun: ['#E8C98A', '#D9601A', '#8E1238', '#2A1020', '#5B2A78'],
    plain: ['#E8C98A', '#D3A95E', '#8E1238', '#7A5426', '#D3A95E']
  };
  const tri = (x) => { x = x - Math.floor(x); return x < .5 ? x * 2 : 2 - x * 2; };
  const M = [
    (t, a) => t < .16 ? (t < .08 ? 3 : 2) : t > .93 ? 3 : t < .56 ? (tri(a * 8) > (t - .16) / .4 ? 1 : 0) : t < .62 ? 3 : (tri(a * 16) > (t - .62) / .31 ? 2 : tri(a * 16 + .5) > 1 - (t - .62) / .5 ? 4 : 0),
    (t, a) => t < .12 ? 1 : t > .92 ? 1 : t < .5 ? (tri(a * 6 + t * .9) > .52 ? 1 : tri(a * 6 + t * .9) > .34 ? 3 : 0) : t < .56 ? 2 : (tri(a * 12 - t * 1.4) > .55 ? 2 : tri(a * 12 - t * 1.4) > .36 ? 4 : 0),
    (t, a) => { if (t < .1) return 3; if (t > .94) return 2; const k = Math.floor(t * 5), u = t * 5 - k, d = Math.abs(u - .5) * 2; return tri(a * (6 + k * 4) + (k % 2) * .5) > d * .85 + .1 ? [1, 2, 4, 1, 2][k] : (d > .86 ? 3 : 0); },
    (t, a) => t < .14 ? 2 : t > .93 ? 3 : (tri(a * 10) > Math.abs(t - .5) * 2 ? (tri(a * 10) > Math.abs(t - .5) * 2 + .3 ? 2 : 1) : t < .5 ? 0 : 4 * (tri(a * 30) > .6))
  ];
  w.weave = function (c, cx, cy, R, o) {
    o = o || {}; const pal = P[o.pal || 'karkade'], m = M[o.m || 0], r0 = o.r0 || 0, n = o.rings || 22, h = (R - r0) / n;
    c.save(); c.translate(cx, cy);
    for (let i = 0; i < n; i++) {
      const r = r0 + h * i, mid = r + h / 2, cells = Math.max(10, Math.round(2 * Math.PI * mid / (h * .62))), st = 2 * Math.PI / cells, t = (r0 ? .0 : 0) + (i + .5) / n;
      for (let j = 0; j < cells; j++) {
        c.fillStyle = pal[m(t, (j + .5) / cells)] || pal[0];
        c.beginPath(); c.arc(0, 0, r + h + .3, j * st, (j + 1) * st + .004); c.arc(0, 0, Math.max(0, r), (j + 1) * st + .004, j * st, true); c.closePath(); c.fill();
      }
      c.lineWidth = Math.max(.5, h * .1); c.strokeStyle = 'rgba(30,8,16,.28)';
      c.beginPath(); for (let j = 0; j < cells; j++) { const a = j * st, b = a + st * .55; c.moveTo(Math.cos(a) * r, Math.sin(a) * r); c.lineTo(Math.cos(b) * (r + h), Math.sin(b) * (r + h)); } c.stroke();
      const g = c.createRadialGradient(0, 0, Math.max(0, r), 0, 0, r + h);
      g.addColorStop(0, 'rgba(20,4,10,.42)'); g.addColorStop(.35, 'rgba(255,245,225,.2)'); g.addColorStop(.6, 'rgba(255,245,225,.06)'); g.addColorStop(1, 'rgba(20,4,10,.36)');
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, r + h, 0, 7); if (r > 0) c.arc(0, 0, r, 7, 0, true); c.fill();
    }
    const s = c.createLinearGradient(-R, -R, R, R); s.addColorStop(0, 'rgba(255,246,225,.22)'); s.addColorStop(.5, 'rgba(255,255,255,0)'); s.addColorStop(1, 'rgba(20,2,12,.3)');
    c.fillStyle = s; c.beginPath(); c.arc(0, 0, R, 0, 7); if (r0) c.arc(0, 0, r0, 7, 0, true); c.fill(); c.restore();
  };
})(window);
