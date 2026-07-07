"use client";

import { useEffect, useRef } from "react";

export function AnimatedWave({
  theme = "dark",
  className = "",
}: {
  theme?: "dark" | "light";
  className?: string;
}) {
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
    const chars = "·∘○◯◌●◉";

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
        frameRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrame = timestamp;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cols = Math.max(12, Math.floor(width / 20));
      const rows = Math.max(6, Math.floor(height / 20));

      context.clearRect(0, 0, width, height);
      context.font = "14px monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x = ((col + 0.5) * width) / cols;
          const y = ((row + 0.5) * height) / rows;
          const waveA = Math.sin(col * 0.2 + time * 2.2) * Math.cos(row * 0.16 + time * 0.85);
          const waveB = Math.sin((col + row) * 0.1 + time * 1.25);
          const waveC = Math.cos(col * 0.08 - row * 0.12 + time * 0.72);
          const intensity = (waveA + waveB + waveC + 3) / 6;
          const charIndex = Math.floor(intensity * (chars.length - 1));
          const alpha = 0.1 + intensity * (theme === "dark" ? 0.28 : 0.18);

          context.fillStyle =
            theme === "dark"
              ? `rgba(0, 0, 0, ${alpha})`
              : `rgba(255, 255, 255, ${alpha})`;
          context.fillText(chars[Math.max(0, Math.min(chars.length - 1, charIndex))], x, y);
        }
      }

      if (!prefersReducedMotion) {
        time += 0.024;
        frameRef.current = requestAnimationFrame(render);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && frameRef.current === 0) {
          frameRef.current = requestAnimationFrame(render);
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
      cancelAnimationFrame(frameRef.current);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      className={`h-full w-full ${className}`}
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}
