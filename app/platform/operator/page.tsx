import type { Metadata } from "next";
import { OperatorDashboard } from "@/components/platform/operator-dashboard";

export const metadata: Metadata = {
  title: "Operator Room",
  description: "Live corridor posture, fallback readiness, and operator control.",
};

export default function PlatformOperatorPage() {
  return <OperatorDashboard />;
}
