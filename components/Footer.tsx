import { agent } from "@/config/agent";
import { telHref } from "@/lib/phone";
import { EqualHousingIcon, PhoneIcon, SocialIcon } from "./icons";

/** Footer: contact info, social links, equal-housing logo, license number. */
export function Footer() {
  const socials = Object.entries(agent.socialLinks).filter(
    ([, url]) => Boolean(url),
  ) as [keyof typeof agent.socialLinks, string][];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="mx-auto max-w-6xl px-4 pb-28 pt-14 sm:px-6 sm:pb-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-lg font-semibold text-white">{agent.agentName}</p>
            <p className="mt-1 text-sm text-gray-400">{agent.title}</p>
            <p className="text-sm text-gray-400">{agent.brokerage}</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Contact
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={telHref(agent.phone)}
                  className="inline-flex items-center gap-2 transition hover:text-white"
                >
                  <PhoneIcon className="h-4 w-4" />
                  {agent.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${agent.email}`}
                  className="transition hover:text-white"
                >
                  {agent.email}
                </a>
              </li>
              <li className="text-gray-400">{agent.serviceAreas.join(" · ")}</li>
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
              Follow
            </p>
            {socials.length > 0 && (
              <div className="mt-3 flex gap-3">
                {socials.map(([name, url]) => (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${agent.agentName} on ${name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-800 text-gray-300 transition hover:bg-gray-700 hover:text-white"
                  >
                    <SocialIcon name={name} className="h-5 w-5" />
                  </a>
                ))}
              </div>
            )}
            <a
              href="#lead-form"
              className="mt-5 inline-flex rounded-full px-5 py-2.5 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: "var(--brand-color)",
                color: "var(--brand-on)",
              }}
            >
              Get a Free Valuation
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-6 border-t border-gray-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <EqualHousingIcon className="h-9 w-9 flex-none text-gray-400" />
            <p className="max-w-md text-xs leading-relaxed text-gray-500">
              Equal Housing Opportunity. {agent.brokerage}. License{" "}
              {agent.licenseNumber}. All information deemed reliable but not
              guaranteed.
            </p>
          </div>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} {agent.agentName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
