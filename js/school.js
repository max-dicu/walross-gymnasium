'use strict';
// WALROSS GYMNASIUM – Schulgebäude: Altbau (A, 3 Etagen), Glasgang im 1. OG, Neubau (B, 3 Etagen), Wald, Hof, Schild
// Einheiten: Meter. Etagenhöhe H = 3.6. Altbau: x 0…64, z 0…16. Glasgang: x 64…80, z 6…10 (1. OG). Neubau: x 80…104, z 2…14.
(function () {
  const T = THREE, WG = window.WG = window.WG || {};
  const H = 3.6; WG.H = H; const R = (a, b) => a + Math.random() * (b - a), V = (x, y, z) => new T.Vector3(x, y, z);
  // ---------- Texturen (Farbe + Normal aus Höhenbild) ----------
  function cv(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
  function nrm(c, k) { const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d'), im = g.createImageData(w, h), d = im.data; const L = (x, y) => { x = (x + w) % w; y = (y + h) % h; const i = (y * w + x) * 4; return (s[i] + s[i + 1] + s[i + 2]) / 765; }; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (L(x + 1, y) - L(x - 1, y)) * k, dy = (L(x, y + 1) - L(x, y - 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4; d[i] = (-dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255; } g.putImageData(im, 0, 0); return o; }
  const noise = (g, w, h, n, a, col) => { for (let i = 0; i < n; i++) { g.fillStyle = `rgba(${col || (Math.random() < .5 ? '0,0,0' : '255,255,255')},${Math.random() * a})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); } };
  const stains = (g, w, h, n, c) => { for (let i = 0; i < n; i++) { const x = Math.random() * w, y = Math.random() * h, r = 10 + Math.random() * 50; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } };
  const TX = {}; function pbr(k, w, h, f, o) { if (TX[k]) return TX[k]; o = o || {}; const c = cv(w, h, f), m = new T.CanvasTexture(c); m.encoding = T.sRGBEncoding; const n = new T.CanvasTexture(nrm(c, o.b || 3)); for (const t of [m, n]) { t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 8; } TX[k] = { m, n }; return TX[k]; }
  const MT = {}; WG.mat = function (k) { if (MT[k]) return MT[k]; const S = (o) => new T.MeshStandardMaterial(o); let m;
    switch (k) {
      case 'wand': { const t = pbr('wand', 256, 256, (g, w, h) => { g.fillStyle = '#b8b098'; g.fillRect(0, 0, w, h); noise(g, w, h, 9000, .07); stains(g, w, h, 6, 'rgba(70,60,30,.22)'); for (let i = 0; i < 4; i++) { g.fillStyle = 'rgba(60,50,30,.15)'; g.fillRect(Math.random() * w, 0, 2 + Math.random() * 6, h * (.3 + Math.random() * .7)); } }, { b: 1.5 }); m = S({ map: t.m, normalMap: t.n, roughness: .92 }); break; }
      case 'wandUnten': { const t = pbr('wu', 256, 128, (g, w, h) => { g.fillStyle = '#3a5a52'; g.fillRect(0, 0, w, h); noise(g, w, h, 4000, .08); stains(g, w, h, 4, 'rgba(20,20,10,.3)'); for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(200,200,180,.12)'; g.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 14, 2); } }, { b: 2 }); m = S({ map: t.m, normalMap: t.n, roughness: .55 }); break; }
      case 'linoleum': { const t = pbr('lino', 256, 256, (g, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { const l = (x + y) % 2 ? 150 : 110; g.fillStyle = `rgb(${l},${l - 8},${l - 20})`; g.fillRect(x * 32, y * 32, 32, 32); } noise(g, w, h, 6000, .08); stains(g, w, h, 8, 'rgba(40,30,10,.25)'); for (let i = 0; i < 12; i++) { g.strokeStyle = 'rgba(0,0,0,.25)'; g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += R(-20, 20); y += R(-20, 20); g.lineTo(x, y); } g.stroke(); } }, { b: 2 }); m = S({ map: t.m, normalMap: t.n, roughness: .45 }); break; }
      case 'parkett': { const t = pbr('pk', 256, 256, (g, w, h) => { for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * 32; x < w + 64; x += 64) { const l = 90 + Math.random() * 40; g.fillStyle = `rgb(${l + 30},${l},${l - 30})`; g.fillRect(x - 64, y, 63, 15); } noise(g, w, h, 4000, .08); stains(g, w, h, 5, 'rgba(20,10,0,.3)'); }, { b: 2.5 }); m = S({ map: t.m, normalMap: t.n, roughness: .55 }); break; }
      case 'fliesen': { const t = pbr('fl', 256, 256, (g, w, h) => { g.fillStyle = '#5a5a56'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 32) { const l = 170 + Math.random() * 25; g.fillStyle = `rgb(${l},${l + 2},${l - 4})`; g.fillRect(x + 1, y + 1, 30, 30); } stains(g, w, h, 6, 'rgba(60,70,40,.3)'); noise(g, w, h, 3000, .06); }, { b: 3 }); m = S({ map: t.m, normalMap: t.n, roughness: .3 }); break; }
      case 'decke': { const t = pbr('dk', 256, 256, (g, w, h) => { g.fillStyle = '#c8c4b8'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 64) for (let x = 0; x < w; x += 64) { g.strokeStyle = 'rgba(60,60,50,.6)'; g.lineWidth = 2; g.strokeRect(x, y, 64, 64); for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(80,80,70,.4)'; g.fillRect(x + Math.random() * 64, y + Math.random() * 64, 1, 1); } } stains(g, w, h, 5, 'rgba(110,90,40,.35)'); }, { b: 2 }); m = S({ map: t.m, normalMap: t.n, roughness: .95 }); break; }
      case 'beton': { const t = pbr('bt', 256, 256, (g, w, h) => { g.fillStyle = '#7a7872'; g.fillRect(0, 0, w, h); noise(g, w, h, 12000, .1); stains(g, w, h, 8, 'rgba(30,30,20,.25)'); }, { b: 2.5 }); m = S({ map: t.m, normalMap: t.n, roughness: .9 }); break; }
      case 'fassade': { const t = pbr('fs', 256, 256, (g, w, h) => { g.fillStyle = '#5a4a40'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) for (let x = (y / 16 % 2) * 16; x < w + 32; x += 32) { const l = 90 + Math.random() * 40; g.fillStyle = `rgb(${l + 30},${l - 10},${l - 25})`; g.fillRect(x - 32 + 1, y + 1, 30, 14); } noise(g, w, h, 5000, .1); stains(g, w, h, 10, 'rgba(10,20,10,.35)'); }, { b: 4 }); m = S({ map: t.m, normalMap: t.n, roughness: .9 }); break; }
      case 'holz': { const t = pbr('hz', 256, 256, (g, w, h) => { g.fillStyle = '#7a5a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.strokeStyle = `rgba(40,20,8,${.1 + Math.random() * .25})`; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + R(-6, 6), w * .7, y + R(-6, 6), w, y); g.stroke(); } noise(g, w, h, 2000, .06); }, { b: 2 }); m = S({ map: t.m, normalMap: t.n, roughness: .6 }); break; }
      case 'tisch': m = S({ color: 0xc8b088, roughness: .45, map: pbr('hz', 0, 0).m }); break;
      case 'metall': m = S({ color: 0x6a7078, roughness: .45, metalness: .75 }); break;
      case 'rost': { const t = pbr('rs', 128, 128, (g, w, h) => { g.fillStyle = '#5a6068'; g.fillRect(0, 0, w, h); stains(g, w, h, 14, 'rgba(140,60,20,.5)'); noise(g, w, h, 3000, .12); }, { b: 3 }); m = S({ map: t.m, normalMap: t.n, roughness: .6, metalness: .6 }); break; }
      case 'spind': { const t = pbr('sp', 128, 256, (g, w, h) => { g.fillStyle = '#3a5a7a'; g.fillRect(0, 0, w, h); for (let y = 20; y < 60; y += 7) { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(30, y, 68, 3); } g.fillStyle = 'rgba(0,0,0,.4)'; g.fillRect(0, 0, 3, h); stains(g, w, h, 5, 'rgba(120,60,20,.35)'); noise(g, w, h, 1500, .1); }, { b: 3 }); m = S({ map: t.m, normalMap: t.n, roughness: .5, metalness: .5 }); break; }
      case 'tafel': m = S({ color: 0x1a2a20, roughness: .85 }); break;
      case 'glas': m = new T.MeshPhysicalMaterial({ color: 0x9ab0b8, roughness: .08, transparent: true, opacity: .18, clearcoat: 1, depthWrite: false }); break;
      case 'tuer': { const t = pbr('tr', 128, 256, (g, w, h) => { g.fillStyle = '#6a4a32'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(20,10,0,.5)'; g.lineWidth = 3; g.strokeRect(14, 14, w - 28, 100); g.strokeRect(14, 136, w - 28, 104); noise(g, w, h, 2000, .1); stains(g, w, h, 4, 'rgba(0,0,0,.3)'); }, { b: 3 }); m = S({ map: t.m, normalMap: t.n, roughness: .6 }); break; }
      case 'lampe': m = new T.MeshStandardMaterial({ color: 0xe8f0f0, emissive: 0xd8eaff, emissiveIntensity: 1.4, roughness: .3 }); break;
      case 'lampeAus': m = new T.MeshStandardMaterial({ color: 0x6a6e70, roughness: .4 }); break;
      case 'notlicht': m = new T.MeshStandardMaterial({ color: 0x20ff60, emissive: 0x20ff60, emissiveIntensity: 1.2 }); break;
      case 'gras': { const t = pbr('gr', 256, 256, (g, w, h) => { g.fillStyle = '#1e2e16'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `hsl(${80 + Math.random() * 40},35%,${6 + Math.random() * 14}%)`; g.fillRect(Math.random() * w, Math.random() * h, 1, 3); } }, { b: 1 }); t.m.repeat.set(60, 60); t.n.repeat.set(60, 60); m = S({ map: t.m, normalMap: t.n, roughness: 1 }); break; }
      case 'asphalt': { const t = pbr('as', 256, 256, (g, w, h) => { g.fillStyle = '#2a2c30'; g.fillRect(0, 0, w, h); noise(g, w, h, 12000, .15); }, { b: 2 }); t.m.repeat.set(10, 10); t.n.repeat.set(10, 10); m = S({ map: t.m, normalMap: t.n, roughness: .9 }); break; }
      case 'dach': m = S({ color: 0x2a2a2e, roughness: .8 }); break;
      case 'blut': m = new T.MeshStandardMaterial({ color: 0x3a0606, roughness: .2, transparent: true, opacity: .85, depthWrite: false }); break;
      case 'papier': m = new T.MeshStandardMaterial({ color: 0xe8e4d8, roughness: .9, side: T.DoubleSide }); break;
      case 'buch': { const t = pbr('bk', 256, 128, (g, w, h) => { let x = 0; while (x < w) { const bw = 6 + Math.random() * 10; g.fillStyle = `hsl(${Math.random() * 360},${30 + Math.random() * 30}%,${18 + Math.random() * 22}%)`; g.fillRect(x, 4 + Math.random() * 18, bw - 1, h); x += bw; } for (let y = 0; y < h; y += 42) { g.fillStyle = '#3a2a1a'; g.fillRect(0, y, w, 4); } }, { b: 2 }); m = S({ map: t.m, normalMap: t.n, roughness: .8 }); break; }
      default: m = S({ color: 0xff00ff }); }
    MT[k] = m; return m; };
  // ---------- Bausteine ----------
  const B = { colliders: [], interact: [], doors: [], lamps: [], rooms: [], nodes: [], holes: [[], [], []], ramps: [], windows: [], hide: [], silhouettes: [] };
  WG.B = B;
  let root = null;
  const box = (w, h, d, m, x, y, z, o) => { const g = new T.BoxGeometry(w, h, d); if (o && o.uv) { const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * o.uv[0], uv.getY(i) * o.uv[1]); } const me = new T.Mesh(g, typeof m === 'string' ? WG.mat(m) : m); me.position.set(x, y, z); me.castShadow = !(o && o.noShadow); me.receiveShadow = true; (o && o.par || root).add(me); return me; };
  const col = (x0, y0, z0, x1, y1, z1, tag) => { const c = { x0: Math.min(x0, x1), y0, z0: Math.min(z0, z1), x1: Math.max(x0, x1), y1, z1: Math.max(z0, z1), tag }; B.colliders.push(c); return c; };
  // Wand mit Öffnungen. axis 'x' = Wand entlang x bei z, 'z' = entlang z bei x. holes: [{a, b, y0, y1}] entlang der Achse
  function wall(axis, c, a0, a1, y, h, th, mat, holes, o) { holes = (holes || []).slice().sort((p, q) => p.a - q.a); let a = a0; const seg = (s, e, y0, y1) => { if (e - s < .01 || y1 - y0 < .01) return; const len = e - s, mid = (s + e) / 2, hh = y1 - y0; const uv = [len / 3, hh / 3]; const nc = o && o.noCol, ns = { uv, noShadow: !!nc }; if (axis === 'x') { box(len, hh, th, mat, mid, y0 + hh / 2, c, ns); if (!nc) col(s, y0, c - th / 2, e, y0 + hh, c + th / 2, o && o.tag); } else { box(th, hh, len, mat, c, y0 + hh / 2, mid, ns); if (!nc) col(c - th / 2, y0, s, c + th / 2, y0 + hh, e, o && o.tag); } };
    for (const hl of holes) { seg(a, hl.a, y, y + h); if (hl.y0 > 0) seg(hl.a, hl.b, y, y + hl.y0); if (hl.y1 < h) seg(hl.a, hl.b, y + hl.y1, y + h); a = hl.b; } seg(a, a1, y, y + h); }
  WG.wall = wall;
  // Fenster in Außenwand: Glas, Rahmen, Fensterbank
  function windowAt(axis, c, a, y, w, h, out) { const p = axis === 'x' ? V(a, y + h / 2, c) : V(c, y + h / 2, a); const gl = box(axis === 'x' ? w : .04, h, axis === 'x' ? .04 : w, 'glas', p.x, p.y, p.z, { noShadow: true }); gl.renderOrder = 2; for (const d of [-1, 0, 1]) { if (axis === 'x') box(.08, h, .14, 'metall', a + d * w / 2, p.y, c); else box(.14, h, .08, 'metall', c, p.y, a + d * w / 2); } if (axis === 'x') { box(w, .08, .14, 'metall', a, y + h * .55, c); box(w + .2, .05, .3, 'beton', a, y - .02, c + out * .12); } else { box(.14, .08, w, 'metall', c, y + h * .55, a); box(.3, .05, w + .2, 'beton', c + out * .12, y - .02, a); } B.windows.push({ axis, c, a, y, w, h }); }
  // Tür (Drehflügel) mit Zarge; state: open | closed | locked; key: Item-ID oder Sonderfall
  function doorAt(axis, c, a, y, o) { o = o || {}; const g = new T.Group(); const w = o.w || 1.1, hh = 2.2; const piv = new T.Group(); g.add(piv); if (axis === 'x') { g.position.set(a - w / 2, y, c); } else { g.position.set(c, y, a - w / 2); g.rotation.y = -Math.PI / 2; } root.add(g);
    const leaf = box(w, hh, .06, o.mat || 'tuer', w / 2, hh / 2, 0, { par: piv }); void leaf; box(.04, .12, .12, 'metall', w - .12, 1.0, .06, { par: piv }); box(.04, .12, .12, 'metall', w - .12, 1.0, -.06, { par: piv }); if (o.window) box(.4, .5, .065, 'glas', w / 2, 1.6, 0, { par: piv, noShadow: true });
    if (o.sign) { const c2 = cv(256, 64, (q, W2, H2) => { q.fillStyle = '#e8e0c8'; q.fillRect(0, 0, W2, H2); q.strokeStyle = '#3a2a1a'; q.lineWidth = 3; q.strokeRect(2, 2, W2 - 4, H2 - 4); q.fillStyle = '#1a1a1a'; q.font = 'bold 26px Arial'; q.textAlign = 'center'; q.textBaseline = 'middle'; q.fillText(o.sign, W2 / 2, H2 / 2 + 1); }); const t = new T.CanvasTexture(c2); t.encoding = T.sRGBEncoding; const pl = new T.Mesh(new T.PlaneGeometry(.8, .2), new T.MeshStandardMaterial({ map: t, roughness: .7 })); pl.position.set(w / 2, hh + .2, .13 * (o.signSide || 1)); if ((o.signSide || 1) < 0) pl.rotation.y = Math.PI; g.add(pl); }
    for (const s of [0, w]) box(.08, hh + .08, .2, 'holz', s, (hh + .08) / 2, 0, { par: g }); box(w + .16, .08, .2, 'holz', w / 2, hh + .04, 0, { par: g });
    const D = { sw: o.swing || -1, axis, c, a, y, w, g, piv, ang: 0, target: 0, state: o.state || 'closed', key: o.key, name: o.sign || o.name || 'Tür', id: o.id, floor: Math.round(y / H), coll: null, wing: o.wing };
    D.cx = axis === 'x' ? a : c; D.cz = axis === 'x' ? c : a;
    D.coll = axis === 'x' ? col(a - w / 2, y, c - .08, a + w / 2, y + hh, c + .08, 'door') : col(c - .08, y, a - w / 2, c + .08, y + hh, a + w / 2, 'door'); D.coll.door = D;
    // Kollision des offenen Türblatts (steht senkrecht zur Wand im Raum) – nur aktiv, wenn die Tür offen ist
    { const hx = a - w / 2, s = D.sw; D.coll2 = axis === 'x' ? col(hx - .05, y, c, hx + .07, y + hh, c - s * w, 'door') : col(c, y, hx - .05, c + s * w, y + hh, hx + .07, 'door'); D.coll2.door = D; D.coll2.off = true; }
    // Türöffnung (zum Prüfen, ob jemand drinsteht, bevor sie zugeht)
    D.hole = axis === 'x' ? { x0: a - w / 2, z0: c - .45, x1: a + w / 2, z1: c + .45 } : { x0: c - .45, z0: a - w / 2, x1: c + .45, z1: a + w / 2 };
    B.doors.push(D); if (o.state === 'open') { D.target = D.ang = 1.5; piv.rotation.y = D.sw * 1.5; D.coll.off = true; D.coll2.off = false; } return D; }
  WG.doorAt = doorAt;
  // Neonröhre (an/aus/flackern) – Lichtquellen werden dynamisch den nächsten Lampen zugewiesen
  function lamp(x, y, z, o) { const g = box(1.3, .06, .2, o && o.off ? 'lampeAus' : 'lampe', x, y - .05, z, { noShadow: true }); box(1.4, .04, .26, 'metall', x, y - .015, z, { noShadow: true }); const L = { x, y: y - .25, z, mesh: g, on: !(o && o.off), flick: o && o.flick ? Math.random() * 10 : 0, power: o && o.power !== undefined ? o.power : 'main', emerg: o && o.emerg }; B.lamps.push(L); return L; }
  // Möbel
  const furn = {
    desk(x, y, z, ry, par) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; (par || root).add(g); box(1.2, .04, .6, 'tisch', 0, .72, 0, { par: g }); for (const [dx, dz] of [[-.55, -.25], [.55, -.25], [-.55, .25], [.55, .25]]) box(.04, .72, .04, 'metall', dx, .36, dz, { par: g }); const ch = new T.Group(); ch.position.set(0, 0, .55); g.add(ch); box(.42, .04, .4, 'holz', 0, .45, 0, { par: ch }); box(.42, .4, .04, 'holz', 0, .7, .2, { par: ch }); for (const [dx, dz] of [[-.18, -.18], [.18, -.18], [-.18, .18], [.18, .18]]) box(.03, .45, .03, 'metall', dx, .225, dz, { par: ch }); return g; },
    locker(x, y, z, ry) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; root.add(g); box(.5, 1.9, .5, 'spind', 0, .95, 0, { par: g }); return g; },
    shelf(x, y, z, ry, w) { const g = new T.Group(); g.position.set(x, y, z); g.rotation.y = ry || 0; root.add(g); box(w || 2, 2.2, .4, 'holz', 0, 1.1, 0, { par: g }); const bk = box((w || 2) - .1, 2.0, .05, 'buch', 0, 1.1, .2, { par: g, noShadow: true }); bk.material = WG.mat('buch'); return g; }
  };
  WG.furn = furn;
  // ---------- Gebäude bauen ----------
  WG.build = function (scene) { root = new T.Group(); scene.add(root); WG.root = root;
    const WIN = []; // Raumdefinitionen
    // Altbau A: Treppenhaus West (x 0…8) EG↔1.OG, Treppenhaus Ost (x 56…64) 1.OG↔2.OG, Flur z 6…10, Räume x 8…56 in 6 Feldern à 8 m
    const SLOTS = [8, 16, 24, 32, 40, 48, 56];
    const A = {
      0: { s: [['Hausmeister', 'haus'], ['Rezeption', 'rezeption'], ['Eingangshalle', 'halle'], ['Cafeteria', 'cafe', 2], ['Schulküche', 'kueche']], n: [['Toiletten', 'wc'], ['Lehrerzimmer', 'lehrer'], ['Klasse 5a', 'klasse'], ['Klasse 5b', 'klasse'], ['Abstellraum', 'lager'], ['Verschlossen', 'zu']] },
      1: { s: [['Klasse 7a', 'klasse'], ['Computerraum', 'pc'], ['Bibliothek', 'bib', 2], ['Archiv', 'archiv'], ['Lehrerbüro', 'buero']], n: [['Klasse 7b', 'klasse'], ['Chemielabor', 'labor', 2], ['Physiklabor', 'labor'], ['Lagerraum', 'lager'], ['Versteckter Raum', 'geheim']] },
      2: { s: [['Klasse 9a', 'klasse'], ['Kunstraum', 'kunst'], ['Verlassene Klasse', 'verlassen'], ['Musikraum', 'musik'], ['Abstellkammer', 'lager'], ['Gesperrt', 'zu']], n: [['Verlassene Klasse', 'verlassen'], ['Klasse 10', 'klasse'], ['Verlassene Klasse', 'verlassen'], ['Dachboden-Aufgang', 'dachboden'], ['Gesperrter Raum', 'zu'], ['Geheimgang', 'geheim']] } };
    // Neubau B: Flur z 6…10, x 80…98, Treppenhaus Ost x 98…104 (EG↔1.OG), Räume 2 Felder à 9 m; 1.OG↔2.OG Treppe im Raum „Treppenhaus 2“
    const BX = [80, 89, 98];
    const Bw = {
      0: { s: [['Werkraum', 'werk'], ['Hausmeisterlager', 'lager']], n: [['Heizungsraum', 'heizung'], ['Hinterausgang', 'ausgang']] },
      1: { s: [['Biologie', 'labor'], ['Sammlung', 'sammlung']], n: [['Treppenhaus 2', 'treppe2'], ['Kopierraum', 'lager']] },
      2: { s: [['Verlassene Klasse 1', 'verlassen'], ['Direktorbüro', 'direktor']], n: [['Treppenhaus 2', 'treppe2'], ['Verlassene Klasse 2', 'verlassen']] } };
    for (let f = 0; f < 3; f++) { const y = f * H;
      // ----- Altbau: Boden, Decke -----
      const holeA = []; if (f === 1) holeA.push([.5, 2, 4.5, 12]); if (f === 2) holeA.push([57.2, 11.4, 63.0, 15.2]);
      const slab = (x0, z0, x1, z1, mat) => { const pl = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), WG.mat(mat)); pl.rotation.x = -Math.PI / 2; pl.position.set((x0 + x1) / 2, y + .002, (z0 + z1) / 2); const t = pl.material.map; if (t) { const uv = pl.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) / 4, uv.getY(i) * (z1 - z0) / 4); } pl.receiveShadow = true; root.add(pl); };
      const ceil = (x0, z0, x1, z1) => { const pl = new T.Mesh(new T.PlaneGeometry(x1 - x0, z1 - z0), WG.mat('decke')); pl.rotation.x = Math.PI / 2; pl.position.set((x0 + x1) / 2, y + H - .01, (z0 + z1) / 2); const uv = pl.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) / 4, uv.getY(i) * (z1 - z0) / 4); root.add(pl); box(x1 - x0, .25, z1 - z0, 'beton', (x0 + x1) / 2, y + H + .12, (z0 + z1) / 2, { noShadow: f < 2 }); };
      // Boden mit Treppenloch
      const floorRect = (x0, z0, x1, z1, mat, holes) => { if (!holes.length) { slab(x0, z0, x1, z1, mat); return; } const [hx0, hz0, hx1, hz1] = holes[0]; slab(x0, z0, hx0, z1, mat); slab(hx1, z0, x1, z1, mat); slab(hx0, z0, hx1, hz0, mat); slab(hx0, hz1, hx1, z1, mat); };
      floorRect(0, 0, 64, 16, f === 0 ? 'linoleum' : 'linoleum', holeA); B.holes[f].push(...holeA.map(([a, b, c, d]) => ({ x0: a, z0: b, x1: c, z1: d })));
      const ceilHoles = f === 0 ? [[.5, 2, 4.5, 12]] : f === 1 ? [[57.2, 11.4, 63.0, 15.2]] : []; if (ceilHoles.length) { const [hx0, hz0, hx1, hz1] = ceilHoles[0]; ceil(0, 0, hx0, 16); ceil(hx1, 0, 64, 16); ceil(hx0, 0, hx1, hz0); ceil(hx0, hz1, hx1, 16); } else ceil(0, 0, 64, 16);
      // Außenwände A (Fassade) mit Fenstern
      const winHoles = (a0, a1, skip) => { const hs = []; for (let a = a0 + 2; a < a1 - 1; a += 4) { if (skip && skip(a)) continue; hs.push({ a: a - .9, b: a + .9, y0: 1.0, y1: 2.8 }); } return hs; };
      const frontHoles = winHoles(8, 56, (a) => f === 0 && a > 26 && a < 30); if (f === 0) frontHoles.push({ a: 26.8, b: 29.2, y0: 0, y1: 2.5 }); frontHoles.sort((p, q) => p.a - q.a);
      wall('x', 16, 0, 64, y, H, .3, 'wand', frontHoles); wall('x', 0, 0, 64, y, H, .3, 'wand', winHoles(8, 56));
      const westHoles = []; const eastHoles = f === 1 ? [{ a: 7.2, b: 8.8, y0: 0, y1: 2.2 }] : []; wall('z', 0, 0, 16, y, H, .3, 'wand', westHoles); wall('z', 64, 0, 16, y, H, .3, 'wand', eastHoles);
      for (const hl of frontHoles) if (hl.y0 > 0) windowAt('x', 16, (hl.a + hl.b) / 2, y + 1.0, 1.8, 1.8, 1); for (const hl of winHoles(8, 56)) windowAt('x', 0, (hl.a + hl.b) / 2, y + 1.0, 1.8, 1.8, -1);
      // Fassade außen (Klinker) als dünne Schale
      wall('x', 16.18, -.2, 64.2, y, H, .06, 'fassade', frontHoles, { noCol: true }); wall('x', -.18, -.2, 64.2, y, H, .06, 'fassade', winHoles(8, 56), { noCol: true }); wall('z', -.18, 0, 16, y, H, .06, 'fassade', westHoles, { noCol: true }); wall('z', 64.18, 0, 16, y, H, .06, 'fassade', eastHoles, { noCol: true });
      // Fassaden-Öffnungen: Fenster durch die Schale schneiden geht nicht – daher Glas außen davor in dunkel
      // Flurwände mit Türen
      const sideRooms = (list, zWall, zIn, signSide) => { let si = 0; const holes = []; const doors = []; for (const [name, type, span] of list) { const x0 = SLOTS[si], x1 = SLOTS[si + (span || 1)]; si += span || 1; const dx = x0 + 1.4; holes.push({ a: dx - .55, b: dx + .55, y0: 0, y1: 2.2 }); doors.push({ dx, name, type, x0, x1 }); } wall('x', zWall, 8, 56, y, H, .2, 'wand', holes);
        // Wandfarbe unten (Sockel) im Flur
        box(48, 1.1, .02, 'wandUnten', 32, y + .55, zWall + (zIn > zWall ? -.11 : .11), { noShadow: true, uv: [12, 1] });
        for (let i = 0; i < doors.length; i++) { const d = doors[i]; const room = { name: d.name, type: d.type, floor: f, wing: 'A', x0: d.x0, x1: d.x1, z0: Math.min(zWall, zIn), z1: Math.max(zWall, zIn), door: null }; const st = { klasse: 'closed', verlassen: 'closed', zu: 'locked', rezeption: 'locked', haus: 'locked', archiv: 'locked', geheim: 'locked', dachboden: 'closed', lehrer: 'closed' }[d.type] || 'closed';
          room.door = doorAt('x', zWall, d.dx, y, { swing: zIn < zWall ? 1 : -1, sign: d.name, signSide: signSide, window: d.type === 'klasse', state: st, id: 'A' + f + '_' + d.name, key: { rezeption: 'rezeptionsschluessel', haus: 'hausmeisterschluessel', archiv: 'saeure', zu: 'nie', geheim: 'nie' }[d.type] }); B.rooms.push(room);
          // Trennwände zwischen Räumen
          if (i < doors.length - 1) wall('z', d.x1, Math.min(zWall, zIn), Math.max(zWall, zIn), y, H, .2, 'wand', []); } };
      sideRooms(A[f].s, 10, 16, -1); sideRooms(A[f].n, 6, 0, 1);
      // Treppenhaus-Wände: West x=8 offen zum Flur (z 6…10), Ost x=56 offen zum Flur
      wall('z', 8, 0, 16, y, H, .2, 'wand', [{ a: 6, b: 10, y0: 0, y1: H }]); wall('z', 56, 0, 16, y, H, .2, 'wand', [{ a: 6, b: 10, y0: 0, y1: H }]);
      B.rooms.push({ name: 'Treppenhaus West', type: 'treppe', floor: f, wing: 'A', x0: 0, x1: 8, z0: 0, z1: 16 }, { name: 'Treppenhaus Ost', type: 'treppe', floor: f, wing: 'A', x0: 56, x1: 64, z0: 0, z1: 16 }, { name: 'Flur', type: 'flur', floor: f, wing: 'A', x0: 8, x1: 56, z0: 6, z1: 10 });
      // Flurlampen + Spinde + Infobretter
      for (let x = 10; x < 56; x += 6) lamp(x, y + H, 8, { flick: Math.random() < .25, off: f === 2 && Math.random() < .5 }); for (const x of [4, 60]) lamp(x, y + H, 8);
      for (let x = 12; x < 54; x += .55) { if ((x % 8) > 6.6 || (x % 8) < 2.4) continue; if (Math.random() < .25) continue; furn.locker(x, y, 6.35, 0); col(x - .25, y, 6.1, x + .25, y + 1.9, 6.6); B.hide.push({ x, y, z: 6.35, fz: 1, open: 0 }); }
      // ----- Neubau B -----
      const yb = y; const bHole = f === 1 ? [[99, 3, 103, 12]] : f === 2 ? [[80.5, 2.4, 88.5, 4.6]] : []; floorRect(80, 2, 104, 14, f === 1 ? 'linoleum' : 'fliesen', bHole); B.holes[f].push(...bHole.map(([a, b, c, d]) => ({ x0: a, z0: b, x1: c, z1: d })));
      if (f === 0) { ceil(80, 2, 99, 14); ceil(103, 2, 104, 14); ceil(99, 2, 103, 3); ceil(99, 12, 103, 14); } else if (f === 1) { ceil(80, 4.6, 104, 14); ceil(88.5, 2, 104, 4.6); ceil(80, 2, 80.5, 4.6); ceil(80.5, 2, 88.5, 2.4); } else ceil(80, 2, 104, 14);
      const bWin = (a0, a1) => winHoles(a0, a1); const bfH = f === 1 ? [{ a: 7.2, b: 8.8, y0: 0, y1: 2.2 }] : []; const bnH = f === 0 ? [{ a: 91.4, b: 92.6, y0: 0, y1: 2.2 }] : [];
      wall('x', 14, 80, 104, yb, H, .3, 'wand', bWin(80, 98)); wall('x', 2, 80, 104, yb, H, .3, 'wand', bWin(80, 89).concat(f === 0 ? bnH.concat(bWin(93, 98)) : bWin(89, 98)).sort((p, q) => p.a - q.a)); wall('z', 80, 2, 14, yb, H, .3, 'wand', bfH); wall('z', 104, 2, 14, yb, H, .3, 'wand', []);
      for (const hl of bWin(80, 98)) windowAt('x', 14, (hl.a + hl.b) / 2, yb + 1, 1.8, 1.8, 1);
      wall('x', 14.18, 79.8, 104.2, yb, H, .06, 'fassade', bWin(80, 98), { noCol: true }); wall('x', 1.82, 79.8, 104.2, yb, H, .06, 'fassade', bWin(80, 89).concat(f === 0 ? bnH.concat(bWin(93, 98)) : bWin(89, 98)).sort((p, q) => p.a - q.a), { noCol: true }); wall('z', 104.18, 2, 14, yb, H, .06, 'fassade', [], { noCol: true }); wall('z', 79.82, 2, 14, yb, H, .06, 'fassade', bfH, { noCol: true });
      const bRooms = (list, zWall, zIn, signSide) => { const holes = []; list.forEach(([name, type], i) => { const x0 = BX[i], x1 = BX[i + 1]; const dx = x0 + 1.4; holes.push({ a: dx - .55, b: dx + .55, y0: 0, y1: 2.2 }); const room = { name, type, floor: f, wing: 'B', x0, x1, z0: Math.min(zWall, zIn), z1: Math.max(zWall, zIn) }; room.door = doorAt('x', zWall, dx, yb, { swing: zIn < zWall ? 1 : -1, sign: name, signSide, state: type === 'direktor' ? 'locked' : 'closed', id: 'B' + f + '_' + name, key: { direktor: 'kombi' }[type] }); B.rooms.push(room); if (i === 0) wall('z', x1, Math.min(zWall, zIn), Math.max(zWall, zIn), yb, H, .2, 'wand', []); }); wall('x', zWall, 80, 98, yb, H, .2, 'wand', holes); };
      bRooms(Bw[f].s, 10, 14, -1); bRooms(Bw[f].n, 6, 2, 1); wall('z', 98, 2, 14, yb, H, .2, 'wand', [{ a: 6, b: 10, y0: 0, y1: H }]);
      B.rooms.push({ name: 'Flur Neubau', type: 'flur', floor: f, wing: 'B', x0: 80, x1: 98, z0: 6, z1: 10 }, { name: 'Treppenhaus Neubau', type: 'treppe', floor: f, wing: 'B', x0: 98, x1: 104, z0: 2, z1: 14 });
      for (let x = 82; x < 98; x += 5) lamp(x, yb + H, 8, { flick: Math.random() < .4, off: f === 2 }); lamp(101, yb + H, 8);
    }
    // ----- Treppen: massive Stufen (von der Seite sieht man ein echtes Treppenprofil), Wangen + Handlauf -----
    // axis 'z': steigt entlang z (dir +1 von z0 nach z1); axis 'x': steigt entlang +x
    const solidStairs = (axis, x0, x1, z0, z1, f, dir, rails) => {
      const y0 = f * H, n = 20, len = axis === 'x' ? x1 - x0 : z1 - z0, st = len / n;
      for (let i = 0; i < n; i++) {
        const hh = H * (i + 1) / n, a = axis === 'x' ? x0 + st * i : dir > 0 ? z0 + st * i : z1 - st * (i + 1);
        if (axis === 'x') { box(st + .01, hh, z1 - z0, 'beton', a + st / 2, y0 + hh / 2, (z0 + z1) / 2, { uv: [1, hh / 2] }); box(st + .02, .04, z1 - z0 + .02, 'metall', a + st / 2, y0 + hh + .01, (z0 + z1) / 2, { noShadow: true }); }
        else { box(x1 - x0, hh, st + .01, 'beton', (x0 + x1) / 2, y0 + hh / 2, a + st / 2, { uv: [1, hh / 2] }); box(x1 - x0 + .02, .04, st + .02, 'metall', (x0 + x1) / 2, y0 + hh + .01, a + (dir > 0 ? st * .93 : st * .07), { noShadow: true }); }
        // unter der Treppe kann man nicht durchlaufen
        if (hh > .7) { if (axis === 'x') col(a, y0, z0, a + st, y0 + hh - .45, z1, 'stair'); else col(x0, y0, a, x1, y0 + hh - .45, a + st, 'stair'); }
      }
      B.ramps.push(axis === 'x' ? { axis: 'x', x0, x1, z0, z1, y0, y1: y0 + H, dir: 1 } : { x0, x1, z0, z1, y0, y1: y0 + H, dir });
      // Handlauf auf den offenen Seiten
      for (const side of rails || []) {
        const ang = Math.atan2(H, len);
        if (axis === 'x') { const z = side < 0 ? z0 - .04 : z1 + .04; const r = box(Math.hypot(len, H), .06, .06, 'metall', (x0 + x1) / 2, y0 + H / 2 + .95, z, { noShadow: true }); r.rotation.z = ang; for (let k = 1; k < 6; k++) { const xx = x0 + len * k / 6, yy = y0 + H * k / 6; box(.04, .95, .04, 'metall', xx, yy + .47, z, { noShadow: true }); } col(x0 + .3, y0 + .5, z - .06, x1, y0 + H + 1.1, z + .06, 'rail'); }
        else { const x = side < 0 ? x0 - .04 : x1 + .04; const r = box(.06, .06, Math.hypot(len, H), 'metall', x, y0 + H / 2 + .95, (z0 + z1) / 2, { noShadow: true }); r.rotation.x = -ang * dir; for (let k = 1; k < 6; k++) { const zz = dir > 0 ? z0 + len * k / 6 : z1 - len * k / 6, yy = y0 + H * k / 6; box(.04, .95, .04, 'metall', x, yy + .47, zz, { noShadow: true }); } col(x - .06, y0 + .5, z0, x + .06, y0 + H + 1.1, z1, 'rail'); }
      }
    };
    solidStairs('z', .5, 4.5, 2, 12, 0, 1, [1]);
    solidStairs('x', 57.2, 63.0, 11.4, 15.2, 1, 1, [-1]);
    solidStairs('z', 99, 103, 3, 12, 0, 1, [-1]);
    solidStairs('x', 80.5, 88.5, 2.4, 4.6, 1, 1, [1]); box(8, 1, .05, 'metall', 84.5, 2 * H + .5, 4.6); col(80.5, 2 * H, 4.55, 88.5, 2 * H + 1.1, 4.65);
    // Geländer an den Treppenlöchern (oben)
    const railBox = (x0, z0, x1, z1, y) => { box(Math.max(.05, x1 - x0), .06, Math.max(.05, z1 - z0), 'metall', (x0 + x1) / 2, y + 1, (z0 + z1) / 2, { noShadow: true }); const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / .9)); for (let k = 0; k <= n; k++) box(.04, 1, .04, 'metall', x0 + (x1 - x0) * k / n, y + .5, z0 + (z1 - z0) * k / n, { noShadow: true }); col(x0 - .06, y, z0 - .06, x1 + .06, y + 1.1, z1 + .06, 'rail'); };
    railBox(4.55, 2, 4.55, 12, H); railBox(.5, 1.95, 4.55, 1.95, H);
    railBox(57.2, 11.35, 63.0, 11.35, 2 * H); railBox(57.15, 11.4, 57.15, 15.2, 2 * H); railBox(57.2, 15.25, 63.0, 15.25, 2 * H);
    railBox(98.95, 3, 98.95, 12, H); railBox(99, 2.95, 103, 2.95, H);
    // ----- Glasgang (1. OG): x 64…80, z 6…10 – große Fenster rundherum -----
    { const y = H; const fl = new T.Mesh(new T.PlaneGeometry(16, 4), WG.mat('linoleum')); fl.rotation.x = -Math.PI / 2; fl.position.set(72, y + .002, 8); fl.receiveShadow = true; root.add(fl); box(16, .3, 4.4, 'beton', 72, y - .15, 8); box(16, .25, 4.4, 'beton', 72, y + 3 + .12, 8);
      for (const z of [6, 10]) { box(16, .6, .2, 'beton', 72, y + .3, z); col(64, y, z - .1, 80, y + 3, z + .1); const gl = box(16, 2.4, .05, 'glas', 72, y + 1.8, z, { noShadow: true }); gl.renderOrder = 2; for (let x = 64; x <= 80; x += 2) box(.12, 2.4, .12, 'metall', x, y + 1.8, z); }
      for (let x = 66; x < 80; x += 4) lamp(x, y + 3, 8, { flick: true }); B.rooms.push({ name: 'Glasgang', type: 'glas', floor: 1, wing: 'G', x0: 64, x1: 80, z0: 6, z1: 10 });
      for (const x of [68, 76]) { box(.4, 3.6, .4, 'beton', x, 1.8, 6.2); box(.4, 3.6, .4, 'beton', x, 1.8, 9.8); }
      // Türen an beiden Enden
      B.passA = doorAt('z', 64, 8, y, { w: 1.6, state: 'locked', key: 'code', id: 'passA', sign: 'Glasgang', signSide: -1, name: 'Glasgang-Tür (Zahlenschloss)' }); B.passB = doorAt('z', 80, 8, y, { w: 1.6, state: 'locked', key: 'sicherung', id: 'passB', name: 'Tür zum Neubau (kein Strom)' }); }
    // ----- Haupteingang & Hinterausgang (Außentüren) -----
    B.mainDoor = doorAt('x', 16, 28, 0, { w: 2.4, state: 'locked', key: 'nie', id: 'main', name: 'Haupteingang (verkettet)' }); B.backDoor = doorAt('x', 2, 92, 0, { state: 'locked', key: 'kette', id: 'back', name: 'Hinterausgang (Kette)', mat: 'rost' });
    { const ch = new T.Group(); root.add(ch); for (let i = 0; i < 10; i++) { const r = new T.Mesh(new T.TorusGeometry(.06, .015, 6, 10), WG.mat('rost')); r.position.set(91.5 + i * .1, 1.1 + Math.sin(i) * .05, 1.85); r.rotation.y = i % 2 ? Math.PI / 2 : 0; ch.add(r); } B.chain = ch; }
    // ----- Dach -----
    box(65, .4, 17, 'dach', 32, 3 * H + .2, 8); box(25, .4, 13, 'dach', 92, 3 * H + .2, 8); for (let x = 6; x < 64; x += 14) box(2, 1.2, 2, 'beton', x, 3 * H + 1, 4);
    // ----- Außen: Gelände, Wald, Hof, Parkplatz, Sportplatz, Schild -----
    const gr = new T.Mesh(new T.PlaneGeometry(400, 400, 1, 1), WG.mat('gras')); gr.rotation.x = -Math.PI / 2; gr.position.set(50, -.02, 10); gr.receiveShadow = true; root.add(gr);
    const yard = new T.Mesh(new T.PlaneGeometry(70, 26), WG.mat('asphalt')); yard.rotation.x = -Math.PI / 2; yard.position.set(40, -.01, 30); yard.receiveShadow = true; root.add(yard);
    const park = new T.Mesh(new T.PlaneGeometry(24, 30), WG.mat('asphalt')); park.rotation.x = -Math.PI / 2; park.position.set(-18, -.012, 10); park.receiveShadow = true; root.add(park);
    for (let z = 0; z <= 24; z += 3) box(.12, .01, 5, new T.MeshStandardMaterial({ color: 0xd8d8c8, roughness: .6 }), -14, 0, z - 2, { noShadow: true });
    { const car = new T.Group(); car.position.set(-20, 0, 6); car.rotation.y = .3; root.add(car); box(1.8, .7, 4.2, new T.MeshStandardMaterial({ color: 0x3a4a5a, roughness: .35, metalness: .6 }), 0, .7, 0, { par: car }); box(1.6, .55, 2.2, new T.MeshPhysicalMaterial({ color: 0x0a1018, roughness: .05, metalness: .5, clearcoat: 1 }), 0, 1.3, -.2, { par: car }); for (const [x, z] of [[-.85, 1.3], [.85, 1.3], [-.85, -1.3], [.85, -1.3]]) { const w = new T.Mesh(new T.CylinderGeometry(.34, .34, .22, 16), WG.mat('metall')); w.rotation.z = Math.PI / 2; w.position.set(x, .34, z); car.add(w); } }
    // Sportplatz mit altem Klettergerüst
    { const sp = new T.Mesh(new T.PlaneGeometry(30, 18), new T.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 1 })); sp.rotation.x = -Math.PI / 2; sp.position.set(92, -.01, 30); sp.receiveShadow = true; root.add(sp); for (const x of [80, 104]) { box(.1, 2.4, .1, 'rost', x, 1.2, 28); box(.1, 2.4, .1, 'rost', x, 1.2, 32); box(.1, .1, 4, 'rost', x, 2.4, 30); } const gym = new T.Group(); gym.position.set(92, 0, 24); root.add(gym); for (let i = 0; i < 4; i++) for (let k = 0; k < 3; k++) { box(.06, 2.4, .06, 'rost', i * 1.2 - 1.8, 1.2, k * 1.2 - 1.2, { par: gym }); } for (let y2 = .8; y2 < 2.5; y2 += .8) { box(3.6, .06, .06, 'rost', 0, y2, -1.2, { par: gym }); box(3.6, .06, .06, 'rost', 0, y2, 1.2, { par: gym }); } }
    // Bänke im Hof
    for (const x of [14, 22, 38, 46]) { const b = new T.Group(); b.position.set(x, 0, 24); root.add(b); box(2, .06, .45, 'holz', 0, .45, 0, { par: b }); box(2, .45, .06, 'holz', 0, .7, -.2, { par: b }); for (const dx of [-.85, .85]) box(.06, .45, .4, 'metall', dx, .22, 0, { par: b }); }
    // Laternen
    B.outLamps = []; for (const [x, z] of [[8, 22], [28, 22], [48, 22], [-12, 2], [-12, 18], [70, 22], [92, 20]]) { const g = new T.Group(); g.position.set(x, 0, z); root.add(g); box(.12, 4.6, .12, 'metall', 0, 2.3, 0, { par: g }); box(.6, .12, .3, 'metall', 0, 4.6, 0, { par: g }); const bulb = new T.Mesh(new T.SphereGeometry(.12, 10, 8), new T.MeshBasicMaterial({ color: 0xffd8a0 })); bulb.position.y = 4.48; g.add(bulb); B.outLamps.push(V(x, 4.4, z)); }
    // SCHILD vor der Schule
    { const c = cv(1024, 300, (g, w, h) => { const gr2 = g.createLinearGradient(0, 0, 0, h); gr2.addColorStop(0, '#1a2a3a'); gr2.addColorStop(1, '#0a121a'); g.fillStyle = gr2; g.fillRect(0, 0, w, h); g.strokeStyle = '#c8d0d8'; g.lineWidth = 10; g.strokeRect(10, 10, w - 20, h - 20); g.fillStyle = '#e8eef4'; g.font = 'bold 118px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('WALROSS', w / 2, 105); g.font = 'bold 92px Georgia'; g.fillText('GYMNASIUM', w / 2, 210); noise(g, w, h, 8000, .12); stains(g, w, h, 10, 'rgba(20,30,10,.4)'); }); const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; const sign = new T.Group(); sign.position.set(28, 0, 27); root.add(sign);
      const pl = new T.Mesh(new T.PlaneGeometry(7, 2.05), new T.MeshStandardMaterial({ map: t, roughness: .5, metalness: .2 })); pl.position.set(0, 2.3, .11); sign.add(pl); const back = pl.clone(); back.rotation.y = Math.PI; back.position.z = -.11; sign.add(back); box(7.3, 2.3, .2, 'beton', 0, 2.3, 0, { par: sign }); box(.4, 1.3, .4, 'beton', -3, .65, 0, { par: sign }); box(.4, 1.3, .4, 'beton', 3, .65, 0, { par: sign }); B.signPos = V(28, 2.3, 27); col(24.3, 0, 26.8, 31.7, 3.5, 27.2); }
    // Zaun + Tor (Ziel der Flucht)
    { for (let x = -30; x <= 110; x += 2.5) { if (x > 24 && x < 32) continue; box(.08, 2, .08, 'rost', x, 1, 44); } box(140, .06, .06, 'rost', 40, 1.9, 44, { noShadow: true }); box(140, .06, .06, 'rost', 40, 1.0, 44, { noShadow: true }); B.gate = V(28, 0, 44); const gt = new T.Group(); gt.position.set(28, 0, 44); root.add(gt); for (let i = -3; i <= 3; i++) box(.06, 2.2, .06, 'rost', i * .55, 1.1, 0, { par: gt }); box(4, .08, .08, 'rost', 0, 2.1, 0, { par: gt }); B.gateMesh = gt; }
    // WALD: dichte Bäume rundherum (instanziert)
    { const N = 520, trunk = new T.InstancedMesh(new T.CylinderGeometry(.18, .32, 1, 7), new T.MeshStandardMaterial({ color: 0x2a2018, roughness: .9 }), N), crown = new T.InstancedMesh(new T.ConeGeometry(1, 1, 8), new T.MeshStandardMaterial({ color: 0x14241a, roughness: .9 }), N * 3); trunk.castShadow = crown.castShadow = true; const m4 = new T.Matrix4(), q = new T.Quaternion(), s = new T.Vector3(); let n = 0, cn = 0, tries = 0;
      while (n < N && tries < 8000) { tries++; const x = R(-80, 180), z = R(-70, 110); if (x > -34 && x < 112 && z > -14 && z < 48) continue; const h = R(10, 22); m4.compose(V(x, h * .2, z), q.identity(), s.set(1 + h * .02, h * .4, 1 + h * .02)); trunk.setMatrixAt(n, m4); for (let k = 0; k < 3; k++) { const w = (2.8 - k * .7) * h / 16; m4.compose(V(x, h * (.35 + k * .2), z), q.setFromAxisAngle(V(0, 1, 0), Math.random() * 6), s.set(w, h * .34, w)); crown.setMatrixAt(cn++, m4); } n++; } trunk.count = n; crown.count = cn; root.add(trunk); root.add(crown); B.trees = crown; }
    // Monster-Silhouetten draußen (sichtbar aus dem Glasgang / den Fenstern)
    if (window.MDM) for (const [k, x, z, h] of [['walross', 70, 22, 1.8], ['pusha', 62, -12, 1.6], ['ruslan', 84, 28, 3], ['carolina', 50, -16, 2.8], ['viktor', 92, -12, 2.6], ['masik', 66, 19, 1], ['mama', 76, -22, 3.4], ['zeuge', 108, 22, 3], ['nina', 44, 30, 1.7]]) { const m = MDM.build(k); const g = new T.Group(); g.add(m); g.updateMatrixWorld(true); const bb = new T.Box3().setFromObject(g); g.scale.setScalar(h / (bb.max.y - bb.min.y || 1)); g.traverse((o) => { if (o.isMesh) { o.material = new T.MeshStandardMaterial({ color: 0x0c0e12, roughness: 1, emissive: 0x06080c }); } }); const w = new T.Group(); w.add(g); const em = new T.MeshBasicMaterial({ color: 0xff2a1a, fog: false }); for (const s2 of [-1, 1]) { const e = new T.Mesh(new T.SphereGeometry(.05 + h * .012, 8, 6), em); e.position.set(s2 * (.08 + h * .02), h * .88, .25); w.add(e); } w.position.set(x, 0, z); w.rotation.y = Math.atan2(72 - x, 8 - z); root.add(w); B.silhouettes.push({ g: w, x, z, home: V(x, 0, z), t: Math.random() * 10 }); }
    // ----- Räume einrichten -----
    for (const r of B.rooms) WG.furnishRoom(r);
    return B; };
})();
