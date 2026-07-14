const DOTS = [
  { cx: 178, cy: 128, r: 42, fill: "hsl(var(--dot-red))" },
  { cx: 322, cy: 216, r: 38, fill: "hsl(var(--dot-amber))" },
  { cx: 200, cy: 302, r: 42, fill: "hsl(var(--dot-teal))" },
  { cx: 330, cy: 390, r: 38, fill: "hsl(var(--dot-purple))" },
];

const points = DOTS.map((d) => `${d.cx},${d.cy}`).join(" ");

interface MarkProps {
  className?: string;
  /** Line + dots on a transparent background */
  title?: string;
}

/** The four connected dots, transparent background — for headers, footers, accents. */
export const DotsMark = ({ className, title = "Connect Di Dots" }: MarkProps) => (
  <svg viewBox="60 40 390 430" className={className} role="img" aria-label={title}>
    <polyline
      points={points}
      fill="none"
      stroke="hsl(var(--foreground))"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {DOTS.map((d) => (
      <circle key={d.fill} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
    ))}
  </svg>
);

/** The full app-icon style logo: rounded black tile with the connected dots. */
export const LogoTile = ({ className, title = "Connect Di Dots" }: MarkProps) => (
  <svg viewBox="0 0 512 512" className={className} role="img" aria-label={title}>
    <rect x="6" y="6" width="500" height="500" rx="118" fill="hsl(240 8% 7%)" />
    <polyline
      points={points}
      fill="none"
      stroke="hsl(40 22% 96%)"
      strokeWidth={16}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {DOTS.map((d) => (
      <circle key={d.fill} cx={d.cx} cy={d.cy} r={d.r} fill={d.fill} />
    ))}
  </svg>
);

/** Inline row of the four brand dots — used as a section divider motif. */
export const DotsDivider = ({ className }: { className?: string }) => (
  <div className={`flex items-center justify-center gap-3 ${className ?? ""}`} aria-hidden="true">
    <span className="h-1.5 w-1.5 rounded-full bg-dot-red" />
    <span className="h-1.5 w-1.5 rounded-full bg-dot-amber" />
    <span className="h-1.5 w-1.5 rounded-full bg-dot-teal" />
    <span className="h-1.5 w-1.5 rounded-full bg-dot-purple" />
  </div>
);
