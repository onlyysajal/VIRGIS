"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function LetsCookScene3D() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#e3e2dd");
    scene.fog = new THREE.Fog("#e3e2dd", 10, 22);

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 60);
    camera.position.set(0, 1.9, 6.4);
    camera.lookAt(0, 0.65, 0);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const maxDpr = width < 768 ? 1.25 : 1.65;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.BasicShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Soft editorial cyclorama lighting
    scene.add(new THREE.AmbientLight("#f5f4f0", 0.78));

    const key = new THREE.DirectionalLight("#ffffff", 2.4);
    key.position.set(4.5, 6.8, 3.8);
    key.castShadow = true;
    key.shadow.mapSize.set(512, 512);
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -4.5;
    key.shadow.camera.right = 4.5;
    key.shadow.camera.top = 4.5;
    key.shadow.camera.bottom = -4.5;
    scene.add(key);

    const fill = new THREE.DirectionalLight("#d6d5cf", 0.9);
    fill.position.set(-4, 2.5, -2);
    scene.add(fill);

    // Studio floor catching shadows
    const floorMat = new THREE.MeshStandardMaterial({ color: "#e3e2dd", roughness: 0.92, metalness: 0.0 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(32, 32), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const darkMat = new THREE.MeshStandardMaterial({ color: "#141414", roughness: 0.28, metalness: 0.35 });
    const lightMat = new THREE.MeshStandardMaterial({ color: "#f6f5f1", roughness: 0.22, metalness: 0.08 });
    const tableMat = new THREE.MeshStandardMaterial({ color: "#f2f1ec", roughness: 0.5, metalness: 0.04 });

    const stage = new THREE.Group();
    scene.add(stage);

    // Minimalist low white table slab
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.1, 1.5), tableMat);
    tableTop.position.set(0, 0.62, 0);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    stage.add(tableTop);

    const legGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.62, 16);
    [
      [-1.08, -0.56],
      [1.08, -0.56],
      [-1.08, 0.56],
      [1.08, 0.56],
    ].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(legGeo, darkMat);
      leg.position.set(lx, 0.31, lz);
      leg.castShadow = true;
      stage.add(leg);
    });

    // Crisp monochrome chessboard texture
    const cbCanvas = document.createElement("canvas");
    cbCanvas.width = 512;
    cbCanvas.height = 512;
    const cctx = cbCanvas.getContext("2d")!;
    const sq = 512 / 8;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        cctx.fillStyle = (r + c) % 2 === 0 ? "#f0efe9" : "#161616";
        cctx.fillRect(c * sq, r * sq, sq, sq);
      }
    }
    const cbTex = new THREE.CanvasTexture(cbCanvas);
    cbTex.colorSpace = THREE.SRGBColorSpace;
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.035, 1.18),
      [
        darkMat,
        darkMat,
        new THREE.MeshStandardMaterial({ map: cbTex, roughness: 0.32 }),
        darkMat,
        darkMat,
        darkMat,
      ]
    );
    board.position.set(0, 0.69, 0);
    board.castShadow = true;
    board.receiveShadow = true;
    stage.add(board);

    // Sculptural Lathe Chess Pieces Helper
    const createPiece = (
      profile: [number, number][],
      mat: THREE.Material,
      scale = 1
    ): THREE.Mesh => {
      const pts = profile.map(([r, y]) => new THREE.Vector2(r * scale, y * scale));
      const geo = new THREE.LatheGeometry(pts, 32);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    };

    const kingProfile: [number, number][] = [
      [0.0, 0.0],
      [0.24, 0.0],
      [0.22, 0.08],
      [0.16, 0.16],
      [0.12, 0.56],
      [0.17, 0.66],
      [0.13, 0.72],
      [0.18, 0.94],
      [0.1, 1.02],
      [0.05, 1.1],
      [0.0, 1.12],
    ];

    const queenProfile: [number, number][] = [
      [0.0, 0.0],
      [0.22, 0.0],
      [0.2, 0.07],
      [0.14, 0.15],
      [0.1, 0.48],
      [0.15, 0.58],
      [0.11, 0.63],
      [0.16, 0.8],
      [0.09, 0.88],
      [0.0, 0.92],
    ];

    const blackKing = createPiece(kingProfile, darkMat, 1.48);
    blackKing.position.set(-1.95, 0.0, 0.08);
    stage.add(blackKing);

    const whiteQueen = createPiece(queenProfile, lightMat, 1.56);
    whiteQueen.position.set(1.95, 0.0, -0.05);
    stage.add(whiteQueen);

    // Small pieces on board
    const p1 = createPiece(queenProfile, darkMat, 0.34);
    p1.position.set(-0.26, 0.71, 0.14);
    stage.add(p1);

    const p2 = createPiece(kingProfile, lightMat, 0.34);
    p2.position.set(0.28, 0.71, -0.14);
    stage.add(p2);

    const p3 = createPiece(queenProfile, darkMat, 0.25);
    p3.position.set(-0.08, 0.71, -0.32);
    stage.add(p3);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onPointerMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = -(e.clientY / window.innerHeight) * 2 + 1;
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

    let isVisible = false;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { rootMargin: "160px 0px", threshold: 0.01 }
    );
    observer.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      camera.position.x = mouse.x * 0.65 + Math.sin(t * 0.25) * 0.18;
      camera.position.y = 1.85 + mouse.y * 0.25;
      camera.lookAt(0, 0.7, 0);

      // Gentle breathing float for the two opposing pawns
      p1.position.y = 0.71 + Math.max(0, Math.sin(t * 1.1)) * 0.04;
      p2.position.y = 0.71 + Math.max(0, Math.sin(t * 1.1 + Math.PI)) * 0.04;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);
      cbTex.dispose();
      darkMat.dispose();
      lightMat.dispose();
      tableMat.dispose();
      floorMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="h-full w-full overflow-hidden bg-[#e3e2dd]"
      aria-label="Interactive Three.js monochrome chess studio scene"
    />
  );
}
