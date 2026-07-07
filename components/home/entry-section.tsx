import { BookText, LayoutPanelTop } from "lucide-react";
import Link from "next/link";
import { IconBadge } from "@/components/ui/icon-badge";

const entryPoints = [
  {
    href: "/docs",
    eyebrow: "Developer path",
    title: "Read the docs",
    body: "Start with the contract.",
    tone: "charcoal",
    icon: BookText,
  },
  {
    href: "/platform",
    eyebrow: "Operator path",
    title: "Open the platform",
    body: "Open the live room.",
    tone: "obsidian",
    icon: LayoutPanelTop,
  },
];

export function EntrySection() {
  return (
    <section className="section-shell py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <div className="mb-14 grid gap-8 lg:grid-cols-[0.68fr_0.32fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 font-mono text-sm text-white/45">
              <span className="h-px w-10 bg-white/18" />
              Next move
            </span>
            <h2 className="mt-6 font-display text-[clamp(2.1rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.055em] text-white">
              Two paths. One system.
            </h2>
          </div>
          <p className="max-w-sm text-[0.98rem] leading-7 text-white/58">
            One path for shipping. One path for running live.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {entryPoints.map((entry) => (
            <Link
              key={entry.title}
              href={entry.href}
              className={`group border p-6 transition-colors duration-200 sm:p-8 ${
                entry.tone === "charcoal"
                  ? "border-white/10 bg-white/[0.02] text-white hover:bg-white/[0.04]"
                  : "border-white/10 bg-[#080809] text-white hover:bg-[#0d0d10]"
              }`}
            >
              <p
                className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                  entry.tone === "charcoal" ? "text-white/42" : "text-white/36"
                }`}
              >
                {entry.eyebrow}
              </p>
              <div className="mt-5 flex items-center gap-4">
                <IconBadge
                  icon={entry.icon}
                  tone={entry.tone === "charcoal" ? "subtle" : "dark"}
                />
                <h3 className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-[1] tracking-[-0.045em]">
                  {entry.title}
                </h3>
              </div>
              <p
                className={`mt-5 max-w-xl text-[0.98rem] leading-7 ${
                  entry.tone === "charcoal" ? "text-white/62" : "text-white/58"
                }`}
              >
                {entry.body}
              </p>
              <p
                className={`mt-8 font-mono text-[12px] uppercase tracking-[0.14em] transition-colors duration-200 ${
                  entry.tone === "charcoal"
                    ? "text-white/48 group-hover:text-white/76"
                    : "text-white/42 group-hover:text-white/76"
                }`}
              >
                Continue
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
