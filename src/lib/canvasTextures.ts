import * as THREE from "three";
import type { ProjectItem } from "./types";

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawPosterBase(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  project: ProjectItem
) {
  ctx.save();
  // Subtle top bar chrome
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.font = "600 18px 'IBM Plex Mono', monospace";
  ctx.fillText(`VIRGIS // ${project.index}`, 44, 48);
  ctx.textAlign = "right";
  ctx.fillText(project.category.toUpperCase(), w - 44, 48);
  ctx.textAlign = "left";

  // Thin top rule
  ctx.strokeStyle = "rgba(255,255,255,0.18)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(44, 68);
  ctx.lineTo(w - 44, 68);
  ctx.stroke();

  // Bottom editorial overlay scrim
  const scrim = ctx.createLinearGradient(0, h * 0.56, 0, h);
  scrim.addColorStop(0, "rgba(0,0,0,0)");
  scrim.addColorStop(1, "rgba(0,0,0,0.82)");
  ctx.fillStyle = scrim;
  ctx.fillRect(0, h * 0.56, w, h * 0.44);

  // Monumental title
  ctx.fillStyle = "#f7f6f2";
  ctx.font = "900 84px 'Oswald', 'Arial Black', sans-serif";
  ctx.fillText(project.title, 44, h - 86);

  // Subtitle + year
  ctx.fillStyle = "rgba(247,246,242,0.78)";
  ctx.font = "500 22px 'Inter', sans-serif";
  ctx.fillText(project.subtitle, 44, h - 46);

  // Accent pill
  ctx.fillStyle = project.accent;
  drawRoundedRect(ctx, w - 196, h - 84, 152, 40, 20);
  ctx.fill();
  ctx.fillStyle = project.accent === "#f5f5f0" || project.accent === "#c8ff00" ? "#090909" : "#ffffff";
  ctx.font = "700 15px 'IBM Plex Mono', monospace";
  ctx.textAlign = "center";
  ctx.fillText("VIEW CASE →", w - 120, h - 59);
  ctx.restore();
}

