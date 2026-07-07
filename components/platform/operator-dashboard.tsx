import Link from "next/link";
import { MiniSparkline } from "@/components/mini-sparkline";
import { RouteConstellation } from "@/components/route-constellation";
import { OperatorCorridorTable } from "@/components/platform/operator/operator-corridor-table";
import { LiveMarketBoard } from "@/components/platform/live-market-board";
import { operatorMetrics, operatorRouteLadder, operatorQueue } from "@/lib/platform/dashboard-content";

const TONE_COLOR: Record<string, string> = {
	signal: "#00e5a0",
	warm: "#c0a830",
	danger: "#cc3030",
	muted: "#3a3a48",
};

export function OperatorDashboard() {
	return (
		<div className="mx-auto max-w-[1640px] px-4 pb-12 sm:px-6 lg:px-8 space-y-4">
			{/* ── Row 1: KPI tiles ──────────────────────────────────── */}
			<section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
				{operatorMetrics.map((m) => (
					<div key={m.label} className="platform-kpi-tile" data-tone={m.tone}>
						<p className="platform-kicker">{m.label}</p>

						<div className="mt-3 flex items-end justify-between gap-2">
							<div className="leading-none">
								{m.symbol && <span className="amount-symbol">{m.symbol}</span>}
								<span className="metric-value text-[clamp(1.7rem,3.2vw,2.4rem)]">
									{m.value}
								</span>
								{m.unit && <span className="ml-0.5 font-mono text-xs platform-muted">{m.unit}</span>}
							</div>

							{/* Mini sparkline */}
							<div className="h-10 w-20 shrink-0">
								<MiniSparkline data={m.trend} color={TONE_COLOR[m.tone] ?? "#00e5a0"} />
							</div>
						</div>

						<p className="mt-2 font-mono text-[11px] platform-subtle">{m.detail}</p>
					</div>
				))}
			</section>

			{/* ── Row 2: Route theater + Live rates ────────────────── */}
			<section className="grid gap-3 xl:grid-cols-[1.1fr_0.9fr]">
				{/* Route constellation */}
				<div className="platform-panel ascii-panel p-5 sm:p-6">
					<div className="flex items-center justify-between gap-3 mb-5">
						<p className="platform-kicker">Route theater</p>
						<Link href="/platform/builder" className="platform-btn platform-btn-secondary">
							Builder ↗
						</Link>
					</div>

					<div className="grid gap-3 lg:grid-cols-[1fr_200px]">
						<RouteConstellation />

						{/* Route ladder */}
						<div className="flex flex-col gap-2">
							{operatorRouteLadder.map((item, i) => (
								<div key={item.rail} className="platform-band p-3">
									<div className="flex items-center justify-between gap-2">
										<p className="platform-kicker">{item.posture}</p>
										<span
											className="status-dot shrink-0"
											style={{
												backgroundColor:
													item.tone === "fast"
														? "var(--platform-accent)"
														: item.tone === "standard"
															? "var(--platform-warm)"
															: "var(--platform-muted)",
											}}
										/>
									</div>
									<p className="mt-2 font-mono text-[11px] uppercase tracking-[0.08em] platform-heading break-all">
										{item.rail}
									</p>
									<div className="mt-3 grid grid-cols-2 gap-2">
										<div>
											<p className="platform-kicker" style={{ fontSize: "0.6rem" }}>
												latency
											</p>
											<p className="metric-value mt-1 text-[0.92rem]">{item.latency}</p>
										</div>
										<div>
											<p className="platform-kicker" style={{ fontSize: "0.6rem" }}>
												fee
											</p>
											<p className="metric-value mt-1 text-[0.92rem]">{item.fee}</p>
										</div>
									</div>
									{i === 0 && (
										<div className="mt-2 flex items-center gap-1.5">
											<span className="status-dot signal-pulse" />
											<span className="font-mono text-[0.6rem] uppercase tracking-[0.08em] text-[var(--platform-accent)]">
												live
											</span>
										</div>
									)}
								</div>
							))}
						</div>
					</div>
				</div>

				{/* Live market rates */}
				<LiveMarketBoard variant="operator" />
			</section>

			{/* ── Row 3: Intervention queue + Corridor table ───────── */}
			<section className="grid gap-3 xl:grid-cols-[0.38fr_0.62fr]">
				{/* Intervention queue */}
				<div className="platform-panel p-5 sm:p-6">
					<div className="flex items-center justify-between gap-3 mb-5">
						<p className="platform-kicker">Intervention queue</p>
						<span className="platform-chip" data-tone="warm">
							{operatorQueue.length} items
						</span>
					</div>

					<div className="divide-y" style={{ borderColor: "var(--platform-border)" }}>
						{operatorQueue.map((item) => (
							<article key={item.corridor} className="py-4 first:pt-0 last:pb-0">
								<div className="flex items-start justify-between gap-3 mb-2">
									<div>
										<p className="font-mono text-[11px] uppercase tracking-[0.08em] platform-heading">
											{item.corridor}
										</p>
										<p className="platform-kicker mt-0.5">{item.owner}</p>
									</div>
									<span className="platform-chip shrink-0" data-tone="warm">
										review
									</span>
								</div>
								<p className="type-small platform-copy">{item.issue}</p>
								<p className="type-small platform-subtle mt-1">{item.action}</p>
							</article>
						))}
					</div>
				</div>

				{/* Corridor table */}
				<div className="platform-panel overflow-hidden">
					<OperatorCorridorTable />
				</div>
			</section>
		</div>
	);
}
