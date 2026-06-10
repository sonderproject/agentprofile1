import { agent } from "@/config/agent";
import { AgentImage } from "./AgentImage";
import { AILeadAssistant } from "./AILeadAssistant";

/** Splits the configured headline so the final two words render in italic
 *  serif — an editorial flourish that needs no per-client code changes. */
function splitHeadline(headline: string): [string, string] {
  const words = headline.trim().split(/\s+/);
  if (words.length < 3) return [headline, ""];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

/**
 * Full-width editorial hero, two columns:
 *   left  — agent photo, headline, subheadline, trust stats
 *   right — compact lead form (posts to /api/lead)
 */
export function Hero() {
  const [headStart, headAccent] = splitHeadline(agent.heroHeadline);

  const stats = [
    { value: `${agent.yearsExperience}+`, label: "Years" },
    { value: `${agent.homesSold.toLocaleString()}+`, label: "Homes Sold" },
    {
      value: `${agent.serviceAreas.length}`,
      label: agent.serviceAreas.length === 1 ? "Area" : "Areas",
    },
  ];

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-20">
        {/* LEFT: photo + headline + subheadline + trust stats */}
        <div className="reveal">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
            {agent.brokerage}
            <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
            {agent.serviceAreas.slice(0, 3).join(" · ")}
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-medium leading-[0.98] tracking-[-0.02em] text-ink">
            {headStart}{" "}
            {headAccent && (
              <em className="font-light italic" style={{ color: "var(--brand-color)" }}>
                {headAccent}
              </em>
            )}
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/65">
            {agent.heroSubheadline}
          </p>

          {/* Photo + trust stats */}
          <div className="mt-9 flex items-center gap-5 sm:gap-6">
            <div className="w-28 flex-none sm:w-40">
              <AgentImage
                src={agent.headshot}
                alt={`${agent.agentName}, ${agent.title}`}
                width={800}
                height={1000}
                label="Headshot"
                priority
                sizes="160px"
                rounded="rounded-t-[5rem] rounded-b-xl"
                className="w-full"
              />
            </div>

            <dl className="flex min-w-0 flex-1 flex-col gap-4 border-l border-ink/10 pl-5 sm:pl-6">
              {stats.map((stat) => (
                <div key={stat.label} className="flex items-baseline gap-2 sm:gap-3">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-display text-3xl font-light leading-none tracking-tight text-ink tabular-nums sm:text-4xl">
                    {stat.value}
                  </dd>
                  <span className="text-[10px] font-medium uppercase tracking-widest2 text-ink/50 sm:text-[11px]">
                    {stat.label}
                  </span>
                </div>
              ))}
            </dl>
          </div>

          <p className="mt-8 font-display text-base italic text-ink/70">
            {agent.agentName} —{" "}
            <span className="not-italic text-sm text-ink/50">
              {agent.title.split("|")[0].trim()}
            </span>
          </p>
        </div>

        {/* RIGHT: AI voice assistant (placeholder) */}
        <div className="reveal">
          <AILeadAssistant />
        </div>
      </div>
    </section>
  );
}
