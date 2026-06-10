import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { LeadForm } from "./LeadForm";
import { SectionLabel } from "./SectionLabel";
import { CheckCircleIcon, PhoneIcon } from "./icons";

const REASSURANCES = [
  "A real valuation from a local expert — not an algorithm",
  "Answer within one business day, usually within the hour",
  "Zero pressure. Zero obligation. Your data stays private.",
];

/** Full-bleed dark conversion section housing the lead-capture form. */
export function LeadSection() {
  return (
    <section id="lead-form" className="scroll-anchor bg-ink text-cream">
      {/* Secondary anchor target for the header "Contact" nav link. */}
      <span id="contact" aria-hidden="true" className="scroll-anchor block" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div className="reveal">
          <SectionLabel index="05" tone="dark">
            Free Home Valuation
          </SectionLabel>
          <h2 className="mt-6 font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-6xl">
            Let&apos;s find out what it&apos;s{" "}
            <em
              className="font-light italic"
              style={{ color: "var(--brand-color)" }}
            >
              worth.
            </em>
          </h2>
          <p className="mt-7 max-w-md text-lg leading-relaxed text-cream/65">
            Whether you&apos;re selling, buying, or just saw a home you can&apos;t
            stop thinking about — start here. {agent.agentName} reads every
            message personally.
          </p>

          <ul className="mt-9 space-y-3">
            {REASSURANCES.map((line) => (
              <li key={line} className="flex items-start gap-3 text-cream/75">
                <CheckCircleIcon
                  className="mt-0.5 h-5 w-5 flex-none"
                  style={{ color: "var(--brand-color)" }}
                />
                <span className="text-[15px] leading-relaxed">{line}</span>
              </li>
            ))}
          </ul>

          <p className="mt-10 border-t border-cream/15 pt-7 text-sm text-cream/55">
            Prefer to talk?{" "}
            <a
              href={telHref(agent.phone)}
              className="link-underline inline-flex items-center gap-1.5 font-medium text-cream"
            >
              <PhoneIcon className="h-3.5 w-3.5" />
              {agent.phone}
            </a>
          </p>
        </div>

        <div className="reveal">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
