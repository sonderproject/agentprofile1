/** Numbered editorial micro-label, e.g. "( 01 ) — Featured Listings". */
export function SectionLabel({
  index,
  children,
  tone = "light",
}: {
  index: string;
  children: React.ReactNode;
  /** "light" = on cream backgrounds, "dark" = on ink backgrounds. */
  tone?: "light" | "dark";
}) {
  const color = tone === "light" ? "text-ink/50" : "text-cream/50";
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-widest2 ${color}`}
    >
      <span className="tabular-nums">( {index} )</span>
      <span
        aria-hidden="true"
        className={`h-px w-8 ${tone === "light" ? "bg-ink/25" : "bg-cream/25"}`}
      />
      {children}
    </p>
  );
}
