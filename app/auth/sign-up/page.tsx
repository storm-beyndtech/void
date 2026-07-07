import type { Metadata } from "next";
import { AuthShell } from "@/components/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";
import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a VŒID workspace for ranked routing and corridor operations.",
};

export default async function SignUpPage({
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
          eyebrow="Auth / create account"
          title="Open a VŒID workspace."
          description="Open the workspace, define the team, and move straight into the route surface."
          panelTitle="Workspace setup"
          panelNotes={[
            "Create one workspace per operating entity.",
            "Keep finance, operations, and builders together.",
            "Use docs and platform side by side.",
          ]}
          alternateHref="/auth/sign-in"
          alternateLabel="Already have a workspace?"
          alternateAction="Sign in"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--void-muted)]">
            Create account
          </p>
          <h2 className="mt-4 max-w-[12ch] font-display text-[clamp(1.7rem,3.5vw,2.8rem)] leading-[1] tracking-[-0.045em] text-[var(--void-heading)]">
            Start with the core team.
          </h2>
          <SignUpForm next={params.next} message={params.message} />
        </AuthShell>
      </main>
      <SiteFooter />
    </>
  );
}
