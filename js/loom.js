// The cloth: a hanging, waving tapestry, a needle, and the thread it pulls. Hand-written WebGL2.
const SPAN = 128, TOP = -14;
const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
const H = '#version 300 es\nprecision highp float;\n';
const WAVE = `uniform float uWind, uT; float wave(vec2 p){ float hang=0.35+0.65*smoothstep(-10.0,140.0,p.y); return hang*((sin(p.x*0.052+1.0)*2.2+sin(p.x*0.021+p.y*0.012)*2.6)*uWind+sin(p.x*0.045-uT*2.4+p.y*0.02)*3.2*max(uWind-1.0,0.0)); }`;
const VS = `${H}layout(location=0) in vec2 aP; uniform mat4 uM; uniform float uX; ${WAVE} out vec2 vP; out vec3 vW; out vec2 vN;
void main(){ vec2 p=vec2(uX+aP.x*${SPAN}.0,aP.y); float z=wave(p); vN=vec2(wave(p+vec2(1.0,0.0))-z,wave(p+vec2(0.0,1.0))-z); vP=p; vW=vec3(p.x,-p.y,z); gl_Position=uM*vec4(vW,1.0); }`;
const FS = `${H}in vec2 vP; in vec3 vW; in vec2 vN; uniform sampler2D uTex; uniform float uX,uSewn,uHas,uFlat,uRoad,uDim; uniform vec3 uGround,uFar,uSoil; uniform int uLand; uniform vec4 uNeedle; uniform vec2 uDir; out vec4 o;
vec2 gx,gy; vec4 tx(vec2 p){ return textureGrad(uTex,p,gx,gy); }
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float lum(vec4 c){ return dot(c.rgb,vec3(0.3,0.55,0.15))+c.a*0.35; }
void main(){
  vec2 uv=vec2((vP.x-uX)/${SPAN}.0,(vP.y-(${TOP}.0))/${SPAN}.0), px=fwidth(vP); gx=dFdx(uv); gy=dFdy(uv); // taken here: the branch below would leave seams
  float fine=1.0-smoothstep(0.16,0.55,max(px.x,px.y));
  vec2 g=vP*vec2(1.25,1.25); float over=mod(floor(g.x)+floor(g.y),2.0); vec2 f=fract(g)-0.5;
  float rib=over>0.5?(1.0-abs(f.y)*1.5)*(0.86+0.14*cos(f.x*3.14)):(1.0-abs(f.x)*1.5)*(0.8+0.14*cos(f.y*3.14)); rib=mix(0.66,rib,fine);
  float tint=0.86+0.2*n(vP*vec2(0.05,0.9))+0.12*n(vP*0.03);
  vec3 dye=uGround; float y=vP.y, X=vP.x, keep=1.0-smoothstep(82.0,99.0,y); // the far country is dyed into the cloth itself
  if(uLand==1){ float a=64.0+8.0*sin(X*0.021)+4.0*sin(X*0.053+1.3), b=77.0+5.0*sin(X*0.034+2.0); float s1=smoothstep(a-0.5,a+0.5,y), s2=smoothstep(b-0.5,b+0.5,y); dye=mix(dye,uFar*(1.0-0.45*smoothstep(0.0,24.0,y-a))*(0.86+0.14*sin(X*0.053+2.4)),s1*keep); dye=mix(dye,uFar*0.80*(1.0-0.35*smoothstep(0.0,14.0,y-b)),s2*keep); }
  if(uLand==2){ float w=11.0, i=floor(X/w), f=fract(X/w), t=52.0+16.0*h(vec2(i,3.0)), roof=t+max(0.0,abs(f-0.5)*2.0-0.72)*14.0, s=smoothstep(roof-0.4,roof+0.4,y); dye=mix(dye,uFar*(0.78+0.3*h(vec2(i,8.0))),s*keep*0.85); vec2 q=vec2(f*3.0,(y-t)/5.5), c=floor(q); vec2 e=abs(fract(q)-0.5); float lit=step(0.62,h(c+vec2(i*7.0,1.0)))*step(e.x,0.2)*step(e.y,0.26)*step(1.0,q.y)*s*keep; dye=mix(dye,vec3(0.86,0.60,0.22),lit*0.55); }
  if(uLand==3){ float a=66.0+6.0*sin(X*0.031)+2.5*sin(X*0.11), s=smoothstep(a-0.5,a+0.5,y); vec2 q=vec2(X/26.0,(y-a)/11.0), c=floor(q); vec2 e=(fract(q)-0.5-0.2*vec2(h(c),h(c+4.0)))*vec2(1.0,1.3); float cr=smoothstep(0.34,0.30,length(e))-0.6*smoothstep(0.30,0.24,length(e-vec2(0.03,0.05))); dye=mix(dye,uFar*(1.0-0.35*cr)*(1.0-0.3*smoothstep(0.0,22.0,y-a)),s*keep); vec2 g2=vP/5.0, k=floor(g2); float st=step(0.93,h(k))*smoothstep(0.22,0.05,length(fract(g2)-0.5)); dye+=vec3(0.7,0.7,0.85)*st*(1.0-s)*step(14.0,y); }
  vec3 ground=dye*tint*(0.66+0.5*rib);
  ground*=1.0-uDim*smoothstep(100.0,122.0,vP.y);
  vec3 col=ground; float inb=step(0.05,uv.y)*step(uv.y,0.9)*uHas; vec4 art=vec4(0.0); float relief=0.0;
  if(inb>0.5){
    art=tx(uv); float e=0.0045;
    float sewn=uFlat>0.5?1.0:smoothstep(0.0,2.5,uSewn-vP.x+(n(vP*vec2(0.25,0.5))-0.5)*16.0+(n(vP*2.0)-0.5)*4.0);
    float a0=textureLod(uTex,uv+vec2(e,0),2.2).a-textureLod(uTex,uv-vec2(e,0),2.2).a, a1=textureLod(uTex,uv+vec2(0,e),2.2).a-textureLod(uTex,uv-vec2(0,e),2.2).a;
    vec3 c0=textureLod(uTex,uv+vec2(e,0),2.6).rgb-textureLod(uTex,uv-vec2(e,0),2.6).rgb, c1=textureLod(uTex,uv+vec2(0,e),2.6).rgb-textureLod(uTex,uv-vec2(0,e),2.6).rgb;
    float chalk=smoothstep(0.22,0.7,length(vec2(length(c0),length(c1)))+0.5*length(vec2(a0,a1)))*(0.55+0.6*n(vP*2.6));
    float drop=textureLod(uTex,uv-vec2(0.007,0.009),1.5).a; col*=1.0-0.5*drop*(1.0-art.a)*sewn;
    relief=(a0*-0.55+a1*-0.75)*sewn; vec2 q=vec2(0.0022); relief+=(lum(tx(uv+q))-lum(tx(uv-q)))*0.35*sewn*fine;
    col=mix(col,vec3(1.0,0.86,0.80),chalk*0.34*(1.0-sewn));
    col=col*(1.0-art.a*sewn)+art.rgb*sewn;
  }
  if(uRoad>0.0){ float d=abs(vP.y-uRoad-0.6*sin(vP.x*0.09)), k=smoothstep(0.95,0.55,d)*smoothstep(0.0,0.35,0.42-abs(fract(vP.x/4.2)-0.5)); col*=1.0-0.35*smoothstep(2.2,0.6,d); col=mix(col,uSoil*(1.15-0.5*d),k); }
  vec3 N=normalize(vec3(-vN.x,vN.y,1.0)), L=normalize(vec3(-0.55,0.6,0.62)); float d=max(dot(N,L),0.0)/0.62;
  float pool=uFlat>0.5?1.0:0.80+0.42*exp(-dot(vP-uNeedle.xy,vP-uNeedle.xy)/5200.0);
  col*=(0.30+0.70*d)*pool*(1.0+clamp(relief,-0.4,0.5));
  if(uFlat<0.5){ vec2 a=uNeedle.xy+vec2(2.0,3.0)+vec2(uNeedle.z*0.45,uNeedle.z*0.6), b=a-uDir*26.0, pa=vP-a, ba=b-a; float t=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0); col*=1.0-0.5*smoothstep(2.2,0.2,length(pa-ba*t)); }
  o=vec4(pow(clamp(col,0.0,1.0),vec3(0.94)),1.0);
}`;
const VT = `${H}layout(location=0) in vec3 aP; layout(location=1) in vec3 aN; uniform mat4 uM; out vec3 vN; out vec3 vP; void main(){ vN=aN; vP=aP; gl_Position=uM*vec4(aP,1.0); }`;
const FT = `${H}in vec3 vN,vP; uniform float uKind; uniform vec3 uEye; out vec4 o; in float gl_dummy; void main(){ o=vec4(1.0); }`.replace(' in float gl_dummy;', '').replace('o=vec4(1.0);', `
  vec3 N=normalize(vN),V=normalize(uEye-vP),L=normalize(vec3(-0.55,0.6,0.62)); float d=max(dot(N,L),0.0), s=pow(max(dot(N,normalize(L+V)),0.0),40.0);
  if(uKind<0.5){ vec3 R=reflect(-V,N); float b=smoothstep(-0.2,0.7,R.y)*0.7+smoothstep(0.35,0.0,abs(R.x+0.3))*0.4; o=vec4(mix(vec3(0.62,0.52,0.56),vec3(1.0,0.97,0.9),b)*(0.62+0.55*d)+s,1.0); }
  else { float tw=0.72+0.28*sin((vP.x+vP.y*0.8)*7.0); o=vec4(vec3(0.95,0.66,0.19)*(0.45+0.65*d)*tw+s*0.15,1.0); }`);

