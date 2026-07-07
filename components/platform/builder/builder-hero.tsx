"use client";

import { MiniSparkline } from "@/components/mini-sparkline";
import { builderModules, builderArtifacts, builderRecentRequests } from "@/lib/platform/dashboard-content";

const sessionVol = [4, 6, 5, 8, 9, 7, 11, 13, 12, 14];
const successRate = [88, 91, 89, 93, 94, 92, 95, 97, 96, 97];

export function BuilderHero() {
	return (
		<section className="grid gap-3 lg:grid-cols-[1fr_340px]">
			{/* Left — headline + stats */}
			<div className="platform-panel p-5 sm:p-7">
				<p className="platform-kicker">Builder room</p>
				<h1 className="mt-3 max-w-[18ch] text-[clamp(1.4rem,2.8vw,2.2rem)] leading-[1] tracking-[-0.03em] platform-heading">
					Shape one route contract.
				</h1>

				{/* Quick-stats row */}
				<div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
					<div className="platform-kpi-tile" data-tone="signal">
						<p className="platform-kicker">Sessions today</p>
						<div className="mt-2 flex items-end justify-between gap-2">
							<span className="metric-value text-[1.65rem]">
								{builderRecentRequests.length}
							</span>
							<div className="h-8 w-16 shrink-0">
								<MiniSparkline data={sessionVol} color="#00e5a0" />
							</div>
						</div>
					</div>

					<div className="platform-kpi-tile" data-tone="signal">
						<p className="platform-kicker">Success rate</p>
						<div className="mt-2 flex items-end justify-between gap-2">
							<div className="leading-none">
								<span className="metric-value text-[1.65rem]">97</span>
								<span className="ml-0.5 font-mono text-xs platform-muted">%</span>
							</div>
							<div className="h-8 w-16 shrink-0">
								<MiniSparkline data={successRate} color="#00e5a0" />
							</div>
						</div>
					</div>

					<div className="platform-kpi-tile col-span-2 sm:col-span-1" data-tone="muted">
						<p className="platform-kicker">Surface</p>
						<div className="mt-2 flex flex-wrap gap-1.5">
							{builderModules.map((m) => (
								<span key={m.title} className="platform-chip">
									{m.title}
								</span>
							))}
						</div>
					</div>
				</div>

				{/* Artifact cards */}
				<div
					className="mt-4 grid gap-px overflow-hidden border border-(--platform-border)"
					style={{ borderRadius: "var(--radius-xs)" }}
				>
				{builderArtifacts.map((item) => (
						<div key={item.title} className="flex items-start gap-3 bg-(--platform-surface) px-4 py-3">
							<span className="platform-kicker mt-0.5 w-16 shrink-0">{item.kind}</span>
							<div>
								<p className="type-h3 platform-heading">{item.title}</p>
								<p className="type-small platform-subtle mt-0.5">{item.note}</p>
							</div>
						</div>
					))}
				</div>
			</div>

			{/* Right — session notes */}
			<div className="platform-panel p-5 sm:p-6">
				<p className="platform-kicker">Session mode</p>

				<div className="mt-5 space-y-2">
					{[
						{ label: "composer", note: "Type one route request and keep the contract explicit." },
						{ label: "proof", note: "See the winning rail plus fallback candidates immediately." },
						{ label: "handoff", note: "Ship the same response shape into the operator room." },
					].map(({ label, note }) => (
						<div key={label} className="platform-band px-4 py-3">
							<p className="platform-kicker">{label}</p>
							<p className="type-small platform-copy mt-1">{note}</p>
						</div>
					))}
				</div>

				<div className="mt-5 pt-5 border-t" style={{ borderColor: "var(--platform-border)" }}>
					<p className="platform-kicker mb-3">Builder stance</p>
					{[
						"One typed request surface.",
						"Ranked rails, not hidden selection.",
						"Proof readable for operators later.",
					].map((item) => (
						<div key={item} className="flex items-start gap-2 mb-2">
							<span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--platform-accent)" />
							<p className="type-small platform-copy">{item}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
