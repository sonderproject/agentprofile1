import { agent } from "@/config/agent";

/** Simple social-proof stat row: experience, homes sold, service areas. */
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
    <section className="border-y border-gray-100 bg-gray-50">
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-4 px-4 py-8 sm:px-6 sm:py-10">
        {stats.map((stat) => (
          <div key={stat.label} className="reveal text-center">
            <p
              className="text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: "var(--brand-color)" }}
            >
              {stat.value}
            </p>
            <p className="mt-1 text-xs font-medium uppercase tracking-wide text-gray-500 sm:text-sm">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
