"use client";

import { useEffect, useRef } from "react";

export function SignalField() {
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

    const glyphs = " ·:°o";
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const cols = Math.max(Math.floor(width / 20), 1);
      const rows = Math.max(Math.floor(height / 18), 1);

      context.clearRect(0, 0, width, height);
      context.font = "12px monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x = (col + 0.5) * (width / cols);
          const y = (row + 0.5) * (height / rows);
          const waveA = Math.sin(col * 0.32 + time * 1.6);
          const waveB = Math.cos(row * 0.28 + time * 1.2);
          const waveC = Math.sin((col + row) * 0.14 - time);
          const combined = (waveA + waveB + waveC) / 3;
          const normalized = (combined + 1) / 2;
          const glyphIndex = Math.min(
            glyphs.length - 1,
            Math.floor(normalized * glyphs.length),
          );
          const alpha = 0.05 + normalized * 0.22;
          const greenBias = Math.max(0, normalized - 0.72) * 255;

          context.fillStyle = `rgba(${220 - greenBias * 0.15}, ${224 + greenBias * 0.1}, ${235 + greenBias * 0.02}, ${alpha})`;
          context.fillText(glyphs[glyphIndex], x, y);
        }
      }

      time += 0.025;
      frameRef.current = requestAnimationFrame(render);
    };

    resize();
    render();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      style={{ display: "block" }}
      aria-hidden="true"
    />
  );
}
