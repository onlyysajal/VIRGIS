"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroSculpture3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 340;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e6e5e0");

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 5.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // High-contrast monochrome editorial studio lighting
    const ambient = new THREE.AmbientLight("#f5f5f0", 0.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#ffffff", 2.8);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#d6d5d0", 1.9);
    rimLight.position.set(-4, 2, -2);
    scene.add(rimLight);

    const bottomBounce = new THREE.DirectionalLight("#cfcec9", 0.8);
    bottomBounce.position.set(0, -4, 2);
    scene.add(bottomBounce);

    const group = new THREE.Group();
    scene.add(group);

    // Avant-garde twisted monochrome obsidian sculpture
    const coreGeo = new THREE.TorusKnotGeometry(1.02, 0.34, 180, 32, 2, 3);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: "#111111",
      roughness: 0.24,
      metalness: 0.88,
    });
    const coreMesh = new THREE.Mesh(coreGeo, obsidianMat);
    group.add(coreMesh);

    // Sleek reflective silver visor ring slicing horizontally
    const ringGeo = new THREE.TorusGeometry(1.48, 0.035, 24, 120);
    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#f0f0ec",
      roughness: 0.08,
      metalness: 1.0,
    });
    const ring1 = new THREE.Mesh(ringGeo, chromeMat);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = 0.25;
    group.add(ring1);

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(1.72, 0.014, 16, 120), obsidianMat);
    ring2.rotation.x = -Math.PI * 0.36;
    ring2.rotation.z = 0.4;
    group.add(ring2);

    // Sculptural micro-spheres orbiting the centerpiece
    const dotGeo = new THREE.SphereGeometry(0.085, 24, 24);
    const dots: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const m = new THREE.Mesh(dotGeo, i % 2 === 0 ? obsidianMat : chromeMat);
      const a = (i / 6) * Math.PI * 2;
      m.position.set(Math.cos(a) * 1.68, Math.sin(a * 2) * 0.45, Math.sin(a) * 1.2);
      dots.push(m);
      group.add(m);
    }

    // Soft studio shadow disc underneath
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 256;
    shadowCanvas.height = 256;
    const sctx = shadowCanvas.getContext("2d")!;
    const sgrad = sctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    sgrad.addColorStop(0, "rgba(0,0,0,0.28)");
    sgrad.addColorStop(0.55, "rgba(0,0,0,0.08)");
    sgrad.addColorStop(1, "rgba(0,0,0,0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 256, 256);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.8, 3.8),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      mouse.tx = nx;
      mouse.ty = ny;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;

      coreMesh.rotation.y = t * 0.28 + mouse.x * 0.65;
      coreMesh.rotation.x = t * 0.16 - mouse.y * 0.45;
      group.position.y = Math.sin(t * 0.9) * 0.08;

      ring1.rotation.z = t * 0.22;
      ring1.rotation.x = Math.PI * 0.42 + mouse.y * 0.25;
      ring2.rotation.y = -t * 0.18;

      dots.forEach((d, idx) => {
        const a = (idx / dots.length) * Math.PI * 2 + t * 0.35;
        d.position.set(
          Math.cos(a) * 1.68,
          Math.sin(a * 2 + t * 0.4) * 0.48,
          Math.sin(a) * 1.15
        );
      });

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      ringGeo.dispose();
      dotGeo.dispose();
      obsidianMat.dispose();
      chromeMat.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-hidden bg-[#e6e5e0]"
      aria-label="Interactive Three.js monochrome studio sculpture"
    />
  );
}
