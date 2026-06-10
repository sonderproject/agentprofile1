import { agent } from "@/config/agent";
import { AgentImage } from "./AgentImage";
import { CheckCircleIcon } from "./icons";

/** About the agent: headshot, bio, brokerage logo placeholder, service areas. */
export function About() {
  return (
    <section id="about" className="scroll-anchor bg-gray-50">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
        <div className="reveal order-2 lg:order-1">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            About {agent.agentName}
          </h2>
          <p className="mt-2 text-base font-medium text-gray-500">{agent.title}</p>

          <p className="mt-6 text-lg leading-relaxed text-gray-600">{agent.bio}</p>

          <ul className="mt-8 space-y-3">
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircleIcon
                className="mt-0.5 h-5 w-5 flex-none"
                style={{ color: "var(--brand-color)" }}
              />
              <span>
                <span className="font-semibold text-gray-900">
                  {agent.yearsExperience}+ years
                </span>{" "}
                guiding buyers and sellers
              </span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircleIcon
                className="mt-0.5 h-5 w-5 flex-none"
                style={{ color: "var(--brand-color)" }}
              />
              <span>
                <span className="font-semibold text-gray-900">
                  {agent.homesSold.toLocaleString()}+ homes
                </span>{" "}
                successfully closed
              </span>
            </li>
            <li className="flex items-start gap-3 text-gray-700">
              <CheckCircleIcon
                className="mt-0.5 h-5 w-5 flex-none"
                style={{ color: "var(--brand-color)" }}
              />
              <span>
                Serving{" "}
                <span className="font-semibold text-gray-900">
                  {agent.serviceAreas.join(", ")}
                </span>
              </span>
            </li>
          </ul>

          {/* Brokerage logo placeholder */}
          <div className="mt-8 flex items-center gap-4">
            <div
              role="img"
              aria-label="Brokerage logo placeholder, 240 by 80 pixels"
              className="flex h-16 w-48 flex-col items-center justify-center rounded-lg bg-white text-center text-gray-400 ring-1 ring-inset ring-gray-200"
            >
              <span className="text-xs font-medium text-gray-500">Brokerage Logo</span>
              <span className="text-[10px] text-gray-400">240 × 80</span>
            </div>
            <span className="text-sm text-gray-500">{agent.brokerage}</span>
          </div>

          <a
            href="#lead-form"
            className="mt-9 inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-semibold shadow-sm transition hover:opacity-90"
            style={{
              backgroundColor: "var(--brand-color)",
              color: "var(--brand-on)",
            }}
          >
            Work With Me
          </a>
        </div>

        <div className="reveal order-1 mx-auto w-full max-w-sm lg:order-2 lg:max-w-md">
          <AgentImage
            src={agent.headshot}
            alt={`${agent.agentName}, ${agent.title}`}
            width={800}
            height={1000}
            label="Agent Headshot"
            sizes="(max-width: 1024px) 100vw, 50vw"
            rounded="rounded-3xl"
            className="w-full shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}
