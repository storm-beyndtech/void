import { getPlatformSnapshot } from "@/lib/platform/live-snapshot";

export const dynamic = "force-dynamic";

export async function GET() {
  const snapshot = await getPlatformSnapshot();

  return Response.json(snapshot, {
    headers: {
      "Cache-Control": "no-store",
    },
  });
}
