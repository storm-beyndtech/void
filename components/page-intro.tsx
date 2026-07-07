import { DecryptedText } from "@/components/decrypted-text";
import { DitherField } from "@/components/dither-field";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  description: string;
  panelEyebrow: string;
  panelTitle: string;
  panelBody: string;
  signals: Array<{ label: string; value: string }>;
};

export function PageIntro({
  eyebrow,
  title,
  description,
  panelEyebrow,
  panelTitle,
  panelBody,
  signals,
}: PageIntroProps) {
  return (
    <section className="relative overflow-hidden border-b border-(--void-border) pb-18 pt-30 lg:pb-22">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:px-10">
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
          <h1 className="mt-6 max-w-[12ch] font-display text-[clamp(2.45rem,6vw,4.9rem)] leading-[0.94] tracking-[-0.06em] text-[var(--void-heading)]">
            {title}
          </h1>
          <p className="mt-5 max-w-2xl text-[0.98rem] leading-8 text-[var(--void-text)]">
            {description}
          </p>
        </div>

        <div className="relative overflow-hidden border border-(--void-border) bg-[var(--void-surface)]/68 p-6 lg:p-8">
          <div className="pointer-events-none absolute inset-0 opacity-42">
            <DitherField compact labels={["ROUTE", "SURFACE", "VOEID", "LIVE", "RANK"]} />
          </div>
          <div className="relative">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
              {panelEyebrow}
            </p>
            <h2 className="mt-4 max-w-[13ch] font-display text-[clamp(1.6rem,3.4vw,2.7rem)] leading-[1] tracking-[-0.045em] text-[var(--void-heading)]">
              {panelTitle}
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--void-text)]">
              {panelBody}
            </p>

            <div className="mt-7 grid gap-px border border-(--void-border) bg-[var(--void-border)] sm:grid-cols-3">
              {signals.map((signal) => (
                <div key={signal.label} className="bg-black/84 px-4 py-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--void-muted)]">
                    {signal.label}
                  </p>
                  <p className="mt-3 text-sm uppercase tracking-[0.14em] text-[var(--void-heading)]">
                    {signal.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

