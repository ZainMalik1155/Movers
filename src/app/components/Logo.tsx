export default function Logo({ className = "h-10 w-auto", mono = false }: { className?: string; mono?: boolean }) {
  const ink = mono ? "currentColor" : "var(--ink)";
  const brass = mono ? "currentColor" : "var(--brass)";
  const forest = mono ? "currentColor" : "var(--forest)";

  return (
    <svg viewBox="0 0 260 64" className={className} aria-label="Murray's Moving & Storage" fill="none">
      {/* MONOGRAM — interlocking M & S in a brass-ringed seal */}
      <g transform="translate(2,4)">
        {/* Outer brass ring */}
        <circle cx="28" cy="28" r="27" stroke={brass} strokeWidth="1" />
        {/* Inner forest disc */}
        <circle cx="28" cy="28" r="23" fill={forest} />
        {/* M strokes — bold, geometric */}
        <path
          d="M14 40 V18 L21 30 L28 18 L35 30 L42 18 V40"
          fill="none"
          stroke={brass}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Tiny S beneath baseline */}
        <path
          d="M22 46 q3 -2 6 0 t6 0"
          fill="none"
          stroke={brass}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        {/* Top date tick */}
        <text x="28" y="11" textAnchor="middle" fontSize="5.5" letterSpacing="0.25em" fontFamily="JetBrains Mono, monospace" fill={brass}>1978</text>
      </g>

      {/* WORDMARK */}
      <g>
        <text
          x="68" y="32"
          fontFamily="Fraunces, serif"
          fontSize="26" fontWeight="500"
          fill={ink}
          letterSpacing="-0.02em"
        >
          Murray<tspan fill={brass} fontStyle="italic">'s</tspan>
        </text>
        <text
          x="68" y="50"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8"
          letterSpacing="0.32em"
          fill={mono ? "currentColor" : "var(--muted-foreground)"}
        >
          MOVING · STORAGE · CO.
        </text>
        {/* tiny brass dot detail */}
        <circle cx="64" cy="46" r="1.4" fill={brass} />
      </g>
    </svg>
  );
}
