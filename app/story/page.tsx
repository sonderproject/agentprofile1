import type { Metadata } from "next";
import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileCallBar } from "@/components/MobileCallBar";
import { AgentImage } from "@/components/AgentImage";
import { SectionLabel } from "@/components/SectionLabel";
import { ArrowDownIcon, PhoneIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: `The Full Story — ${agent.agentName} | ${agent.brokerage}`,
  description: `Get to know ${agent.agentName}: the path, the philosophy, and the people behind ${agent.homesSold.toLocaleString()}+ closings.`,
};

/* ---------------------------------------------------------------------------
 * EDITABLE STORY COPY
 * The narrative below is placeholder prose — written to read well with the
 * config values, but meant to be replaced with the agent's real story. Identity,
 * stats, and contact details still come from /config/agent.ts. Image slots use
 * the gray placeholders until you drop real files in /public/story (the exact
 * dimensions are shown on each placeholder).
 * ------------------------------------------------------------------------- */

const firstName = agent.agentName.split(" ")[0];

export default function StoryPage() {
  return (
    <>
      <Header />
      <main>
        {/* INTRO */}
        <section className="relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
            <div className="reveal max-w-3xl">
              <SectionLabel index="00">The Full Story</SectionLabel>
              <h1 className="mt-6 font-display text-[clamp(2.5rem,7vw,5rem)] font-medium leading-[0.98] tracking-[-0.02em] text-ink">
                More than a name on a{" "}
                <em className="font-light italic" style={{ color: "var(--brand-color)" }}>
                  sign.
                </em>
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink/65">
                {agent.homesSold.toLocaleString()}+ closings across{" "}
                {agent.serviceAreas.length} neighborhoods, {agent.yearsExperience}{" "}
                years of early mornings and late-night offers — but the numbers
                aren&apos;t the story. The people are. Here&apos;s how {firstName}{" "}
                ended up doing the work, and why it still feels like the right
                call every single day.
              </p>
            </div>

            <figure className="reveal mt-12">
              <AgentImage
                src="/story/cover.jpg"
                alt={`${agent.agentName} at work`}
                width={1600}
                height={900}
                label="Story Cover"
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                rounded="rounded-3xl"
                className="w-full"
              />
              <figcaption className="mt-3 text-[11px] font-medium uppercase tracking-widest2 text-ink/45">
                {agent.agentName} — {agent.serviceAreas.slice(0, 2).join(" & ")}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* CHAPTER 1 — text + portrait */}
        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <SectionLabel index="01">Where it began</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                A first home, and a lesson that stuck
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/65">
                <p>
                  {/* TODO: Replace with the agent's real origin story. */}
                  Long before the {agent.homesSold.toLocaleString()}th closing,
                  there was one — a small place, a nervous buyer, and an agent
                  who treated the whole thing like it mattered. That experience
                  set the bar: this work is never just paperwork, it&apos;s
                  someone&apos;s next chapter.
                </p>
                <p>
                  {firstName} got into real estate to be the person on the other
                  side of that table — the one who picks up the phone, explains
                  the hard parts, and never lets a client feel like they&apos;re
                  guessing.
                </p>
              </div>
            </div>

            <figure className="reveal mx-auto w-full max-w-md lg:max-w-none">
              <AgentImage
                src="/story/chapter-1.jpg"
                alt="Early days"
                width={800}
                height={1000}
                label="Story Portrait"
                sizes="(max-width: 1024px) 100vw, 50vw"
                rounded="rounded-t-[8rem] rounded-b-2xl"
                className="w-full"
              />
            </figure>
          </div>
        </section>

        {/* PULL QUOTE */}
        <section className="bg-ink text-cream">
          <div className="mx-auto max-w-5xl px-5 py-20 text-center sm:px-8 sm:py-28">
            <p className="reveal font-display text-3xl font-light italic leading-[1.25] tracking-tight sm:text-5xl">
              “I don&apos;t want to be your agent once. I want to be the only
              agent you&apos;ll{" "}
              <span className="not-italic" style={{ color: "var(--brand-color)" }}>
                ever need to call.
              </span>
              ”
            </p>
            <p className="reveal mt-8 text-[11px] font-medium uppercase tracking-widest2 text-cream/50">
              — {agent.agentName}
            </p>
          </div>
        </section>

        {/* CHAPTER 2 — portrait + text (reversed) */}
        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
            <figure className="reveal order-2 mx-auto w-full max-w-md lg:order-1 lg:max-w-none">
              <AgentImage
                src="/story/chapter-2.jpg"
                alt="On the job"
                width={800}
                height={1000}
                label="Story Portrait"
                sizes="(max-width: 1024px) 100vw, 50vw"
                rounded="rounded-t-[8rem] rounded-b-2xl"
                className="w-full"
              />
            </figure>

            <div className="reveal order-1 lg:order-2">
              <SectionLabel index="02">The work</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Straight answers, sharp negotiation
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/65">
                <p>
                  {/* TODO: Replace with how the agent actually works. */}
                  Pricing backed by real data, not wishful thinking. Prep that
                  makes a home photograph like the one buyers can&apos;t scroll
                  past. And negotiation that quietly wins the points that matter
                  while everyone else is arguing about the ones that don&apos;t.
                </p>
                <p>
                  Across {agent.serviceAreas.join(", ")}, {firstName} has learned
                  every block has its own rhythm — and pricing a home right means
                  knowing it.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* BY THE NUMBERS */}
        <section className="border-y border-ink/10">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-ink/10 px-5 sm:px-8">
            {[
              { value: `${agent.yearsExperience}+`, label: "Years in the Business" },
              { value: `${agent.homesSold.toLocaleString()}+`, label: "Families Helped" },
              { value: `${agent.serviceAreas.length}`, label: "Neighborhoods Known" },
            ].map((stat) => (
              <div key={stat.label} className="reveal min-w-0 px-2 py-10 text-center sm:px-3 sm:py-14">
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

        {/* GALLERY */}
        <section>
          <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
            <div className="reveal max-w-2xl">
              <SectionLabel index="03">Moments</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                Closing days &amp; new keys
              </h2>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <figure key={n} className="reveal">
                  <AgentImage
                    src={`/story/moment-${n}.jpg`}
                    alt={`Moment ${n}`}
                    width={800}
                    height={800}
                    label={`Gallery ${n}`}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    rounded="rounded-2xl"
                    className="w-full"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 3 — text + portrait */}
        <section className="border-t border-ink/10">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:gap-16">
            <div className="reveal">
              <SectionLabel index="04">Why I do this</SectionLabel>
              <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
                The part that never gets old
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-ink/65">
                <p>
                  {/* TODO: Replace with the agent's personal "why". */}
                  The handoff of the keys. The text six months later with a photo
                  of the living room finally finished. The referral that comes
                  because someone trusted {firstName} enough to send their best
                  friend.
                </p>
                <p>
                  That&apos;s the whole job, really — earning the kind of trust
                  that outlasts a single sale. Everything else is just details,
                  handled.
                </p>
              </div>
              <a
                href="/#lead-form"
                className="btn-arrow mt-9 inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-base font-medium shadow-sm transition hover:opacity-90"
                style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
              >
                Start Your Story
                <ArrowDownIcon className="arrow h-4 w-4 -rotate-90" />
              </a>
            </div>

            <figure className="reveal mx-auto w-full max-w-md lg:max-w-none">
              <AgentImage
                src="/story/chapter-3.jpg"
                alt="Why I do this"
                width={800}
                height={1000}
                label="Story Portrait"
                sizes="(max-width: 1024px) 100vw, 50vw"
                rounded="rounded-t-[8rem] rounded-b-2xl"
                className="w-full"
              />
            </figure>
          </div>
        </section>

        {/* CTA BAND */}
        <section className="bg-ink text-cream">
          <div className="mx-auto flex max-w-7xl flex-col items-start gap-8 px-5 py-20 sm:px-8 sm:py-24 lg:flex-row lg:items-center lg:justify-between">
            <div className="reveal max-w-2xl">
              <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl">
                Ready to write the{" "}
                <em className="font-light italic" style={{ color: "var(--brand-color)" }}>
                  next chapter?
                </em>
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-cream/65">
                Whether you&apos;re buying, selling, or just curious what your
                home is worth — {firstName} reads every message personally.
              </p>
            </div>
            <div className="reveal flex flex-none flex-col gap-3 sm:flex-row">
              <a
                href="/#lead-form"
                className="inline-flex items-center justify-center rounded-full px-8 py-4 text-base font-medium shadow-sm transition hover:opacity-90"
                style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
              >
                Get a Free Valuation
              </a>
              <a
                href={telHref(agent.phone)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/20 px-7 py-4 text-base font-medium text-cream transition hover:border-cream/50"
              >
                <PhoneIcon className="h-4 w-4" />
                {agent.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileCallBar />
    </>
  );
}
