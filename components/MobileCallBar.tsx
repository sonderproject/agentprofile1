import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { PhoneIcon } from "./icons";

/**
 * Sticky bottom action bar shown only on mobile (hidden on sm+). Keeps a
 * click-to-call control and the single primary CTA visible at all times,
 * which is the highest-converting pattern on phones.
 */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-ink/10 bg-cream/95 px-3 py-2.5 backdrop-blur-md sm:hidden">
      <div className="flex items-center gap-2">
        <a
          href={telHref(agent.phone)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-4 py-3.5 text-sm font-medium text-ink"
          aria-label={`Call ${agent.agentName} at ${agent.phone}`}
        >
          <PhoneIcon className="h-4 w-4 text-[color:var(--brand-color)]" />
          Call
        </a>
        <a
          href="/#lead-form"
          className="inline-flex flex-[2] items-center justify-center rounded-full px-4 py-3.5 text-sm font-medium shadow-sm"
          style={{ backgroundColor: "var(--brand-color)", color: "var(--brand-on)" }}
        >
          Free Home Valuation
        </a>
      </div>
    </div>
  );
}
