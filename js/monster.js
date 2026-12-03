'use strict';
// WALROSS GYMNASIUM – DIE FUSION: ein riesiges Walross, in das alle Figuren verschmolzen sind (Walross, Große Mama, Pusha, Masik, Nina, Backrooms-Oma,
// Ruslan, Viktor, Richard, Daniel, Carolina, Verschlucker, Aliens, Bernhard, Grimmel, Zeuge, Stelzer, Schildkapitän). Animation: idle, walk, run, search, attack.
(function () {
  const T = THREE, WG = window.WG = window.WG || {};
  function tex(w, h, f) { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; }
  function nmap(c, k) { const w = c.width, h = c.height, s = c.getContext('2d').getImageData(0, 0, w, h).data, o = document.createElement('canvas'); o.width = w; o.height = h; const g = o.getContext('2d'), im = g.createImageData(w, h), d = im.data; const L = (x, y) => { x = (x + w) % w; y = (y + h) % h; const i = (y * w + x) * 4; return (s[i] + s[i + 1] + s[i + 2]) / 765; }; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const dx = (L(x + 1, y) - L(x - 1, y)) * k, dy = (L(x, y + 1) - L(x, y - 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4; d[i] = (-dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = (1 / l * .5 + .5) * 255; d[i + 3] = 255; } g.putImageData(im, 0, 0); return o; }
  const R = (a, b) => a + Math.random() * (b - a);
  function mats() {
    const flesh = tex(256, 256, (g, w, h) => { g.fillStyle = '#d8c0b0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${120 + Math.random() * 60},${60 + Math.random() * 40},${60 + Math.random() * 40},${Math.random() * .12})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } g.strokeStyle = 'rgba(90,60,120,.45)'; for (let i = 0; i < 40; i++) { g.lineWidth = .5 + Math.random() * 2; g.beginPath(); let x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += R(-18, 18); y += R(-18, 18); g.lineTo(x, y); } g.stroke(); } for (let i = 0; i < 18; i++) { const x = Math.random() * w, y = Math.random() * h, r = 4 + Math.random() * 16; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(120,20,20,.5)'); gr.addColorStop(1, 'rgba(120,20,20,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } });
    const fur = tex(256, 256, (g, w, h) => { g.fillStyle = '#4a4a52'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { g.strokeStyle = Math.random() < .5 ? 'rgba(20,20,24,.4)' : 'rgba(150,150,160,.25)'; const x = Math.random() * w, y = Math.random() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + R(-2, 2), y + R(4, 10)); g.stroke(); } });
    const walrus = tex(256, 256, (g, w, h) => { g.fillStyle = '#6a4a3a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 60; i++) { g.strokeStyle = 'rgba(30,15,10,.4)'; g.lineWidth = 1 + Math.random() * 2; g.beginPath(); const y = Math.random() * h; g.moveTo(0, y); g.bezierCurveTo(w * .3, y + R(-10, 10), w * .6, y + R(-10, 10), w, y + R(-6, 6)); g.stroke(); } for (let i = 0; i < 3000; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * .15})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } });
    const cloth = tex(256, 256, (g, w, h) => { g.fillStyle = '#4a5058'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, y, w, 1); } g.fillStyle = '#d8661a'; g.fillRect(0, 100, w, 26); for (let i = 0; i < 14; i++) { const x = Math.random() * w, y = Math.random() * h, r = 6 + Math.random() * 24; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, Math.random() < .4 ? 'rgba(60,4,4,.7)' : 'rgba(150,140,120,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } for (let i = 0; i < 8; i++) { g.fillStyle = '#1a0a08'; g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, 4 + Math.random() * 10, 10 + Math.random() * 20, Math.random() * 3, 0, 7); g.fill(); } });
    const M = (c, k, o) => { const map = new T.CanvasTexture(c); map.encoding = T.sRGBEncoding; map.wrapS = map.wrapT = T.RepeatWrapping; const nm = new T.CanvasTexture(nmap(c, k)); nm.wrapS = nm.wrapT = T.RepeatWrapping; return new T.MeshPhysicalMaterial(Object.assign({ map, normalMap: nm, roughness: .55 }, o || {})); };
    return { flesh: M(flesh, 2.5, { clearcoat: .5, clearcoatRoughness: .4, sheen: new T.Color(0x5a2a2a) }), fur: M(fur, 4, { roughness: .95 }), walrus: M(walrus, 3.5, { roughness: .6, clearcoat: .3 }), cloth: M(cloth, 2, { roughness: .85 }), grey: new T.MeshPhysicalMaterial({ color: 0x8a867d, roughness: .5, clearcoat: .3 }), pale: new T.MeshPhysicalMaterial({ color: 0xdcd4c4, roughness: .35, clearcoat: .6 }), dark: new T.MeshBasicMaterial({ color: 0x050202 }), gum: new T.MeshPhysicalMaterial({ color: 0x8a1020, roughness: .25, clearcoat: 1 }), tooth: new T.MeshPhysicalMaterial({ color: 0xe8e0c0, roughness: .3, clearcoat: .6 }), eye: new T.MeshBasicMaterial({ color: 0xff2010 }), glow: new T.MeshBasicMaterial({ color: 0x80ff40 }), hair: new T.MeshStandardMaterial({ color: 0xe0e0d8, roughness: .9 }), red: new T.MeshStandardMaterial({ color: 0xb01818, roughness: .6 }), wood: new T.MeshStandardMaterial({ color: 0x7a5228, roughness: .6 }), straw: new T.MeshStandardMaterial({ color: 0xd8b050, roughness: .95 }), boot: new T.MeshStandardMaterial({ color: 0x2a1a10, roughness: .6 }), hat: new T.MeshStandardMaterial({ color: 0x0e0c0c, roughness: .5 }), pink: new T.MeshStandardMaterial({ color: 0xff7ab0, roughness: .5 }) };
  }
  WG.makeMonster = function () {
    const m = mats(); const S = new T.SphereGeometry(1, 28, 20), C = new T.CylinderGeometry(1, 1, 1, 18), CO = new T.ConeGeometry(1, 1, 12), BX = new T.BoxGeometry(1, 1, 1);
    const P = (c, o) => new T.MeshPhysicalMaterial(Object.assign({ color: c, roughness: .55, clearcoat: .25 }, o || {})), BM = (c) => new T.MeshBasicMaterial({ color: c });
    const x = { pad: P(0xb08a72, { roughness: .7 }), whisk: P(0xf0e8d0), mamaSk: P(0xe6cbb6, { clearcoat: .5 }), dress: P(0x6a2a3a, { roughness: .8 }), apron: P(0xf2e8d8, { roughness: .8 }), mamaHr: P(0x1a100c, { roughness: .9 }),
      masik: P(0x0c0c0e, { roughness: .8 }), green: BM(0xb0ff40), grim: P(0x5aa02a), yel: BM(0xffe040), zeuge: P(0xc8d4e8), white: P(0xffffff, { clearcoat: 1 }), purple: BM(0x4a2a8a), steel: P(0x4a4e54, { metalness: .7, roughness: .35 }),
      nina: P(0xe8c0a0), ninaHr: P(0xd8d8d8, { roughness: .9 }), ninaCl: P(0xa04a6a), stelz: P(0x2a2a30, { roughness: .7 }), red: BM(0xff2020), bern: P(0x8a7468) };
    const mk = (par, geo, mt, px, py, pz, sx, sy, sz, rx, ry, rz) => { const o = new T.Mesh(geo, mt); o.position.set(px, py, pz); o.scale.set(sx, sy === undefined ? sx : sy, sz === undefined ? sx : sz); if (rx || ry || rz) o.rotation.set(rx || 0, ry || 0, rz || 0); o.castShadow = true; o.receiveShadow = true; par.add(o); return o; };
    const grp = (par, px, py, pz) => { const o = new T.Group(); o.position.set(px, py, pz); par.add(o); return o; };
    const g = new T.Group(); const hips = grp(g, 0, 0, 0);
    // ===== HINTERLEIB: der massige Walross-Rumpf, der nachschleift =====
    const tail = grp(hips, 0, .7, -.5);
    mk(tail, S, m.walrus, 0, 0, -.2, 1.0, .72, 1.05); mk(tail, S, m.walrus, 0, -.15, -1.05, .82, .55, .85); mk(tail, S, m.walrus, 0, -.3, -1.75, .55, .36, .6); mk(tail, S, m.walrus, 0, -.08, -.62, .93, .66, .8); mk(tail, S, m.walrus, 0, -.23, -1.42, .7, .46, .7); mk(tail, S, m.walrus, 0, -.36, -2.05, .42, .26, .45);
    // Ruslans zerrissene Latzhose über den Rücken gespannt (mit orangem Streifen)
    mk(tail, S, m.cloth, 0, .14, -.55, .78, .5, .72);
    for (const s of [-1, 1]) mk(tail, C, m.cloth, s * .45, .45, .1, .06, .9, .03, -.9, 0, s * .25);
    const flip = grp(tail, 0, -.45, -2.2);
    mk(flip, S, m.walrus, -.28, -.1, -.25, .26, .06, .5, 0, -.4, 0); // linke Hinterflosse: Walross
    // rechte "Hinterflosse": Ruslans Bein mit Knieschoner und Stiefel
    mk(flip, C, m.cloth, .28, -.02, -.42, .13, .75, .13, Math.PI / 2, 0, 0); mk(flip, S, m.boot, .28, .02, -.25, .15, .13, .1); mk(flip, S, m.boot, .28, -.08, -.85, .15, .13, .24);
    // Masik: sein schwarzer Kopf mit sechs grünen Augen wächst oben aus dem Rücken, sein Schwanz zuckt hinten
    const masik = grp(tail, -.42, .5, -1.0); masik.rotation.y = -1.1;
    mk(masik, S, x.masik, 0, 0, 0, .22, .2, .2); for (let i = 0; i < 6; i++) mk(masik, S, x.green, (i % 3 - 1) * .07, .03 + Math.floor(i / 3) * .06, .18, .022);
    for (const s of [-1, 1]) mk(masik, CO, x.masik, s * .12, .2, 0, .06, .15, .06, 0, 0, -s * .3);
    const masikTail = grp(tail, 0, -.15, -2.15); mk(masikTail, C, x.masik, 0, .4, 0, .03, .8, .03); mk(masikTail, S, x.masik, 0, .82, 0, .045);
    // Grimmel: kleiner grüner Kopf mit gelben Augen an der rechten Flanke
    const grim = grp(tail, .62, .2, -1.35); grim.rotation.y = 1.3;
    mk(grim, S, x.grim, 0, 0, 0, .19, .17, .17); mk(grim, BX, m.dark, 0, -.05, .16, .16, .03, .01); for (const s of [-1, 1]) { mk(grim, S, x.yel, s * .07, .04, .15, .032); mk(grim, CO, x.grim, s * .18, .05, 0, .04, .17, .04, 0, 0, s * -1.2); }
    // Der Zeuge: ein riesiges Auge mit violetter Iris in der rechten Flanke
    { const z = grp(tail, .9, .02, -.25); z.rotation.y = Math.PI / 2; z.scale.setScalar(1.5); mk(z, S, x.zeuge, 0, 0, -.04, .26, .22, .1); mk(z, S, x.white, 0, 0, 0, .19, .17, .09); mk(z, S, x.purple, 0, 0, .085, .08, .08, .02); }
    // Bernhard: ein zweites, kleineres Zahnmaul in der linken Flanke
    const bern = grp(tail, -.72, -.12, -1.0); bern.rotation.y = -Math.PI / 2 + .25;
    mk(bern, S, x.bern, 0, 0, -.05, .3, .26, .1); const bernMaw = mk(bern, S, m.dark, 0, 0, .03, .2, .16, .04); mk(bern, new T.TorusGeometry(1, .14, 8, 24), m.gum, 0, 0, .04, .21, .17, .2);
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; mk(bern, CO, m.tooth, Math.cos(a) * .17, Math.sin(a) * .13, .06, .02, .07, .02, 0, 0, a + Math.PI / 2); }
    // Der Schildkapitän: sein Stahlschild steckt in der linken Schulterflanke
    mk(tail, C, x.steel, -.95, .12, .1, .34, .04, .34, 0, 0, Math.PI / 2 - .25); mk(tail, new T.CircleGeometry(.12, 5), BM(0xd8d8d8), -.99, .12, .1, 1, 1, 1, 0, -Math.PI / 2, -.25);
    // Der Stelzer: zwei dürre schwarze Stelzenbeine wölben sich aus dem Rücken nach hinten
    const stelz = [-1, 1].map((s) => { const a = grp(tail, s * .28, .5, -.9); mk(a, C, x.stelz, 0, .45, 0, .035, .9, .035); const b = grp(a, 0, .9, 0); mk(b, S, x.stelz, 0, 0, 0, .06); mk(b, C, x.stelz, 0, -.6, 0, .03, 1.2, .03); mk(b, CO, x.stelz, 0, -1.25, 0, .03, .18, .03, Math.PI, 0, 0); a.rotation.set(-.7, 0, s * .12); b.rotation.x = -2.2; return { a, b }; });
    // ===== VORDERKÖRPER: aufgerichtete Walross-Brust =====
    const torso = grp(hips, 0, .6, -.3);
    mk(torso, S, m.walrus, 0, .78, .2, 1.0, .95, .92);
    for (let i = 0; i < 3; i++) mk(torso, new T.TorusGeometry(1, .09, 8, 28), m.walrus, 0, 1.38 + i * .1, .42 + i * .04, .52 - i * .07, .52 - i * .07, .45, Math.PI / 2 - .35, 0, 0); // Nackenfalten
    // Carolinas riesiger blasser Bauch mit dem Maul des Verschluckers
    const belly = mk(torso, S, m.flesh, 0, .6, .62, .8, .82, .55);
    const mouth = grp(torso, 0, .58, 1.12); const hole = mk(mouth, new T.CircleGeometry(1, 32), m.dark, 0, 0, 0, .3, .34, 1); const lip = mk(mouth, new T.TorusGeometry(1, .16, 10, 32), m.gum, 0, 0, 0, .32, .36, .32); const teeth = []; for (let i = 0; i < 18; i++) { const a = i / 18 * Math.PI * 2; const t = mk(mouth, CO, m.tooth, Math.cos(a) * .28, Math.sin(a) * .32, .03, .035, .12, .035); t.rotation.z = a + Math.PI / 2; teeth.push(t); } const tongue = mk(mouth, S, m.gum, 0, -.12, -.05, .12, .05, .22);
    // Vorderflossen = die "Beine" (Walross)
    const legs = [-1, 1].map((s) => { const l = grp(torso, s * .78, .3, .48); mk(l, C, m.walrus, 0, -.28, 0, .17, .6, .2); const k = grp(l, 0, -.55, 0); mk(k, S, m.walrus, 0, -.22, .22, .24, .06, .44, 0, s * .25, 0); for (let i = 0; i < 4; i++) mk(k, CO, m.tooth, s * (.02 + i * .05) - s * .08, -.22, .65, .02, .08, .02, Math.PI / 2, 0, 0); return { l, k }; });
    // Daniels Gesicht, in die rechte Brust gedrückt
    { const f = grp(torso, .68, 1.0, .72); f.rotation.y = .75; mk(f, S, m.pale, 0, 0, 0, .14, .17, .05); for (const s of [-1, 1]) mk(f, S, m.dark, s * .05, .03, .04, .025, .03, .01); mk(f, S, m.dark, 0, -.07, .04, .05, .02, .01); }
    // Ninas Gesicht mit grauem Dutt und ihr lila Kittelfetzen an der linken Brust
    { const f = grp(torso, -.72, .55, .65); f.rotation.y = -.8; mk(f, S, x.ninaCl, 0, -.1, -.08, .26, .2, .12); mk(f, S, x.nina, 0, .05, 0, .13, .15, .07); mk(f, S, x.ninaHr, 0, .2, -.04, .12, .08, .1); for (const s of [-1, 1]) mk(f, S, m.dark, s * .045, .07, .06, .02, .025, .01); mk(f, S, m.dark, 0, -.02, .065, .03, .012, .01); }
    // Pushas grauer Katzenkopf wächst aus der linken Schulter
    const pusha = grp(torso, -.78, 1.25, .45); pusha.rotation.set(-.2, -.5, .4); mk(pusha, S, m.fur, 0, 0, 0, .22, .2, .24); mk(pusha, S, m.fur, 0, -.04, .2, .12, .1, .16); mk(pusha, S, m.dark, 0, -.02, .35, .05, .04, .03); for (const s of [-1, 1]) { mk(pusha, S, m.fur, s * .14, .18, -.02, .05, .14, .03, 0, 0, s * .4); mk(pusha, S, m.eye, s * .08, .06, .18, .025); } const pushaJaw = mk(pusha, S, m.fur, 0, -.12, .16, .1, .04, .14);
    // Viktors viel zu langer grauer Arm aus der rechten Schulter
    const armR = grp(torso, .88, 1.2, .3); mk(armR, C, m.grey, 0, -.55, 0, .06, 1.1, .06); const elR = grp(armR, 0, -1.1, 0); mk(elR, C, m.grey, 0, -.6, 0, .05, 1.2, .05); const handR = grp(elR, 0, -1.2, 0); const fingers = []; for (let i = 0; i < 4; i++) { const fg = grp(handR, (i - 1.5) * .04, 0, 0); mk(fg, C, m.grey, 0, -.2, 0, .012, .4, .012); fg.rotation.z = (i - 1.5) * .15; fingers.push(fg); }
    // GROSSE MAMA (Mama Iva): ihr Oberkörper wächst aus dem Buckel und beugt sich über den Walrosskopf
    const mama = grp(torso, .2, 1.4, -.35); mama.rotation.x = .35; mama.scale.setScalar(1.35);
    mk(mama, CO, x.dress, 0, .2, 0, .38, .8, .3, Math.PI, 0, 0); mk(mama, BX, x.apron, 0, .2, .2, .3, .5, .03, -.2, 0, 0);
    const mamaHead = grp(mama, 0, .78, .02); mk(mamaHead, S, x.mamaSk, 0, 0, 0, .19, .23, .19); mk(mamaHead, BX, x.mamaHr, 0, -.2, -.08, .42, .75, .16); mk(mamaHead, S, x.mamaHr, 0, .1, -.03, .2, .17, .19);
    for (const s of [-1, 1]) { mk(mamaHead, S, m.dark, s * .07, .03, .16, .045, .05, .02); mk(mamaHead, S, x.red, s * .07, .03, .175, .022); } mk(mamaHead, BX, BM(0x200000), 0, -.1, .17, .11, .03, .01);
    for (let i = 0; i < 5; i++) mk(mamaHead, C, m.pink, -.14 + i * .07, .18 + Math.sin(i) * .02, -.04, .025, .08, .025, Math.PI / 2, 0, .3 * i);
    // Mamas langer, blasser Arm hält Ninas Besen
    const armL = grp(mama, -.3, .45, .05); mk(armL, C, x.mamaSk, 0, -.6, 0, .055, 1.2, .055); const elL = grp(armL, 0, -1.2, 0); mk(elL, C, x.mamaSk, 0, -.55, 0, .05, 1.1, .05); mk(elL, S, x.mamaSk, 0, -1.12, 0, .07, .09, .05);
    const broom = grp(elL, 0, -1.12, .04); broom.rotation.x = 1.2; mk(broom, C, m.wood, 0, -.3, 0, .025, 1.6, .025); mk(broom, CO, m.straw, 0, -1.2, 0, .18, .38, .08, Math.PI, 0, 0); mk(broom, C, m.wood, 0, .6, 0, .025, .2, .025);
    // ===== KOPF: Walrossschädel, Viktors blasses Gesicht, Ruslans Grinsen =====
    const neck = grp(torso, 0, 1.45, .55);
    const head = grp(neck, 0, .2, .12);
    mk(head, S, m.walrus, 0, 0, 0, .4, .36, .42); mk(head, S, m.pale, 0, .08, .2, .3, .26, .24); // Viktors Gesicht verschmolzen
    const eyes = []; for (const s of [-1, 1]) { mk(head, S, m.dark, s * .11, .13, .4, .06, .1, .04, 0, 0, s * .2); eyes.push(mk(head, S, m.eye, s * .11, .12, .435, .02)); }
    // Walross-Schnauze mit Schnurrhaaren und riesigen Stoßzähnen
    for (const s of [-1, 1]) { mk(head, S, x.pad, s * .11, -.12, .37, .16, .14, .15); for (let i = 0; i < 7; i++) { const w = mk(head, C, x.whisk, s * (.05 + (i % 4) * .045), -.07 - Math.floor(i / 4) * .07 - (i % 4) * .01, .5, .006, .16, .006, Math.PI / 2, 0, 0); w.rotation.z = s * (.25 + i * .05); } }
    for (const s of [-1, 1]) mk(head, CO, m.tooth, s * .09, -.55, .47, .045, .75, .045, Math.PI - .15, 0, -s * .06);
    const jaw = grp(head, 0, -.24, .32); mk(jaw, S, m.dark, 0, 0, .05, .14, .05, .06); for (let i = 0; i < 9; i++) mk(jaw, BX, m.tooth, (i - 4) * .026, .02, .1, .018, .035, .012);
    // Alien-Antennen, Haare der Backrooms-Oma, Richards Stirnband, Viktors schiefer Zylinder
    const ant = []; for (const s of [-1, 1]) { const a = grp(head, s * .14, .3, -.02); a.rotation.z = -s * .35; mk(a, C, m.grey, 0, .15, 0, .012, .3, .012); ant.push(mk(a, S, m.glow, 0, .32, 0, .04)); }
    for (let i = 0; i < 26; i++) { const a = Math.PI * .25 + i / 26 * Math.PI * 1.5, L = R(.4, .85); const h2 = mk(head, C, m.hair, Math.sin(a + Math.PI) * .36, .12 - L / 2, Math.cos(a + Math.PI) * .38, .008, L, .008); h2.rotation.z = R(-.15, .15); }
    mk(head, new T.TorusGeometry(1, .18, 6, 24), m.red, 0, .17, .02, .37, .4, .37, Math.PI / 2, 0, 0);
    { const hat = grp(head, -.1, .33, -.08); hat.rotation.z = .35; mk(hat, C, m.hat, 0, 0, 0, .17, .02, .17); mk(hat, C, m.hat, 0, .15, 0, .11, .3, .11); }
    g.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    const F = { g, hips, legs, tail, flip, torso, belly, mouth, teeth, tongue, hole, lip, pusha, pushaJaw, armR, elR, fingers, armL, elL, neck, head, jaw, eyes, ant, mama, mamaHead, masik, masikTail, stelz, bernMaw, grim, ph: 0, t: 0, open: 0 };
    // ---------- Animation: Walross-Robben (Galumphing) ----------
    F.anim = (mode, dt, spd) => { F.t += dt; const run = mode === 'run', walk = mode === 'walk' || run, atk = mode === 'attack'; F.ph += dt * (run ? 6.5 : walk ? 3.4 : 1) * (spd || 1); const p = F.ph, sn = Math.sin(p), cs = Math.cos(p), t = F.t;
      const A = run ? 1 : walk ? .6 : 0;
      F.hips.position.y = walk ? Math.max(0, sn) * .16 * A : Math.sin(t * 1.2) * .015;
      F.torso.rotation.x = -sn * .1 * A + (atk ? .1 : run ? .08 : 0) + Math.sin(t * 1.2) * .02; F.torso.rotation.z = (mode === 'idle' ? Math.sin(t * .7) * .04 : cs * .04 * A);
      F.tail.rotation.x = sn * .08 * A + Math.sin(t * 1.6) * .01; F.tail.rotation.y = cs * .12 * A; F.flip.rotation.x = Math.sin(p * 2) * .25 * A + Math.sin(t) * .05; F.flip.rotation.y = sn * .3 * A;
      F.legs.forEach((L, i) => { const ss = i ? -1 : 1; L.l.rotation.x = (walk ? ss * sn * .55 * A - .1 : 0) + (atk ? -.5 : 0); L.l.rotation.z = (i ? -1 : 1) * (-.1 + (walk ? Math.max(0, ss * cs) * .2 : 0)); L.k.rotation.x = walk ? Math.max(0, -ss * cs) * .5 * A : 0; });
      const br = 1 + Math.sin(t * (run ? 4 : 1.6)) * .03; F.belly.scale.set(.8 * br, .82 * br, .55 * br);
      const want = atk ? 1 : run ? .55 + Math.sin(t * 9) * .2 : mode === 'search' ? .35 + Math.sin(t * 2) * .2 : .15 + Math.max(0, Math.sin(t * .9)) * .25; F.open += (want - F.open) * Math.min(1, dt * 6); F.hole.scale.set(.18 + F.open * .14, .2 + F.open * .16, 1); F.lip.scale.set(.2 + F.open * .14, .22 + F.open * .16, .32); F.teeth.forEach((th, i) => { const a = i / F.teeth.length * Math.PI * 2; th.position.set(Math.cos(a) * (.16 + F.open * .14), Math.sin(a) * (.18 + F.open * .16), .03); }); F.tongue.position.z = -.05 + F.open * .12 + Math.sin(t * 5) * .02;
      F.armR.rotation.x = -sn * (walk ? .4 : 0) + (atk ? -1.8 : run ? -.6 : -.08) + Math.sin(t * .8) * .05; F.armR.rotation.z = .25 + Math.sin(t * 1.3) * .05; F.elR.rotation.x = -.2 - (atk ? .8 : 0); F.fingers.forEach((f, i) => { f.rotation.x = Math.sin(t * 3 + i) * .25 - .2; });
      F.armL.rotation.x = (atk ? -2.0 : run ? -1.0 : -.55) + Math.sin(t * .9) * .15 + sn * .2 * A; F.armL.rotation.z = -.35; F.elL.rotation.x = -.3 + Math.sin(t * 1.1) * .1;
      F.mama.rotation.x = .35 + (atk ? .3 : 0) + Math.sin(t * .6) * .06; F.mama.rotation.z = Math.sin(t * .45) * .12; F.mamaHead.rotation.z = Math.sin(t * .5) * .2 + (Math.sin(t * 11) > .97 ? Math.sin(t * 70) * .3 : 0); F.mamaHead.rotation.y = Math.sin(t * .37) * .4;
      const twitch = Math.sin(t * 13) > .96 ? Math.sin(t * 60) * .3 : 0; F.head.rotation.y = (mode === 'search' ? Math.sin(t * 1.4) * 1.0 : Math.sin(t * .5) * .25) + twitch; F.head.rotation.z = Math.sin(t * .7) * .15 + twitch * .5; F.head.rotation.x = run ? .15 : atk ? -.2 : 0; F.neck.rotation.x = (run ? .3 : .1) + sn * .08 * A;
      F.jaw.rotation.x = F.open * .5; F.pusha.rotation.y = -.5 + Math.sin(t * 2.3) * .3; F.pushaJaw.position.y = -.12 - Math.max(0, Math.sin(t * 6)) * .05 * (run ? 1 : .4);
      F.masik.rotation.y = -1.1 + Math.sin(t * 1.7) * .5; F.masikTail.rotation.z = Math.sin(t * 3.2) * .6; F.masikTail.rotation.x = -.5 + Math.sin(t * 2.1) * .3; F.grim.rotation.z = Math.sin(t * 3) * .2;
      F.stelz.forEach((s, i) => { s.a.rotation.x = -.7 + Math.sin(t * 1.1 + i * 2) * .12 + sn * .08 * A; s.b.rotation.x = -2.2 + Math.sin(t * 1.4 + i) * .2; });
      F.bernMaw.scale.y = .16 * (1 + Math.sin(t * 1.5) * .35);
      const gl = .6 + Math.sin(t * 4) * .4; F.ant.forEach((a) => a.scale.setScalar(.035 + gl * .015)); F.eyes.forEach((e) => e.scale.setScalar(.02 + (run ? .006 : 0))); };
    return F; };
})();
