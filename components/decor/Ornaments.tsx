import type { CSSProperties } from "react";

/* A small, symmetric lotus mark drawn in SVG. */
export function LotusMark({
  className = "",
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 64 40" className={className} style={style} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 36 C32 22 32 14 32 6 C26 14 24 24 32 36 C40 24 38 14 32 6" />
        <path d="M32 36 C22 30 14 28 8 30 C12 22 22 22 32 36" />
        <path d="M32 36 C42 30 50 28 56 30 C52 22 42 22 32 36" />
        <path d="M32 36 C16 36 8 33 4 30" opacity="0.5" />
        <path d="M32 36 C48 36 56 33 60 30" opacity="0.5" />
      </g>
    </svg>
  );
}

/* Horizontal divider: gold rules flanking a central lotus. */
export function LotusDivider({
  className = "",
  tone = "gold",
}: {
  className?: string;
  tone?: "gold" | "cream";
}) {
  const line =
    tone === "gold"
      ? "from-transparent via-gold-500 to-transparent"
      : "from-transparent via-cream-200/70 to-transparent";
  const mark = tone === "gold" ? "text-gold-500" : "text-cream-200/80";
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <span className={`h-px w-16 bg-gradient-to-r sm:w-24 ${line}`} />
      <LotusMark className={`h-5 w-8 ${mark}`} />
      <span className={`h-px w-16 bg-gradient-to-r sm:w-24 ${line}`} />
    </div>
  );
}

/* Om glyph styled. */
export function Om({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display leading-none ${className}`} aria-hidden="true">
      ॐ
    </span>
  );
}

/* Concentric decorative ring — used as a soft background accent. */
export function MandalaRing({
  className = "",
  spin = false,
}: {
  className?: string;
  spin?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`${className} ${spin ? "animate-spin-slow" : ""}`}
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor">
        <circle cx="100" cy="100" r="94" strokeWidth="1" strokeDasharray="2 6" />
        <circle cx="100" cy="100" r="78" strokeWidth="1.5" />
        <circle cx="100" cy="100" r="62" strokeWidth="1" strokeDasharray="1 5" />
        {/* Tick marks: one static line repeated with INTEGER rotation so the
            SVG is byte-identical on server and client (no float math at render,
            hence no hydration mismatch). */}
        {Array.from({ length: 24 }).map((_, i) => (
          <line
            key={i}
            x1="100"
            y1="12"
            x2="100"
            y2="22"
            strokeWidth="1.2"
            transform={`rotate(${i * 15} 100 100)`}
          />
        ))}
      </g>
    </svg>
  );
}

/*
  Temple border strip — a repeating row of stylised temple arches / triangles,
  reminiscent of South-Indian gopuram trim. Renders full width.
*/
export function TempleBorder({
  className = "",
  patternId = "temple-trim",
}: {
  className?: string;
  patternId?: string;
}) {
  return (
    <div
      className={`pointer-events-none w-full overflow-hidden leading-[0] ${className}`}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="16"
        className="block"
      >
        <defs>
          <pattern id={patternId} width="16" height="16" patternUnits="userSpaceOnUse">
            <path
              d="M0 16 L8 2 L16 16 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
            <circle cx="8" cy="6" r="1.1" fill="currentColor" />
          </pattern>
        </defs>
        <rect width="100%" height="16" fill={`url(#${patternId})`} />
      </svg>
    </div>
  );
}

/* Subtle dotted-paisley corner flourish. */
export function CornerFlourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
        <path d="M4 116 C4 60 60 4 116 4" opacity="0.6" />
        <path d="M4 96 C4 50 50 4 96 4" opacity="0.4" />
        <circle cx="30" cy="30" r="3" fill="currentColor" stroke="none" />
        <circle cx="18" cy="48" r="2" fill="currentColor" stroke="none" />
        <circle cx="48" cy="18" r="2" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}
