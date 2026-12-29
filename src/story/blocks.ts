// 9,000 instanced blocks. Every scene is one layout of the same blocks, kept in a texture, so scenes can be added
// without limit. Sheet 2k holds x, y, z and the order of travel; sheet 2k+1 holds width, height, depth and
// brightness (negative = orange).
import * as THREE from "three";

export const N = 9000;
const TW = 100, TH = 90;

export type Sheet = {
  set: (n: number, x: number, y: number, z: number, w: number, h: number, d: number, bright: number, order: number) => void;
  /** hide the blocks this scene does not use, at the place of one it does, so they grow out of it later */
  spare: (live: number) => void;
};

export const hash = (n: number) => { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };

const vert = (K: number) => /* glsl */ `
  precision highp sampler2DArray;
  uniform sampler2DArray uD;
  uniform float uS, uWin, uGrow, uTri, uHov, uWall, uLay, uPulse, uAsp, uSelAmt;
  uniform vec2 uSel; uniform vec3 uP, uFog, uArc;
  varying vec3 vN; varying float vV, vA, vF;
  float ez(float x, float d){ x = clamp((x - d * (1. - uWin)) / uWin, 0., 1.); return x * x * x * (x * (x * 6. - 15.) + 10.); }
  float h1(float n){ return fract(sin(n * 91.7) * 4375.5); }
  void main(){
    int id = gl_InstanceID; ivec2 t = ivec2(id % ${TW}, id / ${TW}); int k = int(min(floor(uS), ${K - 2}.));
    vec4 a = texelFetch(uD, ivec3(t, k * 2), 0), as = texelFetch(uD, ivec3(t, k * 2 + 1), 0);
    vec4 b = texelFetch(uD, ivec3(t, k * 2 + 2), 0), bs = texelFetch(uD, ivec3(t, k * 2 + 3), 0);
    float e = ez(uS - float(k), b.w), arc = e * (1. - e) * 4., f = float(id);
    vec3 p = mix(a.xyz, b.xyz, e), s = mix(as.xyz, bs.xyz, e) * uGrow;
    p += arc * (vec3(h1(f) - .5, h1(f + 7.) - .5, 0.) * .5 + uArc * (.5 + h1(f + 3.) * .9));
    vV = mix(abs(as.w), abs(bs.w), e); vA = mix(step(as.w, 0.), step(bs.w, 0.), smoothstep(.42, .58, e));
    // a pulse runs through the twelve layers; the head under the pointer lights up
    float head = floor(f / uTri), layer = floor(head / 12.);
    vV *= 1. + uLay * 1.5 * exp(-pow((layer - uPulse) / .7, 2.)) - uLay * .25;
    if (uHov > -.5) vV *= mix(1., mix(.35, 1.3, step(abs(head - uHov), .1)), uWall);
    // one run of blocks can be picked out in orange
    float inSel = step(uSel.x, f) * step(f, uSel.y - .5) * uSelAmt; vA = max(vA, inSel); vV = mix(vV * (1. - .45 * uSelAmt), .95, inSel);
    // blocks near the pointer lift
    vec4 c = projectionMatrix * modelViewMatrix * vec4(p, 1.); vec2 dd = (c.xy / c.w - uP.xy) * vec2(uAsp, 1.);
    float near = exp(-dot(dd, dd) / .012) * uP.z * (1. - arc);
    s *= 1. + near * .18; p += uArc * near * .28; vV = min(1.15, vV + near * .16 * step(.001, s.x));
    vec4 mv = modelViewMatrix * vec4(p + position * s, 1.); gl_Position = projectionMatrix * mv;
    vN = normalize(normalMatrix * normal); vF = clamp((-mv.z - uFog.x) / uFog.y, 0., 1.) * uFog.z;
    if (s.x < 1e-4) gl_Position = vec4(2., 2., 2., 1.);
  }`;

const frag = /* glsl */ `
  uniform vec3 uBone, uAcc, uBg; varying vec3 vN; varying float vV, vA, vF;
  void main(){
    float l = .5 + .5 * clamp(dot(normalize(vN), normalize(vec3(-.4, .55, .85))), 0., 1.);
    gl_FragColor = vec4(uBg + mix(uBone, uAcc, vA) * (.03 + .97 * vV) * l * (1. - vF), 1.);
    #include <colorspace_fragment>
  }`;

export function createBlocks(K: number) {
  const buf = new Float32Array(N * 4 * K * 2), tex = new THREE.DataArrayTexture(buf, TW, TH, K * 2);
  tex.format = THREE.RGBAFormat; tex.type = THREE.FloatType; tex.minFilter = tex.magFilter = THREE.NearestFilter; tex.needsUpdate = true;

  const box = new THREE.BoxGeometry(1, 1, 1); box.translate(0, 0, .5);
  const geo = new THREE.InstancedBufferGeometry(); geo.index = box.index; geo.instanceCount = N;
  geo.setAttribute("position", box.attributes.position); geo.setAttribute("normal", box.attributes.normal);

  const U = {
    uD: { value: tex }, uS: { value: 0 }, uWin: { value: .48 }, uGrow: { value: 1 }, uTri: { value: 28 }, uHov: { value: -1 }, uWall: { value: 0 },
    uLay: { value: 0 }, uPulse: { value: 0 }, uAsp: { value: 1 }, uSel: { value: new THREE.Vector2(-1, -1) }, uSelAmt: { value: 0 },
    uP: { value: new THREE.Vector3(9, 9, 0) }, uFog: { value: new THREE.Vector3(9, 9, .72) }, uArc: { value: new THREE.Vector3(0, 0, 1) },
    uBone: { value: new THREE.Color("#EDE7DC") }, uAcc: { value: new THREE.Color("#FF6A3D") }, uBg: { value: new THREE.Color("#0c0b0a") },
  };
  const mat = new THREE.ShaderMaterial({ uniforms: U, vertexShader: vert(K), fragmentShader: frag });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false;

  const sheet = (k: number): Sheet => {
    const set: Sheet["set"] = (n, x, y, z, w, h, d, v, o) => {
      if (n >= N) throw new Error(`a layout needs more than ${N} blocks`); // it would overwrite the next sheet
      const a = (k * 2 * N + n) * 4, b = a + N * 4;
      buf[a] = x; buf[a + 1] = y; buf[a + 2] = z; buf[a + 3] = Math.min(1, Math.max(0, o));
      buf[b] = w; buf[b + 1] = h; buf[b + 2] = d; buf[b + 3] = v;
    };
    return { set, spare: (live) => { for (let n = live; n < N; n++) { const a = (k * 2 * N + n % live) * 4; set(n, buf[a], buf[a + 1], buf[a + 2], 0, 0, 0, .1, buf[a + 3]); } } };
  };
  return {
    mesh, U, sheet, commit: () => { tex.needsUpdate = true; },
    dispose: () => { tex.dispose(); geo.dispose(); box.dispose(); mat.dispose(); },
  };
}
