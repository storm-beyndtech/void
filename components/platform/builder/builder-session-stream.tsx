import { builderSessionFlow } from "@/lib/platform/dashboard-content";

const toneStyles = {
  sky: {
    border: "rgba(103, 215, 255, 0.18)",
    background: "rgba(103, 215, 255, 0.08)",
    text: "var(--platform-sky)",
    align: "mr-auto",
  },
  signal: {
    border: "rgba(194, 255, 217, 0.18)",
    background: "rgba(194, 255, 217, 0.08)",
    text: "var(--platform-accent)",
    align: "ml-auto",
  },
  warm: {
    border: "rgba(242, 209, 139, 0.2)",
    background: "rgba(242, 209, 139, 0.08)",
    text: "var(--platform-warm)",
    align: "mr-auto",
  },
};

export function BuilderSessionStream() {
  return (
    <div className="mt-5 space-y-3">
      {builderSessionFlow.map((item) => {
        const style = toneStyles[item.tone];

        return (
          <article
            key={item.label}
            className={`max-w-[36rem] rounded-[0.85rem] border px-4 py-4 ${style.align}`}
            style={{
              borderColor: style.border,
              background: style.background,
            }}
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em]" style={{ color: style.text }}>
              {item.label}
            </p>
            <h3 className="mt-3 text-[1rem] leading-[1.05] tracking-[-0.03em] platform-heading sm:text-[1.18rem]">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-6 platform-copy">{item.body}</p>
          </article>
        );
      })}
    </div>
  );
}
