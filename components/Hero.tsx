import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { AgentImage } from "./AgentImage";
import { ArrowDownIcon, PhoneIcon } from "./icons";

/**
 * Full-width hero. Headshot on the right (overlaid on mobile), headline and
 * subheadline, and the single primary CTA that scrolls to the lead form.
 */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-12 lg:py-28">
        <div className="reveal">
          <p className="mb-4 inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium uppercase tracking-wide text-gray-600">
            {agent.title}
          </p>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
            {agent.heroHeadline}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
            {agent.heroSubheadline}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#lead-form"
              className="inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-base font-semibold shadow-sm transition hover:opacity-90"
              style={{
                backgroundColor: "var(--brand-color)",
                color: "var(--brand-on)",
              }}
            >
              Get a Free Home Valuation
              <ArrowDownIcon className="h-5 w-5" />
            </a>
            <a
              href={telHref(agent.phone)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 px-6 py-4 text-base font-medium text-gray-800 transition hover:bg-gray-50"
            >
              <PhoneIcon className="h-5 w-5 text-[color:var(--brand-color)]" />
              {agent.phone}
            </a>
          </div>

          <p className="mt-6 text-sm text-gray-500">
            Proudly serving {agent.serviceAreas.slice(0, 3).join(", ")}
            {agent.serviceAreas.length > 3 ? " & more" : ""}.
          </p>
        </div>

        <div className="reveal relative mx-auto w-full max-w-md lg:max-w-none">
          <AgentImage
            src={agent.headshot}
            alt={`${agent.agentName}, ${agent.title}`}
            width={800}
            height={1000}
            label="Agent Headshot"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            rounded="rounded-3xl"
            className="w-full shadow-xl"
          />
          <div className="absolute -bottom-5 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl border border-gray-100 bg-white/95 p-4 shadow-lg backdrop-blur">
            <p className="text-sm font-semibold text-gray-900">{agent.agentName}</p>
            <p className="text-xs text-gray-500">{agent.brokerage}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
