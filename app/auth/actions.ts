"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { AuthActionState } from "@/lib/auth/auth-action-state";
import {
  getSiteUrl,
  hasSupabaseConfig,
  normalizeNextPath,
} from "@/lib/supabase/config";
import { createServerSupabaseClient } from "@/lib/supabase/server";

function readText(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

async function getActionOrigin() {
  const headerStore = await headers();
  const forwardedProto = headerStore.get("x-forwarded-proto");
  const forwardedHost = headerStore.get("x-forwarded-host");
  const origin = headerStore.get("origin");

  if (origin) {
    return origin;
  }

  if (forwardedProto && forwardedHost) {
    return `${forwardedProto}://${forwardedHost}`;
  }

  return getSiteUrl();
}

export async function signInWithPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!hasSupabaseConfig()) {
    return {
      status: "error",
      message:
        "Supabase auth is not configured yet. Add the project URL and publishable key first.",
    };
  }

  const email = readText(formData, "email");
  const password = readText(formData, "password");
  const next = normalizeNextPath(readText(formData, "next"));

  if (!email || !password) {
    return {
      status: "error",
      message: "Enter both your work email and password.",
    };
  }

  const supabase = await createServerSupabaseClient();

  let error: { message: string } | null = null;
  try {
    const result = await supabase.auth.signInWithPassword({ email, password });
    error = result.error;
  } catch {
    return { status: "error", message: "Authentication service unreachable. Try again shortly." };
  }

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  redirect(next);
}

export async function signUpWithPasswordAction(
  _previousState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  if (!hasSupabaseConfig()) {
    return {
      status: "error",
      message:
        "Supabase auth is not configured yet. Add the project URL and publishable key first.",
    };
  }

  const fullName = readText(formData, "fullName");
  const company = readText(formData, "company");
  const email = readText(formData, "email");
  const password = readText(formData, "password");
  const next = normalizeNextPath(readText(formData, "next"));

  if (!fullName || !company || !email || !password) {
    return {
      status: "error",
      message: "Complete the name, company, email, and password fields.",
    };
  }

  const origin = await getActionOrigin();
  const supabase = await createServerSupabaseClient();

  let data: Awaited<ReturnType<typeof supabase.auth.signUp>>["data"] | null = null;
  let error: { message: string } | null = null;
  try {
    const result = await supabase.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
        data: { full_name: fullName, company },
      },
    });
    data = result.data;
    error = result.error;
  } catch {
    return { status: "error", message: "Authentication service unreachable. Try again shortly." };
  }

  if (error) {
    return {
      status: "error",
      message: error.message,
    };
  }

  if (data.session) {
    redirect(next);
  }

  return {
    status: "success",
    message:
      "Workspace created. Check your email to confirm the account and finish the session exchange.",
  };
}
