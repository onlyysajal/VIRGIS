"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { ProjectItem } from "@/lib/types";
import { createProjectTexture } from "@/lib/canvasTextures";

interface WorkTunnelCanvasProps {
  projects: ProjectItem[];
  progressRef: React.MutableRefObject<number>;
  onSelectProject: (project: ProjectItem) => void;
  onActiveIndexChange?: (index: number) => void;
}

const VERTEX_SHADER = /* glsl */ `
  uniform float uScrollVelocity;
  uniform float uCurve;
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    vUv = uv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);

    // Panoramic curved barrel bend matching the editorial WebGL showcase tunnel
    float xNorm = worldPos.x / 6.5;
    float curveZ = - (xNorm * xNorm) * uCurve;
    float curveY = sin(worldPos.x * 0.35 + uTime * 0.35) * 0.08;
    float velWave = sin(uv.y * 3.14159) * uScrollVelocity * 0.85;

    worldPos.z += curveZ + velWave + uHover * 0.32;
    worldPos.y += curveY;

    vec4 mvPos = viewMatrix * worldPos;
    vDepth = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uScrollVelocity;
  uniform float uHover;
  uniform float uDim;
  varying vec2 vUv;
  varying float vDepth;

  void main() {
    // Razor-sharp sampling at rest/hover; tiny chromatic punch ONLY on very fast scroll
    float vel = max(0.0, abs(uScrollVelocity) - 0.35);
    float shift = clamp(vel * 0.004, 0.0, 0.009);
    vec3 color;
    if (shift > 0.0002) {
      color = vec3(
        texture2D(uTexture, vUv + vec2(shift, 0.0)).r,
        texture2D(uTexture, vUv).g,
        texture2D(uTexture, vUv - vec2(shift, 0.0)).b
      );
    } else {
      color = texture2D(uTexture, vUv).rgb;
    }

    // Color correction: crisp contrast S-curve + rich saturation boost (no muddy gray fog!)
    color = clamp((color - 0.5) * 1.12 + 0.5, 0.0, 1.0);
    float luma = dot(color, vec3(0.299, 0.587, 0.114));
    color = mix(vec3(luma), color, 1.16);

    // Gentle hover brightening & clean card dimming on far side cards
    color *= mix(uDim, 1.06, uHover);

    gl_FragColor = vec4(color, 1.0);
  }
`;

