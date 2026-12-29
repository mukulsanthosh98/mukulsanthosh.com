(() => {
  let A = {}; const IM = {}; let wait = null; // the clay pieces are fetched after the first screen is up
  const LEN = {lfg: 5000, siren: 5000}, COVER = 1000; // COVER: the screen underneath is fully hidden from here
  const load = () => wait || (wait = new Promise((ok, no) => {const s = document.createElement('script'); s.src = 'showart.js'; s.onload = () => {A = window.SHOWART || {}; BITS = Object.keys(A).filter((k) => k.startsWith('bit')); ok();}; s.onerror = no; document.head.append(s);}).then(() => Promise.all(Object.keys(A).map((k) => {const i = new Image(); i.src = A[k].u; IM[k] = i; return i.decode();}))).then(() => true, () => false));
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), at = (t, a, d) => cl((t - a) / d);
  const out = (x) => 1 - (1 - x) ** 3, inn = (x) => x * x * x, mix = (a, b, x) => a + (b - a) * x;
  const land = (x) => (x >= 1 ? 1 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2); // past the mark, then back
  const ring = (t, f, k) => (t <= 0 ? 0 : Math.sin(t * f) * Math.exp(-t * k)); // t in seconds
  const rnd = (n) => {const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x);};
  let BITS = [];

  function sprite(g, k, x, y, w, rot = 0, sx = 1, sy = 1) {const i = IM[k]; if (!i || !i.naturalWidth) return; const h = w * i.naturalHeight / i.naturalWidth; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); g.drawImage(i, -w / 2, -h / 2, w, h); g.restore();}
  // a soft shadow of a piece, made once: paint(q, w) draws its shape w wide; blur is a share of its width
  const SOFT = {};
  function soft(g, key, ar, blur, paint, w, dy, a) {
    const W = 180, id = key + '|' + ar.toFixed(2) + '|' + Math.round(blur * 60); let m = SOFT[id];
    if (!m) {const B = blur * W, P = Math.ceil(B * 1.6), c = m = SOFT[id] = document.createElement('canvas'); m.width = W + P * 2; m.height = Math.ceil(W * ar) + P * 2; m.pad = P; const q = c.getContext('2d'); q.shadowColor = '#000'; q.shadowBlur = B; q.shadowOffsetX = 4000; q.translate(P - 4000 + W / 2, P + W * ar / 2); paint(q, W);}
    const z = w / W; g.save(); g.globalAlpha *= a; g.drawImage(m, -w / 2 - m.pad * z, -w * ar / 2 - m.pad * z + dy, m.width * z, m.height * z); g.restore();
  }
  function cast(g, k, x, y, w, rot, sx, sy, blur, dy, a) {const i = IM[k]; if (!i || !i.naturalWidth) return; const ar = i.naturalHeight / i.naturalWidth; g.save(); g.translate(x, y); g.rotate(rot); g.scale(sx, sy); soft(g, k, ar, blur / w, (q, W) => q.drawImage(i, -W / 2, -W * ar / 2, W, W * ar), w, dy, a); g.restore();}
  function glow(g, x, y, r, c, a) {if (a <= 0) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .38})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2);}
  let CONE = {};
  function cone(g, x, y, len, half, rot, c, a) {
    if (a <= .004) return; let m = CONE[c]; if (!m) {const W = 256, H = 192, q = (m = CONE[c] = document.createElement('canvas')).getContext('2d'); m.width = W; m.height = H; const d = q.createImageData(W, H), [r, gg, b] = c.split(',').map(Number);
      for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {const X = (i + 4) / W, Y = Math.abs((j + .5) / H * 2 - 1) / (X * .92 + .08), s = Y >= 1 ? 0 : (1 - Y * Y) ** 1.6, f = (1 - (i + 1) / W) ** 1.35, hot = s * f * f * .75, n = (j * W + i) * 4; d.data[n] = r + (255 - r) * hot; d.data[n + 1] = gg + (225 - gg) * hot; d.data[n + 2] = b + (170 - b) * hot; d.data[n + 3] = 255 * s * f;} q.putImageData(d, 0, 0);}
    const hh = Math.tan(half) * len; g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha = Math.min(1, a); g.drawImage(m, 0, -hh, len, hh * 2); g.restore();
  }
  function rr(g, x, y, w, h, r) {g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();}
  function set(g, k, w, h, zoom, dy) {
    const i = IM[k], iw = i.naturalWidth, ih = i.naturalHeight, tall = h > w * 1.15, s = (tall ? w * 1.75 / iw : Math.max(w / iw, h / ih)) * zoom, x = w / 2 - iw * s / 2, y = (tall ? h * .5 : h / 2) - ih * s / 2 + dy;
    g.drawImage(i, x, y, iw * s, ih * s);
    if (tall) for (const [a, b] of [[y, y + ih * s * .28], [y + ih * s, y + ih * s * .8]]) {const q = g.createLinearGradient(0, a, 0, b); q.addColorStop(0, '#0d0705'); q.addColorStop(1, 'rgba(13,7,5,0)'); g.fillStyle = q; g.fillRect(0, Math.min(a, b) - 2, w, Math.abs(b - a) + 4);}
    return {x, y, s};
  }
  const greys = new WeakMap();
  function grey(p) {let c = greys.get(p); if (!c) {const w = 320, h = Math.round(w * p.naturalHeight / p.naturalWidth); c = document.createElement('canvas'); c.width = w; c.height = h; const q = c.getContext('2d'); q.drawImage(p, 0, 0, w, h); q.globalCompositeOperation = 'saturation'; q.fillStyle = '#777'; q.fillRect(0, 0, w, h); greys.set(p, c);} return c;}
  function card(g, p, x, y, ch, o) {
    const ar = cl(p.naturalWidth / p.naturalHeight, .5, 1.1), h = ch, w = ch * ar, b = h * .032, r = h * .045, turn = Math.cos(o.spin || 0), back = turn < 0, T = h * .035;
    g.save(); g.translate(x, y); if (o.pin) {g.translate(o.pin[0] * w, o.pin[1] * h); g.rotate(o.rot || 0); g.translate(-o.pin[0] * w, -o.pin[1] * h);} else g.rotate(o.rot || 0);
    g.scale((Math.abs(turn) * .97 + .03) * (o.sx || 1), o.sy || 1);
    {const K = g.k || 1, fw = w + b * 2, far = (h + b * 2) / fw; soft(g, 'card', far, h * .12 / K / fw, (q, W) => {q.fillStyle = '#000'; rr(q, -W / 2, -W * far / 2, W, W * far, r / fw * W); q.fill();}, fw, h * .05 / K, .55);}
    for (let i = 5; i >= 0; i--) {g.fillStyle = i ? o.edge : o.face; rr(g, -w / 2 - b + T * i / 5, -h / 2 - b + T * i / 5, w + b * 2, h + b * 2, r); g.fill();}
    g.save(); rr(g, -w / 2, -h / 2, w, h, r * .7); g.clip();
    if (back) {g.fillStyle = '#e8873f'; g.fillRect(-w / 2, -h / 2, w, h); sprite(g, 'bit4', 0, 0, w * .6);} else {
      const fit = (im, a) => {if (a <= 0) return; const s = Math.max(w / im.width, h / im.height); g.globalAlpha = a; g.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); g.globalAlpha = 1;};
      fit(p, 1); if (o.grey) fit(grey(p), o.grey);
      if (o.shine != null && o.shine > 0 && o.shine < 1) {const q = g.createLinearGradient(-w * 1.2 + o.shine * w * 2.6, -h / 2, -w * .6 + o.shine * w * 2.6, -h * .2); q.addColorStop(0, 'rgba(255,250,235,0)'); q.addColorStop(.5, 'rgba(255,250,235,.6)'); q.addColorStop(1, 'rgba(255,250,235,0)'); g.fillStyle = q; g.fillRect(-w / 2, -h / 2, w, h);}
      if (o.dark) {g.fillStyle = `rgba(8,4,3,${o.dark})`; g.fillRect(-w / 2, -h / 2, w, h);}
    }
    g.restore(); g.restore(); return w;
  }
  const SEAT = .825;
  function crown(cx, y, ch, p, rot, sy, c, s) {
    const cw = Math.min(ch * .5, ch * cl(p.naturalWidth / p.naturalHeight, .5, 1.1) * .82), top = -ch * .532 * sy, q = s > 0 ? ring(s, 24, 6) * .16 : 0, tip = ring(Math.max(0, s), 13, 3.6) * .13 + (1 - c) * -.5, fall = (1 - (inn(c) * .5 + c * .5)) * (y + top + cw);
    return (g, k) => {
      const i = IM[k], hh = cw * i.naturalHeight / i.naturalWidth; g.save(); g.translate(cx, y); g.rotate(rot); g.translate(0, top - fall); g.rotate(tip); g.scale(1 + q, 1 - q);
      if (k === 'crownf' && c > 0) {const ar = hh / cw; g.save(); g.translate(0, hh / 2 - hh * SEAT); soft(g, k, ar, .07, (q, W) => q.drawImage(i, -W / 2, -W * ar / 2, W, W * ar), cw, cw * .035, .5 * c); g.restore();}
      g.drawImage(i, -cw / 2, -hh * SEAT, cw, hh); g.restore();
    };
  }
  function word(g, pre, n, cx, cy, ww, t, t0, gap, wave, tall) {
    let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0; for (let i = 0; i < n; i++) {const b = A[pre + i].b; x0 = Math.min(x0, b[0]); x1 = Math.max(x1, b[2]); y0 = Math.min(y0, b[1]); y1 = Math.max(y1, b[3]);}
    const s = ww / (x1 - x0), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
    for (let i = 0; i < n; i++) {
      const a = t0 + i * gap, k = at(t, a, 230); if (k <= 0) continue; const b = A[pre + i].b, sec = (t - a - 230) / 1000, q = sec > 0 ? ring(sec, 26, 7) * .16 : 0;
      const z = mix(tall ? 1.6 : 2.5, 1, inn(k) * .35 + k * .65), x = cx + ((b[0] + b[2]) / 2 - mx) * s, y = cy + ((b[1] + b[3]) / 2 - my) * s, hop = wave * Math.max(0, Math.sin((t - a) / 1000 * 5.2 - i * .55)) * at(t, t0 + n * gap + 500, 300);
      g.save(); g.globalAlpha = cl(k * 7); const P = [mix(cx, x, .4 + .6 * k), mix(cy - ww * .28, y, inn(k) * .4 + k * .6) - hop, (b[2] - b[0]) * s * z, (1 - k) * (rnd(i + 3) - .5) * 1.1 + ring(Math.max(0, sec), 17, 5) * .05, 1 + q, 1 - q], K = g.k || 1; if (k >= 1) cast(g, pre + i, ...P, ww * .022 / K, ww * .014 / K, .5); sprite(g, pre + i, ...P); g.restore();
    }
  }
  function dust(g, x, y, t, a, r, c) {const k = at(t, a, 620); if (k <= 0 || k >= 1) return; for (let i = 0; i < 12; i++) {const d = (i / 11 - .5) * 2, e = out(k); glow(g, x + d * r * (1 + e * .9), y - Math.abs(Math.sin(i * 2.1)) * r * .3 * e, r * (.22 + .3 * e), c, .34 * (1 - k));}}
  function shake(t, hits, s) {let x = 0, y = 0; for (const [a, p] of hits) {const d = (t - a) / 1000; if (d > 0 && d < .5) {x += Math.sin(d * 71 + a) * p * Math.exp(-d * 9); y += Math.cos(d * 83 + a) * p * Math.exp(-d * 9);}} return [x * s, y * s];}
  function caption(g, w, h, y, d, k, u) {
    if (k <= 0) return; g.save(); g.globalAlpha = k; const f = (n, z) => `${n} ${z}px Figtree, sans-serif`; let z = 17 * u; g.font = f(700, z); let a = g.measureText(d.name).width; const g2 = 10 * u; g.font = f(500, z); let b = g.measureText(d.line).width; const max = w * .9, two = a + b + g2 > max;
    g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.shadowColor = 'rgba(0,0,0,.8)'; g.shadowBlur = 8 * u; y += (1 - out(k)) * 14 * u;
    if (two) {g.textAlign = 'center'; g.font = f(700, z); g.fillText(d.name, w / 2, y - 11 * u, max); g.font = f(500, z * .92); g.fillText(d.line, w / 2, y + 11 * u, max);} else {g.textAlign = 'left'; const x = (w - a - b - g2) / 2; g.font = f(700, z); g.fillText(d.name, x, y); g.font = f(500, z); g.fillStyle = 'rgba(255,255,255,.86)'; g.fillText(d.line, x + a + g2, y);} g.restore();
  }
  function iris(g, w, h, r, cx, cy) {g.save(); g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.restore();}

  function lfg(g, w, h, t, d) {
    const tall = h > w * 1.15, u = Math.min(w / 584, tall ? 1 : h / 359) * (tall ? 1.35 : 1), cx = w / 2, R = Math.hypot(w, h), L0 = 1560, G = 125, LAST = L0 + 5 * G + 230;
    const [qx, qy] = shake(t, [[1130, 7], [L0 + 230, 4], [L0 + G + 230, 4], [L0 + G * 2 + 230, 5], [LAST - 2 * G, 5], [LAST - G, 6], [LAST, 13]], u); g.save(); g.translate(qx, qy);
    const S = set(g, 'stage', w, h, 1.06 + .1 * (1 - out(at(t, 250, 1500))) + .05 * at(t, LAST, 2400), 0), px = (x) => S.x + x * S.s, py = (y) => S.y + y * S.s;
    const on = at(t, 420, 90) * (t > 530 && t < 590 ? .35 : 1); g.fillStyle = `rgba(10,5,3,${.86 * (1 - on)})`; g.fillRect(-20, -20, w + 40, h + 40);
    g.globalCompositeOperation = 'lighter';
    const party = at(t, LAST, 200), ch = tall ? Math.min(h * .4, w * 1.1) : h * .54, cy = tall ? h * .4 : h * .485;
    if (party > 0) { // light bursting out from behind the card
      g.save(); g.translate(cx, cy); g.rotate(t / 1000 * .5); const n = 12, far = R * .7; for (let i = 0; i < n; i++) cone(g, 0, 0, far, i % 2 ? .13 : .2, i / n * 6.283, '255,178,84', (i % 2 ? .5 : .75) * party); g.restore();
      glow(g, cx, cy, R * .62, '255,226,160', .85 * (1 - at(t, LAST, 420)));
    }
    if (on > 0) for (const [i, b] of A.stage.bulbs.filter((b) => b[1] < 500 && !(b[1] > 118 && b[1] < 126 && b[0] > 200 && b[0] < 800)).entries()) {const p = party > 0 ? (Math.floor(t / 110) + i) % 3 === 0 : (Math.floor(t / 260) + i) % 2 === 0; glow(g, px(b[0]), py(b[1]), 46 * S.s, '255,205,120', on * (p ? .95 : .15));}
    for (const [x, o] of [[287, 0], [738, 2]]) glow(g, px(x), py(124), 120 * S.s, '255,214,140', on * (.5 + .15 * Math.sin(t / 240 + o)));
    g.globalCompositeOperation = 'source-over';
    const wy = tall ? h * .72 : h * .81, rain = (front) => {for (let i = 0; i < 46; i++) {if ((i % 3 === 0) !== front) continue; const a = LAST - 30 + rnd(i) * 90, s = (t - a) / 1000; if (s <= 0) continue; const ang = -Math.PI / 2 + (rnd(i + 50) - .5) * 2.7, v = (330 + rnd(i + 90) * 430) * u * (tall ? 1.25 : 1), drag = (1 - Math.exp(-s * 1.7)) / 1.7;
      const x = cx + Math.cos(ang) * v * drag * 1.25 + Math.sin(s * 3 + i) * 7 * u, y = (front ? wy : cy) + Math.sin(ang) * v * (front ? 1.35 : 1) * drag + 205 * u * s * s * .62; if (y > h + 40 * u) continue; const z = (front ? 34 : 24) * u * (.75 + rnd(i + 7) * .6), k = BITS[i % BITS.length], coin = i % BITS.length < 3; sprite(g, k, x, y, z, coin ? .2 : s * (rnd(i + 20) - .5) * 9, coin ? Math.cos(s * 9 + i) : 1, 1);}};
    rain(false);
    const f = at(t, 620, 510), s2 = (t - 1130) / 1000, sq = s2 > 0 ? ring(s2, 21, 6.5) * .13 : 0, lift = party * 5 * u * Math.sin(t / 1000 * 2.6);
    if (f > 0) {
      dust(g, cx, cy + ch * .52, t, 1120, ch * .42, '255,220,170');
      const y = mix(-ch, cy, inn(f) * .55 + f * .45) + ch * .5 * sq + lift, rot = (1 - f) * -.5 + ring(Math.max(0, s2), 9, 2.6) * .07 + .022 * Math.sin(t / 1000 * 1.9) * party;
      const c = at(t, 1290, 210), s3 = (t - 1500) / 1000, cr = c > 0 && crown(cx, y, ch, d.pic, rot, 1 - sq, c, s3);
      if (cr) cr(g, 'crown');
      card(g, d.pic, cx, y, ch, {spin: (1 - f) * Math.PI * 4, rot, sx: 1 + sq, sy: 1 - sq, edge: '#c9662a', face: '#f6e8cf', shine: at(t, LAST + 260, 800)});
      if (cr) cr(g, 'crownf');
    }
    word(g, 'lfg', 6, cx, wy, tall ? Math.min(w * .86, 560 * u) : Math.min(w * .5, 330 * u), t, L0, G, (tall ? 9 : 6) * u, tall); rain(true);
    const q = g.createLinearGradient(0, h - 74 * u, 0, h); q.addColorStop(0, 'rgba(10,5,3,0)'); q.addColorStop(1, 'rgba(10,5,3,.86)'); g.globalAlpha = at(t, LAST, 250); g.fillStyle = q; g.fillRect(-20, h - 74 * u, w + 40, 94 * u); g.globalAlpha = 1;
    g.restore(); caption(g, w, h, tall ? h * .872 : h - 21 * u, d, at(t, LAST + 120, 320), u * (tall ? 1.35 : 1));
    return [cx, cy];
  }

  function siren(g, w, h, t, d) {
    const tall = h > w * 1.15, u = Math.min(w / 584, tall ? 1 : h / 359) * (tall ? 1.35 : 1), R = Math.hypot(w, h), L0 = 1750, G = 150, LAST = L0 + 4 * G + 230, SNAP = LAST + 40;
    const [qx, qy] = shake(t, [[700, 9], [L0 + 230, 4], [L0 + G + 230, 4], [L0 + G * 2 + 230, 5], [LAST - G, 6], [LAST, 13]], u); g.save(); g.translate(qx, qy);
    set(g, 'wall', w, h, 1.12 - .06 * at(t, 300, 4500), 0); g.fillStyle = 'rgba(6,3,3,.3)'; g.fillRect(-20, -20, w + 40, h + 40);
    const lw = (tall ? 128 : 134) * u, lx = tall ? w * .24 : w * .16, ly0 = tall ? h * .565 : h * .515, drop = at(t, 420, 280), s0 = (t - 700) / 1000, lq = s0 > 0 ? ring(s0, 23, 7) * .14 : 0, ly = mix(-lw, ly0, inn(drop) * .6 + drop * .4) + lw * .4 * lq, lit = at(t, 860, 60) * (t > 960 && t < 1030 ? .3 : 1);
    const th = (t - 860) / 1000 * 4.1, dome = ly - lw * .2, ch = tall ? Math.min(h * .4, w * 1.1) : h * .66, cx = tall ? w * .6 : w * .6, cy = tall ? h * .3 : h * .39;
    const near = Math.sin(th), hit = lit * Math.max(0, Math.cos(th)) ** 1.5; // hit: how much of it lies on the ad
    const beams = (al) => {if (!lit) return; g.save(); g.globalCompositeOperation = 'lighter'; for (const o of [0, Math.PI]) {const c = Math.cos(th + o), n = Math.sin(th + o), len = R * (Math.abs(c) * .95 + .12), wd = .24 + .5 * Math.max(0, n), a = al * lit * (.35 + .65 * Math.abs(c)) * (n < -.55 ? .4 : 1); cone(g, lx, dome, len, wd, c >= 0 ? -.2 : Math.PI + .2, '255,44,22', a);} g.restore();};
    beams(1);
    const sn = (t - SNAP) / 1000, fall = sn > 0 ? .42 * (1 - Math.cos(sn * 6.4) * Math.exp(-sn * 1.7)) : 0, gr = at(t, SNAP, 350), jit = drop >= 1 ? ring(s0, 40, 6) * .03 : 0, ap = at(t, 300, 260);
    if (ap > 0) {g.save(); g.globalAlpha = ap; const cw = card(g, d.pic, cx, cy, ch, {rot: -.035 + jit + fall, pin: [-.44, -.46], edge: '#2a1411', face: '#d8ccbb', grey: gr, dark: cl(.62 - .62 * hit - .12 * Math.max(0, near) * lit + gr * .02, 0, .7) * (t > SNAP ? .75 : 1)});
      for (const [i, k] of [[-1, 0], [1, at(t, SNAP, 520)]]) {const nx = cx + i * cw * .44, ny = cy - ch * .46 + k * k * h * .9; g.save(); g.translate(nx + k * 30 * u, ny); g.rotate(k * 9); const q = g.createRadialGradient(-2 * u, -2 * u, 0, 0, 0, 7 * u); q.addColorStop(0, '#fff3dc'); q.addColorStop(.5, '#b9ab98'); q.addColorStop(1, '#4b4038'); g.fillStyle = q; g.beginPath(); g.arc(0, 0, 6.5 * u, 0, 7); g.fill(); g.restore();} g.restore();}
    beams(.34);
    if (drop > 0) {dust(g, lx, ly0 + lw * .55, t, 690, lw * .6, '190,150,140'); g.save(); g.shadowColor = 'rgba(0,0,0,.6)'; g.shadowBlur = 18 * u; g.shadowOffsetY = 8 * u; sprite(g, 'lamp', lx, ly, lw, (1 - drop) * -.4 + ring(Math.max(0, s0), 15, 4) * .1, 1 + lq, 1 - lq); g.restore();
      g.save(); g.globalCompositeOperation = 'lighter'; glow(g, lx, dome, lw * (.9 + .9 * Math.max(0, near)), '255,70,34', lit * (.35 + .5 * Math.max(0, near) ** 3)); glow(g, lx, dome, lw * .35, '255,225,170', lit * .9 * Math.max(0, near) ** 5); glow(g, w / 2, h / 2, R * .7, '255,40,20', lit * .16 * Math.max(0, near) ** 3); g.restore();}
    word(g, 'stop', 5, w / 2, tall ? h * .72 : h * .735, Math.min(w * .84, 500 * u), t, L0, G, 0, tall);
    for (let i = 0; i < 16; i++) {const s = (t - LAST) / 1000; if (s <= 0) break; const a = -Math.PI * rnd(i), v = (120 + 230 * rnd(i + 5)) * u; g.fillStyle = ['#5a3a34', '#8c2a1c', '#d8ccbb'][i % 3]; const x = w * .82 + Math.cos(a) * v * s, y = h * .72 + Math.sin(a) * v * s + 420 * u * s * s, z = (3 + 5 * rnd(i + 9)) * u; g.save(); g.translate(x, y); g.rotate(s * 8 + i); rr(g, -z / 2, -z / 2, z, z, z * .3); g.fill(); g.restore();}
    const q = g.createLinearGradient(0, h - 74 * u, 0, h); q.addColorStop(0, 'rgba(6,2,2,0)'); q.addColorStop(1, 'rgba(6,2,2,.9)'); g.globalAlpha = at(t, LAST, 250); g.fillStyle = q; g.fillRect(-20, h - 74 * u, w + 40, 94 * u); g.globalAlpha = 1;
    g.restore(); caption(g, w, h, tall ? h * .89 : h - 21 * u, d, at(t, LAST + 120, 320), u * (tall ? 1.35 : 1));
    return [cx, cy];
  }

  function draw(g, w, h, kind, t, d) {
    const R = Math.hypot(w, h), end = LEN[kind]; g.setTransform(g.k, 0, 0, g.k, 0, 0); g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.fillStyle = '#0d0705'; g.fillRect(0, 0, w, h);
    const [cx, cy] = t < 280 ? [w / 2, h / 2] : (kind === 'siren' ? siren : lfg)(g, w, h, t, d);
    if (t < 280) iris(g, w, h, R * .56 * (1 - inn(t / 280)), w / 2, h / 2);
    const x = at(t, end - 480, 480); if (x > 0) iris(g, w, h, x < .3 ? h * .16 * out(x / .3) : mix(h * .16, R, inn((x - .3) / .7)), cx, cy);
  }
  window.HubShow = {load, draw, LEN, COVER};
})();