function drawThemeArt(ctx: CanvasRenderingContext2D, w: number, h: number, project: ProjectItem) {
  switch (project.theme) {
    case "anatomy": {
      const bg = ctx.createRadialGradient(w * 0.62, h * 0.42, 40, w * 0.5, h * 0.5, w * 0.7);
      bg.addColorStop(0, "#1d241c");
      bg.addColorStop(0.5, "#0d0f0e");
      bg.addColorStop(1, "#050505");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Architectural scanline grid
      ctx.strokeStyle = "rgba(200,255,0,0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Sculptural wireframe rings (3D anatomy motif)
      ctx.save();
      ctx.translate(w * 0.62, h * 0.45);
      for (let i = 0; i < 16; i++) {
        const angle = (i / 16) * Math.PI;
        ctx.strokeStyle = i % 3 === 0 ? "rgba(200,255,0,0.65)" : "rgba(240,240,235,0.28)";
        ctx.lineWidth = i % 3 === 0 ? 2.5 : 1.2;
        ctx.beginPath();
        ctx.ellipse(0, 0, 210 * Math.abs(Math.cos(angle)) + 30, 175, angle * 0.18, 0, Math.PI * 2);
        ctx.stroke();
      }
      // Glowing core sphere
      const core = ctx.createRadialGradient(-30, -40, 10, 0, 0, 118);
      core.addColorStop(0, "#f8fff0");
      core.addColorStop(0.45, "#a7b89c");
      core.addColorStop(0.85, "#232a21");
      core.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = core;
      ctx.beginPath();
      ctx.arc(0, 0, 118, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Bold left editorial callout
      ctx.fillStyle = "rgba(200,255,0,0.9)";
      ctx.font = "600 18px 'IBM Plex Mono', monospace";
      ctx.fillText("LIVE WEBGL PIPELINE", 44, 180);
      ctx.fillStyle = "#ffffff";
      ctx.font = "800 54px 'Inter', sans-serif";
      ctx.fillText("Crafting", 44, 240);
      ctx.fillText("Digital", 44, 296);
      ctx.fillText("Precision", 44, 352);
      break;
    }

    case "monolith": {
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#190c0a");
      bg.addColorStop(0.55, "#0b0909");
      bg.addColorStop(1, "#050404");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Fiery glow behind monolith
      const glow = ctx.createRadialGradient(w * 0.56, h * 0.44, 20, w * 0.56, h * 0.44, 290);
      glow.addColorStop(0, "rgba(255, 77, 46, 0.72)");
      glow.addColorStop(0.4, "rgba(255, 77, 46, 0.16)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Minimalist speaker/hardware monolith block
      ctx.save();
      ctx.translate(w * 0.56, h * 0.45);
      ctx.fillStyle = "#161618";
      drawRoundedRect(ctx, -110, -175, 220, 350, 22);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,0.22)";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Acoustic cone rings
      for (const cy of [-65, 75]) {
        const cone = ctx.createRadialGradient(-10, cy - 12, 8, 0, cy, 62);
        cone.addColorStop(0, "#3a3a40");
        cone.addColorStop(0.65, "#111113");
        cone.addColorStop(1, "#070708");
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.arc(0, cy, 62, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,77,46,0.55)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, cy, 20, 0, Math.PI * 2);
        ctx.fillStyle = "#ff4d2e";
        ctx.fill();
      }
      ctx.restore();

      // Oversized faint background numeral
      ctx.fillStyle = "rgba(255,255,255,0.06)";
      ctx.font = "900 320px 'Oswald', sans-serif";
      ctx.fillText("09", 44, 410);
      break;
    }

    case "luka": {
      const bg = ctx.createLinearGradient(0, 0, 0, h);
      bg.addColorStop(0, "#2563eb");
      bg.addColorStop(0.55, "#1d4ed8");
      bg.addColorStop(1, "#0b1942");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Sweeping editorial curve waves
      ctx.fillStyle = "#f2f1ec";
      ctx.beginPath();
      ctx.moveTo(0, h * 0.62);
      ctx.bezierCurveTo(w * 0.25, h * 0.42, w * 0.72, h * 0.76, w, h * 0.48);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Central kinetic flower/aperture mark
      ctx.save();
      ctx.translate(w * 0.5, h * 0.42);
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 4);
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,255,0.92)" : "rgba(191,219,254,0.85)";
        ctx.beginPath();
        ctx.ellipse(0, -68, 28, 56, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#0a0a0a";
      ctx.beginPath();
      ctx.arc(0, 0, 28, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case "nexus": {
      ctx.fillStyle = "#0a0a0d";
      ctx.fillRect(0, 0, w, h);

      // Crisp Swiss design-system token cards
      const cards = [
        { x: 56, y: 120, cw: 270, ch: 180, label: "TOKENS", value: "142", sub: "Synced live" },
        { x: 356, y: 120, cw: 270, ch: 180, label: "API P99", value: "18ms", sub: "Node 20 runtime" },
        { x: 656, y: 120, cw: 312, ch: 180, label: "ADOPTION", value: "99.4%", sub: "620 partner teams" },
      ];
      for (const c of cards) {
        ctx.fillStyle = "#141418";
        drawRoundedRect(ctx, c.x, c.y, c.cw, c.ch, 16);
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.12)";
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = "rgba(255,255,255,0.5)";
        ctx.font = "600 15px 'IBM Plex Mono', monospace";
        ctx.fillText(c.label, c.x + 26, c.y + 44);

        ctx.fillStyle = "#f5f5f0";
        ctx.font = "800 58px 'Inter', sans-serif";
        ctx.fillText(c.value, c.x + 26, c.y + 116);

        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.font = "400 16px 'Inter', sans-serif";
        ctx.fillText(c.sub, c.x + 26, c.y + 152);
      }

      // Waveform / bars graph below
      ctx.fillStyle = "#121216";
      drawRoundedRect(ctx, 56, 326, w - 112, 130, 16);
      ctx.fill();
      for (let i = 0; i < 38; i++) {
        const barH = 20 + Math.abs(Math.sin(i * 0.42)) * 78 + (i % 5 === 0 ? 18 : 0);
        ctx.fillStyle = i > 26 ? "#f5f5f0" : "rgba(255,255,255,0.28)";
        ctx.fillRect(88 + i * 22.5, 434 - barH, 12, barH);
      }
      break;
    }

    default: {
      // Dark editorial gradient fallback for photo-backed cards while image loads
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, project.bgTone);
      g.addColorStop(1, "#050506");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      break;
    }
  }
}

export function createProjectTexture(project: ProjectItem): THREE.CanvasTexture {
  const scale = 1.5; // 1536 x 960 razor-sharp HiDPI poster buffer
  const logicalW = 1024;
  const logicalH = 640;
  const w = logicalW * scale;
  const h = logicalH * scale;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";

  ctx.save();
  ctx.scale(scale, scale);
  drawThemeArt(ctx, logicalW, logicalH, project);
  drawPosterBase(ctx, logicalW, logicalH, project);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;

  // Composite generated photography at full native HiDPI resolution
  if (project.image) {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const imgRatio = img.width / img.height;
      const targetRatio = w / h;
      let sx = 0;
      let sy = 0;
      let sw = img.width;
      let sh = img.height;
      if (imgRatio > targetRatio) {
        sw = img.height * targetRatio;
        sx = (img.width - sw) / 2;
      } else {
        sh = img.width / targetRatio;
        sy = (img.height - sh) / 2;
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
      const vig = ctx.createLinearGradient(0, 0, 0, h);
      vig.addColorStop(0, "rgba(0,0,0,0.42)");
      vig.addColorStop(0.45, "rgba(0,0,0,0.04)");
      vig.addColorStop(1, "rgba(0,0,0,0.72)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.scale(scale, scale);
      drawPosterBase(ctx, logicalW, logicalH, project);
      ctx.restore();
      texture.needsUpdate = true;
    };
    img.src = project.image;
  }

  return texture;
}
