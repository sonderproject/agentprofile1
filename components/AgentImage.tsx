import Image from "next/image";
import { publicFileExists } from "@/lib/publicFile";
import { HouseIcon } from "./icons";

interface AgentImageProps {
  src: string;
  alt: string;
  /** Intended final image width in px — shown on the placeholder label. */
  width: number;
  /** Intended final image height in px — shown on the placeholder label. */
  height: number;
  /** Short noun shown on the placeholder, e.g. "Agent Headshot". */
  label: string;
  className?: string;
  /** Forwarded to next/image for above-the-fold images. */
  priority?: boolean;
  /** Forwarded to next/image for responsive sizing. */
  sizes?: string;
  /** Rounded corners etc. applied to both real image and placeholder wrapper. */
  rounded?: string;
}

/**
 * Renders an optimized next/image when the client has supplied a real file in
 * /public, otherwise a neutral placeholder showing the exact dimensions the
 * client should hand off. Swapping in a real photo requires no code change —
 * just drop the file at the configured path.
 */
export function AgentImage({
  src,
  alt,
  width,
  height,
  label,
  className = "",
  priority = false,
  sizes,
  rounded = "",
}: AgentImageProps) {
  const hasReal = publicFileExists(src);

  if (hasReal) {
    return (
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        sizes={sizes}
        className={`${rounded} ${className}`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${label} placeholder, ${width} by ${height} pixels`}
      className={`flex flex-col items-center justify-center gap-3 bg-ink/[0.06] text-ink/40 ring-1 ring-inset ring-ink/10 ${rounded} ${className}`}
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      <HouseIcon className="h-10 w-10" />
      <div className="text-center">
        <p className="text-[11px] font-medium uppercase tracking-widest2 text-ink/50">
          {label}
        </p>
        <p className="mt-1 font-display text-sm italic tabular-nums text-ink/40">
          {width} × {height}
        </p>
      </div>
    </div>
  );
}
