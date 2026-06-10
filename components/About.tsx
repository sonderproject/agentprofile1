import { agent } from "@/config/agent";
import { AgentImage } from "./AgentImage";
import { SectionLabel } from "./SectionLabel";
import { CheckCircleIcon } from "./icons";

/** About the agent: arch portrait, bio, signature, brokerage logo placeholder. */
export function About() {
  const points = [
    `${agent.yearsExperience}+ years guiding buyers and sellers`,
    `${agent.homesSold.toLocaleString()}+ homes successfully closed`,
    `Serving ${agent.serviceAreas.join(", ")}`,
  ];

  return (
    <section id="about" className="scroll-anchor border-b border-ink/10">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <div className="reveal order-1 mx-auto w-full max-w-sm lg:max-w-md">
          <AgentImage
            src={agent.headshot}
            alt={`${agent.agentName}, ${agent.title}`}
            width={800}
            height={1000}
            label="Agent Headshot"
            sizes="(max-width: 1024px) 100vw, 40vw"
            rounded="rounded-t-[10rem] rounded-b-2xl"
            className="w-full"
          />
        </div>

        <div className="reveal order-2">
          <SectionLabel index="03">About the Agent</SectionLabel>
          <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            {agent.agentName.split(" ")[0]}, in{" "}
            <em className="font-light italic">their own words</em>
          </h2>

          <p className="mt-7 border-l-2 pl-6 font-display text-xl font-light italic leading-relaxed text-ink/75 sm:text-2xl" style={{ borderColor: "var(--brand-color)" }}>
            “{agent.bio}”
          </p>

          <p className="mt-5 font-display text-lg italic text-ink">
            — {agent.agentName}
          </p>

          <ul className="mt-9 space-y-3 border-t border-ink/10 pt-8">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-ink/70">
                <CheckCircleIcon
                  className="mt-0.5 h-5 w-5 flex-none"
                  style={{ color: "var(--brand-color)" }}
                />
                <span className="text-[15px] leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>

          {/* Brokerage logo placeholder */}
          <div className="mt-9 flex items-center gap-4">
            <div
              role="img"
              aria-label="Brokerage logo placeholder, 240 by 80 pixels"
              className="flex h-16 w-48 flex-col items-center justify-center rounded-xl bg-ink/[0.05] text-center ring-1 ring-inset ring-ink/10"
            >
              <span className="text-[10px] font-medium uppercase tracking-widest2 text-ink/50">
                Brokerage Logo
              </span>
              <span className="mt-0.5 font-display text-xs italic text-ink/40">
                240 × 80
              </span>
            </div>
            <span className="text-sm text-ink/55">{agent.brokerage}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
