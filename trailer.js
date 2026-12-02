'use strict';
// WALROSS GYMNASIUM – TikTok-Trailer über die Fusion (genau 30 s, 1080x1920). Wird live aus dem echten Spiel gerendert.
(function () {
  const REC = window.__REC || /rec/.test(location.search);
  const rnd = (a, b) => a + Math.random() * (b - a);
  const lerp = (a, b, k) => a + (b - a) * Math.max(0, Math.min(1, k));
  const ease = (k) => { k = Math.max(0, Math.min(1, k)); return k * k * (3 - 2 * k); };
  const W = 1080, H = 1920;
  const R = document.createElement('canvas'); R.width = W; R.height = H; R.id = 'rec'; document.body.appendChild(R);
  const g = R.getContext('2d');
  const st = document.createElement('style');
  st.textContent = '#title,#hud,#toasts,#banner,#cineTxt,#fade,#caughtTxt,#endBtn,#touch,.modal,#slits{display:none!important}#view{opacity:0}#rec{position:fixed;left:50%;top:0;height:100vh;width:auto;transform:translateX(-50%);z-index:100;background:#000}body{background:#000}#tInfo{position:fixed;inset:0;z-index:200;display:flex;align-items:center;justify-content:center;color:#ccc;font:28px Oswald,Arial;background:#000;text-align:center}';
  document.head.appendChild(st);
  const info = (h) => { let b = document.getElementById('tInfo'); if (!b) { b = document.createElement('div'); b.id = 'tInfo'; document.body.appendChild(b); } b.innerHTML = h; b.style.display = h ? 'flex' : 'none'; };
  info('Trailer lädt …');

  let D, T, S, SV, F, B, cam3, T0 = 0, last = 0, done = false, flashUntil = 0, blackUntil = 0; const fired = new Set();
  const once = (k, fn) => { if (!fired.has(k)) { fired.add(k); fn(); } };
  const type = (s, lt, cps = 18) => s.slice(0, Math.max(0, Math.floor(lt * cps)));
  function txt(s, y, size, o = {}) {
    g.save(); g.globalAlpha = o.a ?? 1; g.font = `${o.bold ? 'bold ' : ''}${size}px "${o.font || 'Special Elite'}"`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const gl = o.glitch || 0;
    if (gl) { g.fillStyle = 'rgba(255,0,60,.75)'; g.fillText(s, W / 2 + rnd(-gl, gl), y + rnd(-gl / 2, gl / 2)); g.fillStyle = 'rgba(0,255,220,.6)'; g.fillText(s, W / 2 + rnd(-gl, gl), y); }
    g.lineWidth = size / 7; g.strokeStyle = 'rgba(0,0,0,.9)'; g.lineJoin = 'round'; g.strokeText(s, W / 2, y); g.fillStyle = o.col || '#e8e2d0'; g.fillText(s, W / 2, y); g.restore();
  }
  // ---------- Kamera, Licht, Monster ----------
  function cam(x, y, z, lx, ly, lz, roll) { cam3.position.set(x, y, z); cam3.up.set(0, 1, 0); cam3.lookAt(lx, ly, lz); if (roll) cam3.rotateZ(roll); const P = D.P; P.x = x; P.y = Math.max(0, y - 1.6); P.z = z; P.yaw = Math.atan2(-(lx - x), -(lz - z)); }
  function torch(on, hand) { const k = on ? 1 : 0; D.flash.intensity = 3.2 * k; D.beam.material.uniforms.k.value = k; D.dust.visible = false; D.handFL.visible = !!hand; window.WG.lens.material.color.setHex(on ? 0xfff4d0 : 0x333333); }
  function mon(x, y, z, yaw, mode, dt, spd) { F.g.visible = true; F.g.position.set(x, y, z); F.g.rotation.y = yaw; F.anim(mode, dt, spd || 1); }
  const headPos = () => { const v = new T.Vector3(); F.head.getWorldPosition(v); return v; };
  let redL = null;
  // ---------- Schnittplan (genau 30 s) ----------
  const C = { a: 2.4, b: 6.0, c: 9.0, d: 12.4, e: 15.8, f: 18.6, g: 20.8, h: 25.6, i: 26.0, end: 30.0 };
  function direct(t, dt) {
    S.state = 'trailer'; S.fear = 0; S.lit = null;
    // Schwarz + Text
    if (t < C.a) {
      torch(false); F.g.visible = false; cam(28, 2.4, 80, 28, 3, 16);
      return { black: true, draw: () => { txt(type('1994.', t - .2, 10), 860, 130); if (t > .9) txt(type('EINE SCHULE WURDE GESCHLOSSEN.', t - .9, 26), 1010, 62, { font: 'Oswald', col: '#b8b0a0' }); } };
    }
    // Außen: durch den Nebel auf die Schule zu
    if (t < C.b) {
      const lt = t - C.a, u = ease(lt / (C.b - C.a)); S.lit = .9; torch(false); F.g.visible = false;
      cam(28 + Math.sin(t * .4) * 1.5, 2.3 + u * .5, lerp(78, 44, u), 28, 3.4, 16);
      return { draw: () => { txt('WALROSS', 760, 150, { glitch: lt < .3 ? 14 : 0 }); txt('GYMNASIUM', 900, 96, { col: '#9aa6ae' }); if (lt > 1.3) txt(type('Waldbrück · seit 1994 verschlossen', lt - 1.3, 24), 1420, 54, { font: 'Oswald', col: '#c8c0b0' }); } };
    }
    // Fenster: etwas steht im 2. OG
    if (t < C.c) {
      const lt = t - C.b, u = ease(lt / (C.c - C.b)); S.lit = .55; torch(false);
      once('win', () => { redL.visible = true; D.SND.breath(new T.Vector3(46, 9, 15)); });
      mon(46, 7.2, 15.1, 0, 'idle', dt); redL.position.set(46, 9.4, 13.6);
      cam(lerp(40, 44.5, u), lerp(4.5, 6.4, u), lerp(29, 22.5, u), 46, 9.4, 16);
      if (lt > 2.2) once('wg', () => { D.SND.growl(new T.Vector3(46, 9, 15)); });
      return { draw: () => { txt(type('ABER SIE IST NIE GEGANGEN.', lt - .2, 22), 1500, 66); } };
    }
    // Ich-Perspektive im dunklen Flur – am Ende steht sie da
    if (t < C.d) {
      const lt = t - C.c; S.lit = null; redL.visible = false; SV.flags.powerA = false; torch(true, true); S.fear = lt > 2.3 ? .6 : .1;
      const x = 12 + lt * 1.6, bob = Math.sin(lt * 7) * .03; const look = lt > 2.3 ? 0 : Math.sin(lt * 1.3) * .35;
      cam(x, 1.62 + bob, 8 + Math.sin(lt * 3.5) * .03, x + 10, 1.5 + (lt > 2.3 ? .3 : 0), 8 + look * 10);
      if (lt > 2.3) { mon(x + 7.5, 0, 8, -Math.PI / 2, 'idle', dt); once('rev', () => { music.sting(); D.SND.breath(new T.Vector3(x + 7, 2.5, 8)); }); } else F.g.visible = false;
      return { draw: () => { if (lt < 2.3) { txt(type('SIE LERNT DIE GÄNGE.', lt - .2, 20), 1500, 70); } else txt('SIE SIEHT DICH.', 1500, 80, { col: '#e33', glitch: Math.random() < .2 ? 10 : 0 }); } };
    }
    // Im Spind: sie läuft vorbei und bleibt stehen
    if (t < C.e) {
      const lt = t - C.d; SV.flags.powerA = true; torch(false); const h = cam3.userData.hide; S.fear = .4 + lt * .15;
      once('lk', () => { D.SND.locker(new T.Vector3(h.x, 1, h.z)); });
      cam(h.x, 1.55, h.z + .05, h.x + Math.sin(lt * .6) * .6, 1.45, h.z + 5);
      const k = Math.min(1, lt / 1.4); let mx = lerp(h.x - 9, h.x + .1, k), mode = k < 1 ? 'walk' : 'search', yaw = Math.PI / 2;
      if (k >= 1) { yaw = Math.PI; if (lt > 2.9) { mode = 'walk'; yaw = Math.PI / 2; mx = h.x + .1 + (lt - 2.9) * 1.6; } }
      mon(mx, 0, 7.75, yaw, mode, dt);
      if (Math.floor(lt / .55) !== Math.floor((lt - dt) / .55) && mode === 'walk') D.SND.mstep(new T.Vector3(mx, 0, 7.8));
      if (lt > 1.5) once('sn', () => D.SND.breath(new T.Vector3(h.x, 2.4, 7.8)));
      return { slits: true, draw: () => { txt(type('VERSTECK DICH.', lt - .1, 18), 1380, 84); if (lt > 1.4) txt(type('ATME NICHT.', lt - 1.4, 14), 1500, 84, { col: '#e33' }); } };
    }
    // Nahaufnahme: die Fusion
    if (t < C.f) {
      const lt = t - C.e; SV.flags.powerA = true; torch(false); S.fear = .5;
      mon(20, 0, 8, Math.PI / 2, lt > 1.6 ? 'attack' : 'search', dt); const hp = headPos(); const a = lt * .3;
      redL.visible = true; redL.position.set(hp.x + 1.4, hp.y + .7, 8.9); cam(hp.x + 2.6 - a, hp.y - .2 - lt * .05, 8 + .9 - a * 1.2, hp.x, hp.y - .6, hp.z);
      if (lt > 1.6) once('fr', () => { music.sting(); D.SND.growl(hp); });
      return { draw: () => { txt(type('WALROSS · PUSHA · MASIK', lt - .1, 30), 1450, 60, { font: 'Oswald', col: '#d8c890' }); if (lt > .8) txt(type('CAROLINA · RUSLAN · NINA', lt - .8, 30), 1530, 60, { font: 'Oswald', col: '#d8c890' }); if (lt > 1.6) txt('ALLES IN EINEM.', 360, 104, { col: '#e33', glitch: Math.random() < .25 ? 12 : 0 }); } };
    }
    // Glasgang: sie rennt hinter dir her
    if (t < C.g) {
      const lt = t - C.f; redL.visible = false; torch(true, true); S.fear = .8;
      const cx = 77 - lt * .8; cam(cx, 3.6 + 1.6 + Math.sin(lt * 9) * .03, 8, cx - 10, 3.6 + 1.4, 8);
      mon(lerp(62, 71.5, lt / 2.2), 3.6, 8, Math.PI / 2, 'run', dt, 1.2);
      once('gs', () => D.SND.scream(new T.Vector3(64, 5.6, 8)));
      return { draw: () => { txt(type('… HINTER DIR.', lt - .1, 14), 1500, 96, { col: '#e33' }); } };
    }
    // Verfolgung im Flur, Umdrehen, LAUF, Jumpscare
    if (t < C.h) {
      const lt = t - C.g; SV.flags.powerA = true; torch(true, true); S.fear = .7 + Math.min(.3, lt * .1);
      const px = 10 + lt * 4.6, mx = px - 5.6 + Math.min(1.8, lt * .5);
      if (lt < 3.6) {
        const back = lt < 1.8 || lt > 2.9; const shake = Math.sin(lt * 23) * .04;
        if (back) cam(px, 1.6 + Math.sin(lt * 11) * .05, 8 + shake, px - 10, 1.8, 8, shake); else cam(px, 1.6 + Math.sin(lt * 11) * .05, 8 + shake, px + 10, 1.55, 8, -shake);
        mon(mx, 0, 8, Math.PI / 2, 'run', dt, 1.3);
        if (Math.floor(lt / .3) !== Math.floor((lt - dt) / .3)) D.SND.mstep(new T.Vector3(mx, 0, 8));
        return { draw: () => { if (lt < 1.8) txt(type('UND WENN SIE DICH HÖRT …', lt - .1, 22), 1500, 66); else if (lt < 2.9) txt('LAUF.', 1050, 280, { col: '#e01010', glitch: 18 }); } };
      }
      // Sie hat dich
      const k = lt - 3.6; mon(px - .9, 0, 8, Math.PI / 2, 'attack', dt);
      const hp = headPos(); cam(px + .2, 1.55 - k * .3, 8, hp.x, hp.y - .2, hp.z, Math.sin(k * 40) * .05 * (1 - k));
      once('jump', () => { D.SND.scream(); D.SND.growl(hp); music.hit(); flashUntil = t + .1; });
      S.hurt = Math.min(1, k * 2.5); S.fear = 1;
      return { shake: 26, draw: () => { if (k > .55) txt('ES HAT DICH ERWISCHT', 1500, 78, { col: '#ff5a4a' }); } };
    }
    // Stille
    if (t < C.i) { once('sil', () => music.silence()); S.hurt = 0; F.g.visible = false; return { black: true }; }
    // Logo: die Fusion vor dem Haupteingang
    if (t < C.end) {
      const lt = t - C.i; S.lit = .75; torch(false); SV.flags.powerA = false; S.hurt = 0; S.fear = .2;
      once('logo', () => { music.logo(); D.SND.growl(new T.Vector3(28, 2.5, 18.5)); });
      mon(28, 0, 18.6, 0, 'idle', dt); redL.visible = true; redL.position.set(28, 3.4, 20.5);
      cam(28 + Math.sin(lt * .3) * .8, lerp(2.4, 2.1, lt / 4), lerp(36, 30, ease(lt / 4)), 28, 2.6, 18);
      return { dim: .35, draw: () => {
        const gl = lt < .35 || Math.random() < .05 ? 16 : 0;
        txt('WALROSS', 560, 190, { glitch: gl }); txt('GYMNASIUM', 720, 112, { col: '#9aa6ae', glitch: gl });
        if (lt > .5) txt('3 ETAGEN · 7 MISSIONEN · 1 MONSTER', 860, 46, { font: 'Oswald', col: '#c03a3a', a: Math.min(1, (lt - .5) * 2) });
        if (lt > 1.2) txt('JETZT GRATIS IM BROWSER', 1540, 76, { font: 'Oswald', a: Math.min(1, (lt - 1.2) * 3) });
        if (lt > 1.6) txt('max-dicu.github.io', 1640, 64, { font: 'Oswald', col: '#c8d86a', a: Math.min(1, (lt - 1.6) * 3) });
      } };
    }
    return null;
  }
  // ---------- Musik ----------
  const music = { sting() {}, hit() {}, silence() {}, logo() {} };
  function makeMusic() {
    const { AC, MV } = D.getAC(); if (!AC) return; const out = AC.createGain(); out.gain.value = .9; out.connect(MV); const t0 = AC.currentTime;
    const osc = (type, f, s, d, v, f2, cut) => { const o = AC.createOscillator(), gg = AC.createGain(), fl = AC.createBiquadFilter(); o.type = type; o.frequency.setValueAtTime(f, s); if (f2) o.frequency.exponentialRampToValueAtTime(f2, s + d); fl.type = 'lowpass'; fl.frequency.value = cut || 6000; gg.gain.setValueAtTime(.0001, s); gg.gain.exponentialRampToValueAtTime(v, s + Math.min(.4, d * .2)); gg.gain.exponentialRampToValueAtTime(.0001, s + d); o.connect(fl); fl.connect(gg); gg.connect(out); o.start(s); o.stop(s + d + .05); };
    const nb = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), nd = nb.getChannelData(0); for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const noise = (s, d, v, f, f2) => { const n = AC.createBufferSource(), fl = AC.createBiquadFilter(), gg = AC.createGain(); n.buffer = nb; n.loop = true; fl.type = 'bandpass'; fl.Q.value = 1.2; fl.frequency.setValueAtTime(f, s); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, s + d); gg.gain.setValueAtTime(v, s); gg.gain.exponentialRampToValueAtTime(.0001, s + d); n.connect(fl); fl.connect(gg); gg.connect(out); n.start(s); n.stop(s + d + .05); };
    const braam = (s, d) => { [36.7, 55, 73.4, 110].forEach((f, i) => osc('sawtooth', f, s, d, .22 / (1 + i * .5), 0, 420)); osc('sine', 90, s, 1.2, .9, 28); noise(s, .6, .5, 300, 80); };
    const whoosh = (s) => noise(s, .5, .35, 500, 3000);
    const at = (x) => t0 + x;
    // Grundton, der immer dichter wird
    osc('sawtooth', 41.2, at(.1), 25.4, .16, 0, 260); osc('sawtooth', 41.6, at(.1), 25.4, .12, 0, 220); osc('triangle', 82.4, at(C.c), 16.5, .05, 0, 900);
    braam(at(C.a), 3);
    for (const x of [C.b, C.c, C.d, C.e, C.f, C.g]) whoosh(at(x - .25));
    // Herzschlag, immer schneller
    for (let x = C.c, iv = 1.05; x < C.h - .3; x += iv, iv = Math.max(.34, iv * .93)) { osc('sine', 55, at(x), .18, .55, 40); osc('sine', 48, at(x + .2), .2, .42, 36); }
    // Kreischende Streicher vor dem Jumpscare
    osc('sawtooth', 1320, at(C.g + 1.6), 2.0, .05, 1760, 4000); osc('sawtooth', 1395, at(C.g + 1.6), 2.0, .04, 1860, 4000);
    music.sting = () => { const s = AC.currentTime; osc('sawtooth', 70, s, 1.6, .35, 35, 500); osc('square', 1200, s, .7, .08, 600); noise(s, .9, .4, 2600, 800); };
    music.hit = () => { const s = AC.currentTime; braam(s, 1.2); noise(s, 1.2, .8, 3000, 400); };
    music.silence = () => { out.gain.setTargetAtTime(0, AC.currentTime, .03); MV.gain.setTargetAtTime(0, AC.currentTime, .03); };
    music.logo = () => { const s = AC.currentTime; MV.gain.setTargetAtTime(.9, s, .05); out.gain.setTargetAtTime(.9, s, .05); braam(s + .05, 3.6); [146.8, 174.6, 220].forEach((f) => osc('triangle', f, s + .3, 3.4, .04, 0, 2000)); };
  }
  // ---------- Bild ----------
  function frame(now) {
    if (done) return; requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now; const FZ = new URLSearchParams(location.search).get('freeze'); const t = FZ ? +FZ : (now - T0) / 1000;
    const shot = direct(t, dt);
    if (!shot) return finish();
    // gerendert wird im Spiel-Loop; hier nur ins Hochformat kopieren
    if (shot.black || t < blackUntil) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); }
    else { const sh = shot.shake ? rnd(-shot.shake, shot.shake) : 0; g.drawImage(D.renderer.domElement, sh, sh * .6, W, H); }
    if (shot.slits) { g.fillStyle = '#000'; for (let y = 0; y < H; y += 150) g.fillRect(0, y, W, 46); const gr = g.createLinearGradient(0, 0, W, 0); gr.addColorStop(0, '#000'); gr.addColorStop(.16, 'rgba(0,0,0,0)'); gr.addColorStop(.84, 'rgba(0,0,0,0)'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    if (shot.dim) { g.fillStyle = `rgba(0,0,0,${shot.dim})`; g.fillRect(0, 0, W, H); }
    if (t < flashUntil) { g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(0, 0, W, H); }
    if (shot.draw) shot.draw();
  }
  let rec = null, parts = [], mime = '';
  function finish() {
    done = true; g.fillStyle = '#000'; g.fillRect(0, 0, W, H); window.__trEnd = true;
    try { D.getAC().MV.gain.setTargetAtTime(0, D.getAC().AC.currentTime, .1); } catch (e) { /* egal */ }
    if (rec) {
      rec.onstop = async () => {
        info('💾 Video wird gespeichert …');
        try { const r = await fetch('http://127.0.0.1:8767/save?ext=' + (/mp4/.test(mime) ? 'mp4' : 'webm'), { method: 'POST', body: new Blob(parts, { type: mime }) }); info('✅ Gespeichert!<br><small>' + await r.text() + '</small><br><small>Fenster mit Alt + F4 schließen</small>'); }
        catch (e) { info('❌ Speichern fehlgeschlagen – läuft das Aufnahme-Fenster noch?'); }
      };
      setTimeout(() => rec.stop(), 300);
    } else info('Ende · R = nochmal · F = Vollbild');
  }
  addEventListener('keydown', (e) => { if (e.code === 'KeyR' && done) location.reload(); if (e.code === 'KeyF') document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); }, true);

  async function start() {
    D = window.WGD; T = THREE; S = D.S; SV = D.SV; F = D.F; B = D.B; cam3 = D.camera;
    S.state = 'trailer'; try { D.applyQuality('high'); } catch (e) { /* egal */ }
    D.MON.active = false; SV.flags = {}; D.au();
    cam3.userData.hide = B.hide.filter((h) => h.y === 0 && h.x > 26 && h.x < 34)[0] || B.hide.find((h) => h.y === 0) || { x: 30, y: 0, z: 6.35 };
    redL = new T.PointLight(0xff5040, 3.2, 7, 1.6); redL.visible = false; D.scene.add(redL);
    const A0 = D.getAC(); if (A0.MV) A0.MV.gain.value = 0;
    // alles einmal vorrendern (Shader kompilieren)
    for (const x of [1, 3, 7, 10, 13, 16, 19, 22, 24.5, 27]) { direct(x, .016); D.renderer.compile(D.scene, cam3); }
    try { await Promise.all([document.fonts.load('100px "Special Elite"'), document.fonts.load('100px Oswald')]); } catch (e) { /* egal */ }
    await new Promise((r) => setTimeout(r, 1800));
    fired.clear(); flashUntil = 0; blackUntil = 0; if (A0.MV) A0.MV.gain.value = SV.set.vol || .85;
    if (REC) {
      const stream = R.captureStream(60); const a = D.getAC();
      if (a.AC) { const d = a.AC.createMediaStreamDestination(); const c = a.AC.createDynamicsCompressor(); a.MV.connect(c); c.connect(d); d.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr)); }
      mime = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find((tp) => MediaRecorder.isTypeSupported(tp));
      rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 14000000, audioBitsPerSecond: 192000 });
      rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data); }; rec.start(1000);
    }
    makeMusic();
    info(''); const AT = +(new URLSearchParams(location.search).get('at') || 0); T0 = last = performance.now() - AT * 1000; requestAnimationFrame(frame);
  }
  addEventListener('load', () => { const w = () => (window.WGD ? setTimeout(start, 600) : setTimeout(w, 200)); w(); });
})();