// The rider: flat pieces of cloth, joined at hip and knee, held just above the tapestry.
const VR = `${H}layout(location=0) in vec2 aP; uniform mat4 uM; uniform vec4 uA; uniform vec2 uB; uniform vec3 uBox, uAt; uniform vec4 uTurn; out vec2 vT;
void main(){ vT=aP; vec2 q=uBox.xy+aP*uBox.z; q=vec2(uA.x*q.x+uA.z*q.y,uA.y*q.x+uA.w*q.y)+uB; q*=uTurn.z; vec3 w=vec3(uAt.x+q.x*uTurn.x,-(uAt.y+q.y),uAt.z+q.x*uTurn.y); w.xy+=vec2(0.7,-1.0)*uTurn.w*w.z; if(uTurn.w>0.0) w.z=0.8; gl_Position=uM*vec4(w,1.0); }`;
const FR = `${H}in vec2 vT; uniform sampler2D uTex; uniform float uDark; out vec4 o; void main(){ vec4 c=texture(uTex,vT); if(uDark>0.5){ float a=textureLod(uTex,vT,3.0).a*0.42*(uDark-1.0); o=vec4(0.06*a,0.0,0.02*a,a); return; } vec2 e=vec2(0.006); float h=textureLod(uTex,vT+e,1.5).a-textureLod(uTex,vT-e,1.5).a; o=vec4(c.rgb*(1.06+clamp(h,-0.5,0.5)*0.55),c.a); }`;

