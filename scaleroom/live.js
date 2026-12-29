// The clay desk, kept alive in stop motion: eight frames a second, like a hand-moved set.
// Every position is in the desk picture's own pixels.
window.DeskLive = (() => {
  const FPS = 8, calm = matchMedia('(prefers-reduced-motion:reduce)').matches, plant = new Image();
  const SPOT = {
    wide: {x: 1960, y: 1150, w: 728, h: 480, steam: [[2066, 1616, 176, 34, .9], [2100, 1614, 262, 40, 0]], plant: [2156, 1210, 532, 412], lamp: [448, 1352, 520]},
    tall: {x: 860, y: 1640, w: 300, h: 420, steam: [[972, 2046, 170, 32, .9], [1006, 2046, 262, 38, 0]], lamp: [175, 1715, 420]}
  };
  const wob = (a, b) => {const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return (v - Math.floor(v)) * 2 - 1;};

  // One ribbon of steam: a soft clay strip that winds upwards, thin at both ends
  function ribbon(g, [bx, by, tall, wide, off], n) {
    const N = 26, a = [], b = [], turn = n * .42 + off, high = tall * (1 + .1 * Math.sin(n * .3 + off));
    for (let i = 0; i <= N; i++) {
      const u = i / N, x = bx + Math.sin(u * 6.4 - turn) * (9 + 20 * u) + u * 14 * Math.sin(n * .13 + off), y = by - u * high;
      const half = wide / 2 * Math.sin(Math.PI * Math.min(1, u * .93 + .07)) ** .75 * (1 - .35 * u) * (1 + .09 * wob(i >> 2, n + off));
      a.push([x - half, y]); b.unshift([x + half, y]);
    }
    const path = d => {const p = [...a, ...b]; g.beginPath(); p.forEach(([x, y], i) => {const [q, r] = p[(i + 1) % p.length]; g.quadraticCurveTo(x + d, y, (x + q) / 2 + d, (y + r) / 2);}); g.closePath();};
    const fade = (c, k) => {const f = g.createLinearGradient(0, by, 0, by - high); f.addColorStop(0, `rgba(${c},0)`); f.addColorStop(.16, `rgba(${c},${k})`); f.addColorStop(.7, `rgba(${c},${k * .85})`); f.addColorStop(1, `rgba(${c},${k * .25})`); return f;};
    path(3); g.fillStyle = fade('176,74,20', .28); g.fill();
    path(0); g.fillStyle = fade('255,206,164', .62); g.fill();
    g.lineWidth = 3; g.lineCap = 'round'; g.strokeStyle = fade('255,240,222', .6); g.beginPath();
    a.slice(3, -4).forEach(([x, y], i) => g[i ? 'lineTo' : 'moveTo'](x + 5, y)); g.stroke();
  }
  // Small puffs that pinch off the top and float away
  function puffs(g, [bx, by, tall], n) {
    for (let i = 0; i < 3; i++) {
      const t = (n + i * 9) % 27, u = t / 27, r = 9 * Math.sin(Math.PI * Math.min(1, u + .12)) * (1 + .12 * wob(i, n)); if (r < 1) continue;
      const x = bx + 12 + Math.sin(n * .3 + i * 2) * 14 + i * 5, y = by - tall * .98 - u * 74;
      g.globalAlpha = .55 * (1 - u); g.fillStyle = '#b04a14'; g.beginPath(); g.ellipse(x + 2, y + 2, r, r * .86, 0, 0, 7); g.fill();
      g.fillStyle = '#ffd3ab'; g.beginPath(); g.ellipse(x, y, r, r * .86, 0, 0, 7); g.fill(); g.globalAlpha = 1;
    }
  }

  return function (canvas, glow) {
    const g = canvas.getContext('2d'); let S = null, n = 0, timer = 0;
    function tick() {
      n++; if (!S) return; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, S.w, S.h); g.translate(-S.x, -S.y);
      if (S.plant && plant.complete && plant.naturalWidth) {const [x, y, w, h] = S.plant, k = (n >> 1) % 8; g.drawImage(plant, k % 4 * w, (k >> 2) * h, w, h, x, y, w, h);}
      S.steam.forEach(s => ribbon(g, s, n)); puffs(g, S.steam[1], n);
      const dip = wob(n >> 1, 7) > .86 ? -.3 : 0; glow.style.opacity = calm ? .4 : .5 + .16 * Math.sin(n * .45) + .1 * wob(n, 3) + dip;
    }
    plant.addEventListener('load', () => tick());
    new IntersectionObserver(e => {clearInterval(timer); if (e.at(-1).isIntersecting && !calm) timer = setInterval(() => document.hidden || tick(), 1000 / FPS);}).observe(canvas);
    return {
      // x, y, s: where the desk picture sits on the page and how big it is
      place(tallNow, x, y, s, hide) {
        const want = SPOT[tallNow ? 'tall' : 'wide']; if (want.plant && !plant.src) plant.src = 'plant.webp';
        if (S !== want) {S = want; canvas.width = S.w; canvas.height = S.h; const d = S.lamp[2] * 2; glow.style.width = glow.style.height = d + 'px'; tick();}
        canvas.style.transform = `translate(${x + S.x * s}px,${y + S.y * s}px) scale(${s})`;
        glow.style.transform = `translate(${x + (S.lamp[0] - S.lamp[2]) * s}px,${y + (S.lamp[1] - S.lamp[2]) * s}px) scale(${s})`;
        canvas.style.visibility = glow.style.visibility = hide ? 'hidden' : '';
      }
    };
  };
})();
