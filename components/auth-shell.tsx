import Link from "next/link";
import { DecryptedText } from "@/components/decrypted-text";
import { DitherField } from "@/components/dither-field";

type AuthShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  panelTitle: string;
  panelNotes: string[];
  alternateHref: string;
  alternateLabel: string;
  alternateAction: string;
  children: React.ReactNode;
};

export function AuthShell({
  eyebrow,
  title,
  description,
  panelTitle,
  panelNotes,
  alternateHref,
  alternateLabel,
  alternateAction,
  children,
}: AuthShellProps) {
  return (
    <section className="relative overflow-hidden border-b border-(--void-border) pb-20 pt-30">
      <div className="pointer-events-none absolute inset-0 opacity-16">
        <DitherField labels={["AUTH", "ROUTE", "ACCESS", "SESSION", "LIVE"]} />
      </div>
      <div className="relative mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:px-10">
        <div className="flex flex-col justify-between">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--void-muted)]">
              <DecryptedText
                text={eyebrow}
                animateOn="view"
                sequential
                speed={24}
                className="text-[var(--void-muted)]"
                encryptedClassName="text-white/20"
              />
            </p>
            <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(2.35rem,6vw,4.7rem)] leading-[0.95] tracking-[-0.06em] text-[var(--void-heading)]">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-[0.98rem] leading-8 text-[var(--void-text)]">
              {description}
            </p>
          </div>

          <div className="mt-12 border border-(--void-border) bg-black/70 p-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
              {panelTitle}
            </p>
            <div className="mt-5 grid gap-3">
              {panelNotes.map((note) => (
                <div
                  key={note}
                  className="border border-(--void-border) bg-[var(--void-surface)]/70 px-4 py-3.5 text-sm leading-6 text-[var(--void-text)]"
                >
                  {note}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden border border-(--void-border) bg-[var(--void-surface)]/88 p-6 sm:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-30">
            <DitherField compact labels={["SIGNAL", "SESSION", "ROUTE", "TOKEN"]} />
          </div>
          <div className="relative">
            {children}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-(--void-border) pt-5">
              <p className="text-sm text-[var(--void-text)]">
                {alternateLabel}
              </p>
              <Link
                href={alternateHref}
                className="inline-flex items-center rounded-full border border-white/10 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:bg-white/[0.04]"
              >
                {alternateAction}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

