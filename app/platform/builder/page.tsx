import type { Metadata } from "next";
import { BuilderDashboard } from "@/components/platform/builder-dashboard";

export const metadata: Metadata = {
  title: "Builder Workbench",
  description: "Implementation-led route contracts and response tooling.",
};

export default function PlatformBuilderPage() {
  return <BuilderDashboard />;
}
