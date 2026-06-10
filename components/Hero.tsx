import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { AgentImage } from "./AgentImage";
import { ArrowDownIcon, PhoneIcon } from "./icons";

/** Splits the configured headline so the final two words render in italic
 *  serif — an editorial flourish that needs no per-client code changes. */
function splitHeadline(headline: string): [string, string] {
  const words = headline.trim().split(/\s+/);
  if (words.length < 3) return [headline, ""];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
}

/**
 * Full-width editorial hero. Oversized serif headline, arch-top portrait,
 * and the single primary CTA that scrolls to the lead form — plus a direct
 * path for visitors arriving from Zillow/socials with a specific home in mind.
 */
export function Hero() {
  const [headStart, headAccent] = splitHeadline(agent.heroHeadline);

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-end gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-20">
        <div className="reveal">
          <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
            {agent.brokerage}
            <span aria-hidden="true" className="h-px w-8 bg-ink/25" />
            {agent.serviceAreas.slice(0, 3).join(" · ")}
          </p>

          <h1 className="mt-7 font-display text-[clamp(2.75rem,7.5vw,5.5rem)] font-medium leading-[0.98] tracking-[-0.02em] text-ink">
            {headStart}{" "}
            {headAccent && (
              <em className="font-light italic" style={{ color: "var(--brand-color)" }}>
                {headAccent}
              </em>
            )}
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/65">
            {agent.heroSubheadline}
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#lead-form"
              className="btn-arrow inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-medium shadow-sm transition hover:opacity-90"
              style={{
                backgroundColor: "var(--brand-color)",
                color: "var(--brand-on)",
              }}
            >
              Get a Free Home Valuation
              <ArrowDownIcon className="arrow h-4 w-4" />
            </a>
            <a
              href={telHref(agent.phone)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-7 py-4 text-base font-medium text-ink transition hover:border-ink/40"
            >
              <PhoneIcon className="h-4 w-4 text-[color:var(--brand-color)]" />
              {agent.phone}
            </a>
          </div>

          {/* Direct path for Zillow / social visitors with a home in mind. */}
          <p className="mt-8 text-sm text-ink/55">
            Saw a home you love on Zillow or Instagram?{" "}
            <a
              href="#lead-form"
              className="link-underline font-medium text-ink"
            >
              Send me the listing — I&apos;ll get you inside.
            </a>
          </p>
        </div>

        <div className="reveal relative mx-auto w-full max-w-sm lg:max-w-none">
          <AgentImage
            src={agent.headshot}
            alt={`${agent.agentName}, ${agent.title}`}
            width={800}
            height={1000}
            label="Agent Headshot"
            priority
            sizes="(max-width: 1024px) 100vw, 40vw"
            rounded="rounded-t-[10rem] rounded-b-2xl"
            className="w-full"
          />
          <figcaption className="mt-4 flex items-baseline justify-between border-t border-ink/15 pt-3">
            <span className="font-display text-base italic text-ink">
              {agent.agentName}
            </span>
            <span className="text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
              {agent.title.split("|")[0].trim()}
            </span>
          </figcaption>
        </div>
      </div>
    </section>
  );
}
