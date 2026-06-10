import { agent } from "@/config/agent";
import { QuoteIcon } from "./icons";

/** Clean testimonial cards — no carousel, no JS, just a responsive grid. */
export function Testimonials() {
  if (agent.testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-anchor bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            What Clients Say
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Real results from real neighbors.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {agent.testimonials.map((t) => (
            <figure
              key={t.name}
              className="reveal flex h-full flex-col rounded-2xl border border-gray-100 bg-gray-50 p-7 shadow-sm"
            >
              <QuoteIcon
                className="h-8 w-8 flex-none opacity-90"
                style={{ color: "var(--brand-color)" }}
              />
              <blockquote className="mt-4 flex-1 text-base leading-relaxed text-gray-700">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 border-t border-gray-200 pt-4">
                <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                <p className="text-sm text-gray-500">{t.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
