"use client";

import { useEffect, useRef } from "react";

type DitherFieldProps = {
  className?: string;
  labels?: string[];
  accent?: string;
  compact?: boolean;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function hash(x: number, y: number) {
  const value = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453123;
  return value - Math.floor(value);
}

export function DitherField({
  className = "",
  labels = ["ROUTE", "RANK", "SETTLE", "USD", "NGN", "LIVE"],
  accent = "#c2ffd9",
  compact = false,
}: DitherFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let isVisible = true;
    let time = 0;
    let lastFrame = 0;
    const frameStep = 1000 / 24;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (timestamp = 0) => {
      if (!isVisible) {
        frameRef.current = 0;
        return;
      }

      if (!prefersReducedMotion && timestamp - lastFrame < frameStep) {
        frameRef.current = window.requestAnimationFrame(render);
        return;
      }
      lastFrame = timestamp;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cell = compact ? 12 : 10;
      const cols = Math.max(Math.floor(width / cell), 1);
      const rows = Math.max(Math.floor(height / cell), 1);

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#050505";
      context.fillRect(0, 0, width, height);

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const nx = cols === 1 ? 0 : col / (cols - 1);
          const ny = rows === 1 ? 0 : row / (rows - 1);
          const base =
            Math.sin(nx * 9.2 - time * 0.82) * 0.5 +
            Math.cos(ny * 8.8 + time * 0.64) * 0.5;
          const drift =
            Math.sin((nx + ny) * 11.4 + time * 0.48) * 0.25 +
            Math.cos((nx - ny) * 13.2 - time * 0.34) * 0.15;
          const noise = hash(col, row) * 0.28;
          const focus = Math.exp(-(((nx - 0.74) ** 2) / 0.04 + ((ny - 0.36) ** 2) / 0.16)) * 0.7;
          const level = clamp((base + drift + noise + focus + 1.2) / 2.7, 0, 1);

          if (level < 0.18) {
            continue;
          }

          const x = col * cell;
          const y = row * cell;
          const size = level > 0.78 ? 2.8 : level > 0.54 ? 2 : 1.2;
          const alpha = 0.04 + level * 0.22;

          context.fillStyle = `rgba(255,255,255,${alpha})`;
          context.fillRect(
            x + (cell - size) * 0.5,
            y + (cell - size) * 0.5,
            size,
            size,
          );
        }
      }

      const monoFont =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-jetbrains")
          .trim() || "monospace";
      context.font = `${compact ? 10 : 11}px ${monoFont}`;
      context.textAlign = "left";
      context.textBaseline = "middle";

      labels.forEach((label, index) => {
        const band = index % 3;
        const x =
          width * (compact ? 0.44 : 0.48) +
          ((index * 83) % Math.max(width * 0.34, 72)) +
          Math.sin(time * 0.4 + index * 0.8) * 18;
        const y =
          height * (0.2 + band * 0.21) +
          Math.cos(time * 0.52 + index * 0.7) * 10;
        context.fillStyle = `rgba(255,255,255,${0.06 + (index % 2) * 0.02})`;
        context.fillText(label, x, y);
      });

      const pulseY = height * (0.2 + ((Math.sin(time * 0.42) + 1) * 0.22));
      context.strokeStyle = "rgba(255,255,255,0.06)";
      context.lineWidth = 1;
      context.beginPath();
      context.moveTo(width * 0.46, pulseY);
      context.lineTo(width * 0.98, pulseY);
      context.stroke();

      const pulseX = width * (0.54 + ((Math.sin(time * 0.9) + 1) * 0.18));
      context.fillStyle = accent;
      context.shadowColor = accent;
      context.shadowBlur = 18;
      context.beginPath();
      context.arc(pulseX, pulseY, 3.2, 0, Math.PI * 2);
      context.fill();
      context.shadowBlur = 0;

      if (!prefersReducedMotion) {
        time += compact ? 0.018 : 0.02;
        frameRef.current = window.requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && frameRef.current === 0) {
          frameRef.current = window.requestAnimationFrame(render);
        }
      },
      { threshold: 0.1 },
    );

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    render(0);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [accent, compact, labels]);

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full ${className}`}
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}
