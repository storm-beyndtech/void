"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { DecryptedText } from "@/components/decrypted-text";
import { DitherField } from "@/components/dither-field";

const sectionLinks = [
  { href: "/#proof", label: "Capabilities" },
  { href: "/#flow", label: "Flow" },
  { href: "/#infra", label: "Infra" },
  { href: "/#developers", label: "Developers" },
];

const productLinks = [
  { href: "/", label: "Home" },
  { href: "/docs", label: "Docs" },
  { href: "/platform", label: "Platform" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const accessLinks = [
  { href: "/auth/sign-up", label: "Get started" },
  { href: "/auth/sign-in", label: "Sign in" },
];

function MenuToggle({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 top-0 h-px w-5 bg-white transition-all duration-300 ${
          open ? "translate-y-[7px] rotate-45" : ""
        }`}
      />
      <span
        className={`absolute left-0 top-[7px] h-px bg-white transition-all duration-300 ${
          open ? "w-0 opacity-0" : "w-3.5 opacity-100"
        }`}
      />
      <span
        className={`absolute right-0 top-[14px] h-px w-4 bg-white transition-all duration-300 ${
          open ? "-translate-y-[7px] w-5 -rotate-45" : ""
        }`}
      />
    </span>
  );
}

export function Navigation() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isHome = pathname === "/";
  const compactChrome = !isHome || isScrolled || isMenuOpen;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        compactChrome ? "px-4 pt-4" : "px-0 pt-0"
      }`}
    >
      <nav
        className={`mx-auto transition-all duration-500 ${
          compactChrome
            ? "max-w-[540px] rounded-[1.55rem] border border-white/8 bg-black/78 backdrop-blur-md"
            : "max-w-[1400px] bg-transparent"
        }`}
      >
        <div
          className={`flex items-center justify-between px-5 transition-all duration-500 sm:px-6 lg:px-8 ${
            compactChrome ? "h-15" : "h-24"
          }`}
        >
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-[1.32rem] font-semibold tracking-[0.28em] text-white">
              VŒID
            </span>
            <span className="font-mono text-[10px] text-white/40">TM</span>
          </Link>

          {!compactChrome ? (
            <div className="hidden items-center gap-7 md:flex">
              {sectionLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/46 transition-colors duration-300 hover:text-white/82"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/docs"
                className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/46 transition-colors duration-300 hover:text-white/82"
              >
                Docs
              </Link>
            </div>
          ) : (
            <div className="hidden items-center gap-3 md:flex">
              <span className="signal-pulse h-2 w-2 rounded-full bg-[var(--signal-fast)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/48">
                route surface live
              </span>
            </div>
          )}

          <div className="flex items-center gap-3">
            {!compactChrome ? (
              <Link
                href="/auth/sign-up"
                className="void-btn void-btn-accent hidden md:inline-flex"
              >
                Get started
              </Link>
            ) : null}

            <button
              type="button"
              onClick={() => setIsMenuOpen((open) => !open)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white transition-colors duration-300 hover:border-white/24 hover:bg-white/[0.06]"
              aria-expanded={isMenuOpen}
              aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
            >
              <MenuToggle open={isMenuOpen} />
            </button>
          </div>
        </div>
      </nav>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`fixed inset-0 z-40 transition-all duration-500 ${
          isMenuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 bg-black/92"
          aria-label="Close navigation"
        />
        <div className="pointer-events-none absolute inset-0 opacity-42">
          <DitherField labels={["ROUTE", "MENU", "ACCESS", "DOCS", "CONTACT", "LIVE"]} />
        </div>

        <div className="relative mx-auto flex max-h-screen w-full max-w-[1440px] flex-col overflow-y-auto px-6 pb-10 pt-24 lg:px-10">
          <div className="sticky top-4 z-10 mb-8 flex items-center justify-between border border-white/10 bg-black/72 px-4 py-3 backdrop-blur-md sm:px-5">
            <div className="flex items-center gap-3">
              <span className="signal-pulse h-2 w-2 rounded-full bg-[var(--signal-fast)]" />
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/48">
                menu surface live
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMenuOpen(false)}
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-white transition-colors duration-300 hover:border-white/24 hover:bg-white/[0.06]"
              aria-label="Close navigation"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/62">
                Close
              </span>
              <MenuToggle open />
            </button>
          </div>

          <div className="grid flex-1 gap-8 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:items-end lg:gap-10">
            <div className="space-y-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/42">
                <DecryptedText
                  text="Navigation surface"
                  animateOn="view"
                  sequential
                  speed={20}
                  className="text-white/42"
                  encryptedClassName="text-white/18"
                />
              </p>
              <div className="grid gap-3">
                {productLinks.map((link) => {
                  const active = pathname === link.href;
                  return (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={`group inline-flex items-center justify-between border border-white/10 px-5 py-5 backdrop-blur-md transition-colors duration-200 ${
                        active
                          ? "bg-white/[0.08] text-white"
                          : "bg-black/40 text-white/88 hover:bg-white/[0.05]"
                      }`}
                    >
                      <span className="font-display text-[clamp(1.7rem,7vw,4.5rem)] leading-[0.95] tracking-[-0.05em]">
                        {link.label}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 transition-colors duration-200 group-hover:text-white/68">
                        open
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              <div className="border border-white/10 bg-black/54 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/38">
                  Jump within home
                </p>
                <div className="mt-5 grid gap-3">
                  {sectionLinks.map((link) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="border border-white/10 bg-white/[0.03] px-4 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-white/68 backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.06]"
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-black/54 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/38">
                  Access
                </p>
                <div className="mt-5 grid gap-3">
                  {accessLinks.map((link, index) => (
                    <Link
                      key={link.label}
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={index === 0 ? "void-btn void-btn-accent" : "void-btn void-btn-secondary"}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="border border-white/10 bg-[#f2efe8] p-5 text-black lg:col-span-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-black/42">
                  Live posture
                </p>
                <h2 className="mt-4 max-w-[24ch] font-display text-[2rem] leading-[0.95] tracking-[-0.05em] lg:max-w-[28ch]">
                  Builders and operators should land in different entry points.
                </h2>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-black/68">
                  Use the docs when the contract matters, use the platform when
                  corridor posture matters, and keep the rest of the navigation
                  narrow.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
