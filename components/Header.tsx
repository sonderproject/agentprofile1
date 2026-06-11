import Link from "next/link";
import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { PhoneIcon } from "./icons";

// Hash links are prefixed with "/" so they jump to the home-page sections from
// any route (e.g. the /story page). `isPage` items are real route navigations.
const NAV = [
  { href: "/#listings", label: "Listings", alwaysVisible: false, isPage: false },
  { href: "/#about", label: "About", alwaysVisible: false, isPage: false },
  { href: "/#testimonials", label: "Reviews", alwaysVisible: false, isPage: false },
  { href: "/story", label: "Story", alwaysVisible: true, isPage: true },
  { href: "/#contact", label: "Contact", alwaysVisible: true, isPage: false },
];

/**
 * Sticky header, shared across pages. Serif wordmark, anchor nav (Story and
 * Contact stay visible on every screen size), a prominent click-to-call phone
 * link, and the primary CTA.
 */
export function Header() {
  const navClass = (alwaysVisible: boolean) =>
    `link-underline inline-flex items-center py-2 text-[13px] font-medium uppercase tracking-widest2 text-ink/60 transition-colors hover:text-ink ${
      alwaysVisible ? "" : "hidden md:inline-flex"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:h-[72px] sm:gap-3 sm:px-8">
        <Link href="/" className="min-w-0 shrink">
          <span className="block truncate font-display text-base font-medium tracking-tight text-ink sm:text-xl">
            {agent.agentName}
          </span>
        </Link>

        <nav className="flex flex-none items-center gap-5 md:gap-8" aria-label="Sections">
          {NAV.map((item) =>
            item.isPage ? (
              <Link key={item.href} href={item.href} className={navClass(item.alwaysVisible)}>
                {item.label}
              </Link>
            ) : (
              <a key={item.href} href={item.href} className={navClass(item.alwaysVisible)}>
                {item.label}
              </a>
            ),
          )}
        </nav>

        <div className="flex flex-none items-center gap-2 sm:gap-3">
          <a
            href={telHref(agent.phone)}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3 py-2.5 text-sm font-semibold text-ink transition hover:border-ink/40 sm:px-4"
            aria-label={`Call ${agent.agentName} at ${agent.phone}`}
          >
            <PhoneIcon className="h-4 w-4 flex-none text-[color:var(--brand-color)]" />
            <span className="whitespace-nowrap">{agent.phone}</span>
          </a>

          <a
            href="/#lead-form"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-ink/85 sm:inline-flex"
          >
            Free Valuation
          </a>
        </div>
      </div>
    </header>
  );
}
