// WebGL2 scene for the lights-off page: desk + lease sheet + tear/eye, lit by a cel-shaded flashlight.
// One full-screen triangle; everything is decided per pixel so the beam, the tear and the eye stay smooth at any DPR.
window.Scene = (() => {
  const VS = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a, 0., 1.); }`;
  const FS = `#version 300 es
precision highp float;
uniform vec2 uRes; uniform float uDpr, uTime;
uniform sampler2D uPaper, uMask, uShadow, uEyeOv;
uniform vec2 uTexSize, uOrigin, uTexC, uSheetC; uniform float uAng;
uniform vec2 uBeamC, uBeamAx, uHot; uniform float uBeamRot, uBeamOn, uRoom;
uniform vec4 uTear, uTear2; uniform vec4 uEye; uniform vec2 uLook; uniform float uEyeOn;
uniform float uHi, uShiver, uLH, uDark, uDMode;
uniform vec4 uConeA, uConeB;   // flashlight pointer: light cone triangle (lens, tangent 1 | tangent 2, on, -) in device px
out vec4 o;
const vec3 INK = vec3(22.,17.,15.)/255., SCL = vec3(247.,239.,217.)/255., PNK = vec3(240.,138.,160.)/255.;
const vec3 IR1 = vec3(143.,209.,79.)/255., IR2 = vec3(76.,138.,43.)/255., LIP = vec3(230.,210.,162.)/255.;
const vec3 ROOM = vec3(84.,49.,140.)/255., ROOM_D = vec3(17.,9.,35.)/255.;
const vec3 HOT = vec3(1.,.99,.955), POOL = vec3(1.,.945,.82), PEN = vec3(.56,.47,.76), DOT = vec3(.42,.3,.68);
const vec3 D_PAPER = vec3(38.,22.,70.)/255., D_INK = vec3(122.,104.,174.)/255., HIY = vec3(1.,.83,.23), RED = vec3(207.,36.,48.)/255.;
// darkness test slider (uDark): 0 = lighter, .5 = the previous mockup, 1 = darker (text still faintly readable)
const vec3 D_PAPER_L = vec3(74.,52.,122.)/255., D_INK_L = vec3(186.,172.,228.)/255., ROOM_DL = vec3(36.,24.,66.)/255.;
const vec3 D_PAPER_D = vec3(20.,11.,38.)/255., D_INK_D = vec3(88.,74.,132.)/255., ROOM_DD = vec3(7.,3.,15.)/255.;
vec3 dk3(vec3 l, vec3 m, vec3 d){ return uDark < .5 ? mix(l, m, uDark*2.) : mix(m, d, uDark*2. - 1.); }
// "new" dark text (uDMode = 1): the dark band is the scene seen in dim violet light, so ink stays darker than paper
const vec3 PAPER = vec3(243.,231.,201.)/255.;
const vec3 N_PAPER_L = vec3(116.,90.,180.)/255., N_PAPER = vec3(80.,60.,132.)/255., N_PAPER_D = vec3(50.,37.,88.)/255.;
float cr2(vec2 a, vec2 b){ return a.x*b.y - a.y*b.x; }
vec2 rot(vec2 v, float a){ float c = cos(a), s = sin(a); return vec2(c*v.x - s*v.y, s*v.x + c*v.y); }
float h1(float x){ return fract(sin(x*127.1)*43758.5453); }
float n1(float x){ float i = floor(x), f = fract(x); return mix(h1(i), h1(i+1.), f*f*(3.-2.*f)); }
vec3 eyeCol(vec2 e, float R, vec2 look, float pup){
  float rr = dot(e,e); if (rr > 1.) return INK;
  vec3 n = vec3(e, sqrt(1.-rr)); float z = n.z;
  float lam = max(0., dot(n, normalize(vec3(-.45,-.55,.7))));
  vec3 g = normalize(vec3(look, 1.)), t1 = normalize(vec3(g.z, 0., -g.x)), t2 = cross(g, t1);
  float ca = dot(n, g); vec2 X = (e + 1.) * R;
  float cell = clamp(R/14., 4., 7.), hs = clamp(R/18., 3.2, 5.5);
  vec3 col = SCL; vec2 cq = mod(X, cell) - cell*.5; float cov = max(0., (1.-z) - .35)*1.6;
  if (cov > 0. && length(cq) < sqrt(min(1.,cov))*cell*.62) col = PNK;
  if (ca > cos(.43)) {
    float th = atan(dot(n,t2), dot(n,t1));
    col = fract(th/6.2831853*34.) < .38 ? IR2 : IR1;
    if (ca < cos(.4) + .004) col = INK;
    if (ca > cos(pup)) col = INK;
  }
  float s = fract((X.x + X.y)*.7071/hs), s2 = fract((X.x - X.y)*.7071/hs);
  if (s < .5 - lam*.95 || (lam < .22 && s2 < .4 - lam*1.3)) col = INK;
  return col;
}
void main(){
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 t = p - uOrigin;
  vec2 q = rot((t - uTexC)/uDpr, -uAng) + uSheetC;      // sheet-local CSS px
  float px = 1./uDpr;                                     // one device px in CSS px
  // ---- tear: hole, lips, and (for the eyelid) text pushed away from the opening
  float hole = 0., lipK = 0., edge = 0., lidSh = 0.; bool moved = false; vec2 qs = q;
  if (uTear.w > .05) {
    float X = (q.x - uTear.x)/uTear.z;
    if (abs(X) < 1.) {
      float prof = pow(1. - X*X, .7), h = uTear.w*prof;
      float jag = (n1(q.x*.42 + uTear2.z) - .5)*3.2 + (n1(q.x*1.9 + uTear2.z*3.1) - .5)*1.4;
      float hj = max(0., h + jag*clamp(h/7., 0., 1.));
      float dy = q.y - uTear.y, d = abs(dy), lw = min(uTear2.y, h*.35)*(.75 + .5*n1(q.x*.3 + 9.));
      if (d < hj) {
        hole = 1.;
        if (d > hj - lw) { lipK = 1.; }
        edge = max(1. - smoothstep(.9*px, 2.2*px + .4, abs(d - hj)), 1. - smoothstep(.6*px, 1.6*px, abs(d - (hj - lw))));
        float shw = (dy < 0. ? .2 : .07)*h*(.8 + .4*n1(q.x*.23 + 4.));
        if (d > hj - lw - shw && d <= hj - lw) lidSh = 1.;
        if (lipK > .5 && fract(q.x/5.5) < .2 && (hj - d) < lw*.62) edge = 1.;
      } else {
        edge = 1. - smoothstep(.9*px, 2.2*px + .4, d - hj);
        float Z = uTear2.x;
        if (Z > 0. && d < Z) {
          float a = h/(Z*Z), b = 1. - 2.*h/Z, s = 2.*(d - h)/(b + sqrt(max(0., b*b - 4.*a*(h - d))));
          qs.y = uTear.y + sign(dy)*max(s, 0.); moved = true;
        }
      }
    }
  }
  vec2 ts = moved ? rot(qs - uSheetC, uAng)*uDpr + uTexC : t;
  vec4 mk = texture(uMask, ts/uTexSize);
  if (uShiver > 0. && mk.r > .3) { ts.x += uShiver*uDpr*sin(uTime*71. + floor(qs.y/uLH)*2.1); mk = texture(uMask, ts/uTexSize); }
  vec4 pc = texture(uPaper, ts/uTexSize);
  float sh = texture(uShadow, t/uTexSize).r;
  vec3 col = pc.a > .001 ? pc.rgb/pc.a : vec3(1.);
  vec3 col0 = col; // paper and ink only: what the dim light shows (the highlighter only shows inside the beam)
  float hiOn = mk.r*smoothstep(mk.g - .025, mk.g, uHi*1.03);
  col *= mix(vec3(1.), HIY, hiOn*.62);
  col = mix(col, RED, clamp(mk.b*1.6, 0., 1.)*smoothstep(mk.g - .02, mk.g + .02, uHi*1.03 - .08));
  float pa = pc.a, holeK = 0.;
  if (hole > .5) {
    holeK = 1. - lipK;
    vec3 hc = INK;
    if (uEyeOn > 0. && lipK < .5 && lidSh < .5) {
      vec2 e = (p - uEye.xy)/uEye.z; vec3 acc = vec3(0.);
      for (int i = 0; i < 4; i++) { vec2 o4 = vec2(i == 0 || i == 3 ? -.25 : .25, i < 2 ? -.25 : .25)/uEye.z; acc += eyeCol(e + o4, uEye.z/uDpr, uLook, uEye.w); }
      hc = acc*.25;
      vec4 ov = texture(uEyeOv, e/1.1*.5 + .5); if (dot(e,e) < 1.2) hc = hc*(1. - ov.a) + ov.rgb;
    }
    if (lipK > .5) hc = LIP;
    col = hc; pa = 1.;
  }
  col = mix(col, INK, edge*step(.001, pa + hole));
  vec3 room = ROOM*(1. - .62*sh), roomD = dk3(ROOM_DL, ROOM_D, ROOM_DD)*(1. - .5*sh);
  vec3 scene = mix(room, col, pa);
  // ---- flashlight
  vec2 bp = rot(p - uBeamC, -uBeamRot);
  float qb = length(bp/(uBeamAx*max(uBeamOn, .001)));
  float qh = length((bp - uHot)/(uBeamAx*max(uBeamOn, .001)));
  qb = mix(qb, .45, uRoom); qh = mix(qh, .6, uRoom);
  float fw = max(fwidth(qb), 1e-5);
  vec3 lit = scene*mix(HOT, POOL, smoothstep(.05, 1., qh));
  vec3 pen = scene*PEN;
  // halftone ring just outside the keyline
  float sp = 7.*uDpr; vec2 g = rot(p, .45)/sp; vec2 cc = fract(g) - .5;
  float cov = max(0., 1. - abs(qb - 1.075)/.07)*.6;
  float dotK = 1. - smoothstep(sqrt(cov)*.5 - .6/sp*1., sqrt(cov)*.5 + .6/sp, length(cc));
  pen = mix(pen, pen*DOT*1.3, dotK*step(.0001, cov));
  float ink = 1. - (dot(col, vec3(.299,.587,.114)) - .08)/.78;
  vec3 dkOld = mix(mix(dk3(D_PAPER_L, D_PAPER, D_PAPER_D), dk3(D_INK_L, D_INK, D_INK_D), clamp(ink, 0., 1.)*.92), dk3(ROOM_DL, ROOM_D, ROOM_DD), holeK);
  vec3 dkNew = mix((hole > .5 ? col : col0)*(dk3(N_PAPER_L, N_PAPER, N_PAPER_D)/PAPER), dk3(ROOM_DL, ROOM_D, ROOM_DD), holeK);
  vec3 dk = uDMode > .5 ? dkNew : dkOld;
  vec3 dark = mix(roomD, dk, pa);
  vec2 vu = p/uRes - .5; dark *= 1. - mix(.26, .5, uDark)*smoothstep(.3, .78, length(vu*vec2(1., .9)));
  dark += vec3(.09,.06,.16)*exp(-max(qb - 1.15, 0.)*2.6)*.5;
  // flashlight pointer: the cone of light from the lens to the pool, one flat band brighter than the dark
  if (uConeB.z > .5) {
    vec2 A = uConeA.xy, B = uConeA.zw, Cc = uConeB.xy; float sg = sign(cr2(B - A, Cc - A));
    float d1 = sg*cr2(B - A, p - A)/length(B - A), d2 = sg*cr2(Cc - B, p - B)/length(Cc - B), d3 = sg*cr2(A - Cc, p - Cc)/length(A - Cc);
    float coneK = smoothstep(-.7, .7, min(min(d1, d2), d3));
    float along = clamp(length(p - A)/max(length((B + Cc)*.5 - A), 1.), 0., 1.);
    dark = mix(dark, dark*(1.5 - .25*along) + vec3(.03,.025,.012)*(1. - along), coneK);
  }
  float kPen = smoothstep(1. - fw*.5, 1. + fw*.5, qb), kDark = smoothstep(1.15 - fw*.5, 1.15 + fw*.5, qb);
  vec3 c = mix(mix(lit, pen, kPen), dark, kDark);
  float kl = 1. - smoothstep(1.25*uDpr - .5, 1.25*uDpr + .5, abs(qb - 1.)/fw);
  c = mix(c, INK, kl*(1. - uRoom));
  // the ghost's eye is never fully in the dark: it glows a little on its own
  c = mix(c, scene*POOL, holeK*uEyeOn*.82*max(kPen*.7, kDark));
  o = vec4(c, 1.);
}`;

  let gl, prog, U = {}, tex = {}, cv;
  function compile(type, src) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; }
  function init(canvas) {
    cv = canvas; gl = canvas.getContext('webgl2', { alpha: false, antialias: false, premultipliedAlpha: false, preserveDrawingBuffer: false });
    if (!gl) throw new Error('WebGL2 is not available');
    prog = gl.createProgram(); gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    gl.useProgram(prog);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const n = gl.getProgramParameter(prog, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const u = gl.getActiveUniform(prog, i); U[u.name] = gl.getUniformLocation(prog, u.name); }
    ['uPaper', 'uMask', 'uShadow', 'uEyeOv'].forEach((name, i) => { tex[name] = { t: gl.createTexture(), unit: i }; gl.uniform1i(U[name], i); });
  }
  function upload(name, source) {
    const T = tex[name]; gl.activeTexture(gl.TEXTURE0 + T.unit); gl.bindTexture(gl.TEXTURE_2D, T.t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  function render(u) {
    gl.viewport(0, 0, cv.width, cv.height);
    for (const [k, v] of Object.entries(u)) {
      const l = U[k]; if (l == null) continue;
      if (typeof v === 'number') gl.uniform1f(l, v); else if (v.length === 2) gl.uniform2fv(l, v); else if (v.length === 4) gl.uniform4fv(l, v);
    }
    for (const T of Object.values(tex)) { gl.activeTexture(gl.TEXTURE0 + T.unit); gl.bindTexture(gl.TEXTURE_2D, T.t); }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  return { init, upload, render };
})();
