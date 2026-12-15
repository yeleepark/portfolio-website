"use client";

import { useEffect, useRef } from "react";
import type * as THREE from "three";
import type { Note } from "@/lib/notes";

/** Star colours: the site palette's warm, terracotta, dusty blue and sage. */
const COLORS = ["#f6e7b8", "#e8a58c", "#a9c1d4", "#b9c9ae"];

/** Small seeded generator: the same note always gets the same place and look. */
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

type Star = {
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
  /** Resting angle: stars sway around it and always face the viewer. */
  tilt: number;
  born: number;
  hover: number;
};

/**
 * The night sky: one three.js star per note, floating in depth over a field of
 * dust. Pointing at the sky tilts the camera; clicking a star opens its note.
 * The keyboard and screen-reader route is the list in RollingPaper.
 */
export function StarField({
  notes,
  onSelect,
  onUnsupported,
}: {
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

      scene.add(new T.AmbientLight(0xaab4d4, 0.9));
      const key = new T.PointLight(0xfff1cf, 90, 60);
      key.position.set(-4, 6, 12);
      scene.add(key);

      // Soft round sprite shared by the dust and the glows.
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

      // Dust: many tiny far stars that give the depth.
      const dustCount = 900;
      const pos = new Float32Array(dustCount * 3);
      const col = new Float32Array(dustCount * 3);
      const tint = new T.Color();
      for (let i = 0; i < dustCount; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 90;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
        pos[i * 3 + 2] = -Math.random() * 70 - 4;
        tint.set(COLORS[i % COLORS.length]).lerp(new T.Color("#ffffff"), 0.6);
        col.set([tint.r, tint.g, tint.b], i * 3);
      }
      const dustGeo = new T.BufferGeometry();
      dustGeo.setAttribute("position", new T.BufferAttribute(pos, 3));
      dustGeo.setAttribute("color", new T.BufferAttribute(col, 3));
      const dustMat = new T.PointsMaterial({
        size: 0.55,
        map: dot,
        vertexColors: true,
        transparent: true,
        opacity: 0.85,
        depthWrite: false,
        blending: T.AdditiveBlending,
      });
      const dust = new T.Points(dustGeo, dustMat);
      scene.add(dust);

      // One extruded five-point star, reused by every note.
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
      const starGeo = new T.ExtrudeGeometry(shape, {
        depth: 0.34,
        bevelEnabled: true,
        bevelThickness: 0.14,
        bevelSize: 0.1,
        bevelSegments: 3,
      });
      starGeo.center();
      const hitGeo = new T.SphereGeometry(1.15, 8, 8);
      const hitMat = new T.MeshBasicMaterial({ visible: false });

      const stars = new Map<string, Star>();
      const materials: THREE.Material[] = [];
      const hits: THREE.Object3D[] = [];
      let first = true;
      const clock = new T.Clock();

      function place(star: Star, halfW: number, halfH: number) {
        const depthScale = (CAM_Z - star.z) / CAM_Z;
        star.group.position.set(
          star.u * halfW * depthScale,
          star.v * halfH * depthScale,
          star.z,
        );
      }

      let halfW = 10;
      let halfH = 7;
      function measure(w: number, h: number) {
        halfH = Math.tan(T.MathUtils.degToRad(camera.fov / 2)) * CAM_Z;
        halfW = halfH * (w / h);
        stars.forEach((s) => place(s, halfW, halfH));
      }

      function add(note: Note) {
        const rnd = seeded(note.id);
        const colour = COLORS[Math.floor(rnd() * COLORS.length)];
        const size = (note.photoUrl ? 0.62 : 0.5) + rnd() * 0.18;

        const material = new T.MeshStandardMaterial({
          color: colour,
          emissive: colour,
          emissiveIntensity: 0.75,
          roughness: 0.35,
          metalness: 0.15,
          flatShading: true,
        });
        const glowMat = new T.SpriteMaterial({
          map: dot,
          color: colour,
          transparent: true,
          opacity: 0.5,
          depthWrite: false,
          blending: T.AdditiveBlending,
        });
        materials.push(material, glowMat);

        const body = new T.Mesh(starGeo, material);
        const glow = new T.Sprite(glowMat);
        glow.scale.setScalar(4.2);
        glow.position.z = -0.3;
        const hit = new T.Mesh(hitGeo, hitMat);
        hit.userData.id = note.id;
        hits.push(hit);

        const group = new T.Group();
        group.add(glow, body, hit);
        scene.add(group);

        const star: Star = {
          id: note.id,
          group,
          body,
          glow,
          // Keep clear of the edges and of the page's overlay text.
          u: (rnd() * 2 - 1) * 0.86,
          v: (rnd() * 2 - 1) * 0.78,
          z: rnd() * 7 - 4,
          size,
          phase: rnd() * Math.PI * 2,
          speed: 0.35 + rnd() * 0.5,
          tilt: rnd() * 0.5 - 0.25,
          born: first ? -10 : clock.elapsedTime,
          hover: 0,
        };
        body.rotation.z = rnd() * 0.5 - 0.25;
        place(star, halfW, halfH);
        stars.set(note.id, star);
      }

      function remove(star: Star) {
        scene.remove(star.group);
        const i = hits.indexOf(star.group.children[2]);
        if (i >= 0) hits.splice(i, 1);
        const m = star.body.material as THREE.Material;
        const gm = star.glow.material;
        m.dispose();
        gm.dispose();
        stars.delete(star.id);
      }

      sync.current = (next) => {
        const ids = new Set(next.map((n) => n.id));
        stars.forEach((s) => {
          if (!ids.has(s.id)) remove(s);
        });
        next.forEach((n) => {
          if (!stars.has(n.id)) add(n);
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

      // Pointer: tilt the view, find the star under it, tell a click from a drag.
      const ray = new T.Raycaster();
      const ndc = new T.Vector2();
      const look = { x: 0, y: 0 };
      let hovered: Star | null = null;
      let down: { x: number; y: number } | null = null;

      const pick = (e: PointerEvent) => {
        const r = renderer.domElement.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
        ray.setFromCamera(ndc, camera);
        const hit = ray.intersectObjects(hits, false)[0];
        return hit ? (stars.get(hit.object.userData.id) ?? null) : null;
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
        const star = pick(e);
        if (star) select.current(star.id);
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
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible || document.hidden) return;
        const t = clock.getElapsedTime();

        camera.position.x += (look.x * 1.6 * motion - camera.position.x) * 0.04;
        camera.position.y += (-look.y * 1.0 * motion - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
        dust.rotation.z = t * 0.004 * motion;
        dust.position.x = Math.sin(t * 0.05) * 0.8 * motion;

        stars.forEach((s) => {
          s.hover += ((s === hovered ? 1 : 0) - s.hover) * 0.15;
          // Newly added stars pop in with a little overshoot.
          const age = Math.min((t - s.born) / 1.2, 1);
          const pop = age >= 1 ? 1 : 1 - Math.pow(1 - age, 3) * Math.cos(age * 6);
          const k = s.size * pop * (1 + s.hover * 0.4);
          s.body.scale.setScalar(Math.max(k, 0.0001));
          s.body.rotation.y =
            (s.tilt + Math.sin(t * s.speed * 0.9 + s.phase) * (0.5 + s.hover * 0.35)) * motion;
          s.body.rotation.x = Math.sin(t * s.speed * 0.6 + s.phase) * 0.12 * motion;
          s.group.position.y += Math.sin(t * s.speed + s.phase) * 0.0035 * motion;
          s.group.position.x += Math.cos(t * s.speed * 0.7 + s.phase) * 0.0018 * motion;
          s.glow.scale.setScalar(s.size * (4.2 + s.hover * 2.2) * pop);
          (s.glow.material as THREE.SpriteMaterial).opacity =
            0.4 + 0.12 * Math.sin(t * 1.6 + s.phase) + s.hover * 0.35;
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
        stars.forEach((s) => {
          (s.body.material as THREE.Material).dispose();
          s.glow.material.dispose();
        });
        materials.forEach((m) => m.dispose());
        starGeo.dispose();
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
    // The scene is built once; notes arrive through `sync`.
  }, []);

  return <div ref={host} className="absolute inset-0" aria-hidden="true" />;
}
