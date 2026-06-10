import { agent } from "@/config/agent";

/**
 * Full-bleed dark marquee strip. CSS-only infinite scroll (no JS, respects
 * reduced motion). Content is composed from config, so it adapts per client.
 */
export function Marquee() {
  const items = [
    "Buying",
    "Selling",
    "Relocating",
    "Investing",
    `${agent.homesSold.toLocaleString()}+ Homes Sold`,
    ...agent.serviceAreas,
    "Free Home Valuations",
  ];

  const Row = ({ ariaHidden = false }: { ariaHidden?: boolean }) => (
    <div
      aria-hidden={ariaHidden || undefined}
      className="flex flex-none items-center"
    >
      {items.map((item, i) => (
        <span key={`${item}-${i}`} className="flex items-center">
          <span className="whitespace-nowrap px-6 font-display text-xl font-light italic text-cream/90 sm:px-8 sm:text-2xl">
            {item}
          </span>
          <span
            aria-hidden="true"
            className="text-sm"
            style={{ color: "var(--brand-color)" }}
          >
            ✦
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-5">
      <div className="marquee-track">
        <Row />
        <Row ariaHidden />
      </div>
    </div>
  );
}
