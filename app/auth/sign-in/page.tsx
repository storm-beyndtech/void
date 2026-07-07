import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to the VŒID routing workspace.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{
    next?: string;
    message?: string;
  }>;
}) {
  const params = await searchParams;

  return (
    <>
      <Navigation />
      <main className="flex-1 overflow-hidden">
        <AuthShell
          eyebrow="Auth / sign in"
          title="Enter the route workspace."
          description="Sign in should feel like the same system, not an outsourced auth flow."
          panelTitle="Before you enter"
          panelNotes={[
            "Use one account across docs and platform.",
            "Workspace access stays tied to route history.",
            "Builders and operators share one workspace.",
          ]}
          alternateHref="/auth/sign-up"
          alternateLabel="Need an account instead?"
          alternateAction="Create account"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
            Sign in
          </p>
          <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1] tracking-[-0.045em] text-[var(--void-heading)]">
            Continue into VŒID.
          </h2>
          <SignInForm next={params.next} message={params.message} />
        </AuthShell>
      </main>
      <SiteFooter />
    </>
  );
}
