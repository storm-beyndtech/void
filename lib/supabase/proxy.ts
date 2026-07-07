import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  getSupabaseConfig,
  hasSupabaseConfig,
  normalizeNextPath,
} from "@/lib/supabase/config";

function isProtectedRoute(pathname: string) {
  return (
    pathname === "/setup" ||
    pathname.startsWith("/setup/")
  );
}

function isGuestAuthRoute(pathname: string) {
  return pathname === "/auth/sign-in" || pathname === "/auth/sign-up";
}

const SESSION_TIMEOUT_MS = 4000;

async function resolveSession(request: NextRequest) {
  const { supabaseUrl, publishableKey } = getSupabaseConfig();
  let response = NextResponse.next({ request });

  const supabase = createServerClient(supabaseUrl, publishableKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
      },
    },
  });

  const timeout = new Promise<null>((resolve) =>
    setTimeout(() => resolve(null), SESSION_TIMEOUT_MS),
  );

  const sessionFetch = supabase.auth
    .getSession()
    .then(({ data }) => data.session ?? null)
    .catch(() => null);

  const session = await Promise.race([sessionFetch, timeout]);
  return { session, response };
}

export async function updateSupabaseSession(request: NextRequest) {
  if (!hasSupabaseConfig()) {
    return NextResponse.next({ request });
  }

  const pathname = request.nextUrl.pathname;

  const { session, response } = await resolveSession(request);
  const user = session?.user ?? null;

  if (!user && isProtectedRoute(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = "/auth/sign-in";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  if (user && isGuestAuthRoute(pathname)) {
    const url = request.nextUrl.clone();
    url.pathname = normalizeNextPath(request.nextUrl.searchParams.get("next"));
    url.search = "";
    return NextResponse.redirect(url);
  }

  return response;
}