export async function createLoom(canvas, last) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' }); if (!gl) return null;
  // Compiling takes about a second on some machines, so start all three, let the page paint, and only then ask for the result.
  const start = (a, b) => { const p = gl.createProgram(), parts = [[gl.VERTEX_SHADER, a], [gl.FRAGMENT_SHADER, b]].map(([t, s]) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); return x; }); gl.linkProgram(p); return { p, parts }; };
  const finish = ({ p, parts }) => { if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(parts.map((x) => gl.getShaderInfoLog(x)).join('') || gl.getProgramInfoLog(p)); const u = {}; for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) { const k = gl.getActiveUniform(p, i).name; u[k] = gl.getUniformLocation(p, k); } return { p, u }; };
  const later = gl.getExtension('KHR_parallel_shader_compile'), begun = [start(VS, FS), start(VT, FT), start(VR, FR)];
  for (let i = 0; i < 400 && later && !gl.isContextLost() && begun.some(({ p }) => !gl.getProgramParameter(p, later.COMPLETION_STATUS_KHR)); i++) await new Promise((r) => setTimeout(r, 15));
  const [P, Q, R] = begun.map(finish);
  const ys = [-260, -120, -60, -30, ...Array.from({ length: 27 }, (_, i) => -14 + i * 6), 170, 220, 300, 420], v = [], ix = [], C = 44;
  for (const y of ys) for (let i = 0; i <= C; i++) v.push(i / C, y);
  for (let r = 0; r < ys.length - 1; r++) for (let i = 0; i < C; i++) { const a = r * (C + 1) + i; ix.push(a, a + 1, a + C + 1, a + 1, a + C + 2, a + C + 1); }
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  const vao2 = gl.createVertexArray(), vb = gl.createBuffer(); gl.bindVertexArray(vao2); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12); gl.bindVertexArray(null);

  const vao3 = gl.createVertexArray(); gl.bindVertexArray(vao3); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.bindVertexArray(null);
  const picture = (c) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t; };
  let pieces = {}, ride = null, look = null, flip = 1;
  function rider(r) { // r: x, y, size, face (-1 to 1), step (angle), pace (0 to 1)
    const out = ride.pose(r);
    gl.useProgram(R.p); gl.bindVertexArray(vao3); gl.uniformMatrix4fv(R.u.uM, false, M); gl.uniform1i(R.u.uTex, 0); gl.activeTexture(gl.TEXTURE0); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.disable(gl.DEPTH_TEST);
    const c = Math.sin(r.face * Math.PI / 2), s = Math.cos(r.face * Math.PI / 2);
    for (const dark of [1, 0]) for (const [name, at] of out) { const q = pieces[name]; gl.bindTexture(gl.TEXTURE_2D, q.t); gl.uniform1f(R.u.uDark, dark ? 1.02 + Math.abs(c) * 0.98 : 0); gl.uniform4fv(R.u.uA, at.m); gl.uniform2fv(R.u.uB, at.b); gl.uniform3fv(R.u.uBox, q.box); gl.uniform3f(R.u.uAt, r.x, r.y, 3.4); gl.uniform4f(R.u.uTurn, c, s, r.size, dark); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
  }

  const first = -1, count = Math.ceil((last + 60) / SPAN) + 1, tiles = new Map(), hex = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255), res = Math.min(innerWidth, innerHeight) < 600 ? 768 : 1024; let job = null, cloth = null;
  // Hang a new cloth: `mirror` runs the whole tapestry from right to left.
  function dress(next, world, vehicle, soil, mirror) {
    for (const t of tiles.values()) gl.deleteTexture(t); for (const q of Object.values(pieces)) gl.deleteTexture(q.t);
    tiles.clear(); job = null; cloth = next; look = { ...world, soil: hex(soil) }; flip = mirror ? -1 : 1; ride = vehicle; pieces = {};
    for (const q of vehicle.pieces) pieces[q.name] = { box: q.box, t: picture(q.cloth.tile(...q.box, q.px || 192)(Infinity)) };
  }
  // Sew the tile nearest to x; returns true while there is more to do.
  function sew(x, until) {
    if (!job) { let best = null; for (let i = first; i < count; i++) if (!tiles.has(i)) { const d = Math.abs((i + 0.5) * SPAN - x); if (!best || d < best.d) best = { i, d }; } if (!best) return false; job = { i: best.i, step: cloth.tile(best.i * SPAN, TOP, SPAN, res) }; }
    const c = job.step(until); if (!c) return true;
    const t = picture(c), e = gl.getExtension('EXT_texture_filter_anisotropic'); if (e) gl.texParameterf(gl.TEXTURE_2D, e.TEXTURE_MAX_ANISOTROPY_EXT, 4);
    tiles.set(job.i, t); job = null; return true;
  }
  const ready = (a, b) => { for (let i = Math.max(first, Math.floor(a / SPAN)); i <= Math.min(count - 1, Math.floor(b / SPAN)); i++) if (!tiles.has(i)) return false; return true; };
  let W = 1, Hh = 1, M = null; const resize = () => { W = canvas.clientWidth || innerWidth; Hh = canvas.clientHeight || innerHeight; const d = Math.min(devicePixelRatio || 1, 2); canvas.width = Math.round(W * d); canvas.height = Math.round(Hh * d); }; resize();
  function cloths(m, a, b, s) {
    gl.useProgram(P.p); gl.uniformMatrix4fv(P.u.uM, false, m); gl.uniform1f(P.u.uWind, s.wind); gl.uniform1f(P.u.uT, s.t); gl.uniform1f(P.u.uSewn, s.sewn); gl.uniform1f(P.u.uRoad, s.road || 0); gl.uniform1f(P.u.uFlat, s.flat ? 1 : 0); gl.uniform1i(P.u.uLand, look.land); gl.uniform1f(P.u.uDim, look.dim); gl.uniform3fv(P.u.uGround, look.ground); gl.uniform3fv(P.u.uFar, look.far); gl.uniform3fv(P.u.uSoil, look.soil); gl.uniform4f(P.u.uNeedle, ...s.tip, 0); gl.uniform2f(P.u.uDir, ...(s.dir || [1, 0])); gl.uniform1i(P.u.uTex, 0); gl.bindVertexArray(vao); gl.activeTexture(gl.TEXTURE0);
    for (let i = Math.floor(a / SPAN); i <= Math.floor(b / SPAN); i++) { const t = tiles.get(i); gl.bindTexture(gl.TEXTURE_2D, t || null); gl.uniform1f(P.u.uHas, t ? 1 : 0); gl.uniform1f(P.u.uX, i * SPAN); gl.drawElements(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0); }
  }
  // tube through points with a radius at each
  const tube = (pts, rad, seg = 8) => { const ring = pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = b.map((q, k) => q - a[k]), l = Math.hypot(...d) || 1, u = d.map((q) => q / l), n = [-u[1], u[0], 0], nl = Math.hypot(...n) || 1, e = n.map((q) => q / nl), f = [u[1] * e[2] - u[2] * e[1], u[2] * e[0] - u[0] * e[2], u[0] * e[1] - u[1] * e[0]]; return Array.from({ length: seg + 1 }, (_, k) => { const t = k / seg * 6.2832, m = e.map((q, j) => q * Math.cos(t) + f[j] * Math.sin(t)); return [...p.map((q, j) => q + m[j] * rad(i / (pts.length - 1))), ...m]; }); }), o = []; for (let i = 0; i < ring.length - 1; i++) for (let k = 0; k < seg; k++) o.push(...ring[i][k], ...ring[i + 1][k], ...ring[i][k + 1], ...ring[i][k + 1], ...ring[i + 1][k], ...ring[i + 1][k + 1]); return o; };
  function draw(s) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.disable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.clearColor(...look.ground.map((v) => v * 0.25), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const fov = 0.5, D = Hh / (2 * s.p * Math.tan(fov / 2)), c = Math.cos(s.yaw), n = Math.sin(s.yaw), eye = [s.x + n * D, -s.y, c * D], k = 1 / Math.tan(fov / 2), near = 10, far = 6000;
    const view = new Float32Array([c, 0, n, 0, 0, 1, 0, 0, -n, 0, c, 0, -(c * eye[0] - n * eye[2]), -eye[1], -(n * eye[0] + c * eye[2]), 1]), proj = new Float32Array([k * Hh / W, 0, 0, 0, 0, k, 0, 0, 0, 0, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]); M = mul(proj, view); if (flip < 0) for (const i of [0, 4, 8, 12]) M[i] = -M[i];
    const half = W / s.p / 2 + 40, [tx, ty, tz] = s.tip, ang = s.ang, dir = [Math.cos(ang), Math.sin(ang)]; cloths(M, s.x - half, s.x + half, { ...s, dir });
    if (s.rider) rider(s.rider);
    if (s.needle > 0.01) {
      const tip = [tx, -ty, tz], L = 27, end = [tx - dir[0] * L, -(ty - dir[1] * L), tz + 9], along = (t) => tip.map((q, i) => q + (end[i] - q) * t), from = [tx - 12, -s.path(tx - 12), 0.5], mesh1 = tube(Array.from({ length: 16 }, (_, i) => along(i / 15)), (t) => 1.25 * (t < 0.35 ? 0.08 + t * 2.1 : t > 0.8 ? 0.82 + Math.sin((t - 0.8) * 15.7) * 0.5 : 0.82) * (t > 0.985 ? 0.4 : 1));
      const eyeP = along(0.9), mid = [(from[0] + eyeP[0]) / 2 - 12, Math.min(from[1], eyeP[1]) - 14, 10], mesh2 = tube(Array.from({ length: 30 }, (_, i) => { const t = i / 29, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), d = t * t; return from.map((q, j) => a * q + b * mid[j] + d * eyeP[j]); }), () => 0.62, 6);
      gl.useProgram(Q.p); gl.uniformMatrix4fv(Q.u.uM, false, M); gl.uniform3fv(Q.u.uEye, eye); gl.bindVertexArray(vao2); gl.bindBuffer(gl.ARRAY_BUFFER, vb); for (const [m, kind] of [[mesh2, 1], [mesh1, 0]]) { gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(m), gl.DYNAMIC_DRAW); gl.uniform1f(Q.u.uKind, kind); gl.drawArrays(gl.TRIANGLES, 0, m.length / 6); }
    }
    gl.bindVertexArray(null);
  }
  const toScreen = (x, y) => { if (!M) return null; const w = M[3] * x - M[7] * y + M[15]; return [((M[0] * x - M[4] * y + M[12]) / w * 0.5 + 0.5) * W, (0.5 - (M[1] * x - M[5] * y + M[13]) / w * 0.5) * Hh]; };
  return { dress, draw, sew, ready, resize, toScreen, size: () => [W, Hh], error: () => gl.getError(), done: () => tiles.size >= count - first };
}
