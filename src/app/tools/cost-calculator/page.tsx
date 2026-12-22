import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CostCalculator } from "@/components/CostCalculator";

export const metadata: Metadata = {
  title: "Move-to-Germany Cost Calculator",
  description: "Estimate your upfront and first-month costs for moving to Germany (visa, travel, insurance, housing, blocked account).",
  alternates: { canonical: "/tools/cost-calculator" },
};

export default function CostCalculatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ label: "Tools", href: "/tools" }, { label: "Cost calculator", href: "/tools/cost-calculator" }]} />
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-foreground">Move-to-Germany cost calculator</h1>
      <p className="mt-3 text-muted">
        Plan your budget before you apply. This is a rough estimator (not an official quote). Confirm fees and required amounts with your local German mission and providers.
      </p>
      <div className="mt-8">
        <CostCalculator />
      </div>
    </div>
  );
}
