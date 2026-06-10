import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { EqualHousingIcon, PhoneIcon, SocialIcon } from "./icons";

/** Footer: giant serif name, contact info, socials, equal housing, license. */
export function Footer() {
  const socials = Object.entries(agent.socialLinks).filter(
    ([, url]) => Boolean(url),
  ) as [keyof typeof agent.socialLinks, string][];

  return (
    <footer className="overflow-hidden border-t border-cream/10 bg-ink text-cream/70">
      <div className="mx-auto max-w-7xl px-5 pb-28 pt-16 sm:px-8 sm:pb-16">
        {/* Oversized decorative wordmark. Clipped so the oversized, non-wrapping
            text can never push the page wider than the viewport on mobile. */}
        <p
          aria-hidden="true"
          className="select-none truncate font-display text-[clamp(2.25rem,11vw,9.5rem)] font-medium leading-none tracking-tight text-cream/[0.13]"
        >
          {agent.agentName}
        </p>

        <div className="mt-12 grid gap-10 border-t border-cream/10 pt-12 md:grid-cols-3">
          <div>
            <p className="font-display text-lg font-medium text-cream">
              {agent.agentName}
            </p>
            <p className="mt-1 text-sm text-cream/50">{agent.title}</p>
            <p className="text-sm text-cream/50">{agent.brokerage}</p>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-cream/40">
              Contact
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={telHref(agent.phone)}
                  className="link-underline inline-flex items-center gap-2 transition hover:text-cream"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {agent.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agent.email}`}
                  className="link-underline transition hover:text-cream"
                >
                  {agent.email}
                </a>
              </li>
              <li className="text-cream/45">{agent.serviceAreas.join(" · ")}</li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-medium uppercase tracking-widest2 text-cream/40">
              Follow
            </p>
            {socials.length > 0 && (
              <div className="mt-4 flex gap-3">
                {socials.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${agent.agentName} on ${name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/60 transition hover:border-cream/40 hover:text-cream"
                  >
                    <SocialIcon name={name} className="h-[18px] w-[18px]" />
                  </a>
                ))}
              </div>
            )}
            <a
              href="#lead-form"
              className="mt-6 inline-flex rounded-full px-6 py-3 text-sm font-medium transition hover:opacity-90"
              style={{
                backgroundColor: "var(--brand-color)",
                color: "var(--brand-on)",
              }}
            >
              Get a Free Valuation
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-6 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <EqualHousingIcon className="h-9 w-9 flex-none text-cream/40" />
            <p className="max-w-md text-xs leading-relaxed text-cream/40">
              Equal Housing Opportunity. {agent.brokerage}. License{" "}
              {agent.licenseNumber}. All information deemed reliable but not
              guaranteed.
            </p>
          </div>
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} {agent.agentName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
