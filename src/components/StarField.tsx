"use client";

import { useEffect, useRef } from "react";
import type * as THREE from "three";
import type { Note } from "@/lib/notes";
import type { SkyMode } from "@/lib/useSkyMode";

/** Star colours (night): the dark palette's warm, terracotta, dusty blue and sage. */
const NIGHT = ["#f6e7b8", "#e8a58c", "#a9c1d4", "#b9c9ae"];
/** Paper colours (day): off-white sheets with a faint tint of the same four. */
const DAY = ["#fffdf6", "#f6dccf", "#d9e6ef", "#e3ecd9"];

/** Small seeded generator: the same letter always gets the same place and look. */
function seeded(id: string) {
  let h = 1779033703 ^ id.length;
  for (let i = 0; i < id.length; i++) {
    h = Math.imul(h ^ id.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Item = {
  id: string;
  group: THREE.Group;
  body: THREE.Mesh;
  glow: THREE.Sprite;
  /** Place on screen as fractions of the view, so a resize keeps the layout. */
  u: number;
  v: number;
  z: number;
  size: number;
  phase: number;
  speed: number;
  /** Resting angle: stars sway around it, planes yaw by it. */
  tilt: number;
  /** How fast a plane crosses the sky (fraction of the view per second). */
  drift: number;
  born: number;
  hover: number;
};

/**
 * The sky. At night, one 3D star per letter floats in depth over a field of
 * dust. By day, each letter is a paper plane gliding across. Pointing at the
 * sky tilts the camera; clicking an item opens its letter. The keyboard and
 * screen-reader route is the list in Letters.
 */
export function StarField({
  mode,
  notes,
  onSelect,
  onUnsupported,
}: {
  mode: SkyMode;
  notes: readonly Note[];
  onSelect: (id: string) => void;
  onUnsupported: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const sync = useRef<((notes: readonly Note[]) => void) | null>(null);
  const select = useRef(onSelect);
  const unsupported = useRef(onUnsupported);
  const latest = useRef(notes);

  useEffect(() => {
    select.current = onSelect;
    unsupported.current = onUnsupported;
    latest.current = notes;
  });

  // Hand new notes to the running scene.
  useEffect(() => {
    sync.current?.(notes);
  }, [notes]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const night = mode === "night";
    const COLORS = night ? NIGHT : DAY;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const T = await import("three");
      if (disposed) return;

      let renderer: THREE.WebGLRenderer;
      try {
        renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        unsupported.current();
        return;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText =
        "position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y";
      el.appendChild(renderer.domElement);

      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const motion = reduced ? 0 : 1;

      const scene = new T.Scene();
      const camera = new T.PerspectiveCamera(55, 1, 0.1, 120);
      const CAM_Z = 14;
      camera.position.set(0, 0, CAM_Z);

      if (night) {
        scene.add(new T.AmbientLight(0xaab4d4, 0.9));
        const key = new T.PointLight(0xfff1cf, 90, 60);
        key.position.set(-4, 6, 12);
        scene.add(key);
      } else {
        scene.add(new T.AmbientLight(0xffffff, 1.15));
        const sun = new T.DirectionalLight(0xfff4e0, 2.4);
        sun.position.set(-6, 9, 10);
        scene.add(sun);
      }

      // Soft round sprite shared by the dust, the glows and the shadows.
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d")!;
      const grad = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(255,255,255,1)");
      grad.addColorStop(0.25, "rgba(255,255,255,0.55)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad;
      g.fillRect(0, 0, 64, 64);
      const dot = new T.CanvasTexture(c);

      // Dust: many tiny far specks that give the depth. Light on the dark
      // theme; faint warm grey on the light one.
      const dustCount = night ? 900 : 450;
      const pos = new Float32Array(dustCount * 3);
      const col = new Float32Array(dustCount * 3);
      const tint = new T.Color();
      for (let i = 0; i < dustCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 90;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
        pos[i * 3 + 2] = -Math.random() * 70 - 4;
        if (night) tint.set(COLORS[i % COLORS.length]).lerp(new T.Color("#ffffff"), 0.6);
        else tint.set("#8c8576");
        col.set([tint.r, tint.g, tint.b], i * 3);
      }
      const dustGeo = new T.BufferGeometry();
      dustGeo.setAttribute("position", new T.BufferAttribute(pos, 3));
      dustGeo.setAttribute("color", new T.BufferAttribute(col, 3));
      const dustMat = new T.PointsMaterial({
        size: night ? 0.55 : 0.4,
        map: dot,
        vertexColors: true,
        transparent: true,
        opacity: night ? 0.85 : 0.4,
        depthWrite: false,
        blending: night ? T.AdditiveBlending : T.NormalBlending,
      });
      const dust = new T.Points(dustGeo, dustMat);
      scene.add(dust);

      // The shape of one letter: an extruded five-point star, or a folded paper
      // plane (nose along +x, wings spread along z). Reused by every letter.
      let bodyGeo: THREE.BufferGeometry;
      let edges: THREE.LineSegments | null = null;
      const edgeMat = new T.LineBasicMaterial({
        color: 0x232321,
        transparent: true,
        opacity: 0.4,
      });
      if (night) {
        const shape = new T.Shape();
        for (let i = 0; i < 10; i++) {
          const r = i % 2 === 0 ? 1 : 0.46;
          const a = (Math.PI / 5) * i + Math.PI / 2;
          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          if (i === 0) shape.moveTo(x, y);
          else shape.lineTo(x, y);
        }
        shape.closePath();
        bodyGeo = new T.ExtrudeGeometry(shape, {
          depth: 0.34,
          bevelEnabled: true,
          bevelThickness: 0.14,
          bevelSize: 0.1,
          bevelSegments: 3,
        });
        bodyGeo.center();
      } else {
        const nose = [1.5, 0, 0];
        const tail = [-1.1, 0.05, 0];
        const keel = [-1.1, -0.5, 0];
        const right = [-1.1, 0.34, 1.05];
        const left = [-1.1, 0.34, -1.05];
        // Two wings and the folded keel (two faces so it shades on both sides).
        const tris = [
          nose, tail, right,
          nose, left, tail,
          nose, keel, tail,
          tail, keel, nose,
        ];
        bodyGeo = new T.BufferGeometry();
        bodyGeo.setAttribute("position", new T.Float32BufferAttribute(tris.flat(), 3));
        bodyGeo.computeVertexNormals();
        bodyGeo.translate(-0.2, 0, 0);
        edges = new T.LineSegments(new T.EdgesGeometry(bodyGeo, 1), edgeMat);
      }
      const hitGeo = new T.SphereGeometry(1.15, 8, 8);
      const hitMat = new T.MeshBasicMaterial({ visible: false });

      const items = new Map<string, Item>();
      const materials: THREE.Material[] = [];
      const hits: THREE.Object3D[] = [];
      let first = true;
      const clock = new T.Clock();

      let halfW = 10;
      let halfH = 7;
      function place(s: Item) {
        const depthScale = (CAM_Z - s.z) / CAM_Z;
        s.group.position.set(s.u * halfW * depthScale, s.v * halfH * depthScale, s.z);
      }
      function measure(w: number, h: number) {
        halfH = Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * CAM_Z;
        halfW = halfH * (w / h);
        items.forEach(place);
      }

      function add(note: Note) {
        const rnd = seeded(note.id);
        const colour = COLORS[Math.floor(rnd() * COLORS.length)];
        const size = (note.photoUrl ? 0.62 : 0.5) + rnd() * 0.18;

        const material = night
          ? new T.MeshStandardMaterial({
              color: colour,
              emissive: colour,
              emissiveIntensity: 0.75,
              roughness: 0.35,
              metalness: 0.15,
              flatShading: true,
            })
          : new T.MeshStandardMaterial({
              color: colour,
              roughness: 0.95,
              metalness: 0,
              flatShading: true,
              side: T.DoubleSide,
            });
        // A glow behind a star; under a plane, a soft shadow on the "ground".
        const glowMat = new T.SpriteMaterial({
          map: dot,
          color: night ? colour : 0x232321,
          transparent: true,
          opacity: night ? 0.5 : 0.1,
          depthWrite: false,
          blending: night ? T.AdditiveBlending : T.NormalBlending,
        });
        materials.push(material, glowMat);

        const body = new T.Mesh(bodyGeo, material);
        if (edges) body.add(edges.clone());
        const glow = new T.Sprite(glowMat);
        glow.scale.setScalar(4.2);
        glow.position.z = -0.3;
        const hit = new T.Mesh(hitGeo, hitMat);
        hit.userData.id = note.id;
        hits.push(hit);

        const group = new T.Group();
        group.add(glow, body, hit);
        scene.add(group);

        const item: Item = {
          id: note.id,
          group,
          body,
          glow,
          // Keep clear of the edges and of the page's overlay text.
          u: (rnd() * 2 - 1) * 0.86,
          v: (rnd() * 2 - 1) * 0.78,
          z: rnd() * 7 - 4,
          size: night ? size : size * 1.05,
          phase: rnd() * Math.PI * 2,
          speed: 0.35 + rnd() * 0.5,
          tilt: rnd() * 0.5 - 0.25,
          drift: 0.012 + rnd() * 0.014,
          born: first ? -10 : clock.elapsedTime,
          hover: 0,
        };
        body.rotation.z = night ? rnd() * 0.5 - 0.25 : 0;
        place(item);
        items.set(note.id, item);
      }

      function remove(item: Item) {
        scene.remove(item.group);
        const i = hits.indexOf(item.group.children[2]);
        if (i >= 0) hits.splice(i, 1);
        (item.body.material as THREE.Material).dispose();
        item.glow.material.dispose();
        items.delete(item.id);
      }

      sync.current = (next) => {
        const ids = new Set(next.map((n) => n.id));
        items.forEach((s) => {
          if (!ids.has(s.id)) remove(s);
        });
        next.forEach((n) => {
          if (!items.has(n.id)) add(n);
        });
        first = false;
      };
      sync.current(latest.current);

      // Sizing.
      const resize = () => {
        const w = el.clientWidth || 1;
        const h = el.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        measure(w, h);
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(el);

      // Pointer: tilt the view, find the item under it, tell a click from a drag.
      const ray = new T.Raycaster();
      const ndc = new T.Vector2();
      const look = { x: 0, y: 0 };
      let hovered: Item | null = null;
      let down: { x: number; y: number } | null = null;

      const pick = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(hits, false)[0];
        return hit ? (items.get(hit.object.userData.id) ?? null) : null;
      };
      const onMove = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        look.x = ((e.clientX - r.left) / r.width) * 2 - 1;
        look.y = ((e.clientY - r.top) / r.height) * 2 - 1;
        if (e.pointerType === "mouse") {
          hovered = pick(e);
          renderer.domElement.style.cursor = hovered ? "pointer" : "";
        }
      };
      const onDown = (e: PointerEvent) => {
        down = { x: e.clientX, y: e.clientY };
      };
      const onUp = (e: PointerEvent) => {
        if (!down) return;
        const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
        down = null;
        if (moved > 8) return;
        const item = pick(e);
        if (item) select.current(item.id);
      };
      const onLeave = () => {
        hovered = null;
        look.x = look.y = 0;
        renderer.domElement.style.cursor = "";
      };
      const dom = renderer.domElement;
      dom.addEventListener("pointermove", onMove);
      dom.addEventListener("pointerdown", onDown);
      dom.addEventListener("pointerup", onUp);
      dom.addEventListener("pointerleave", onLeave);

      // Draw only while the sky is on screen.
      let visible = true;
      const io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
      });
      io.observe(el);

      let raf = 0;
      let last = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();
        const dt = Math.min(t - last, 0.1);
        last = t;

        camera.position.x += (look.x * 1.6 * motion - camera.position.x) * 0.04;
        camera.position.y += (-look.y * 1.0 * motion - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        dust.rotation.z = t * 0.004 * motion;
        dust.position.x = Math.sin(t * 0.05) * 0.8 * motion;

        items.forEach((s) => {
          s.hover += ((s === hovered ? 1 : 0) - s.hover) * 0.15;
          // New letters pop in with a little overshoot.
          const age = Math.min((t - s.born) / 1.2, 1);
          const pop = age >= 1 ? 1 : 1 - Math.pow(1 - age, 3) * Math.cos(age * 6);
          const k = s.size * pop * (1 + s.hover * 0.4);
          s.body.scale.setScalar(Math.max(k, 0.0001));

          if (night) {
            s.body.rotation.y =
              (s.tilt + Math.sin(t * s.speed * 0.9 + s.phase) * (0.5 + s.hover * 0.35)) * motion;
            s.body.rotation.x = Math.sin(t * s.speed * 0.6 + s.phase) * 0.12 * motion;
            s.group.position.y += Math.sin(t * s.speed + s.phase) * 0.0035 * motion;
            s.group.position.x += Math.cos(t * s.speed * 0.7 + s.phase) * 0.0018 * motion;
            s.glow.scale.setScalar(s.size * (4.2 + s.hover * 2.2) * pop);
            (s.glow.material as THREE.SpriteMaterial).opacity =
              0.4 + 0.12 * Math.sin(t * 1.6 + s.phase) + s.hover * 0.35;
          } else {
            // Planes glide to the right and come back in from the left.
            if (motion) {
              s.u += s.drift * dt * (1 - s.hover * 0.8);
              if (s.u > 1.1) s.u = -1.1;
            }
            place(s);
            s.group.position.y += Math.sin(t * s.speed + s.phase) * 0.22 * motion;
            // Nose forward, seen a little from above, banking as it bobs.
            s.body.rotation.set(
              0.85 + Math.sin(t * s.speed * 0.8 + s.phase) * 0.12 * motion,
              s.tilt * 0.6,
              Math.cos(t * s.speed + s.phase) * 0.09 * motion + 0.05,
              "YXZ",
            );
            // Shadow falls down and to the right, softer when hovered.
            s.glow.position.set(0.5, -0.9, -0.4);
            s.glow.scale.set(s.size * 4.4 * pop, s.size * 2.2 * pop, 1);
            (s.glow.material as THREE.SpriteMaterial).opacity = 0.09 + s.hover * 0.05;
          }
        });
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        dom.removeEventListener("pointermove", onMove);
        dom.removeEventListener("pointerdown", onDown);
        dom.removeEventListener("pointerup", onUp);
        dom.removeEventListener("pointerleave", onLeave);
        sync.current = null;
        items.forEach((s) => {
          (s.body.material as THREE.Material).dispose();
          s.glow.material.dispose();
        });
        materials.forEach((m) => m.dispose());
        bodyGeo.dispose();
        edges?.geometry.dispose();
        edgeMat.dispose();
        hitGeo.dispose();
        hitMat.dispose();
        dustGeo.dispose();
        dustMat.dispose();
        dot.dispose();
        renderer.dispose();
        dom.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
    // Rebuilt when the theme changes; notes arrive through `sync`.
  }, [mode]);

  return <div ref={host} className="sky-fade absolute inset-0" aria-hidden="true" />;
}
