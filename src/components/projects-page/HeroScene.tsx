"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Holographic glass sphere with orbital rings and floating geometry (Three.js).
 * Desktop only; mobile and reduced-motion visitors get a lightweight CSS orb instead.
 */
export function HeroScene() {
  const mountRef = useRef<HTMLDivElement>(null);
  const [use3D, setUse3D] = useState(false);

  useEffect(() => {
    const ok =
      window.matchMedia("(min-width: 900px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setUse3D(ok);
  }, []);

  useEffect(() => {
    if (!use3D || !mountRef.current) return;
    const mount = mountRef.current;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      const width = mount.clientWidth, height = mount.clientHeight;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      renderer.setSize(width, height);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
      camera.position.set(0, 0, 9);

      scene.add(new THREE.AmbientLight(0x6070ff, 0.6));
      const l1 = new THREE.PointLight(0x3b82f6, 40, 30); l1.position.set(4, 3, 5); scene.add(l1);
      const l2 = new THREE.PointLight(0xa855f7, 30, 30); l2.position.set(-5, -2, 3); scene.add(l2);
      const l3 = new THREE.PointLight(0x22d3ee, 25, 30); l3.position.set(0, 4, -3); scene.add(l3);

      const group = new THREE.Group();
      scene.add(group);

      // Glass core
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.55, 6),
        new THREE.MeshPhysicalMaterial({
          color: 0x1a2a6c, metalness: 0.15, roughness: 0.08,
          transmission: 0.6, thickness: 1.2, clearcoat: 1, clearcoatRoughness: 0.1,
          transparent: true, opacity: 0.85, emissive: 0x111a44, emissiveIntensity: 0.4,
        }),
      );
      group.add(core);

      // Holographic wireframe shell
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.95, 1),
        new THREE.MeshBasicMaterial({ color: 0x5b8cff, wireframe: true, transparent: true, opacity: 0.22 }),
      );
      group.add(shell);

      // Orbital rings
      const rings: InstanceType<typeof THREE.Mesh>[] = [];
      const ringColors = [0x3b82f6, 0xa855f7, 0x22d3ee];
      ringColors.forEach((c, i) => {
        const ring = new THREE.Mesh(
          new THREE.TorusGeometry(2.6 + i * 0.45, 0.012, 8, 180),
          new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55 - i * 0.12 }),
        );
        ring.rotation.x = Math.PI / 2.4 + i * 0.35;
        ring.rotation.y = i * 0.6;
        rings.push(ring);
        group.add(ring);
      });

      // Orbiting satellites
      const sats: { mesh: InstanceType<typeof THREE.Mesh>; r: number; s: number; o: number; tilt: number }[] = [];
      const satGeos = [new THREE.OctahedronGeometry(0.16), new THREE.TetrahedronGeometry(0.18), new THREE.BoxGeometry(0.2, 0.2, 0.2)];
      for (let i = 0; i < 9; i++) {
        const mesh = new THREE.Mesh(
          satGeos[i % 3],
          new THREE.MeshStandardMaterial({ color: ringColors[i % 3], emissive: ringColors[i % 3], emissiveIntensity: 0.6, metalness: 0.6, roughness: 0.25 }),
        );
        sats.push({ mesh, r: 2.6 + (i % 3) * 0.45, s: 0.25 + Math.random() * 0.35, o: Math.random() * Math.PI * 2, tilt: (i % 3) * 0.35 });
        group.add(mesh);
      }

      // Floating abstract shapes
      const floaters: InstanceType<typeof THREE.Mesh>[] = [];
      const floatGeos = [new THREE.TorusKnotGeometry(0.28, 0.08, 80, 12), new THREE.DodecahedronGeometry(0.32), new THREE.OctahedronGeometry(0.3)];
      [[-3.6, 1.8, -1], [3.4, -1.9, -0.5], [3.1, 2.2, -2]].forEach(([x, y, z], i) => {
        const m = new THREE.Mesh(
          floatGeos[i],
          new THREE.MeshPhysicalMaterial({ color: ringColors[i], metalness: 0.4, roughness: 0.15, clearcoat: 1, emissive: ringColors[i], emissiveIntensity: 0.15 }),
        );
        m.position.set(x, y, z);
        floaters.push(m);
        scene.add(m);
      });

      // Star dust
      const dustGeo = new THREE.BufferGeometry();
      const N = 260, pos = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const r = 3 + Math.random() * 4, t = Math.random() * Math.PI * 2, p = Math.acos(2 * Math.random() - 1);
        pos[i * 3] = r * Math.sin(p) * Math.cos(t); pos[i * 3 + 1] = r * Math.sin(p) * Math.sin(t); pos[i * 3 + 2] = r * Math.cos(p);
      }
      dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0x9fb8ff, size: 0.025, transparent: true, opacity: 0.7 }));
      scene.add(dust);

      const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
      const onMove = (e: PointerEvent) => {
        mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
        mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      const onResize = () => {
        const w = mount.clientWidth, h = mount.clientHeight;
        renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      let visible = true;
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
      io.observe(mount);

      const clock = new THREE.Clock();
      let raf = 0;
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        mouse.x += (mouse.tx - mouse.x) * 0.04; mouse.y += (mouse.ty - mouse.y) * 0.04;
        group.rotation.y = t * 0.12 + mouse.x * 0.35;
        group.rotation.x = Math.sin(t * 0.3) * 0.08 + mouse.y * 0.2;
        shell.rotation.y = -t * 0.2; shell.rotation.z = t * 0.07;
        core.scale.setScalar(1 + Math.sin(t * 1.2) * 0.02);
        rings.forEach((r, i) => { r.rotation.z = t * (0.1 + i * 0.05) * (i % 2 ? -1 : 1); });
        sats.forEach(s => {
          const a = t * s.s + s.o;
          s.mesh.position.set(Math.cos(a) * s.r, Math.sin(a) * s.r * Math.sin(s.tilt + 0.5) * 0.5, Math.sin(a) * s.r * 0.6);
          s.mesh.rotation.x = t; s.mesh.rotation.y = t * 0.7;
        });
        floaters.forEach((f, i) => { f.position.y += Math.sin(t * 0.8 + i * 2) * 0.0025; f.rotation.x = t * 0.3; f.rotation.y = t * 0.4; });
        dust.rotation.y = t * 0.02;
        camera.position.x = mouse.x * 0.4; camera.position.y = -mouse.y * 0.3; camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", onResize);
        scene.traverse(obj => {
          const m = obj as InstanceType<typeof THREE.Mesh>;
          if (m.geometry) m.geometry.dispose();
          const mat = m.material as { dispose?: () => void } | undefined;
          mat?.dispose?.();
        });
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => { disposed = true; cleanup(); };
  }, [use3D]);

  return (
    <div className="pg-scene" aria-hidden="true">
      {use3D ? (
        <div ref={mountRef} className="pg-scene-canvas" />
      ) : (
        <div className="pg-css-orb">
          <div className="pg-css-orb-core" />
          <div className="pg-css-ring r1" />
          <div className="pg-css-ring r2" />
          <div className="pg-css-ring r3" />
        </div>
      )}
    </div>
  );
}
