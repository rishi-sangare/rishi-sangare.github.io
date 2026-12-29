// The home page: one question goes through GPT-2, then the same blocks become the work and the person.
import * as THREE from "three";
import * as L from "./layouts";
import { damp, start, type Ctx } from "./runtime";

export const startHome = (root: HTMLElement) => {
  const ids = [...root.querySelectorAll("[data-step]")].map((e) => e.id), at = (id: string) => ids.indexOf(id), K = ids.length;
  const WALL = at("heads"), HEAD = at("head"), LAYERS = at("layers"), LAST = K - 1;
  return start(root, K + 1, (c: Ctx) => { // one extra sheet: the second pose of the portrait
    const { stage, pointer, reduced } = c, { blocks, world, cam } = stage, U = blocks.U, canvas = stage.gl.domElement;
    let q = 0, sel: [number, number] = [4, 11], grow = 1, want = -1, phone = false, hov: [number, number] | null = null, hovKey = "", pose = 0, poseTo = 0, poseAt = 0, s = 0;
    const plan: L.Layout[] = [];
    const put = (k: number, d: L.Draw) => { plan[k] = d(blocks.sheet(k), phone); stage.labels(k, plan[k].labels); };
    const work: Record<string, L.Draw> = { matching: L.matching, noise: L.noise, fixes: L.fixes, more: L.others, rishi: L.portrait(0) };

    const headText = () => { const [h, p] = L.describe(q, ...sel); c.text(HEAD, h, `Layer ${sel[0] + 1}, head ${sel[1] + 1}. ${p} But nothing here says if the final answer is right. Testing that is my work.`); };
    const wallText = () => c.text(WALL, `${(144 * U.uTri.value).toLocaleString("en")} numbers for one question`, `These are GPT-2's real attention weights. ${phone ? "Tap a head to open it." : "Point at a head to read it. Click to open it."}`);
    const open = () => { put(HEAD, L.head(q, ...sel)); headText(); blocks.commit(); };
    const model = () => { const T = L.tokenCount(q); U.uTri.value = T * (T + 1) / 2; put(0, L.tokens(q)); put(LAYERS, L.layers(q)); put(WALL, L.wall(q)); c.steps[0].querySelector("[data-h]")!.textContent = L.questions[q]; wallText(); open(); };

    // the four questions
    const qs = [...root.querySelectorAll<HTMLButtonElement>("[data-q]")];
    const mark = () => qs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === q)));
    qs.forEach((b, i) => { b.onclick = () => { if (i !== q) { want = i; c.sound.tokens(L.tokenIds(i)); } }; });

    // point at a head on the wall, click to open it
    const ray = new THREE.Raycaster(), plane = new THREE.Plane(), nz = new THREE.Vector3(), hit = new THREE.Vector3(), xy = new THREE.Vector2();
    const pick = () => {
      hov = null; if (Math.abs(s - WALL) > .12) return;
      ray.setFromCamera(xy.set(pointer.x, pointer.y), cam); plane.setFromNormalAndCoplanarPoint(nz.set(0, 0, 1).applyQuaternion(world.quaternion), world.position);
      if (!ray.ray.intersectPlane(plane, hit)) return; world.worldToLocal(hit);
      const h = Math.round(hit.x / L.WALL.dx + 5.5), l = Math.round(5.5 - hit.y / L.WALL.dy); if (h >= 0 && h < 12 && l >= 0 && l < 12) hov = [l, h];
    };
    const nextPose = () => { if (pose === poseTo) { poseTo = 1 - pose; poseAt = performance.now(); c.sound.tone(); } };
    canvas.onclick = (e) => {
      const r = canvas.getBoundingClientRect(); pointer.x = (e.clientX - r.left) / r.width * 2 - 1; pointer.y = 1 - (e.clientY - r.top) / r.height * 2;
      if (s === LAST) return nextPose(); pick(); if (hov) { sel = hov; open(); c.go(HEAD); }
    };

    const mix = (f: (l: L.Layout) => number) => { const i = Math.min(K - 2, Math.floor(s)), t = THREE.MathUtils.smootherstep(s - i, 0, 1); return f(plan[i]) + (f(plan[i + 1]) - f(plan[i])) * t; };
    return {
      ids: () => L.tokenIds(q),
      build(p) { phone = p; ids.forEach((id, k) => { if (work[id]) put(k, work[id]); }); L.portrait(1)(blocks.sheet(K), phone); model(); mark(); },
      arrive(k) { if (k === LAST) poseAt = performance.now(); },
      frame(f) {
        s = f.s; const { dt, now, free } = f, k = damp(6, dt), near = (n: number, w = 3.4) => Math.max(0, 1 - Math.abs(s - n) * w);
        if (want >= 0) { grow -= dt / .16; if (grow <= 0 || reduced) { q = want; want = -1; model(); mark(); } } else grow = Math.min(1, grow + dt / .3);
        // the portrait holds each pose for a while, then flows into the other one
        if (s === LAST) { if (pose !== poseTo) { pose += Math.sign(poseTo - pose) * dt / 2.2; if (Math.abs(poseTo - pose) < dt) { pose = poseTo; poseAt = now; } } else if (!reduced && now - poseAt > 6500) nextPose(); }
        else if (pose > 0) { pose = Math.max(0, pose - dt / .5); poseTo = 0; if (pose > 0) s = LAST; }
        U.uS.value = s === LAST ? LAST + pose : s; U.uGrow.value = reduced ? 1 : Math.max(0, grow) ** .6;

        const scale = mix((l) => Math.min(1.2, stage.viewW * (phone ? .88 : .95) / l.fit[0], free.height * stage.viewH / stage.H / l.fit[1]));
        world.scale.setScalar(scale); world.position.set(phone ? -.1 : 0, (.5 - (free.top + free.height / 2) / stage.H) * stage.viewH, 0);
        const sway = reduced || near(WALL, 2) > 0 ? 0 : Math.sin(now / 4200) * .035;
        world.rotation.y += (mix((l) => l.ry) + (pointer.on ? pointer.x * (s === LAST ? .3 : .08) : 0) + sway - world.rotation.y) * k;
        world.rotation.x += (mix((l) => l.rx) - (pointer.on ? pointer.y * (s === LAST ? .14 : .05) : 0) - world.rotation.x) * k; world.updateMatrixWorld();

        U.uP.value.z += ((pointer.on && !reduced && Math.abs(s - WALL) > .4 ? 1 : 0) - U.uP.value.z) * k;
        U.uLay.value = reduced ? 0 : near(LAYERS, 2.2); U.uPulse.value = (now / 150) % 19 - 3; U.uWall.value = near(WALL);
        if (pointer.on) pick(); else hov = null;
        U.uHov.value = hov ? hov[0] * 12 + hov[1] : -1; canvas.style.cursor = hov || s === LAST ? "pointer" : "";
        const key = hov ? hov.join() : ""; if (key !== hovKey) { hovKey = key; if (hov) { const [h, p] = L.describe(q, ...hov); c.text(WALL, h, `Layer ${hov[0] + 1}, head ${hov[1] + 1}. ${p}`); } else wallText(); }
        for (let n = 0; n < K; n++) stage.pin(n, Math.max(0, 1 - Math.abs(s - n) * 7) * (n <= HEAD ? Math.max(0, grow) : 1));
      },
      dispose() { canvas.onclick = null; qs.forEach((b) => { b.onclick = null; }); },
    };
  });
};
