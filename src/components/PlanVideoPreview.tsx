"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Maximize2 } from "lucide-react";

export type PlanVideoVariant = "launch" | "flagship" | "fullstack";

interface PlanVideoPreviewProps {
  variant: PlanVideoVariant;
  featured?: boolean;
  expanded?: boolean;
  onExpand?: () => void;
}

const LOOP_SECONDS = 6;

function roundRect(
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

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

function drawLaunchReel(ctx: CanvasRenderingContext2D, w: number, h: number, p: number) {
  // Bright clean editorial background
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#f4f4f1");
  bg.addColorStop(1, "#e5e5e0");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Subtle architectural grid
  ctx.strokeStyle = "rgba(9,9,11,0.05)";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 48) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  const s1 = easeOutCubic(p / 0.25);
  const s2 = easeOutCubic((p - 0.18) / 0.28);
  const s3 = easeOutCubic((p - 0.42) / 0.25);
  const pulse = Math.sin(p * Math.PI * 2);

  // Desktop browser mockup
  const bx = w * 0.08;
  const by = h * 0.15 + (1 - s1) * 28;
  const bw = w * 0.64;
  const bh = h * 0.68;

  ctx.save();
  ctx.globalAlpha = s1;
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, bx, by, bw, bh, 12);
  ctx.fill();
  ctx.strokeStyle = "rgba(9,9,11,0.14)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Browser bar dots
  ctx.fillStyle = "#09090b";
  for (let i = 0; i < 3; i++) {
    ctx.globalAlpha = s1 * (i === 0 ? 0.9 : 0.25);
    ctx.beginPath();
    ctx.arc(bx + 18 + i * 12, by + 16, 3.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = s1;
  ctx.fillStyle = "rgba(9,9,11,0.08)";
  ctx.fillRect(bx, by + 30, bw, 1);

  // Hero headline inside desktop mockup
  ctx.fillStyle = "#09090b";
  ctx.font = `900 ${Math.round(w * 0.055)}px 'Oswald', sans-serif`;
  ctx.fillText("YOUR BRAND", bx + 20, by + 68 + (1 - s2) * 14);
  ctx.fillText("LIVE IN 7 DAYS", bx + 20, by + 68 + Math.round(w * 0.054) + (1 - s2) * 14);

  // Mock CTA button
  ctx.fillStyle = "#09090b";
  roundRect(ctx, bx + 20, by + bh * 0.68, bw * 0.36, 26, 13);
  ctx.fill();
  ctx.fillStyle = "#c8ff00";
  ctx.font = `700 ${Math.round(w * 0.017)}px 'IBM Plex Mono', monospace`;
  ctx.fillText("BOOK NOW →", bx + 36, by + bh * 0.68 + 17);

  // Feature bars
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = i === 0 ? "#09090b" : "rgba(9,9,11,0.16)";
    roundRect(ctx, bx + bw * 0.46, by + 48 + i * 28, (bw * 0.45) * s2, 18, 5);
    ctx.fill();
  }
  ctx.restore();

  // Floating mobile phone frame
  const mx = w * 0.67 + (1 - s2) * 36;
  const my = h * 0.22 + pulse * 4;
  const mw = w * 0.24;
  const mh = h * 0.66;
  ctx.save();
  ctx.globalAlpha = s2;
  ctx.fillStyle = "#09090b";
  roundRect(ctx, mx, my, mw, mh, 16);
  ctx.fill();
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, mx + 6, my + 8, mw - 12, mh - 16, 12);
  ctx.fill();

  // Speed gauge inside mobile
  const score = Math.round(62 + 37 * easeOutCubic((p - 0.25) / 0.45));
  const gx = mx + mw / 2;
  const gy = my + mh * 0.44;
  const gr = mw * 0.28;
  ctx.strokeStyle = "rgba(9,9,11,0.1)";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(gx, gy, gr, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#10b981";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(gx, gy, gr, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * score) / 100);
  ctx.stroke();

  ctx.fillStyle = "#09090b";
  ctx.textAlign = "center";
  ctx.font = `900 ${Math.round(w * 0.04)}px 'Oswald', sans-serif`;
  ctx.fillText(String(score), gx, gy + 7);
  ctx.font = `600 ${Math.round(w * 0.015)}px 'IBM Plex Mono', monospace`;
  ctx.fillStyle = "rgba(9,9,11,0.65)";
  ctx.fillText("SPEED", gx, gy + gr + 22);
  ctx.textAlign = "left";
  ctx.restore();

  // Live lead toast popping in
  if (s3 > 0.05) {
    const tx = w * 0.08;
    const ty = h * 0.8 + (1 - s3) * 20;
    ctx.save();
    ctx.globalAlpha = s3;
    ctx.fillStyle = "#09090b";
    roundRect(ctx, tx, ty, w * 0.46, 30, 15);
    ctx.fill();
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(tx + 16, ty + 15, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = `600 ${Math.round(w * 0.018)}px 'IBM Plex Mono', monospace`;
    ctx.fillText("NEW CLIENT BRIEF • 5–7 DAYS LAUNCH", tx + 29, ty + 19);
    ctx.restore();
  }
}

function drawFlagshipReel(ctx: CanvasRenderingContext2D, w: number, h: number, p: number) {
  // Deep obsidian cinema stage
  const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 10, w * 0.5, h * 0.5, w * 0.7);
  bg.addColorStop(0, "#171c16");
  bg.addColorStop(0.55, "#09090b");
  bg.addColorStop(1, "#040406");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Flying curved perspective cards behind sculpture
  for (let i = 0; i < 4; i++) {
    const cardP = ((p + i * 0.25) % 1);
    const cx = w * (-0.15 + cardP * 1.3);
    const curveY = Math.pow((cx / w - 0.5) * 2, 2) * 22;
    const cy = h * 0.44 + curveY;
    const cw = w * 0.22;
    const ch = h * 0.34;
    const alpha = Math.sin(cardP * Math.PI) * 0.55;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(cx, cy);
    ctx.rotate((cx / w - 0.5) * 0.14);
    ctx.fillStyle = i % 2 === 0 ? "#18181b" : "#0f172a";
    roundRect(ctx, -cw / 2, -ch / 2, cw, ch, 8);
    ctx.fill();
    ctx.strokeStyle = i % 2 === 0 ? "rgba(200,255,0,0.45)" : "rgba(255,255,255,0.22)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  // Real-time orbiting 3D wireframe torus ring centerpiece
  const cx = w * 0.5;
  const cy = h * 0.46;
  const angle = p * Math.PI * 2;
  ctx.save();
  ctx.translate(cx, cy);
  const rings = 18;
  for (let i = 0; i < rings; i++) {
    const a = (i / rings) * Math.PI * 2 + angle;
    const rx = Math.cos(a) * w * 0.15;
    const ry = Math.sin(a) * h * 0.11;
    const z = (Math.sin(a + angle * 0.5) + 1) / 2;

    ctx.strokeStyle =
      i % 4 === 0
        ? `rgba(200,255,0,${0.4 + z * 0.6})`
        : `rgba(246,246,243,${0.18 + z * 0.55})`;
    ctx.lineWidth = i % 4 === 0 ? 2 : 1.1;
    ctx.beginPath();
    ctx.ellipse(rx * 0.35, ry * 0.25, w * 0.085 + z * 16, h * 0.19, a * 0.6, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Glossy obsidian inner core
  const core = ctx.createRadialGradient(-10, -12, 4, 0, 0, w * 0.08);
  core.addColorStop(0, "#ffffff");
  core.addColorStop(0.25, "#71717a");
  core.addColorStop(0.75, "#111113");
  core.addColorStop(1, "#000000");
  ctx.fillStyle = core;
  ctx.beginPath();
  ctx.arc(0, 0, w * 0.072, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Editorial bottom HUD
  ctx.fillStyle = "#c8ff00";
  ctx.font = `700 ${Math.round(w * 0.02)}px 'IBM Plex Mono', monospace`;
  ctx.fillText("60 FPS WEBGL • FREE 1ST-YR DOMAIN", w * 0.06, h * 0.87);

  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.textAlign = "right";
  ctx.fillText("3D SHADERS", w * 0.94, h * 0.87);
  ctx.textAlign = "left";
}

function drawFullstackReel(ctx: CanvasRenderingContext2D, w: number, h: number, p: number) {
  // Deep slate developer dashboard backdrop
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0b1120");
  bg.addColorStop(1, "#07090e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const grow = easeOutCubic(Math.min(1, p / 0.55));
  const wave = Math.sin(p * Math.PI * 2);

  // Top KPI chips
  const kpis = [
    { label: "REVENUE", val: `₹${(4.8 + grow * 7.6).toFixed(1)}L`, color: "#c8ff00" },
    { label: "API P99", val: "18ms", color: "#38bdf8" },
    { label: "UPTIME", val: "99.9%", color: "#10b981" },
  ];
  const kw = w * 0.27;
  kpis.forEach((k, i) => {
    const kx = w * 0.06 + i * (kw + w * 0.035);
    const ky = h * 0.14;
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    roundRect(ctx, kx, ky, kw, h * 0.22, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "rgba(255,255,255,0.55)";
    ctx.font = `600 ${Math.round(w * 0.017)}px 'IBM Plex Mono', monospace`;
    ctx.fillText(k.label, kx + 10, ky + 18);

    ctx.fillStyle = k.color;
    ctx.font = `900 ${Math.round(w * 0.042)}px 'Oswald', sans-serif`;
    ctx.fillText(k.val, kx + 10, ky + h * 0.175);
  });

  // Animated bar chart panel
  const cx = w * 0.06;
  const cy = h * 0.42;
  const cw = w * 0.55;
  const ch = h * 0.4;
  ctx.fillStyle = "rgba(255,255,255,0.04)";
  roundRect(ctx, cx, cy, cw, ch, 8);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.stroke();

  const barCount = 12;
  const bw = (cw - 32) / barCount;
  for (let i = 0; i < barCount; i++) {
    const base = 0.28 + 0.52 * (i / barCount) + 0.12 * Math.sin(i * 1.1 + wave);
    const bh = (ch - 26) * base * Math.max(0.2, grow);
    ctx.fillStyle = i >= 9 ? "#c8ff00" : i >= 6 ? "#38bdf8" : "rgba(255,255,255,0.28)";
    roundRect(ctx, cx + 16 + i * bw + 2, cy + ch - 12 - bh, bw - 5, bh, 3);
    ctx.fill();
  }

  // Live API log feed on the right
  const lx = w * 0.64;
  const ly = h * 0.42;
  const lw = w * 0.3;
  const lh = h * 0.4;
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  roundRect(ctx, lx, ly, lw, lh, 8);
  ctx.fill();
  ctx.strokeStyle = "rgba(56,189,248,0.3)";
  ctx.stroke();

  const logs = [
    { txt: "POST /auth 200", c: "#10b981" },
    { txt: "RAZORPAY PAID", c: "#c8ff00" },
    { txt: "NODE API 18ms", c: "#38bdf8" },
    { txt: "DB SYNC OK", c: "#f4f4f5" },
  ];
  const visibleLogs = Math.min(logs.length, Math.floor(p * 6) + 1);
  ctx.font = `600 ${Math.round(w * 0.017)}px 'IBM Plex Mono', monospace`;
  for (let i = 0; i < visibleLogs; i++) {
    ctx.fillStyle = logs[i].c;
    ctx.fillText(logs[i].txt, lx + 10, ly + 22 + i * (lh * 0.22));
  }

  // Bottom bar label
  ctx.fillStyle = "#38bdf8";
  ctx.font = `700 ${Math.round(w * 0.019)}px 'IBM Plex Mono', monospace`;
  ctx.fillText("NEXT.JS • NODE.JS • AUTH • PAYMENTS", w * 0.06, h * 0.91);
}

export default function PlanVideoPreview({
  variant,
  featured = false,
  expanded = false,
  onExpand,
}: PlanVideoPreviewProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = expanded ? 960 : 560;
    const height = expanded ? 540 : 315;
    canvas.width = width;
    canvas.height = height;

    let isVisible = true;
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(wrap);

    let rafId = 0;
    let elapsed = 0;
    let last = performance.now();
    let barTick = 0;

    const draw = (now: number) => {
      rafId = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!isVisible) return;
      if (!pausedRef.current) {
        elapsed = (elapsed + dt) % LOOP_SECONDS;
      }

      const p = elapsed / LOOP_SECONDS;
      if (variant === "launch") drawLaunchReel(ctx, width, height, p);
      else if (variant === "flagship") drawFlagshipReel(ctx, width, height, p);
      else drawFullstackReel(ctx, width, height, p);

      barTick++;
      if (barTick % 4 === 0) {
        setProgress(p);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [variant, expanded]);

  return (
    <div
      ref={wrapRef}
      className={`group relative overflow-hidden border ${
        featured ? "border-white/20 bg-black" : "border-[#09090b]/15 bg-[#09090b]"
      }`}
    >
      <div className="relative aspect-[16/9] w-full">
        <canvas
          ref={canvasRef}
          onClick={onExpand}
          className={`h-full w-full block ${onExpand ? "cursor-pointer" : ""}`}
        />

        {/* Top-left live reel badge */}
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex items-center gap-1.5 rounded-full bg-black/65 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c8ff00]" />
          Preview Reel
        </div>

        {/* Controls */}
        <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setPaused((v) => !v);
            }}
            aria-label={paused ? "Play preview" : "Pause preview"}
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-[#c8ff00] hover:text-black"
          >
            {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
          </button>
          {onExpand && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onExpand();
              }}
              aria-label="Expand preview video"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm transition hover:bg-[#c8ff00] hover:text-black"
            >
              <Maximize2 className="h-3 w-3" />
            </button>
          )}
        </div>

        {/* Video timeline scrub bar */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-white/20">
          <div
            className="h-full bg-[#c8ff00] will-change-transform"
            style={{ transformOrigin: "left", transform: `scaleX(${progress})` }}
          />
        </div>
      </div>
    </div>
  );
}
