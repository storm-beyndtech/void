"use client";

import { useEffect, useRef } from "react";

type NodePoint = {
  x: number;
  y: number;
  label: string;
  tone?: "fast" | "standard" | "muted";
  dx?: number;
  dy?: number;
};

type RoutePath = {
  nodes: number[];
  tone: "primary" | "secondary" | "economy";
};

const defaultNodes: NodePoint[] = [
  { x: 0.08, y: 0.23, label: "REQUEST", tone: "muted", dx: -18, dy: -18 },
  { x: 0.28, y: 0.28, label: "SCORE", tone: "fast", dx: -8, dy: -20 },
  { x: 0.53, y: 0.18, label: "USDC", tone: "fast", dx: 0, dy: -18 },
  { x: 0.82, y: 0.22, label: "OTC", tone: "standard", dx: 18, dy: -16 },
  { x: 0.58, y: 0.5, label: "BANK", tone: "standard", dx: 12, dy: -16 },
  { x: 0.84, y: 0.6, label: "MOBILE", tone: "muted", dx: 24, dy: -16 },
  { x: 0.36, y: 0.76, label: "NGN", tone: "fast", dx: 0, dy: 18 },
  { x: 0.74, y: 0.8, label: "SETTLED", tone: "fast", dx: 18, dy: 18 },
];

const heroNodes: NodePoint[] = [
  { x: 0.12, y: 0.3, label: "REQUEST", tone: "muted" },
  { x: 0.33, y: 0.3, label: "SCORE", tone: "fast" },
  { x: 0.55, y: 0.18, label: "USDC", tone: "fast" },
  { x: 0.77, y: 0.34, label: "BANK", tone: "standard" },
  { x: 0.55, y: 0.74, label: "NGN", tone: "fast" },
  { x: 0.84, y: 0.74, label: "SETTLED", tone: "fast" },
];

const defaultRoutes: RoutePath[] = [
  { nodes: [0, 1, 2, 6, 7], tone: "primary" },
  { nodes: [1, 4, 6], tone: "secondary" },
  { nodes: [2, 3], tone: "economy" },
  { nodes: [4, 5, 7], tone: "secondary" },
];

const heroRoutes: RoutePath[] = [
  { nodes: [0, 1, 2, 4, 5], tone: "primary" },
  { nodes: [1, 3, 4], tone: "secondary" },
  { nodes: [2, 3], tone: "economy" },
];

function mapPoint(node: NodePoint, width: number, height: number) {
  const paddingX = 28;
  const paddingY = 26;

  return {
    x: paddingX + node.x * (width - paddingX * 2),
    y: paddingY + node.y * (height - paddingY * 2),
  };
}

function buildRoute(points: { x: number; y: number }[]) {
  const route = [points[0]];

  for (let index = 1; index < points.length; index += 1) {
    const previous = points[index - 1];
    const next = points[index];
    const bendX = previous.x + (next.x - previous.x) * 0.5;
    route.push({ x: bendX, y: previous.y });
    route.push({ x: bendX, y: next.y });
    route.push(next);
  }

  return route;
}

function traceRouteLength(points: { x: number; y: number }[]) {
  return points.slice(0, -1).reduce((sum, point, index) => {
    const next = points[index + 1];
    return sum + Math.hypot(next.x - point.x, next.y - point.y);
  }, 0);
}

function tracePointAt(points: { x: number; y: number }[], progress: number) {
  const total = traceRouteLength(points);
  let target = total * progress;

  for (let index = 0; index < points.length - 1; index += 1) {
    const start = points[index];
    const end = points[index + 1];
    const length = Math.hypot(end.x - start.x, end.y - start.y);

    if (target <= length) {
      const ratio = length === 0 ? 0 : target / length;
      return {
        x: start.x + (end.x - start.x) * ratio,
        y: start.y + (end.y - start.y) * ratio,
      };
    }

    target -= length;
  }

  return points[points.length - 1];
}

