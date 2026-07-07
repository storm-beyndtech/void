import { Navigation } from "@/components/navigation";
import { SiteFooter } from "@/components/site-footer";
import { DeveloperApiSection } from "@/components/home/developer-api-section";
import { EntrySection } from "@/components/home/entry-section";
import { FlowSection } from "@/components/home/flow-section";
import { HeroSection } from "@/components/home/hero-section";
import { InfrastructureSection } from "@/components/home/infrastructure-section";
import { MetricsSection } from "@/components/home/metrics-section";
import { ProofSection } from "@/components/home/proof-section";

export function HomePage() {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden">
        <HeroSection />
        <ProofSection />
        <FlowSection />
        <InfrastructureSection />
        <MetricsSection />
        <DeveloperApiSection />
        <EntrySection />
      </main>
      <SiteFooter />
    </>
  );
}
