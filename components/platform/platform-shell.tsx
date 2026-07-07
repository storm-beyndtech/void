"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PlatformAccountMenu } from "@/components/platform/platform-account-menu";
import { DitherWave } from "@/components/dither-wave";

const workspaceLinks = [
  { href: "/platform/operator", label: "Operator" },
  { href: "/platform/builder", label: "Builder" },
];

export function PlatformShell({
  children,
  userEmail,
  workspaceName,
  workspaceRole,
}: {
  children: React.ReactNode;
  userEmail?: string | null;
  workspaceName?: string | null;
  workspaceRole?: string | null;
}) {
  const pathname = usePathname();
  const isSetupFlow = pathname.startsWith("/setup");
  const hasWorkspace = Boolean(workspaceName);
  const tone = "dark";
  const currentLabel =
    workspaceLinks.find((link) => pathname === link.href)?.label ??
    (isSetupFlow ? "Workspace setup" : "Route workspace");

  return (
    <div
      data-platform-tone={tone}
      className="platform-shell"
      style={{ colorScheme: tone }}
    >
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.28]">
        <DitherWave
          disableAnimation={false}
          enableMouseInteraction={false}
          waveSpeed={0.045}
          waveFrequency={3.8}
          waveAmplitude={0.3}
          waveColor={[0.24, 0.26, 0.36]}
          colorNum={5}
          pixelSize={2.8}
        />
      </div>

      <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
        <div className="mx-auto max-w-[1640px]">
          <div className="platform-panel-strong platform-header-shell rounded-[0.45rem] px-3 py-2 sm:px-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                <Link href="/" className="flex items-center gap-2">
                  <span className="font-display text-[0.95rem] font-semibold tracking-[0.24em] platform-heading">
                    VŒID
                  </span>
                  <span className="font-mono text-[10px] platform-subtle">TM</span>
                </Link>
                <span className="platform-status-pill hidden sm:inline-flex">
                  {hasWorkspace && !isSetupFlow ? `${currentLabel} live` : currentLabel}
                </span>
              </div>

              {!isSetupFlow ? (
                <nav className="hidden items-center gap-2 lg:flex">
                  {workspaceLinks.map((link) => {
                    const active = pathname === link.href;

                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="platform-link-pill"
                        data-active={active}
                      >
                        {link.label}
                      </Link>
                    );
                  })}
                </nav>
              ) : (
                <div className="hidden lg:flex">
                  <span className="platform-link-pill" data-variant="secondary">
                    {isSetupFlow ? "Workspace setup" : "Route workspace"}
                  </span>
                </div>
              )}

              <PlatformAccountMenu
                key={pathname}
                userEmail={userEmail}
                workspaceName={workspaceName}
                workspaceRole={workspaceRole}
                pathname={pathname}
                links={workspaceLinks}
                isSetupFlow={isSetupFlow}
              />
            </div>

            {!isSetupFlow ? (
              <nav className="platform-tab-row mt-2 flex gap-2 overflow-x-auto pb-1 lg:hidden">
                {workspaceLinks.map((link) => {
                  const active = pathname === link.href;

                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="platform-link-pill"
                      data-active={active}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
            ) : null}
          </div>
        </div>
      </header>

      <main className="relative z-10 pt-24 sm:pt-22 lg:pt-20">{children}</main>
    </div>
  );
}
