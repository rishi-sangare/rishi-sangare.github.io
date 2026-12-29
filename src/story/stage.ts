// Renderer, camera, blocks and the text labels pinned to them. Shared by the story, the road and the small figures.
import * as THREE from "three";
import { createBlocks } from "./blocks";

export type Label = { html: string; p: [number, number, number]; cls?: string };
type Pinned = { e: HTMLElement; p: THREE.Vector3; anchor: string; on: boolean };

export function createStage(canvas: HTMLCanvasElement, lab: HTMLElement, K: number) {
  const gl = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" }); // throws without WebGL2
  gl.setPixelRatio(Math.min(devicePixelRatio, 2)); gl.setClearColor(0x0c0b0a, 1);
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(36, 1, .1, 120), world = new THREE.Group(); cam.position.z = 10.4;
  const blocks = createBlocks(K); world.add(blocks.mesh); scene.add(world);
  const pins: Pinned[][] = Array.from({ length: K }, () => []), v = new THREE.Vector3();
  const st = {
    gl, scene, cam, world, blocks, W: 1, H: 1, viewW: 1, viewH: 1,
    size() {
      const W = canvas.clientWidth || 1, H = canvas.clientHeight || 1; if (W === st.W && H === st.H) return false;
      st.W = W; st.H = H; gl.setSize(W, H, false); cam.aspect = blocks.U.uAsp.value = W / H; cam.updateProjectionMatrix();
      st.viewH = 2 * Math.tan(cam.fov * Math.PI / 360) * cam.position.z; st.viewW = st.viewH * cam.aspect; return true;
    },
    labels(k: number, list: Label[]) {
      pins[k].forEach((l) => l.e.remove());
      pins[k] = list.map(({ html, p, cls = "" }) => {
        const e = document.createElement("div"); e.className = `st-l ${cls}`; e.innerHTML = html; lab.appendChild(e);
        return { e, p: new THREE.Vector3(...p), anchor: cls.includes("rt") ? "-100%" : cls.includes("lt") ? "0%" : "-50%", on: false };
      });
    },
    /** move the labels of set k onto their blocks; alpha is the strength of the whole set, or of each label */
    pin(k: number, alpha: number | ((i: number) => number)) {
      pins[k].forEach((o, i) => {
        const a = typeof alpha === "number" ? alpha : alpha(i);
        if (a < .01) { if (o.on) { o.e.style.opacity = "0"; o.e.classList.remove("up"); o.on = false; } return; }
        v.copy(o.p).applyMatrix4(world.matrixWorld).project(cam); o.on = true;
        const off = v.z > 1; o.e.classList.toggle("up", a > .6 && !off); o.e.style.opacity = off ? "0" : String(a);
        o.e.style.transform = `translate(${((v.x * .5 + .5) * st.W).toFixed(1)}px,${((-v.y * .5 + .5) * st.H).toFixed(1)}px) translate(${o.anchor},-50%)`;
      });
    },
    draw() { gl.render(scene, cam); },
    dispose() { pins.flat().forEach((o) => o.e.remove()); blocks.dispose(); gl.dispose(); gl.forceContextLoss(); },
  };
  return st;
}
export type Stage = ReturnType<typeof createStage>;
