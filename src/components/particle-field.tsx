"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };

const TAU = Math.PI * 2;

function targetPoint(index: number, count: number, shape: number): Point {
  const seed = index + 0.5;
  const spread = (index * 0.61803398875) % 1;

  if (shape === 0) {
    const z = 1 - (2 * seed) / count;
    const radius = Math.sqrt(Math.max(0, 1 - z * z));
    const angle = index * 2.3999632297;
    return { x: 0.72 + Math.cos(angle) * radius * 0.23, y: 0.48 + z * 0.34 };
  }

  if (shape === 1) {
    const side = index % 3;
    return {
      x: 0.72 + Math.sin(index * 1.713) * (side === 0 ? 0.3 : 0.18),
      y: 0.2 + spread * 0.58,
    };
  }

  if (shape === 2) {
    const columns = 13;
    const col = index % columns;
    const row = Math.floor(index / columns);
    const rows = Math.ceil(count / columns);
    return {
      x: 0.59 + col * 0.026 + Math.sin(index * 1.6) * 0.009,
      y: 0.2 + (row / Math.max(1, rows - 1)) * 0.58 + Math.cos(index * 1.3) * 0.008,
    };
  }

  if (shape === 3) {
    const lane = index % 5;
    const depth = Math.floor(index / 5);
    const rows = Math.ceil(count / 5);
    return {
      x: 0.57 + lane * 0.072 + Math.sin(depth + lane) * 0.018,
      y: 0.22 + (depth / Math.max(1, rows - 1)) * 0.56 + Math.cos(depth * 1.2) * 0.012,
    };
  }

  if (shape === 4) {
    const columns = 16;
    const col = index % columns;
    const row = Math.floor(index / columns);
    const rows = Math.ceil(count / columns);
    return { x: 0.18 + col * 0.041, y: 0.23 + (row / Math.max(1, rows - 1)) * 0.54 };
  }

  const angle = spread * TAU;
  const radius = 0.13 + ((index * 17) % 13) * 0.006;
  const horizon = index % 5 === 0 ? 0.55 : 0.66 + Math.sin(angle * 2) * 0.06;
  return { x: 0.72 + Math.cos(angle) * radius, y: horizon + Math.sin(angle) * radius * 0.66 };
}

function rgb(hex: string) {
  const channels = hex.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (channels) {
    return {
      r: Math.round(Number(channels[1])),
      g: Math.round(Number(channels[2])),
      b: Math.round(Number(channels[3])),
    };
  }

  const cleaned = hex.trim().replace("#", "");
  const value = cleaned.length === 3 ? cleaned.split("").map((item) => item + item).join("") : cleaned;
  const parsed = Number.parseInt(value || "e09f3e", 16);
  if (Number.isNaN(parsed)) return { r: 224, g: 159, b: 62 };
  return {
    r: (parsed >> 16) & 255,
    g: (parsed >> 8) & 255,
    b: parsed & 255,
  };
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const shell = document.querySelector<HTMLElement>(".site-shell");
    const context = canvas?.getContext("2d", { alpha: true, desynchronized: true });
    if (!canvas || !context || !shell) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactQuery = window.matchMedia("(max-width: 760px), (pointer: coarse)");
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = 1;
    let frame = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let palette = { spark: rgb("#E09F3E"), accent: rgb("#335C67"), line: rgb("#FFF3B0") };
    let particles: Array<{ x: number; y: number; phase: number; drift: number }> = [];

    const readPalette = () => {
      const style = getComputedStyle(shell);
      palette = {
        spark: rgb(style.getPropertyValue("--spark")),
        accent: rgb(style.getPropertyValue("--accent")),
        line: rgb(style.getPropertyValue("--particle-line")),
      };
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, compactQuery.matches ? 1.15 : 1.5);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = compactQuery.matches ? 74 : 174;
      particles = Array.from({ length: count }, (_, index) => ({
        x: width * (0.65 + Math.sin(index * 2.1) * 0.15),
        y: height * (0.48 + Math.cos(index * 1.6) * 0.15),
        phase: index * 1.917,
        drift: 0.45 + ((index * 29) % 100) / 100,
      }));
    };

    const updatePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      pointerX = event.clientX / Math.max(1, width);
      pointerY = event.clientY / Math.max(1, height);
    };

    const render = (time: number) => {
      if (document.visibilityState === "hidden") {
        frame = window.requestAnimationFrame(render);
        return;
      }

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
      const scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const position = scrollProgress * 5;
      const stage = Math.min(4, Math.floor(position));
      const blend = position >= 5 ? 1 : position - stage;
      const eased = blend * blend * (3 - 2 * blend);
      const drift = motionQuery.matches ? 0 : Math.sin(time / 3000) * 3;
      const cursorStrength = compactQuery.matches || motionQuery.matches ? 0 : 13;
      const cursorX = (pointerX - 0.5) * cursorStrength;
      const cursorY = (pointerY - 0.5) * cursorStrength;

      context.clearRect(0, 0, width, height);
      const placed = particles.map((particle, index) => {
        const from = targetPoint(index, particles.length, stage);
        const to = targetPoint(index, particles.length, Math.min(5, stage + 1));
        const x = (from.x + (to.x - from.x) * eased) * width + cursorX + Math.sin(particle.phase + time / 2000) * drift * particle.drift;
        const y = (from.y + (to.y - from.y) * eased) * height + cursorY + Math.cos(particle.phase + time / 2400) * drift * particle.drift;
        particle.x = x;
        particle.y = y;
        return particle;
      });

      for (let i = 0; i < placed.length; i += 1) {
        const point = placed[i];
        for (let next = i + 1; next < Math.min(i + 8, placed.length); next += 1) {
          const neighbor = placed[next];
          const dx = point.x - neighbor.x;
          const dy = point.y - neighbor.y;
          const distance = Math.hypot(dx, dy);
          if (distance < (compactQuery.matches ? 72 : 88)) {
            context.strokeStyle = `rgba(${palette.line.r},${palette.line.g},${palette.line.b},${(1 - distance / 90) * 0.11})`;
            context.lineWidth = 0.65;
            context.beginPath();
            context.moveTo(point.x, point.y);
            context.lineTo(neighbor.x, neighbor.y);
            context.stroke();
          }
        }
      }

      placed.forEach((point, index) => {
        const color = index % 7 === 0 ? palette.accent : palette.spark;
        const pulse = motionQuery.matches ? 0 : Math.sin(time / 950 + point.phase) * 0.35;
        const radius = (index % 11 === 0 ? 1.7 : 1.05) + pulse * 0.3;
        context.fillStyle = `rgba(${color.r},${color.g},${color.b},${0.38 + pulse * 0.12})`;
        context.beginPath();
        context.arc(point.x, point.y, radius, 0, TAU);
        context.fill();
      });

      frame = window.requestAnimationFrame(render);
    };

    const paletteObserver = new MutationObserver(readPalette);
    paletteObserver.observe(shell, { attributes: true, attributeFilter: ["data-theme"] });
    readPalette();
    resize();
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", updatePointer, { passive: true });
    document.addEventListener("visibilitychange", readPalette);
    frame = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", updatePointer);
      document.removeEventListener("visibilitychange", readPalette);
      paletteObserver.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="particle-field" aria-hidden="true" />;
}
