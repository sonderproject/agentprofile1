import { agent } from "@/config/agent";
import { LeadForm } from "./LeadForm";

/** Wrapper section that houses the lead-capture form and its heading. */
export function LeadSection() {
  return (
    <section id="lead-form" className="scroll-anchor bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="reveal mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Get a Free Home Valuation
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Curious what your home is worth, or ready to start your search? Send
            a quick note and {agent.agentName} will be in touch.
          </p>
        </div>
        <LeadForm />
      </div>
    </section>
  );
}