export default function WorkTunnelCanvas({
  projects,
  progressRef,
  onSelectProject,
  onActiveIndexChange,
}: WorkTunnelCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const selectRef = useRef(onSelectProject);
  const activeRef = useRef(onActiveIndexChange);
  selectRef.current = onSelectProject;
  activeRef.current = onActiveIndexChange;

  useEffect(() => {
    const container = containerRef.current;
    if (!container || projects.length === 0) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#050505");

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 60);
    camera.position.set(0, 0, 7.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    // Native HiDPI resolution (up to 2x) + max anisotropy so card typography is crystal sharp
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const cardWidth = width < 768 ? 4.4 : 6.2;
    const cardHeight = cardWidth * 0.625;
    const spacing = cardWidth * 1.18;
    const totalWidth = projects.length * spacing;

    const geometry = new THREE.PlaneGeometry(cardWidth, cardHeight, 20, 10);
    const textures: THREE.CanvasTexture[] = [];
    const materials: THREE.ShaderMaterial[] = [];
    const meshes: THREE.Mesh[] = [];

    projects.forEach((project, idx) => {
      const tex = createProjectTexture(project);
      tex.anisotropy = maxAniso;
      tex.minFilter = THREE.LinearMipmapLinearFilter;
      tex.magFilter = THREE.LinearFilter;
      textures.push(tex);

      const mat = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        uniforms: {
          uTexture: { value: tex },
          uScrollVelocity: { value: 0 },
          uCurve: { value: width < 768 ? 0.55 : 0.9 },
          uTime: { value: 0 },
          uHover: { value: 0 },
          uDim: { value: 0.94 },
        },
        transparent: false,
      });
      materials.push(mat);

      const mesh = new THREE.Mesh(geometry, mat);
      mesh.position.x = idx * spacing;
      mesh.userData = { project, index: idx };
      meshes.push(mesh);
      scene.add(mesh);
    });

    // Ambient subtle dust particles in 3D space for tunnel depth
    const particleCount = 160;
    const pPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 26;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: "#d4d4ce",
      size: 0.035,
      transparent: true,
      opacity: 0.42,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-10, -10);
    let hoveredIndex = -1;

    const updatePointer = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    // Tap-intent guard: NEVER trigger project modal when the user touches to scroll on Android/iOS!
    let tapStart: { x: number; y: number; time: number; scrollY: number; pointerId: number } | null = null;
    let lastScrollAt = 0;

    const onWindowScroll = () => {
      lastScrollAt = performance.now();
      tapStart = null;
    };
    window.addEventListener("scroll", onWindowScroll, { passive: true });

    const handlePointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      tapStart = {
        x: e.clientX,
        y: e.clientY,
        time: performance.now(),
        scrollY: window.scrollY,
        pointerId: e.pointerId,
      };
    };

    const handlePointerCancel = () => {
      tapStart = null;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!tapStart || tapStart.pointerId !== e.pointerId) return;
      const dx = e.clientX - tapStart.x;
      const dy = e.clientY - tapStart.y;
      const elapsed = performance.now() - tapStart.time;
      const scrollDelta = Math.abs(window.scrollY - tapStart.scrollY);
      const recentlyScrolled = performance.now() - lastScrollAt < 180;
      tapStart = null;

      // Only open project on a deliberate stationary tap (not a scroll/swipe/fling stop)
      if (dx * dx + dy * dy > 100 || elapsed > 380 || scrollDelta > 4 || recentlyScrolled) {
        return;
      }

      updatePointer(e);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(meshes);
      if (hits.length > 0) {
        const project = hits[0].object.userData.project as ProjectItem;
        selectRef.current(project);
      }
    };

    const handleLeave = () => {
      pointer.set(-10, -10);
      hoveredIndex = -1;
      tapStart = null;
      renderer.domElement.style.cursor = "grab";
    };

    renderer.domElement.style.touchAction = "pan-y";
    renderer.domElement.addEventListener("pointerdown", handlePointerDown, { passive: true });
    renderer.domElement.addEventListener("pointerup", handlePointerUp, { passive: true });
    renderer.domElement.addEventListener("pointercancel", handlePointerCancel, { passive: true });
    renderer.domElement.addEventListener("pointerleave", handleLeave);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    // Pause rendering off-screen & only raycast when pointer moved
    let isVisible = false;
    let pointerDirty = false;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "120px 0px", threshold: 0.01 }
    );
    observer.observe(container);

    const onPointerMove = (e: PointerEvent) => {
      if (tapStart && e.pointerId === tapStart.pointerId) {
        const dx = e.clientX - tapStart.x;
        const dy = e.clientY - tapStart.y;
        if (dx * dx + dy * dy > 100) {
          tapStart = null;
        }
      }
      if (e.pointerType !== "touch") {
        updatePointer(e);
        pointerDirty = true;
      }
    };
    renderer.domElement.addEventListener("pointermove", onPointerMove, { passive: true });

    const clock = new THREE.Clock();
    let currentProgress = 0;
    let lastActive = -1;
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();

      const target = progressRef.current;
      const delta = target - currentProgress;
      currentProgress += delta * 0.095;
      const velocity = THREE.MathUtils.clamp(delta * 16, -2.2, 2.2);

      const scrollOffset = currentProgress * (totalWidth - spacing);

      const centerIdx = Math.round(scrollOffset / spacing);
      const clampedIdx = THREE.MathUtils.clamp(centerIdx, 0, projects.length - 1);
      if (clampedIdx !== lastActive) {
        lastActive = clampedIdx;
        activeRef.current?.(clampedIdx);
      }

      if (pointerDirty) {
        pointerDirty = false;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes);
        hoveredIndex = hits.length > 0 ? (hits[0].object.userData.index as number) : -1;
        renderer.domElement.style.cursor = hoveredIndex >= 0 ? "pointer" : "default";
      }

      meshes.forEach((mesh, idx) => {
        const baseX = idx * spacing - scrollOffset;
        mesh.position.x = baseX;
        mesh.rotation.y = THREE.MathUtils.clamp(-baseX * 0.085, -0.48, 0.48);

        const distFromCenter = Math.abs(baseX) / spacing;
        const targetDim = THREE.MathUtils.clamp(1.0 - distFromCenter * 0.22, 0.58, 1.0);

        const mat = materials[idx];
        mat.uniforms.uTime.value = t;
        mat.uniforms.uScrollVelocity.value = velocity;
        mat.uniforms.uDim.value += (targetDim - mat.uniforms.uDim.value) * 0.1;

        const targetHover = idx === hoveredIndex ? 1.0 : 0.0;
        mat.uniforms.uHover.value += (targetHover - mat.uniforms.uHover.value) * 0.12;
      });

      particles.rotation.y = t * 0.015 + currentProgress * 0.35;
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("scroll", onWindowScroll);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerdown", handlePointerDown);
      renderer.domElement.removeEventListener("pointerup", handlePointerUp);
      renderer.domElement.removeEventListener("pointercancel", handlePointerCancel);
      renderer.domElement.removeEventListener("pointerleave", handleLeave);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      pGeo.dispose();
      pMat.dispose();
      textures.forEach((t) => t.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
    };
  }, [projects, progressRef]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      aria-label="Interactive Three.js 3D curved project showcase tunnel"
    />
  );
}
