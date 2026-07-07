import { BuilderHero } from "@/components/platform/builder/builder-hero";
import { BuilderRequestLedger } from "@/components/platform/builder/builder-request-ledger";
import { BuilderStudio } from "@/components/platform/builder/builder-studio";

export function BuilderDashboard() {
  return (
    <div className="mx-auto max-w-[1480px] px-4 pb-14 sm:px-6 lg:px-8">
      <BuilderHero />
      <div className="mt-6">
        <BuilderStudio />
      </div>
      <div className="mt-6">
        <BuilderRequestLedger />
      </div>
    </div>
  );
}
