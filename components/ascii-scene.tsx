"use client";

import { useEffect, useRef } from "react";

const ASCII_CHARS = " .:+*#@";
const ROUTE_LABELS = ["USD", "NGN", "USDC", "BANK", "OTC", "LIVE", "PATH"];

type RibbonPoint = {
  x: number;
  y: number;
};

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function traceLength(points: RibbonPoint[]) {
  return points.slice(0, -1).reduce((sum, point, index) => {
    const next = points[index + 1];
    return sum + Math.hypot(next.x - point.x, next.y - point.y);
  }, 0);
}

function pointAt(points: RibbonPoint[], progress: number) {
  const total = traceLength(points);
  let remaining = total * progress;

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const length = Math.hypot(end.x - start.x, end.y - start.y);

    if (remaining <= length) {
      const ratio = length === 0 ? 0 : remaining / length;
      return {
        x: start.x + (end.x - start.x) * ratio,
        y: start.y + (end.y - start.y) * ratio,
      };
    }

    remaining -= length;
  }

  return points[points.length - 1];
}

export function AsciiScene({
  className = "",
  forceMotion = false,
}: {
  className?: string;
  forceMotion?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }

    const prefersReducedMotion = !forceMotion && window.matchMedia(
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

    const renderFrame = (timestamp = 0) => {
      if (!isVisible) {
        frameRef.current = 0;
        return;
      }

      if (!prefersReducedMotion && timestamp - lastFrame < frameStep) {
        frameRef.current = window.requestAnimationFrame(renderFrame);
        return;
      }
      lastFrame = timestamp;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      context.clearRect(0, 0, width, height);
      context.textAlign = "center";
      context.textBaseline = "middle";

      const charSize = Math.max(10, Math.min(width, height) * 0.014);
      context.font = `${charSize}px ${
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-jetbrains")
          .trim() || "monospace"
      }`;

      const cols = Math.min(48, Math.max(22, Math.floor(width / 22)));
      const rows = Math.min(30, Math.max(16, Math.floor(height / 24)));

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const nx = cols === 1 ? 0 : col / (cols - 1);
          const ny = rows === 1 ? 0 : row / (rows - 1);
          const mask = clamp((nx - 0.14) / 0.86, 0, 1);
          const waveA =
            Math.sin(nx * 10.2 - time * 1.5 + ny * 4.8) * 0.5 + 0.5;
          const waveB =
            Math.cos(nx * 6.4 + ny * 8.2 + time * 1.1) * 0.5 + 0.5;
          const focus =
            Math.exp(
              -(
                ((nx - 0.74) * (nx - 0.74)) / 0.042 +
                ((ny - 0.38) * (ny - 0.38)) / 0.22
              ),
            ) * 0.38;
          const intensity = clamp(
            mask * 0.32 + waveA * 0.24 + waveB * 0.18 + focus,
            0,
            1,
          );

          if (intensity < 0.14) {
            continue;
          }

          const charIndex = Math.floor(intensity * (ASCII_CHARS.length - 1));
          const x = ((col + 0.5) * width) / cols;
          const y = ((row + 0.5) * height) / rows;
          const alpha = 0.04 + intensity * 0.34;

          context.fillStyle = `rgba(255,255,255,${alpha})`;
          context.fillText(
            ASCII_CHARS[Math.max(0, Math.min(ASCII_CHARS.length - 1, charIndex))],
            x,
            y,
          );
        }
      }

      const ribbons = [0, 1, 2].map((strand) =>
        Array.from({ length: 14 }, (_, index) => {
          const t = index / 13;
          const xNorm =
            0.56 +
            Math.sin(t * 5.6 + strand * 0.82 + time * 0.08) * 0.12 +
            strand * 0.043;
          const yNorm =
            0.14 +
            t * 0.72 +
            Math.cos(t * 8.4 + strand * 0.7 + time * 0.12) * 0.06;

          return {
            x: clamp(xNorm, 0.38, 0.98) * width,
            y: clamp(yNorm, 0.04, 0.96) * height,
          };
        }),
      );

      ribbons.forEach((ribbon, index) => {
        context.beginPath();
        context.moveTo(ribbon[0].x, ribbon[0].y);
        ribbon.slice(1).forEach((point) => context.lineTo(point.x, point.y));
        context.lineWidth = index === 1 ? 1.25 : 0.9;
        context.strokeStyle =
          index === 1
            ? "rgba(255,255,255,0.2)"
            : "rgba(255,255,255,0.11)";
        context.setLineDash(index === 1 ? [4, 10] : [2, 12]);
        context.lineDashOffset = -(time * (index === 1 ? 24 : 14));
        context.stroke();
        context.setLineDash([]);
        context.lineDashOffset = 0;
      });

      ROUTE_LABELS.forEach((label, index) => {
        const labelX = width * (0.48 + index * 0.055);
        const labelY = height * (0.18 + ((index % 3) * 0.17));
        const drift = Math.sin(time * 0.62 + index * 0.9) * 10;
        const opacity = 0.05 + (Math.sin(time * 0.8 + index * 0.7) + 1) * 0.04;

        context.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        context.fillText(label, labelX + drift, labelY);
      });

      ribbons.forEach((ribbon, index) => {
        const progress =
          ((time * (index === 1 ? 0.18 : 0.12)) + index * 0.24) % 1;

        for (let trail = 0; trail < 4; trail += 1) {
          const trailPoint = pointAt(ribbon, (progress - trail * 0.035 + 1) % 1);
          const alpha = 0.7 - trail * 0.16;
          const radius = 4.8 - trail * 0.85;
          const color = index === 1 ? "#c2ffd9" : "rgba(255,255,255,0.84)";

          context.beginPath();
          context.fillStyle = color;
          context.shadowColor = color;
          context.shadowBlur = trail === 0 ? 24 : 10;
          context.globalAlpha = alpha;
          context.arc(trailPoint.x, trailPoint.y, radius, 0, Math.PI * 2);
          context.fill();
          context.globalAlpha = 1;
          context.shadowBlur = 0;
        }

        const packet = pointAt(ribbon, progress);
        context.beginPath();
        context.strokeStyle =
          index === 1
            ? "rgba(194,255,217,0.28)"
            : "rgba(255,255,255,0.14)";
        context.lineWidth = 1;
        context.arc(packet.x, packet.y, 13, 0, Math.PI * 2);
        context.stroke();

        if (index === 1) {
          context.fillStyle = "rgba(194,255,217,0.68)";
          context.fillText("REQ", packet.x + 18, packet.y - 12);
        }
      });

      if (!prefersReducedMotion) {
        time += 0.026;
        frameRef.current = window.requestAnimationFrame(renderFrame);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && frameRef.current === 0) {
          frameRef.current = window.requestAnimationFrame(renderFrame);
        }
      },
      { threshold: 0.1 },
    );

    resize();
    window.addEventListener("resize", resize);
    observer.observe(canvas);
    renderFrame(0);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(frameRef.current);
    };
  }, [forceMotion]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    />
  );
}
