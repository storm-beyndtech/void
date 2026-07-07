import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "VŒID Platform",
  description: "Operator control room for route posture and fallback readiness.",
};

export default function PlatformPage() {
  redirect("/platform/operator");
}

