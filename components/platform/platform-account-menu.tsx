"use client";

import Link from "next/link";
import { FileText, LogOut, Menu, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type WorkspaceLink = {
  href: string;
  label: string;
};

function getInitials(workspaceName?: string | null, userEmail?: string | null) {
  const source = workspaceName?.trim() || userEmail?.trim() || "V";
  const clean = source.replace(/[^a-zA-Z0-9 ]/g, " ").trim();
  const parts = clean.split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }

  return clean.slice(0, 2).toUpperCase();
}

export function PlatformAccountMenu({
  userEmail,
  workspaceName,
  workspaceRole,
  pathname,
  links,
  isSetupFlow,
}: {
  userEmail?: string | null;
  workspaceName?: string | null;
  workspaceRole?: string | null;
  pathname: string;
  links: WorkspaceLink[];
  isSetupFlow: boolean;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [open]);

  const initials = useMemo(
    () => getInitials(workspaceName, userEmail),
    [userEmail, workspaceName],
  );

  const currentLabel =
    links.find((link) => pathname === link.href)?.label ??
    (isSetupFlow ? "Workspace setup" : "Route workspace");

  return (
    <div className="relative z-50">
      <button
        type="button"
        className="platform-account-trigger"
        data-open={open}
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close workspace menu" : "Open workspace menu"}
      >
        <span className="platform-avatar">{initials}</span>
        <span className="hidden min-w-0 text-left sm:flex sm:flex-col">
          <span className="truncate font-mono text-[10px] uppercase tracking-[0.18em] platform-heading">
            {currentLabel}
          </span>
          <span className="truncate text-[11px] platform-subtle">
            {workspaceName || userEmail || "Workspace"}
          </span>
        </span>
        {open ? <X size={16} /> : <Menu size={16} />}
      </button>

      {open ? (
        <button
          type="button"
          className="platform-menu-backdrop"
          aria-label="Close workspace menu"
          onClick={() => setOpen(false)}
        />
      ) : null}

      <div className="platform-menu-panel" data-open={open}>
        <div className="platform-menu-card">
          <div className="flex items-start gap-4">
            <span className="platform-avatar h-12 w-12 text-[0.7rem]">{initials}</span>
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
                workspace identity
              </p>
              <p className="mt-2 truncate text-[1.05rem] leading-none tracking-[-0.03em] platform-heading">
                {workspaceName || "Route workspace"}
              </p>
              <p className="mt-2 truncate text-sm platform-copy">{userEmail || "Signed out"}</p>
              {workspaceRole ? (
                <p className="mt-3 inline-flex rounded-full border border-(--platform-border) px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] platform-subtle">
                  {workspaceRole}
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <div className="platform-menu-group lg:hidden">
          <p className="platform-kicker">workspace routes</p>
          <div className="mt-3 grid gap-2">
            {(!isSetupFlow ? links : [{ href: pathname, label: currentLabel }]).map((link) => {
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="platform-menu-link"
                  data-active={active}
                >
                  <span className="flex items-center gap-3">
                    {link.label}
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                    {active ? "live" : "open"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="platform-menu-group">
          <p className="platform-kicker">workspace actions</p>
          <div className="mt-3 grid gap-2">
            <Link href="/docs" className="platform-menu-link" data-variant="accent">
              <span className="flex items-center gap-3">
                <FileText size={14} />
                Docs
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                open
              </span>
            </Link>

            {userEmail ? (
              <form action="/auth/sign-out" method="post">
                <button type="submit" className="platform-menu-link w-full text-left">
                  <span className="flex items-center gap-3">
                    <LogOut size={14} />
                    Sign out
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em]">
                    exit
                  </span>
                </button>
              </form>
            ) : (
              <Link
                href="/auth/sign-in"
                className="platform-link-pill w-full"
                data-variant="primary"
              >
                Sign in
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
