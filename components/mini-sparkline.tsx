"use client";

import { useEffect, useRef } from "react";

export function MiniSparkline({
	data,
	color = "#00e5a0",
	className = "",
}: {
	data: number[];
	color?: string;
	className?: string;
}) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas || data.length < 2) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;

		const normalizeColor = (value: string, alpha = 1) => {
			const hexMatch = value.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
			if (hexMatch) {
				const hex = hexMatch[1];
				const fullHex =
					hex.length === 3
						? hex
								.split("")
								.map((c) => c + c)
								.join("")
						: hex;
				const r = parseInt(fullHex.slice(0, 2), 16);
				const g = parseInt(fullHex.slice(2, 4), 16);
				const b = parseInt(fullHex.slice(4, 6), 16);
				return `rgba(${r}, ${g}, ${b}, ${alpha})`;
			}

			const rgbMatch = value.match(
				/^rgba?\(\s*(\d+)(?:\.\d+)?\s*,\s*(\d+)(?:\.\d+)?\s*,\s*(\d+)(?:\.\d+)?(?:\s*,\s*(\d*\.?\d+)\s*)?\)$/i,
			);
			if (rgbMatch) {
				const [, r, g, b] = rgbMatch;
				return `rgba(${r}, ${g}, ${b}, ${alpha})`;
			}

			return value;
		};

		const draw = () => {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			const rect = canvas.getBoundingClientRect();
			canvas.width = rect.width * dpr;
			canvas.height = rect.height * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, rect.width, rect.height);

			const w = rect.width;
			const h = rect.height;
			const pad = { x: 2, top: 4, bottom: 4 };

			const min = Math.min(...data);
			const max = Math.max(...data);
			const range = max - min || 1;

			const toX = (i: number) => pad.x + (i / (data.length - 1)) * (w - pad.x * 2);
			const toY = (v: number) => pad.top + (1 - (v - min) / range) * (h - pad.top - pad.bottom);

			const points = data.map((v, i) => ({ x: toX(i), y: toY(v) }));

			// Gradient fill
			const grad = ctx.createLinearGradient(0, 0, 0, h);
			grad.addColorStop(0, normalizeColor(color, 0.1));
			grad.addColorStop(1, "transparent");

			// Build path
			ctx.beginPath();
			ctx.moveTo(points[0].x, points[0].y);
			for (let i = 1; i < points.length; i++) {
				const cp = {
					x: (points[i - 1].x + points[i].x) / 2,
					y: (points[i - 1].y + points[i].y) / 2,
				};
				ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, cp.x, cp.y);
			}
			ctx.quadraticCurveTo(
				points[points.length - 2].x,
				points[points.length - 2].y,
				points[points.length - 1].x,
				points[points.length - 1].y,
			);

			// Fill area
			ctx.lineTo(points[points.length - 1].x, h);
			ctx.lineTo(points[0].x, h);
			ctx.closePath();
			ctx.fillStyle = grad;
			ctx.fill();

			// Line
			ctx.beginPath();
			ctx.moveTo(points[0].x, points[0].y);
			for (let i = 1; i < points.length; i++) {
				const cp = {
					x: (points[i - 1].x + points[i].x) / 2,
					y: (points[i - 1].y + points[i].y) / 2,
				};
				ctx.quadraticCurveTo(points[i - 1].x, points[i - 1].y, cp.x, cp.y);
			}
			ctx.quadraticCurveTo(
				points[points.length - 2].x,
				points[points.length - 2].y,
				points[points.length - 1].x,
				points[points.length - 1].y,
			);
			ctx.strokeStyle = normalizeColor(color, 0.92);
			ctx.lineWidth = 1.2;
			ctx.lineJoin = "round";
			ctx.lineCap = "round";
			ctx.stroke();

			// End dot
			const last = points[points.length - 1];
			ctx.beginPath();
			ctx.arc(last.x, last.y, 2.5, 0, Math.PI * 2);
			ctx.fillStyle = color;
			ctx.shadowColor = color;
			ctx.shadowBlur = 6;
			ctx.fill();
			ctx.shadowBlur = 0;
		};

		draw();
		const observer = new ResizeObserver(draw);
		observer.observe(canvas);
		return () => observer.disconnect();
	}, [data, color]);

	return <canvas ref={canvasRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
