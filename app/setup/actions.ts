"use server";

import { redirect } from "next/navigation";
import type { SetupActionState } from "@/lib/setup/setup-action-state";
import { hasSupabaseConfig } from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getWorkspaceContext } from "@/lib/workspace/server";

function readText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
}

function buildWorkspaceSlug(baseSlug: string, attempt: number) {
  if (attempt === 0) {
    return baseSlug;
  }

  const suffix = `-${attempt + 1}`;
  const maxBaseLength = 48 - suffix.length;
  return `${baseSlug.slice(0, maxBaseLength)}${suffix}`;
}

function isWorkspaceSlugConflict(error: { code?: string; message?: string } | null) {
  if (!error) {
    return false;
  }

  return (
    error.code === "23505" &&
    error.message?.toLowerCase().includes("workspaces_slug_key") === true
  );
}

function isNextRedirectError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string" &&
    error.digest.startsWith("NEXT_REDIRECT")
  );
}

export async function createWorkspaceAction(
  _previousState: SetupActionState,
  formData: FormData,
): Promise<SetupActionState> {
  try {
    if (!hasSupabaseConfig()) {
      return {
        status: "error",
        message:
          "Supabase auth is not configured yet. Add the project URL and publishable key first.",
      };
    }

    const workspaceName = readText(formData, "workspaceName");
    const company = readText(formData, "company");
    const requestedSlug = readText(formData, "workspaceSlug");
    const preferredSurface = readText(formData, "preferredSurface");

    if (!workspaceName) {
      return {
        status: "error",
        message: "Give the workspace a name before continuing.",
      };
    }

    const workspaceSlug = slugify(requestedSlug || workspaceName);

    if (!workspaceSlug) {
      return {
        status: "error",
        message: "The workspace slug is not valid yet.",
      };
    }

    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/auth/sign-in?next=/setup/workspace");
    }

    const workspaceContext = await getWorkspaceContext();

    if (!workspaceContext.schemaReady) {
      return {
        status: "error",
        message:
          "Workspace tables are not ready yet. Run the Supabase workspace migration first.",
      };
    }

    if (workspaceContext.membership?.workspace?.slug) {
      redirect("/platform");
    }

    let resolvedWorkspaceId: string | null = null;

    for (let attempt = 0; attempt < 6; attempt += 1) {
      const candidateSlug = buildWorkspaceSlug(workspaceSlug, attempt);
      const candidateId = crypto.randomUUID();

      const { error: workspaceError } = await supabase.from("workspaces").insert({
        id: candidateId,
        name: workspaceName,
        slug: candidateSlug,
        company: company || null,
        created_by: user.id,
      });

      if (!workspaceError) {
        resolvedWorkspaceId = candidateId;
        break;
      }

      if (!isWorkspaceSlugConflict(workspaceError)) {
        return {
          status: "error",
          message: workspaceError.message,
        };
      }

      const { data: existingWorkspace, error: existingWorkspaceError } = await supabase
        .from("workspaces")
        .select("id")
        .eq("slug", candidateSlug)
        .eq("created_by", user.id)
        .maybeSingle();

      if (existingWorkspaceError) {
        return {
          status: "error",
          message: existingWorkspaceError.message,
        };
      }

      if (existingWorkspace?.id) {
        resolvedWorkspaceId = existingWorkspace.id;
        break;
      }
    }

    if (!resolvedWorkspaceId) {
      return {
        status: "error",
        message:
          "That workspace name is already in use. Try a more specific name or custom slug.",
      };
    }

    const { error: membershipError } = await supabase
      .from("workspace_memberships")
      .upsert(
        {
          workspace_id: resolvedWorkspaceId,
          user_id: user.id,
          role: "owner",
        },
        {
          onConflict: "workspace_id,user_id",
        },
      );

    if (membershipError) {
      return {
        status: "error",
        message: membershipError.message,
      };
    }

    const { error: profileError } = await supabase.from("profiles").upsert({
      id: user.id,
      email: user.email ?? null,
      full_name:
        typeof user.user_metadata?.full_name === "string"
          ? user.user_metadata.full_name
          : typeof user.user_metadata?.name === "string"
            ? user.user_metadata.name
            : null,
      company: company || null,
      preferred_surface:
        preferredSurface === "builder" ? "builder" : "operator",
      default_workspace_id: resolvedWorkspaceId,
    });

    if (profileError) {
      return {
        status: "error",
        message: profileError.message,
      };
    }

    redirect(
      preferredSurface === "builder"
        ? "/platform/builder"
        : "/platform/operator",
    );
  } catch (error) {
    if (isNextRedirectError(error)) {
      throw error;
    }

    return {
      status: "error",
      message:
        error instanceof Error
          ? error.message
          : "Workspace setup failed. Try again.",
    };
  }
}
