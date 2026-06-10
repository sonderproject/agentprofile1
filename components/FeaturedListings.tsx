import { agent, type ListingStatus } from "@/config/agent";
import { AgentImage } from "./AgentImage";
import { BathIcon, BedIcon, RulerIcon } from "./icons";

const statusStyles: Record<ListingStatus, string> = {
  Active: "bg-emerald-600 text-white",
  Pending: "bg-amber-500 text-white",
  Sold: "bg-gray-800 text-white",
};

/** Grid of listing cards. Photos fall back to exact-sized gray placeholders. */
export function FeaturedListings() {
  if (agent.featuredListings.length === 0) return null;

  return (
    <section id="listings" className="scroll-anchor bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="reveal mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Featured Listings
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            A selection of homes I&apos;m representing across the area.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {agent.featuredListings.map((listing) => (
            <article
              key={listing.address}
              className="reveal group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:shadow-md"
            >
              <div className="relative">
                <AgentImage
                  src={listing.photo}
                  alt={listing.address}
                  width={800}
                  height={600}
                  label="Listing Photo"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full"
                />
                <span
                  className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold shadow-sm ${statusStyles[listing.status]}`}
                >
                  {listing.status}
                </span>
              </div>

              <div className="p-5">
                <p
                  className="text-xl font-bold tracking-tight"
                  style={{ color: "var(--brand-color)" }}
                >
                  {listing.price}
                </p>
                <p className="mt-1 text-sm font-medium text-gray-900">
                  {listing.address}
                </p>

                <dl className="mt-4 flex items-center gap-4 border-t border-gray-100 pt-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <BedIcon className="h-4 w-4 text-gray-400" />
                    <dt className="sr-only">Bedrooms</dt>
                    <dd>
                      <span className="font-semibold text-gray-900">{listing.beds}</span> bd
                    </dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <BathIcon className="h-4 w-4 text-gray-400" />
                    <dt className="sr-only">Bathrooms</dt>
                    <dd>
                      <span className="font-semibold text-gray-900">{listing.baths}</span> ba
                    </dd>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <RulerIcon className="h-4 w-4 text-gray-400" />
                    <dt className="sr-only">Square feet</dt>
                    <dd>
                      <span className="font-semibold text-gray-900">
                        {listing.sqft.toLocaleString()}
                      </span>{" "}
                      sqft
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>

        <div className="reveal mt-12 text-center">
          <a
            href="#lead-form"
            className="inline-flex items-center justify-center rounded-full px-7 py-4 text-base font-semibold shadow-sm transition hover:opacity-90"
            style={{
              backgroundColor: "var(--brand-color)",
              color: "var(--brand-on)",
            }}
          >
            Ask About a Listing
          </a>
        </div>
      </div>
    </section>
  );
}
