import { agent, type ListingStatus } from "@/config/agent";
import { AgentImage } from "./AgentImage";
import { SectionLabel } from "./SectionLabel";
import { ArrowDownIcon, BathIcon, BedIcon, RulerIcon } from "./icons";

const statusStyles: Record<ListingStatus, string> = {
  Active: "border-ink/15 bg-cream text-ink",
  Pending: "border-amber-600/30 bg-amber-50 text-amber-800",
  Sold: "border-ink bg-ink text-cream",
};

/** Editorial grid of listing cards with hover zoom and minimal status tags. */
export function FeaturedListings() {
  if (agent.featuredListings.length === 0) return null;

  return (
    <section id="listings" className="scroll-anchor">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="reveal flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="01">Featured Listings</SectionLabel>
            <h2 className="mt-5 font-display text-4xl font-medium tracking-tight text-ink sm:text-5xl">
              Currently <em className="font-light italic">representing</em>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-ink/55">
            Touring one of these — or one you found somewhere else?{" "}
            <a href="#lead-form" className="link-underline font-medium text-ink">
              Ask me about it.
            </a>
          </p>
        </div>

        <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {agent.featuredListings.map((listing, i) => (
            <article key={listing.address} className="reveal group">
              <div className="card-zoom relative rounded-2xl">
                <AgentImage
                  src={listing.photo}
                  alt={listing.address}
                  width={800}
                  height={600}
                  label="Listing Photo"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  rounded="rounded-2xl"
                  className="zoomable w-full"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-widest2 backdrop-blur-sm ${statusStyles[listing.status]}`}
                >
                  {listing.status}
                </span>
                <span className="absolute right-3 top-3 rounded-full bg-cream/80 px-2.5 py-1 font-display text-xs italic text-ink/70 backdrop-blur-sm tabular-nums">
                  0{i + 1}
                </span>
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-ink/15 pt-4">
                <p className="font-display text-2xl font-medium tracking-tight text-ink">
                  {listing.price}
                </p>
                <p className="truncate text-right text-sm text-ink/60">
                  {listing.address}
                </p>
              </div>

              <dl className="mt-3 flex items-center gap-5 text-sm text-ink/60">
                <div className="flex items-center gap-1.5">
                  <BedIcon className="h-4 w-4 text-ink/35" />
                  <dt className="sr-only">Bedrooms</dt>
                  <dd>
                    <span className="font-medium text-ink">{listing.beds}</span> bd
                  </dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <BathIcon className="h-4 w-4 text-ink/35" />
                  <dt className="sr-only">Bathrooms</dt>
                  <dd>
                    <span className="font-medium text-ink">{listing.baths}</span> ba
                  </dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <RulerIcon className="h-4 w-4 text-ink/35" />
                  <dt className="sr-only">Square feet</dt>
                  <dd>
                    <span className="font-medium text-ink">
                      {listing.sqft.toLocaleString()}
                    </span>{" "}
                    sqft
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>

        <div className="reveal mt-16 text-center">
          <a
            href="#lead-form"
            className="btn-arrow inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-8 py-4 text-base font-medium text-cream transition hover:bg-ink/85"
          >
            Ask About a Listing
            <ArrowDownIcon className="arrow h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
