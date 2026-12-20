"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroSculpture3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    // Pulled back generously so the sculpture and rings NEVER clip against canvas edges
    camera.position.set(0, 0.15, 7.6);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    // Render razor-sharp at native DPR (up to 2x) for crystal-clear metallic edges
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // High-contrast gallery studio lighting for crisp obsidian & polished silver separation
    scene.add(new THREE.AmbientLight("#ffffff", 0.72));

    const keyLight = new THREE.DirectionalLight("#ffffff", 4.2);
    keyLight.position.set(4.5, 5.5, 5.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight("#e4e8f0", 3.0);
    rimLight.position.set(-5, 2.8, -2);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight("#b8bcc4", 1.5);
    fillLight.position.set(0, -4.5, 3.2);
    scene.add(fillLight);

    const group = new THREE.Group();
    scene.add(group);

    // Crisp satin-anodized obsidian & mirror chrome contrast
    const knotSegments = width < 768 ? 112 : 148;
    const coreGeo = new THREE.TorusKnotGeometry(0.92, 0.28, knotSegments, 24, 2, 3);
    const graphiteMat = new THREE.MeshStandardMaterial({
      color: "#121316",
      roughness: 0.16,
      metalness: 0.88,
    });
    const coreMesh = new THREE.Mesh(coreGeo, graphiteMat);
    group.add(coreMesh);

    const chromeMat = new THREE.MeshStandardMaterial({
      color: "#f4f5f7",
      roughness: 0.06,
      metalness: 0.98,
    });

    const ringGeo1 = new THREE.TorusGeometry(1.52, 0.028, 16, 84);
    const ring1 = new THREE.Mesh(ringGeo1, chromeMat);
    ring1.rotation.x = Math.PI * 0.42;
    ring1.rotation.y = 0.22;
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(1.78, 0.012, 12, 84);
    const ring2 = new THREE.Mesh(ringGeo2, graphiteMat);
    ring2.rotation.x = -Math.PI * 0.36;
    ring2.rotation.z = 0.38;
    group.add(ring2);

    const dotGeo = new THREE.SphereGeometry(0.068, 14, 14);
    const dots: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(dotGeo, i % 2 === 0 ? graphiteMat : chromeMat);
      dots.push(m);
      group.add(m);
    }

    // Soft floating ambient ground shadow (pure alpha gradient, no border!)
    const shadowCanvas = document.createElement("canvas");
    shadowCanvas.width = 128;
    shadowCanvas.height = 128;
    const sctx = shadowCanvas.getContext("2d")!;
    const sgrad = sctx.createRadialGradient(64, 64, 4, 64, 64, 62);
    sgrad.addColorStop(0, "rgba(0,0,0,0.18)");
    sgrad.addColorStop(0.55, "rgba(0,0,0,0.05)");
    sgrad.addColorStop(1, "rgba(0,0,0,0)");
    sctx.fillStyle = sgrad;
    sctx.fillRect(0, 0, 128, 128);
    const shadowTex = new THREE.CanvasTexture(shadowCanvas);
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.78;
    scene.add(shadowPlane);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!container) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w === 0 || h === 0) return;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }, 120);
    };
    window.addEventListener("resize", onResize);

    // Pause WebGL render loop automatically when scrolled out of view
    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.045;
      mouse.y += (mouse.ty - mouse.y) * 0.045;

      coreMesh.rotation.y = t * 0.28 + mouse.x * 0.55;
      coreMesh.rotation.x = t * 0.14 - mouse.y * 0.35;
      group.position.y = Math.sin(t * 0.9) * 0.07;

      ring1.rotation.z = t * 0.22;
      ring1.rotation.x = Math.PI * 0.42 + mouse.y * 0.18;
      ring2.rotation.y = -t * 0.18;

      for (let i = 0; i < dots.length; i++) {
        const a = (i / dots.length) * Math.PI * 2 + t * 0.36;
        dots[i].position.set(
          Math.cos(a) * 1.72,
          Math.sin(a * 2 + t * 0.4) * 0.38,
          Math.sin(a) * 1.15
        );
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      coreGeo.dispose();
      ringGeo1.dispose();
      ringGeo2.dispose();
      dotGeo.dispose();
      graphiteMat.dispose();
      chromeMat.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative h-full w-full overflow-visible bg-transparent"
      aria-label="Interactive Three.js monochrome studio sculpture"
    />
  );
}
