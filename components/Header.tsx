import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { PhoneIcon } from "./icons";

/**
 * Sticky header. The agent name anchors the brand; on every screen size a
 * click-to-call phone control stays visible (icon-only on the smallest
 * screens, full number on larger ones) plus the single primary CTA.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a href="#top" className="min-w-0">
          <span className="block truncate text-base font-semibold tracking-tight text-gray-900">
            {agent.agentName}
          </span>
          <span className="block truncate text-xs text-gray-500">
            {agent.brokerage}
          </span>
        </a>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={telHref(agent.phone)}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-2 text-sm font-medium text-gray-800 transition hover:border-gray-300 hover:bg-gray-50"
            aria-label={`Call ${agent.agentName} at ${agent.phone}`}
          >
            <PhoneIcon className="h-4 w-4 text-[color:var(--brand-color)]" />
            <span className="hidden sm:inline">{agent.phone}</span>
          </a>

          <a
            href="#lead-form"
            className="hidden rounded-full px-4 py-2 text-sm font-semibold shadow-sm transition hover:opacity-90 sm:inline-flex"
            style={{
              backgroundColor: "var(--brand-color)",
              color: "var(--brand-on)",
            }}
          >
            Free Home Valuation
          </a>
        </div>
      </div>
    </header>
  );
}