export function RouteConstellation({
  className = "",
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "hero";
}) {
  const shellRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef(0);
  const compact = variant === "hero";
  const nodes = compact ? heroNodes : defaultNodes;
  const routes = compact ? heroRoutes : defaultRoutes;

  useEffect(() => {
    const canvas = canvasRef.current;
    const shell = shellRef.current;

    if (!canvas || !shell) {
      return;
    }

    const context = canvas.getContext("2d");
    if (!context) {
      return;
    }
    const monoFont =
      getComputedStyle(document.documentElement)
        .getPropertyValue("--font-jetbrains")
        .trim() || "monospace";

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let isVisible = true;
    let lastFrame = 0;
    const frameStep = 1000 / 24;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = (time: number) => {
      if (!isVisible) {
        frameRef.current = 0;
        return;
      }

      if (!prefersReducedMotion && time - lastFrame < frameStep) {
        frameRef.current = requestAnimationFrame(render);
        return;
      }
      lastFrame = time;

      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      context.clearRect(0, 0, width, height);

      const gridGapX = compact ? 118 : 98;
      const gridGapY = compact ? 92 : 76;

      for (let x = 24; x <= width; x += gridGapX) {
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.strokeStyle = compact
          ? "rgba(255,255,255,0.02)"
          : "rgba(255,255,255,0.042)";
        context.lineWidth = 1;
        context.stroke();
      }

      for (let y = 20; y <= height; y += gridGapY) {
        context.beginPath();
        context.moveTo(0, y);
        context.lineTo(width, y);
        context.strokeStyle = compact
          ? "rgba(255,255,255,0.016)"
          : "rgba(255,255,255,0.035)";
        context.lineWidth = 1;
        context.stroke();
      }

      for (let index = 0; index < (compact ? 8 : 18); index += 1) {
        const dotX = 24 + ((index * 67) % Math.max(48, width - 48));
        const dotY = 20 + ((index * 47) % Math.max(48, height - 40));
        context.beginPath();
        context.arc(dotX, dotY, compact ? 1 : 1.2, 0, Math.PI * 2);
        context.fillStyle = "rgba(255,255,255,0.1)";
        context.fill();
      }

      const traces = routes.map((route) =>
        buildRoute(
          route.nodes.map((nodeIndex) => mapPoint(nodes[nodeIndex], width, height)),
        ),
      );

      routes.forEach((route, routeIndex) => {
        const trace = traces[routeIndex];

        context.beginPath();
        context.moveTo(trace[0].x, trace[0].y);
        trace.slice(1).forEach((point) => context.lineTo(point.x, point.y));
        context.lineWidth = route.tone === "primary" ? 2 : 1.15;
        context.strokeStyle =
          route.tone === "primary"
            ? "rgba(255,255,255,0.78)"
            : route.tone === "secondary"
              ? "rgba(255,255,255,0.18)"
              : "rgba(194,255,217,0.24)";
        context.setLineDash(route.tone === "primary" ? [10, 8] : [4, 8]);
        context.lineDashOffset =
          route.tone === "primary" ? -(time * 0.03) : -(time * 0.018);
        context.stroke();
        context.setLineDash([]);
        context.lineDashOffset = 0;
      });

      nodes.forEach((node) => {
        const point = mapPoint(node, width, height);

        context.beginPath();
        context.strokeStyle = "rgba(255,255,255,0.22)";
        context.lineWidth = 1.2;
        context.arc(point.x, point.y, 7.4, 0, Math.PI * 2);
        context.stroke();

        context.beginPath();
        context.fillStyle =
          node.tone === "fast"
            ? "#c2ffd9"
            : node.tone === "standard"
              ? "#f2d18b"
              : "rgba(255,255,255,0.7)";
        context.arc(point.x, point.y, 4.2, 0, Math.PI * 2);
        context.fill();
      });

      if (!prefersReducedMotion) {
        const mainTrace = traces[0];
        const fallbackTrace = traces[1];

        [0, 1, 2, 3].forEach((trail) => {
          const progress = ((time * 0.00022) - trail * 0.038 + 1) % 1;
          const point = tracePointAt(mainTrace, progress);
          const alpha = 0.82 - trail * 0.16;
          const radius = 5 - trail * 0.8;
          const color = trail === 0 ? "#c2ffd9" : "rgba(194,255,217,0.45)";

          context.beginPath();
          context.fillStyle = color;
          context.shadowColor = color;
          context.shadowBlur = trail === 0 ? 24 : 12;
          context.globalAlpha = alpha;
          context.arc(point.x, point.y, radius, 0, Math.PI * 2);
          context.fill();
          context.globalAlpha = 1;
          context.shadowBlur = 0;
        });

        if (fallbackTrace) {
          const fallbackPoint = tracePointAt(
            fallbackTrace,
            (time * 0.00013 + 0.38) % 1,
          );
          context.beginPath();
          context.fillStyle = "#f2d18b";
          context.shadowColor = "#f2d18b";
          context.shadowBlur = 16;
          context.arc(fallbackPoint.x, fallbackPoint.y, 3.4, 0, Math.PI * 2);
          context.fill();
          context.shadowBlur = 0;
        }

        if (compact) {
          const labelPoint = tracePointAt(mainTrace, (time * 0.00022 + 0.08) % 1);
          context.fillStyle = "rgba(194,255,217,0.78)";
          context.font = `10px ${monoFont}`;
          context.fillText("REQ", labelPoint.x + 18, labelPoint.y - 10);
        }
      }

      frameRef.current = prefersReducedMotion ? 0 : requestAnimationFrame(render);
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
    observer.observe(shell);
    window.addEventListener("resize", resize);
    render(0);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameRef.current);
    };
  }, [compact, nodes, routes]);

  return (
    <div
      ref={shellRef}
      className={`relative w-full overflow-hidden border border-(--void-border) ${
        compact
          ? "bg-[rgba(8,8,10,0.46)] backdrop-blur-[2px]"
          : "bg-[#08080a] p-4 sm:p-5"
      } ${className}`}
    >
      <div
        className={`flex flex-wrap items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-muted)] ${
          compact ? "px-4 py-3" : "border-b border-(--void-border) pb-3"
        }`}
      >
        <div className="flex items-center gap-3">
          <span className="signal-pulse h-2 w-2 bg-[var(--signal-fast)]" />
          {compact ? "Ranked live path" : "Corridor thread map"}
        </div>
        <div className="flex items-center gap-4">
          <span>{compact ? "packet live" : "packet pulse live"}</span>
          <span className="text-[var(--signal-fast)]">USD → NGN</span>
        </div>
      </div>

      <div
        className={`relative overflow-hidden ${
          compact
            ? "aspect-[1.03] min-h-[280px] border-t border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(4,4,4,0.86))] sm:min-h-[320px]"
            : "mt-3 aspect-[5/6] min-h-[280px] border border-(--void-border) bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(4,4,4,0.94))] sm:aspect-[5/4] sm:min-h-[340px]"
        }`}
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        />

        {!compact ? (
          <div className="pointer-events-none absolute inset-0 hidden xl:block">
            {nodes.map((node) => (
              <div
                key={node.label}
                className="absolute rounded-full border border-white/10 bg-black/88 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white/72"
                style={{
                  left: `${node.x * 100}%`,
                  top: `${node.y * 100}%`,
                  transform: `translate(-50%, -50%) translate(${node.dx ?? 0}px, ${node.dy ?? 0}px)`,
                }}
              >
                <span className="inline-flex items-center gap-2">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{
                      backgroundColor:
                        node.tone === "fast"
                          ? "var(--signal-fast)"
                          : node.tone === "standard"
                            ? "var(--signal-standard)"
                            : "rgba(255,255,255,0.65)",
                    }}
                  />
                  {node.label}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <div className="absolute left-3 top-3 max-w-[calc(100%-7.5rem)] border border-white/10 bg-black/82 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/56 sm:left-4 sm:top-4 sm:max-w-none">
          {compact
            ? "request > rank > settle"
            : "Request packet threading through ranked rails"}
        </div>

        {compact ? (
          <div className="absolute right-3 top-3 w-[8.2rem] border border-white/10 bg-[rgba(5,5,5,0.8)] px-3 py-3 sm:right-4 sm:top-4">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/42">
              winner
            </div>
            <div className="mt-2 text-[12px] uppercase tracking-[0.14em] text-white/86">
              circle_usdc
            </div>
            <div className="mt-1 text-[12px] uppercase tracking-[0.14em] text-white/68">
              bank_ngn
            </div>
            <div className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--signal-fast)]">
              2.4s / 0.15%
            </div>
          </div>
        ) : (
          <div className="absolute right-3 top-12 w-[8.75rem] border border-(--void-border) bg-[rgba(5,5,5,0.92)] px-3 py-3 text-right sm:right-4 sm:top-4 sm:w-auto">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
              best path
            </div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.14em] text-[var(--void-heading)] sm:text-[12px]">
              Circle USDC / Bank NGN
            </div>
            <div className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--signal-fast)]">
              2.4s / 0.15% / live
            </div>
          </div>
        )}

        <div
          className={`absolute bottom-3 left-3 gap-2 sm:bottom-4 sm:left-4 ${
            compact ? "grid grid-cols-2" : "hidden sm:grid sm:grid-cols-3"
          }`}
        >
          {(
            compact
              ? [
                  { label: "Primary", value: "rank 01", tone: "var(--signal-fast)" },
                  { label: "Fallback", value: "bank / mobile", tone: "var(--signal-standard)" },
                ]
              : [
                  { label: "Primary", value: "rank 01", tone: "var(--signal-fast)" },
                  { label: "Fallback", value: "bank / mobile", tone: "var(--signal-standard)" },
                  { label: "Economy", value: "otc hold", tone: "rgba(255,255,255,0.7)" },
                ]
          ).map((item) => (
            <div
              key={item.label}
              className="border border-white/10 bg-black/86 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/54"
            >
              <span className="inline-flex items-center gap-2">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: item.tone }}
                />
                {item.label}
              </span>
              <div className="mt-2 text-white/74">{item.value}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:hidden">
        {[
          "REQUEST / SCORE / USDC",
          "BANK / NGN / SETTLED",
          "OTC / MOBILE fallbacks",
        ].map((item) => (
          <div
            key={item}
            className="border border-white/10 bg-black/54 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/56"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

