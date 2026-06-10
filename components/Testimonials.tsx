import { agent } from "@/config/agent";
import { SectionLabel } from "./SectionLabel";

function Stars() {
  return (
    <div
      className="flex gap-0.5 text-sm"
      style={{ color: "var(--brand-color)" }}
      aria-label="5 out of 5 stars"
      role="img"
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  );
}

/** Editorial testimonial cards — serif quotes, star rows, hairline frames. */
export function Testimonials() {
  if (agent.testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-anchor">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal mx-auto max-w-2xl text-center">
          <div className="flex justify-center">
            <SectionLabel index="04">Client Reviews</SectionLabel>
          </div>
          <h2 className="mt-6 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
            Don&apos;t take <em className="font-light italic">my word</em> for it
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {agent.testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal flex h-full flex-col rounded-2xl border border-ink/10 bg-cream p-8 transition-colors hover:border-ink/25"
            >
              <Stars />
              <blockquote className="mt-5 flex-1 font-display text-lg font-light leading-relaxed text-ink/85">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-7 flex items-baseline justify-between border-t border-ink/10 pt-4">
                <p className="text-sm font-medium text-ink">{t.name}</p>
                <p className="text-[11px] font-medium uppercase tracking-widest2 text-ink/45">
                  {t.location}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
