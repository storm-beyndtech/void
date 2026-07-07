import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { PlatformShell } from "@/components/platform/platform-shell";
import { getWorkspaceContext } from "@/lib/workspace/server";

export default async function PlatformLayout({
  children,
}: {
  children: ReactNode;
}) {
  const workspaceContext = await getWorkspaceContext();

  if (
    workspaceContext.user &&
    (!workspaceContext.schemaReady || !workspaceContext.membership?.workspace?.id)
  ) {
    redirect("/setup/workspace");
  }

  return (
    <PlatformShell
      userEmail={workspaceContext.user?.email ?? null}
      workspaceName={workspaceContext.membership?.workspace?.name ?? null}
      workspaceRole={workspaceContext.membership?.role ?? null}
    >
      {children}
    </PlatformShell>
  );
}
