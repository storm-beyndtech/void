import Link from "next/link";
import { DecryptedText } from "@/components/decrypted-text";
import { DitherWave } from "@/components/dither-wave";

const heroMetrics = [
	{ value: "2.4", unit: "s", label: "best-path settlement" },
	{ value: "340", unit: "ms", label: "decision latency" },
	{ value: "6", unit: "", label: "fallback rails" },
];

const heroTicker = [
	"USD → NGN / circle_usdc_bank_ngn / live",
	"EUR → KES / otc_mobile / monitor",
	"GBP → ZAR / stablecoin_bank / live",
	"USDC → XOF / treasury_queue / fallback ready",
];

export function HeroSection() {
	return (
		<section
			className="section-shell relative overflow-hidden border-b bg-background"
			style={{ borderColor: "var(--void-border)" }}
		>
			<div className="absolute inset-0 opacity-100">
				<DitherWave
					waveSpeed={0.055}
					waveFrequency={3.95}
					waveAmplitude={0.34}
					waveColor={[0.26, 0.28, 0.38]}
					colorNum={5}
					pixelSize={2.65}
				/>
			</div>
			{/* Left fade */}
			<div className="absolute inset-y-0 left-0 w-[55%] bg-linear-to-r from-background via-background/90 to-transparent" />
			{/* Bottom fade */}
			<div className="absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-background to-transparent" />

			<div className="relative z-10 mx-auto flex min-h-screen w-full max-w-350 flex-col justify-center px-6 pb-40 pt-28 lg:px-12 lg:pb-40 lg:pt-36">
				{/* Eyebrow */}
				<span
					className="inline-flex items-center gap-3 font-mono text-[0.6875rem] uppercase tracking-widest"
					style={{ color: "var(--void-muted)" }}
				>
					<span className="h-px w-8" style={{ background: "var(--void-border)" }} />
					<DecryptedText
						text="Cross-border settlement orchestration"
						animateOn="view"
						sequential
						speed={22}
						encryptedClassName="opacity-30"
					/>
				</span>

				<h1 className="mt-7 leading-none" style={{ maxWidth: "22ch" }}>
					<span
						className="flex items-baseline"
						style={{
							fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
							fontSize: "clamp(2rem, 4.8vw, 4rem)",
							fontWeight: 800,
							letterSpacing: "-0.02em",
							lineHeight: 0.96,
							color: "var(--void-heading)",
							gap: "0.28em",
							whiteSpace: "nowrap",
						}}
					>
						<span>1</span>
						<span>Route.</span>
					</span>
					<span
						className="flex items-baseline"
						style={{
							fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
							fontSize: "clamp(2rem, 4.8vw, 4rem)",
							fontWeight: 800,
							letterSpacing: "-0.02em",
							lineHeight: 0.96,
							color: "var(--void-heading)",
							gap: "0.18em",
							whiteSpace: "nowrap",
						}}
					>
						<span>Multi</span>
						<span>Rails.</span>
					</span>
				</h1>

				{/* Sub-row: CTA + description card */}
				<div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,0.62fr)_minmax(260px,0.38fr)] lg:items-start">
					<div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
						<Link
							href="/auth/sign-up"
							className="void-btn void-btn-accent"
							style={{ fontSize: "0.75rem", padding: "0.6rem 1.25rem" }}
						>
							<span
								className="inline-flex h-5 w-5 items-center justify-center rounded-sm text-[10px]"
								style={{ background: "rgba(2,26,17,0.3)" }}
							>
								↗
							</span>
							Get started
						</Link>
						<Link
							href="/docs"
							className="void-btn void-btn-secondary"
							style={{ fontSize: "0.75rem", padding: "0.6rem 1.25rem" }}
						>
							Open docs
						</Link>
						<Link href="/#proof" className="void-btn void-btn-ghost" style={{ fontSize: "0.75rem" }}>
							Inspect proof
						</Link>
					</div>

					{/* Settlement note card */}
					<div
						className="max-w-[48ch] border p-4 backdrop-blur-sm"
						style={{
							borderColor: "var(--void-border)",
							background: "rgba(23,23,31,0.72)",
							borderRadius: "var(--radius-xs)",
						}}
					>
						<p className="type-caption" style={{ color: "var(--void-muted)" }}>
							Settlement note
						</p>
						<p className="mt-2 text-[0.9rem] leading-[1.7]" style={{ color: "var(--void-text)" }}>
							VŒID ranks stablecoin, OTC, treasury, and local payout rails in one request. The decision stays
							visible through settlement.
						</p>
						<div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
							{["ranked rails", "fallbacks attached", "operator legible"].map((t) => (
								<span key={t} className="type-caption">
									{t}
								</span>
							))}
						</div>
					</div>
				</div>

				{/* KPI tiles */}
				<div className="mt-9 flex flex-wrap gap-2">
					{heroMetrics.map((m) => (
						<div
							key={m.label}
							className="min-w-36 border p-3 backdrop-blur-sm"
							style={{
								borderColor: "var(--void-border)",
								background: "rgba(23,23,31,0.6)",
								borderRadius: "var(--radius-xs)",
							}}
						>
							<div className="flex items-baseline gap-0.5 leading-none">
								<span
									style={{
										fontFamily: "var(--font-doto), monospace",
										fontVariationSettings: '"ROND" 0',
										fontSize: "clamp(1.7rem,3.2vw,2.5rem)",
										letterSpacing: "0.04em",
										color: "var(--void-heading)",
									}}
								>
									{m.value}
								</span>
								{m.unit && (
									<span className="ml-0.5 font-mono" style={{ color: "var(--void-muted)" }}>
										{m.unit}
									</span>
								)}
							</div>
							<p className="mt-1.5 type-caption">{m.label}</p>
						</div>
					))}
				</div>
			</div>

			{/* Live ticker */}
			<div className="absolute inset-x-0 bottom-0 z-20 max-sm:hidden">
				<div
					className="mx-auto flex w-full max-w-350 flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t px-6 pb-8 pt-5 font-mono text-[0.625rem] uppercase tracking-widest lg:px-12"
					style={{ borderColor: "var(--void-border)", color: "var(--void-muted)" }}
				>
					{heroTicker.map((item) => (
						<span key={item} className="inline-flex items-center gap-2">
							<span
								className="signal-pulse h-1.5 w-1.5 shrink-0 rounded-full"
								style={{ background: "var(--signal-fast)" }}
							/>
							{item}
						</span>
					))}
				</div>
			</div>
		</section>
	);
}
