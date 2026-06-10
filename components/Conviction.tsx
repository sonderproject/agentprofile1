import { agent } from "@/config/agent";
import { SectionLabel } from "./SectionLabel";
import { ArrowDownIcon } from "./icons";

const STEPS = [
  {
    n: "01",
    title: "The first call",
    body: "Tell me what you're looking at — a listing you found, a vague itch to move, or a number you need to hit. You'll leave the call knowing exactly where you stand and what happens next.",
  },
  {
    n: "02",
    title: "The strategy",
    body: "Pricing, timing, prep, negotiation. I build the plan around your goal — not around getting a quick commission — and I tell you the hard truths other agents won't.",
  },
  {
    n: "03",
    title: "The keys",
    body: "From offer to closing table, I handle the pressure so you don't have to. You get straight answers, fast responses, and a deal you'll feel great about for years.",
  },
];

/**
 * Full-bleed dark section. The conviction pitch — why this is the last agent
 * a visitor will ever need — followed by a three-step process.
 */
export function Conviction() {
  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal max-w-3xl">
          <SectionLabel index="02" tone="dark">
            Why {agent.agentName.split(" ")[0]}
          </SectionLabel>
          <h2 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            The last agent you&apos;ll{" "}
            <em
              className="font-light italic"
              style={{ color: "var(--brand-color)" }}
            >
              ever need.
            </em>
          </h2>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-cream/65">
            {agent.homesSold.toLocaleString()}+ closings across{" "}
            {agent.serviceAreas.length} neighborhoods taught me one thing:
            people don&apos;t want a salesperson — they want someone who picks
            up the phone, tells the truth, and fights for every dollar. That&apos;s
            the entire job description, and I&apos;ve built {agent.yearsExperience}{" "}
            years of repeat clients on it.
          </p>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-cream/10 sm:grid-cols-3">
          {STEPS.map((step) => (
            <div key={step.n} className="reveal bg-ink p-8 sm:p-10">
              <p
                className="font-display text-sm italic tabular-nums"
                style={{ color: "var(--brand-color)" }}
              >
                ( {step.n} )
              </p>
              <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-cream">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-cream/60">
                {step.body}
              </p>
            </div>
          ))}
        </div>

        <div className="reveal mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-light italic text-cream/80">
            Step one costs nothing — and takes two minutes.
          </p>
          <a
            href="#lead-form"
            className="btn-arrow inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-medium transition hover:opacity-90"
            style={{
              backgroundColor: "var(--brand-color)",
              color: "var(--brand-on)",
            }}
          >
            Start With a Free Valuation
            <ArrowDownIcon className="arrow h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
