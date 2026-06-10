/**
 * Pick a readable text color (near-black or white) for a given hex background,
 * using the relative-luminance contrast heuristic. Keeps brand-colored buttons
 * legible regardless of the accent the client chooses.
 */
export function readableTextColor(hex: string): "#ffffff" | "#111827" {
  const normalized = hex.replace("#", "");
  const full =
    normalized.length === 3
      ? normalized
          .split("")
          .map((c) => c + c)
          .join("")
      : normalized;

  const r = parseInt(full.slice(0, 2), 16) || 0;
  const g = parseInt(full.slice(2, 4), 16) || 0;
  const b = parseInt(full.slice(4, 6), 16) || 0;

  // Perceived luminance (sRGB-weighted).
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.6 ? "#111827" : "#ffffff";
}
