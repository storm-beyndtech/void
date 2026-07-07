"use client";

import { SourcePill } from "@/components/platform/source-pill";
import { usePlatformSnapshot } from "@/components/platform/use-platform-snapshot";

type Variant = "compact" | "operator" | "builder";

function formatUpdatedAt(value: string) {
	return new Date(value).toLocaleTimeString("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: true,
	});
}

export function LiveMarketBoard({ variant = "operator" }: { variant?: Variant }) {
	const { snapshot, status } = usePlatformSnapshot();
	const compact = variant === "compact";

	return (
		<section className="platform-panel h-full overflow-hidden p-5 sm:p-6">
			<div className="flex items-start justify-between gap-3 mb-5">
				<div>
					<p className="platform-kicker">Market data</p>
					<h2 className="type-h2 mt-1">Live rates.</h2>
				</div>
				<div className="flex items-center gap-2 shrink-0">
					<span className="platform-source-pill" data-source={status === "error" ? "mock" : "live"}>
						{status === "loading" ? "loading" : status === "error" ? "offline" : "live"}
					</span>
					<span className="font-mono text-[10px] platform-subtle">{formatUpdatedAt(snapshot.updatedAt)}</span>
				</div>
			</div>

			{/* Primary rate cards */}
			<div className={`grid gap-2 ${compact ? "grid-cols-1" : "sm:grid-cols-2"}`}>
				{snapshot.markets.map((market) => (
					<article key={market.label} className="platform-band p-4">
						<div className="flex items-start justify-between gap-2 mb-3">
							<p className="platform-kicker">{market.label}</p>
							<div className="flex items-center gap-1.5 shrink-0">
								<SourcePill source={market.source} />
								<span className="font-mono text-[9px] uppercase platform-subtle">{market.provider}</span>
							</div>
						</div>

						{/* Big rate value */}
						<p className="metric-value text-[clamp(1.2rem,2.2vw,1.75rem)]">
							{market.value}
						</p>

						<div className="mt-3 flex items-center justify-between gap-2">
							<p className="type-small platform-copy leading-5">{market.detail}</p>
							<span
								className="platform-chip shrink-0"
								data-tone={
									market.tone === "fast" ? "signal" : market.tone === "standard" ? "warm" : undefined
								}
							>
								{market.tone === "fast" ? "fast" : market.tone === "standard" ? "steady" : "reserve"}
							</span>
						</div>
					</article>
				))}
			</div>

			{/* System pulses */}
			<div className={`mt-3 grid gap-2 ${compact ? "grid-cols-1" : "sm:grid-cols-3"}`}>
				{snapshot.pulses.map((pulse) => (
					<article key={pulse.label} className="platform-tile px-3 py-3">
						<div className="flex items-start justify-between gap-2">
							<p className="platform-kicker">{pulse.label}</p>
							<SourcePill source={pulse.source} />
						</div>
						<p className="metric-value mt-2 text-[1.1rem]">
							{pulse.value}
						</p>
						<p className="type-small platform-subtle mt-1 leading-5">{pulse.detail}</p>
					</article>
				))}
			</div>
		</section>
	);
}
