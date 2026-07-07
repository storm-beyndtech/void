import { ApiTabGraphic } from "@/components/motion-graphics";
import { builderResponseFields, builderStudioNotes } from "@/lib/platform/dashboard-content";

export function BuilderProofPanel() {
  return (
    <div className="grid gap-4">
      <section className="platform-inverse-panel rounded-[0.9rem] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="platform-kicker">Proof shape</p>
            <h2 className="mt-3 text-[clamp(1.45rem,2.8vw,2.2rem)] leading-[0.98] tracking-[-0.05em] platform-heading">
              Response stays legible.
            </h2>
          </div>
          <div className="h-14 w-14 rounded-[0.85rem] border border-black/10 bg-black/5 p-2 text-[var(--platform-sky)]">
            <ApiTabGraphic kind="Response" />
          </div>
        </div>

        <div className="mt-5 divide-y divide-black/10">
          {builderResponseFields.map((field) => (
            <article
              key={field.field}
              className="grid gap-2 py-3 first:pt-0 last:pb-0 sm:grid-cols-[132px_minmax(0,1fr)]"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-heading">
                  {field.field}
                </p>
                <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.16em] platform-subtle">
                  {field.type}
                </span>
              </div>
              <p className="text-sm leading-6 platform-copy">{field.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="platform-solid-panel ascii-panel p-5 sm:p-6">
        <p className="platform-kicker">Studio stance</p>
        <div className="mt-4 grid gap-3">
          {builderStudioNotes.map((note) => (
            <div
              key={note}
              className="rounded-[0.8rem] border border-white/10 bg-black/16 px-4 py-4 text-sm leading-6 text-white/80"
            >
              {note}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
