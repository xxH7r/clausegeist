// Direction A "late-night desk": a real 3D sheet of paper on a dark desk, lit by a flashlight.
// The ghost is a face pushing up from under the paper; the printed text deforms with it.
(async function () {
  const T = THREE, W = 1440, H = 900;
  const errBox = document.getElementById('err');
  const fail = e => { errBox.textContent += String((e && e.stack) || e) + '\n'; };
  window.addEventListener('error', ev => fail(ev.error || ev.message));

  try {
    const BODY = '"Libre Caslon Text"';
    await Promise.all(['400 37px ', '700 37px ', 'italic 400 37px '].map(f => document.fonts.load(f + BODY)));
    await document.fonts.ready;

    // ---------- page geometry (inches) ----------
    const PW = 8.5, PH = 11, TX = 2048, PPI = TX / PW, TY = Math.round(PH * PPI);
    const INK = '#231e19', RED = '#7b2a1b';

    let seed = 7;
    const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

    // ---------- text layout ----------
    function layout() {
      const g = document.createElement('canvas').getContext('2d');
      const ops = [], marks = [];
      const S = Math.round(0.152 * PPI), LH = Math.round(S * 1.5);
      const M = Math.round(0.95 * PPI), XR = TX - M, CW = XR - M;
      let y = Math.round(0.95 * PPI);
      ops.push({ t: 'text', font: `700 ${Math.round(0.23 * PPI)}px ${BODY}`, ls: '7px', color: INK,
        s: LEASE.title.toUpperCase(), x: TX / 2, y, align: 'center' });
      y += Math.round(0.29 * PPI);
      ops.push({ t: 'text', font: `italic 400 ${Math.round(0.135 * PPI)}px ${BODY}`, color: '#4a4138', s: LEASE.sub, x: TX / 2, y, align: 'center' });
      y += Math.round(0.2 * PPI);
      ops.push({ t: 'rule', x0: M, x1: XR, y, w: 3 });
      ops.push({ t: 'rule', x0: M, x1: XR, y: y + 9, w: 1.2 });
      y += Math.round(0.3 * PPI);
      const fB = `400 ${S}px ${BODY}`, fH = `700 ${S}px ${BODY}`;
      let c4 = null;
      for (const cl of LEASE.clauses) {
        const toks = [{ s: '\u00a7' + cl.n, font: fH, color: RED }];
        cl.h.split(' ').forEach((w, i, a) => toks.push({ s: w + (i === a.length - 1 ? '.' : ''), font: fH, color: INK }));
        const ranges = [];
        if (cl.n === '4') for (const p of ['non-refundable', 'regardless of the condition of the Premises']) {
          const i = cl.t.indexOf(p); ranges.push([i, i + p.length]);
        }
        let idx = 0;
        for (const w of cl.t.split(' ')) {
          const st = cl.t.indexOf(w, idx); idx = st + w.length;
          toks.push({ s: w, font: fB, color: INK, flag: ranges.some(r => st >= r[0] && st < r[1]) });
        }
        for (const k of toks) { g.font = k.font; k.w = g.measureText(k.s).width; }
        g.font = fB; const sp = g.measureText(' ').width;
        const lines = []; let cur = [], cw = 0;
        for (const k of toks) {
          const add = (cur.length ? sp : 0) + k.w;
          if (cur.length && cw + add > CW) { lines.push(cur); cur = []; cw = 0; }
          cw += (cur.length ? sp : 0) + k.w; cur.push(k);
        }
        lines.push(cur);
        const top = y;
        lines.forEach((ln, li) => {
          const words = ln.reduce((a, k) => a + k.w, 0);
          const last = li === lines.length - 1;
          const gap = last || ln.length < 2 ? sp : (CW - words) / (ln.length - 1);
          let x = M; const base = y + Math.round(S * 1.02);
          let prevFlag = false;
          ln.forEach((k, ki) => {
            if (ki === 1 && li === 0) x += sp * 0.6; // extra air after the section number
            ops.push({ t: 'text', font: k.font, color: k.color, s: k.s, x, y: base });
            if (k.flag && prevFlag) { const pm = marks[marks.length - 1]; pm.w = x + k.w - pm.x; }
            else if (k.flag) marks.push({ x, y: y + S * 0.15, w: k.w, h: S * 1.05 });
            prevFlag = k.flag;
            x += k.w + gap;
          });
          y += LH;
        });
        if (cl.n === '4') c4 = { top: top / PPI, bot: y / PPI };
        y += Math.round(0.12 * PPI);
      }
      return { ops, marks, c4 };
    }

    function paintText(g, L, ink) {
      g.textBaseline = 'alphabetic';
      for (const o of L.ops) {
        if (o.t === 'text') {
          g.font = o.font; g.letterSpacing = o.ls || '0px'; g.textAlign = o.align || 'left';
          g.fillStyle = ink || o.color; g.fillText(o.s, o.x, o.y);
        } else { g.fillStyle = ink || INK; g.fillRect(o.x0, o.y, o.x1 - o.x0, o.w); }
      }
      g.letterSpacing = '0px'; g.textAlign = 'left';
    }

    const L = layout();

    // ---------- the face under the paper ----------
    const FACE = { x: PW * 0.5, y: (L.c4.top + L.c4.bot) / 2 + 1.18, R: 1.85, H: 1.22 };
    const gauss = (x, y, cx, cy, sx, sy) => { const dx = (x - cx) / sx, dy = (y - cy) / sy; return Math.exp(-(dx * dx + dy * dy)); };
    const sg = (x, y, cx, cy, sx, sy, p) => { const dx = (x - cx) / sx, dy = (y - cy) / sy; return Math.exp(-Math.pow(dx * dx + dy * dy, p)); };
    const fp = (X, Y) => ({ px: FACE.x + X * FACE.R, py: FACE.y - Y * FACE.R }); // face coords -> page inches
    const EYE_Y = 0.2, EYE_X = 0.3, MOUTH_Y = -0.52, FS = FACE.R / 1.48;

    function faceH(px, py) {
      const X = (px - FACE.x) / FACE.R, Y = -(py - FACE.y) / FACE.R;
      const w = 0.66 + 0.15 * smooth(-0.95, 0.45, Y);
      const e = (X / w) * (X / w) + (Y / 1.03) * (Y / 1.03);
      if (e > 12) return 0;
      const base = Math.exp(-Math.pow(e, 1.15) * 1.3);
      const m = Math.exp(-e * 0.9);
      let f = 0;
      for (const s of [-1, 1]) {
        f -= 0.55 * sg(X, Y, s * EYE_X, EYE_Y, 0.14, 0.2, 1.4);   // eye sockets (tall, ghost-like)
        f += 0.10 * gauss(X, Y, s * 0.27, 0.45, 0.2, 0.07);       // brow ridge
        f += 0.07 * gauss(X, Y, s * 0.43, -0.12, 0.15, 0.13);     // cheekbones
        f -= 0.08 * gauss(X, Y, s * 0.36, -0.42, 0.12, 0.17);     // hollow cheeks
      }
      f += 0.21 * gauss(X, Y, 0, 0.02, 0.065, 0.2);    // nose bridge
      f += 0.10 * gauss(X, Y, 0, -0.17, 0.1, 0.07);    // nose tip
      f -= 0.05 * gauss(X, Y, 0, -0.27, 0.13, 0.035);  // under the nose
      f -= 0.6 * sg(X, Y, 0, MOUTH_Y, 0.13, 0.2, 1.5); // open mouth
      f += 0.05 * gauss(X, Y, 0, -0.93, 0.2, 0.08);    // chin
      return FACE.H * (base + f * m);
    }

    // radial tension creases where the sheet is pulled over the face
    const FOLDS = [[0.25, 0.05, 2.6], [0.95, 0.035, 1.8], [1.75, 0.03, 1.6], [2.5, 0.045, 2.2], [3.05, 0.04, 2.8],
      [3.7, 0.05, 2.4], [4.35, 0.035, 1.7], [5.2, 0.04, 2.0], [5.75, 0.055, 2.6]];
    function foldsH(px, py) {
      const dx = px - FACE.x, dy = py - FACE.y;
      const r = Math.hypot(dx / 0.78, dy / 1.03) / FACE.R;
      if (r < 0.7) return 0;
      const th = Math.atan2(dy, dx), rr = Math.hypot(dx, dy);
      let s = 0;
      for (const [a, amp, len] of FOLDS) {
        const d = Math.sin(th - a) * rr, along = Math.cos(th - a);
        if (along <= 0) continue;
        s += amp * Math.exp(-(d / 0.11) * (d / 0.11)) * Math.exp(-(r - 1) / (len * 0.45));
      }
      return s * smooth(0.75, 1.08, r);
    }

    function heightAt(px, py) {
      let h = 0.006 + 0.012 * (1 + Math.sin(px * 0.8 + 0.6) * Math.sin(py * 0.55 + 1.3));
      h += faceH(px, py) + foldsH(px, py);
      const d1 = Math.hypot(PW - px, py); h += 0.2 * Math.pow(Math.max(0, 1 - d1 / 2.3), 2.2);
      const d2 = Math.hypot(px, PH - py); h += 0.3 * Math.pow(Math.max(0, 1 - d2 / 3), 2.2);
      return h;
    }

    // ---------- textures ----------
    function paperCanvas() {
      const c = document.createElement('canvas'); c.width = TX; c.height = TY;
      const g = c.getContext('2d');
      g.fillStyle = '#ede4d0'; g.fillRect(0, 0, TX, TY);
      for (let i = 0; i < 10; i++) { // large, barely visible tone variation
        const x = rnd() * TX, y = rnd() * TY, r = 500 + rnd() * 900;
        const gr = g.createRadialGradient(x, y, 0, x, y, r);
        const a = 0.025 + rnd() * 0.025;
        gr.addColorStop(0, rnd() < 0.5 ? `rgba(160,130,90,${a})` : `rgba(255,252,240,${a})`); gr.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = gr; g.fillRect(0, 0, TX, TY);
      }
      for (const col of ['rgba(120,98,68,0.045)', 'rgba(255,255,250,0.07)']) { // very light paper fibre
        g.strokeStyle = col; g.lineWidth = 1.1; g.beginPath();
        for (let i = 0; i < 7000; i++) {
          const x = rnd() * TX, y = rnd() * TY, a = rnd() * Math.PI, l = 5 + rnd() * 20;
          g.moveTo(x, y); g.quadraticCurveTo(x + Math.cos(a + 0.6) * l * 0.5, y + Math.sin(a + 0.6) * l * 0.5, x + Math.cos(a) * l, y + Math.sin(a) * l);
        }
        g.stroke();
      }
      // hollows of the face sit in their own shade (baked occlusion), so the ghost light reads inside them
      for (const s of [-1, 1]) { const p = fp(s * EYE_X, EYE_Y); blob(g, p.px, p.py, 0.3 * FS, 0.42 * FS, 0.8, '18,28,30'); }
      { const m = fp(0, MOUTH_Y); blob(g, m.px, m.py, 0.3 * FS, 0.42 * FS, 0.85, '18,28,30'); }
      g.globalAlpha = 0.93; paintText(g, L); g.globalAlpha = 1;
      g.fillStyle = 'rgba(16,140,108,0.85)'; // the ghost underlines the exact trap words
      for (const k of L.marks) g.fillRect(k.x, k.y + k.h * 0.93, k.w, 3);
      return c;
    }

    function blob(g, px, py, rx, ry, a, col) {
      g.save(); g.translate(px * PPI, py * PPI); g.scale(1, ry / rx);
      const r = rx * PPI, gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
      gr.addColorStop(0, `rgba(${col},${a})`); gr.addColorStop(0.5, `rgba(${col},${a * 0.6})`); gr.addColorStop(1, `rgba(${col},0)`);
      g.fillStyle = gr; g.fillRect(-r, -r, 2 * r, 2 * r); g.restore();
    }

    function glowCanvas() {
      const c = document.createElement('canvas'); c.width = TX; c.height = TY;
      const g = c.getContext('2d');
      g.fillStyle = '#000'; g.fillRect(0, 0, TX, TY);
      g.globalCompositeOperation = 'lighter';
      const C = '36,255,172';
      // light leaking through the sheet where it is stretched thinnest: along the outline of the head
      for (let i = 0; i < 3; i++) {
        g.save(); g.translate(FACE.x * PPI, FACE.y * PPI);
        const rx = (0.78 + i * 0.07) * FACE.R * PPI, ry = (1.0 + i * 0.07) * FACE.R * PPI;
        g.filter = `blur(${18 + i * 22}px)`; g.strokeStyle = `rgba(${C},${0.26 - i * 0.07})`; g.lineWidth = 34 + i * 30;
        g.beginPath(); g.ellipse(0, 0.06 * FACE.R * PPI, rx, ry, 0, 0, Math.PI * 2); g.stroke(); g.restore();
      }
      g.filter = 'none';
      const ce = fp(0, 0.05); blob(g, ce.px, ce.py, 1.7 * FS, 2.0 * FS, 0.06, C); // faint light through the whole face
      for (const s of [-1, 1]) { const p = fp(s * EYE_X, EYE_Y); blob(g, p.px, p.py, 0.3 * FS, 0.42 * FS, 1, C); }
      const m = fp(0, MOUTH_Y); blob(g, m.px, m.py, 0.28 * FS, 0.4 * FS, 1, C);
      // the trap words glow faintly from below
      g.filter = 'blur(6px)'; g.fillStyle = 'rgba(36,255,172,0.5)';
      for (const k of L.marks) g.fillRect(k.x - 4, k.y + k.h * 0.86, k.w + 8, 10);
      g.filter = 'none'; g.globalCompositeOperation = 'source-over';
      paintText(g, L, '#000'); // ink blocks the light
      return c;
    }

    function deskCanvas() {
      const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
      const g = c.getContext('2d');
      g.fillStyle = '#5c4532'; g.fillRect(0, 0, 1024, 1024);
      for (let i = 0; i < 260; i++) {
        const y0 = rnd() * 1024, amp = 4 + rnd() * 14, ph = rnd() * 6.28, f = 0.004 + rnd() * 0.006;
        g.strokeStyle = rnd() < 0.5 ? `rgba(0,0,0,${0.08 + rnd() * 0.1})` : `rgba(90,62,40,${0.05 + rnd() * 0.06})`;
        g.lineWidth = 0.6 + rnd() * 2.2; g.beginPath();
        for (let x = 0; x <= 1024; x += 16) { const yy = y0 + Math.sin(x * f + ph) * amp; x ? g.lineTo(x, yy) : g.moveTo(x, yy); }
        g.stroke();
      }
      return c;
    }

    function dotCanvas(soft) {
      const c = document.createElement('canvas'); c.width = c.height = 64;
      const g = c.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      if (soft) { gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(0.75, 'rgba(255,255,255,0.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); }
      else { gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,255,0.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); }
      g.fillStyle = gr; g.fillRect(0, 0, 64, 64); return c;
    }

    // ---------- renderer / scene ----------
    const renderer = new T.WebGLRenderer({ canvas: document.getElementById('gl'), antialias: true, preserveDrawingBuffer: true });
    renderer.setPixelRatio(1); renderer.setSize(W, H, false);
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFShadowMap;
    renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
    const scene = new T.Scene();
    scene.background = new T.Color(0x04060c);
    const aniso = renderer.capabilities.getMaxAnisotropy();
    const tex = (cv, srgb) => { const t = new T.CanvasTexture(cv); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso; return t; };

    // desk
    const deskTex = tex(deskCanvas(), true); deskTex.wrapS = deskTex.wrapT = T.RepeatWrapping; deskTex.repeat.set(5, 5);
    const desk = new T.Mesh(new T.PlaneGeometry(80, 80), new T.MeshStandardMaterial({ map: deskTex, roughness: 0.48, metalness: 0 }));
    desk.rotation.x = -Math.PI / 2; desk.receiveShadow = true; scene.add(desk);

    // paper
    const SX = 340, SY = Math.round(SX * PH / PW);
    const geo = new T.PlaneGeometry(PW, PH, SX, SY); geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) pos.setY(i, heightAt(pos.getX(i) + PW / 2, pos.getZ(i) + PH / 2));
    geo.computeVertexNormals();
    const paperMat = new T.MeshStandardMaterial({ map: tex(paperCanvas(), true), emissiveMap: tex(glowCanvas(), true),
      emissive: 0xffffff, emissiveIntensity: 1.9, roughness: 0.86, metalness: 0 });
    const paper = new T.Mesh(geo, paperMat);
    paper.rotation.y = 0.045; paper.position.set(-1.2, 0, 0);
    paper.castShadow = paper.receiveShadow = true; scene.add(paper);
    paper.updateMatrixWorld(true);
    const P2W = (px, py, lift = 0) => paper.localToWorld(new T.Vector3(px - PW / 2, heightAt(px, py) + lift, py - PH / 2));

    // camera: solve distance / target so the sheet sits where the layout wants it
    const camera = new T.PerspectiveCamera(25, W / H, 0.5, 200);
    const scr = v => { const p = v.clone().project(camera); return { x: (p.x + 1) / 2 * W, y: (1 - p.y) / 2 * H }; };
    const tilt = 27 * Math.PI / 180;
    let tx = 1.5, tz = 0, D = 20;
    for (let i = 0; i < 60; i++) {
      camera.position.set(tx, D * Math.cos(tilt), tz + D * Math.sin(tilt)); camera.lookAt(tx, 0, tz); camera.updateMatrixWorld();
      const a = scr(P2W(0, FACE.y)), b = scr(P2W(PW, FACE.y)), top = scr(P2W(PW / 2, 0));
      const wpx = b.x - a.x, k = PW / wpx;
      D *= Math.pow(wpx / 800, 0.6);
      tx += ((a.x + b.x) / 2 - 575) * k * 0.6;
      tz += (top.y - 118) * k * 0.6;
    }

    // lights: cold moonlight ambience
    scene.add(new T.HemisphereLight(0x42628f, 0x0b0907, 0.32));
    const moon = new T.DirectionalLight(0x9cc0ff, 0.42);
    moon.position.set(-10, 11, -9); moon.target.position.set(0, 0, 0); scene.add(moon.target);
    moon.castShadow = true; moon.shadow.mapSize.set(2048, 2048);
    Object.assign(moon.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 });
    moon.shadow.bias = -0.0004; moon.shadow.normalBias = 0.02; moon.shadow.radius = 5; scene.add(moon);

    // moonlight from a window off to the upper left: a broad, soft cold wash
    const win = new T.SpotLight(0x86aaff, 0.5, 0, 0.42, 1, 0);
    win.position.set(-17, 15, -11); win.target.position.set(-6, 0, -2); scene.add(win.target); scene.add(win);
    const deskFill = new T.SpotLight(0x7895d8, 2.6, 0, 0.5, 1, 0); // faint cold wash so the desk reads on the right
    deskFill.position.set(16, 15, 2); deskFill.target.position.set(11, 0, 1); scene.add(deskFill.target); scene.add(deskFill);

    // flashlight, held low from the lower right so the face throws real shadows
    const poolPage = fp(0.22, 0.22);
    const P = P2W(poolPage.px, poolPage.py);
    const LPOS = P.clone().add(new T.Vector3(2.2, 8.4, 9.4));
    const CONE = 0.155;
    const spot = new T.SpotLight(0xffc477, 3.7, 0, CONE, 0.5, 0);
    spot.position.copy(LPOS); spot.target.position.copy(P); scene.add(spot.target);
    spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.camera.near = 6; spot.shadow.camera.far = 30;
    spot.shadow.bias = -0.0003; spot.shadow.normalBias = 0.015; spot.shadow.radius = 7; scene.add(spot);
    const spill = new T.SpotLight(0xffbf78, 0.1, 0, 0.42, 1, 0);
    spill.position.copy(LPOS); spill.target = spot.target; scene.add(spill);

    // cold moon rim grazing the top of the head from behind (warm/cold split on the relief)
    const faceW = P2W(FACE.x, FACE.y, 0);
    const rim = new T.SpotLight(0x7fb2ff, 2.4, 0, 0.17, 0.7, 0);
    rim.position.copy(faceW).add(new T.Vector3(-3.5, 5, -9.5)); rim.target.position.copy(faceW);
    scene.add(rim.target); scene.add(rim);

    // ghost light leaking out of the face
    const fc = fp(0, 0.0);
    const ghostL = new T.PointLight(0x2dffb0, 1.6, 4.0, 1.2);
    ghostL.position.copy(P2W(fc.px, fc.py, 1.1)); scene.add(ghostL);

    // soft halo sprites over the eyes and mouth
    const dotTex = tex(dotCanvas(false), false), softTex = tex(dotCanvas(true), false);
    const halo = (px, py, sx, sy, op) => {
      const sp = new T.Sprite(new T.SpriteMaterial({ map: dotTex, color: 0x3dffbb, transparent: true, opacity: op,
        blending: T.AdditiveBlending, depthWrite: false, depthTest: false }));
      sp.position.copy(P2W(px, py, 0.12)); sp.scale.set(sx, sy, 1); scene.add(sp);
    };
    for (const s of [-1, 1]) { const p = fp(s * EYE_X, EYE_Y); halo(p.px, p.py, 0.62 * FS, 0.85 * FS, 0.5); }
    { const m = fp(0, MOUTH_Y); halo(m.px, m.py, 0.7 * FS, 0.95 * FS, 0.42); }

    // visible beam haze
    const dir = P.clone().sub(LPOS), len = dir.length(); dir.normalize();
    const rBase = Math.tan(CONE) * len * 1.05;
    const beamGeo = new T.ConeGeometry(rBase, len, 72, 1, true); beamGeo.translate(0, -len / 2, 0);
    const beam = new T.Mesh(beamGeo, new T.ShaderMaterial({
      transparent: true, depthWrite: false, blending: T.AdditiveBlending,
      uniforms: { color: { value: new T.Color(0xffd9a0) }, len: { value: len }, strength: { value: 0.1 } },
      vertexShader: `uniform float len; varying vec3 vN; varying vec3 vV; varying float vT;
        void main(){ vec4 wp = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal);
        vV = normalize(cameraPosition - wp.xyz); vT = -position.y / len; gl_Position = projectionMatrix * viewMatrix * wp; }`,
      fragmentShader: `uniform vec3 color; uniform float strength; varying vec3 vN; varying vec3 vV; varying float vT;
        void main(){ float f = pow(abs(dot(normalize(vN), normalize(vV))), 3.0);
        float a = f * strength * smoothstep(0.15, 0.6, vT) * (1.0 - smoothstep(0.6, 0.95, vT));
        gl_FragColor = vec4(color, a); }`
    }));
    beam.position.copy(LPOS); beam.quaternion.setFromUnitVectors(new T.Vector3(0, -1, 0), dir); scene.add(beam);

    // dust floating in the beam
    const side = new T.Vector3().crossVectors(dir, new T.Vector3(0, 1, 0)).normalize();
    const up2 = new T.Vector3().crossVectors(side, dir).normalize();
    function dust(n, tMin, tMax, size, map, bright) {
      const ps = [], cs = [];
      for (let i = 0; i < n; i++) {
        const t = tMin + (tMax - tMin) * Math.sqrt(rnd());
        const rc = Math.tan(CONE) * len * t, a = rnd() * 6.283, r = rc * 1.25 * Math.sqrt(rnd());
        const p = LPOS.clone().addScaledVector(dir, len * t).addScaledVector(side, Math.cos(a) * r).addScaledVector(up2, Math.sin(a) * r);
        if (p.y < 0.3) continue;
        const k = (1 - smooth(0.55, 1.15, r / rc)) * (0.35 + 0.65 * rnd()) * bright;
        ps.push(p.x, p.y, p.z); cs.push(1.0 * k, 0.86 * k, 0.62 * k);
      }
      const bg = new T.BufferGeometry();
      bg.setAttribute('position', new T.Float32BufferAttribute(ps, 3)); bg.setAttribute('color', new T.Float32BufferAttribute(cs, 3));
      scene.add(new T.Points(bg, new T.PointsMaterial({ size, map, vertexColors: true, transparent: true,
        blending: T.AdditiveBlending, depthWrite: false, sizeAttenuation: true })));
    }
    dust(1300, 0.35, 0.985, 0.07, dotTex, 1.8);
    dust(16, 0.45, 0.8, 0.26, softTex, 0.22);

    // ---------- render ----------
    if (window.DBG) { const f = P2W(FACE.x, FACE.y); camera.fov = 9; camera.updateProjectionMatrix(); camera.lookAt(f.x, 0, f.z); camera.updateMatrixWorld(); }
    const draw = () => renderer.render(scene, camera);
    draw();

    // ---------- overlay placement (projected from 3D) ----------
    const cur = scr(P2W(fp(0.74, 0.0).px, fp(0.74, 0.0).py));
    const cEl = document.getElementById('cursor'); cEl.style.left = cur.x + 'px'; cEl.style.top = cur.y + 'px';
    const edge = scr(P2W(PW, FACE.y - 0.5));
    const gEl = document.getElementById('ghost');
    gEl.style.left = Math.round(edge.x + 56) + 'px';
    gEl.style.top = Math.round(scr(P2W(PW, FACE.y)).y - 190) + 'px';

    requestAnimationFrame(() => { draw(); requestAnimationFrame(() => { draw(); document.body.dataset.done = '1'; }); });
  } catch (e) { fail(e); }
})();
