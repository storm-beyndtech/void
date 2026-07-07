import Link from "next/link";

const footerLinks = {
  Product: [
    { href: "/", label: "Home" },
    { href: "/#proof", label: "Capabilities" },
    { href: "/docs", label: "Documentation" },
    { href: "/platform", label: "Platform" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
    { href: "/#developers", label: "Developer API" },
  ],
  Access: [
    { href: "/auth/sign-in", label: "Sign in" },
    { href: "/auth/sign-up", label: "Create account" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
      <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
          <div>
            <p className="font-display text-[1.5rem] font-semibold tracking-[0.28em] text-white">
              VŒID
            </p>
            <p className="mt-6 max-w-md text-base leading-8 text-white/64">
              Ranked cross-border settlement for teams that need the winning
              path, the fallback posture, and the proof surface in one product.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 font-mono text-[12px] uppercase tracking-[0.14em] text-white/45">
              <span>14 active rails</span>
              <span>340ms decisioning</span>
              <span>99.96% availability</span>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/38">
                  {title}
                </p>
                <div className="mt-5 flex flex-col gap-4">
                  {links.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      className="text-sm text-white/64 transition-colors duration-200 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/38 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 VŒID. All rights reserved.</p>
          <p className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[var(--signal-fast)]" />
            Live route engine healthy
          </p>
        </div>
      </div>
    </footer>
  );
}
