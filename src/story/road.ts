// The Work page: a road with one step per month. The camera walks along it and each job or project rises beside it.
import * as THREE from "three";
import { FIRST_YEAR, MONTHS, stops } from "@/data/road";
import { hash } from "./blocks";
import { damp, start, type Ctx } from "./runtime";

const LEN = .62, LANE = .86, ROAD = -.32; // length of a month, distance between walls, height of the road
const laneX = (l: number) => l * LANE + (l > 0 ? .1 : l < 0 ? -.1 : 0);

export const startRoad = (root: HTMLElement) => start(root, 2, (c: Ctx) => {
  const { stage, pointer, reduced } = c, { blocks, world } = stage, U = blocks.U, K = stops.length;
  const runs: [number, number][] = [], centre = new THREE.Vector3(), eul = new THREE.Euler(), order = (m: number) => m / (MONTHS + 1);
  U.uWin.value = .035; U.uArc.value.set(0, 1.5, 0); U.uFog.value.set(9, 16, .93);

  const build = () => {
    const flat = blocks.sheet(0), up = blocks.sheet(1); let n = 0;
    const put = (x: number, y: number, z: number, w: number, h: number, d: number, v: number, o: number, road = false) => {
      up.set(n, x, y, z, w, h, d, v, o); if (road) flat.set(n, x, y, z, w, h, d, v * .4, o); else flat.set(n, x, ROAD, z, 0, 0, 0, .1, o); n++;
    };
    // the road: 72 months, a brighter edge every January
    for (let m = 0; m < MONTHS; m++) for (let g = 0; g < 28; g++) { const x = (g % 14 - 6.5) * .34 + .85, z = -(m + (Math.floor(g / 14) + .5) / 2) * LEN; put(x, ROAD, z, .31, .05, LEN / 2 * .86, m % 12 === 0 && g < 14 ? .62 : .16 + .1 * hash(n), order(m), true); }
    // the next month, still empty
    for (let g = 0; g < 7; g++) put((g - 3) * .68 + .85, ROAD, -(MONTHS + .5) * LEN, .65, .05, LEN * .9, -1, 1);
    // the walls
    stops.forEach((s, k) => {
      const a = n; if (s.wall) for (let m = s.wall.from; m <= s.wall.to; m++) for (let g = 0; g < 84; g++) {
        const row = Math.floor(g / 12), z = g % 4, x = Math.floor(g / 4) % 3;
        put(laneX(s.wall.lane) + (x - 1) * .15, ROAD + .09 + row * .135, -(m + (z + .5) / 4) * LEN, .138, .125, LEN / 4 * .9, .5 + .3 * hash(n), order(m + row * .22 + hash(n) * .5));
      }
      runs[k] = [a, n];
    });
    flat.spare(n); up.spare(n); blocks.commit();
    stage.labels(0, Array.from({ length: MONTHS / 12 }, (_, y) => ({ html: `<b>${FIRST_YEAR + y}</b>`, p: [-2.1, ROAD, -(y * 12) * LEN] as [number, number, number], cls: "rt" })));
    stage.labels(1, stops.filter((s) => s.wall).map((s) => ({ html: s.wall!.name, p: [laneX(s.wall!.lane), ROAD + 1.42, -s.wall!.from * LEN] as [number, number, number] })));
  };

  // where the camera stands for each stop: month in focus, side in focus, turn, tilt, scale
  const view = (k: number, phone: boolean) => {
    const w = stops[k].wall; if (k === K - 1) return { m: 39, x: .8, ry: phone ? -.42 : -.86, rx: phone ? .8 : .56, sc: phone ? .15 : .27 };
    const m = w ? Math.min(w.from + 1.5, w.to + .5) : 2; return { m, x: w ? laneX(w.lane) * .7 : .4, ry: k === 0 ? -.3 : w && w.lane < 0 ? .5 : -.5, rx: .42, sc: phone ? .74 : 1.12 };
  };
  let sel = -1, cur = view(0, false);
  return {
    ids: () => stops.map((_, i) => 200 + i * 7),
    build,
    frame({ s, dt, now, free, phone }) {
      const i = Math.min(K - 2, Math.floor(s)), t = THREE.MathUtils.smootherstep(s - i, 0, 1), a = view(i, phone), b = view(i + 1, phone), k = damp(7, dt);
      const lerp = (key: "m" | "x" | "ry" | "rx" | "sc") => a[key] + (b[key] - a[key]) * t;
      cur = { m: lerp("m"), x: lerp("x"), ry: lerp("ry"), rx: lerp("rx"), sc: Math.exp(Math.log(a.sc) + (Math.log(b.sc) - Math.log(a.sc)) * t) };
      const wide = s > K - 2 ? THREE.MathUtils.clamp(s - (K - 2), 0, 1) : 0, fit = Math.min(1.15, free.height * stage.viewH / stage.H / 5.4);
      world.rotation.set(cur.rx - (pointer.on ? pointer.y * .04 : 0), world.rotation.y + (cur.ry + (pointer.on ? pointer.x * .07 : 0) + (reduced ? 0 : Math.sin(now / 5200) * .02) - world.rotation.y) * (reduced ? 1 : k), 0);
      world.scale.setScalar(cur.sc * fit);
      centre.set(cur.x, .1, -cur.m * LEN).multiplyScalar(cur.sc * fit).applyEuler(eul.copy(world.rotation));
      world.position.set(-centre.x, (.5 - (free.top + free.height * .56) / stage.H) * stage.viewH - centre.y, -centre.z); world.updateMatrixWorld();
      // months rise a little before the camera reaches them; the full view shows all of them
      const reach = (cur.m + 9 + wide * MONTHS) / (MONTHS + 1); U.uS.value = Math.min(1, U.uS.value + (Math.min(1, Math.max(0, reach)) - U.uS.value) * (reduced ? 1 : damp(4, dt)));
      U.uFog.value.set(9 + wide * 30, 16, .93);
      // the wall being talked about turns orange
      const near = Math.round(s), on = stops[near].wall && Math.abs(s - near) < .3 ? near : -1;
      if (on !== sel && U.uSelAmt.value < .02) { sel = on; if (on >= 0) U.uSel.value.set(...runs[on]); }
      U.uSelAmt.value += ((on === sel && sel >= 0 ? 1 : 0) - U.uSelAmt.value) * (reduced ? 1 : damp(on === sel ? 9 : 22, dt));
      U.uP.value.z += ((pointer.on && !reduced ? .6 : 0) - U.uP.value.z) * k;
      stage.pin(0, (y) => { const d = y * 12 - cur.m; return wide > .2 ? wide : THREE.MathUtils.clamp(1 - Math.abs(d - 2) / 14, 0, 1); });
      const walls = stops.flatMap((x, n) => x.wall ? [n] : []);
      stage.pin(1, (n) => { const k2 = walls[n]; return k2 === near ? Math.max(0, 1 - Math.abs(s - near) * 2.4) : 0; });
    },
  };
});
