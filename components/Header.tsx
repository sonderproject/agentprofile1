import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { PhoneIcon } from "./icons";

const NAV = [
  { href: "#listings", label: "Listings", alwaysVisible: false },
  { href: "#about", label: "About", alwaysVisible: false },
  { href: "#testimonials", label: "Reviews", alwaysVisible: false },
  { href: "#contact", label: "Contact", alwaysVisible: true },
];

/**
 * Sticky header. Serif wordmark, anchor nav (Contact stays visible on every
 * screen size), a prominent click-to-call phone link, and the primary CTA.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-5 sm:h-[72px] sm:px-8">
        <a href="#top" className="min-w-0">
          <span className="block truncate font-display text-lg font-medium tracking-tight text-ink sm:text-xl">
            {agent.agentName}
          </span>
        </a>

        <nav className="flex items-center gap-6 md:gap-8" aria-label="Sections">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`link-underline text-[13px] font-medium uppercase tracking-widest2 text-ink/60 transition-colors hover:text-ink ${
                item.alwaysVisible ? "" : "hidden md:inline"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={telHref(agent.phone)}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40"
            aria-label={`Call ${agent.agentName} at ${agent.phone}`}
          >
            <PhoneIcon className="h-4 w-4 flex-none text-[color:var(--brand-color)]" />
            <span>{agent.phone}</span>
          </a>

          <a
            href="#lead-form"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-ink/85 sm:inline-flex"
          >
            Free Valuation
          </a>
        </div>
      </div>
    </header>
  );
}
