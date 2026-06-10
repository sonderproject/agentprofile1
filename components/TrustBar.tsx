import { agent } from "@/config/agent";

/** Editorial stat row: hairline-divided, oversized serif numerals. */
export function TrustBar() {
  const stats = [
    { value: `${agent.yearsExperience}+`, label: "Years of Experience" },
    { value: `${agent.homesSold.toLocaleString()}+`, label: "Homes Sold" },
    {
      value: `${agent.serviceAreas.length}`,
      label: agent.serviceAreas.length === 1 ? "Service Area" : "Service Areas",
    },
  ];

  return (
    <section className="border-y border-ink/10">
      <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-ink/10 px-5 sm:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="reveal min-w-0 px-2 py-8 text-center sm:px-3 sm:py-12">
            <p className="font-display text-3xl font-light tabular-nums tracking-tight text-ink sm:text-6xl">
              {stat.value}
            </p>
            <p className="mt-2 text-[10px] font-medium uppercase tracking-widest2 text-ink/50 sm:text-[11px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
