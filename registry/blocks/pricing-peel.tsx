"use client";

import { CheckIcon } from "lucide-react";
import { useState } from "react";

import { ElasticTabs } from "@/components/ui/elastic-tabs";
import { Odometer } from "@/components/ui/odometer";
import { PeelCard } from "@/components/ui/peel-card";

const PLANS = [
  { features: ["1 project", "Community support", "5 components a week"], monthly: 0, name: "Hobby", yearly: 0 },
  { features: ["Unlimited projects", "Priority support", "Every component and block", "Private registry"], monthly: 19, name: "Pro", yearly: 15 },
  { features: ["Everything in Pro", "10 seats", "Shared design tokens", "Single sign-on"], monthly: 49, name: "Team", yearly: 39 },
];

const Features = ({ items }: { items: string[] }) => (
  <ul className="mt-6 flex flex-col gap-2.5">
    {items.map((item) => (
      <li className="flex items-start gap-2.5 text-sm" key={item}>
        <CheckIcon className="mt-0.5 size-4 shrink-0 text-blue-600 dark:text-blue-400" />
        {item}
      </li>
    ))}
  </ul>
);

const Price = ({ value }: { value: number }) => (
  <div className="mt-3 flex items-baseline gap-1.5">
    <Odometer className="text-5xl font-bold tracking-tight" format={{ currency: "USD", maximumFractionDigits: 0, style: "currency" }} value={value} />
    <span className="text-muted-foreground text-sm">per month</span>
  </div>
);

export default function PricingPeel() {
  const [yearly, setYearly] = useState(false);

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 px-6 py-20">
      <div className="flex flex-col items-center gap-5 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-balance">Simple pricing</h2>
        <ElasticTabs
          onValueChange={(value) => setYearly(value === "yearly")}
          tabs={[
            { label: "Monthly", value: "monthly" },
            { label: "Yearly", value: "yearly" },
          ]}
        />
      </div>
      <div className="grid w-full items-end gap-5 md:grid-cols-3">
        {PLANS.map((plan) => {
          const price = yearly ? plan.yearly : plan.monthly;
          if (plan.name === "Pro") {
            return (
              <PeelCard
                className="h-[30rem] max-w-none"
                key={plan.name}
                reveal={<p className="text-sm font-bold">20% off</p>}
                size={110}
              >
                <h3 className="text-lg font-semibold">{plan.name}</h3>
                <Price value={price} />
                <Features items={plan.features} />
              </PeelCard>
            );
          }
          return (
            <div className="bg-card h-[27rem] rounded-2xl border p-5" key={plan.name}>
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <Price value={price} />
              <Features items={plan.features} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
