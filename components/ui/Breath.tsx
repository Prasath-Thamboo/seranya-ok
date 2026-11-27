/**
 * Éléments de signature « souffle » de la refonte v2. Pur CSS (aucun JS) :
 * rendus côté serveur, coupés automatiquement si prefers-reduced-motion.
 */

/** Anneaux concentriques qui se dilatent et se contractent sur un cycle de 8 s. */
export function BreathRings({
  className = "",
  tone = "accent",
}: {
  className?: string;
  tone?: "accent" | "light";
}) {
  const ring = tone === "light" ? "border-page/15" : "border-accent/15";
  const fill = tone === "light" ? "bg-page/[0.04]" : "bg-accent/[0.05]";
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      <div className={`absolute inset-0 rounded-full border ${ring} ${fill} animate-breath`} />
      <div
        className={`absolute inset-[12%] rounded-full border ${ring} animate-breath`}
        style={{ animationDelay: "-0.6s" }}
      />
      <div
        className={`absolute inset-[24%] rounded-full border ${ring} ${fill} animate-breath`}
        style={{ animationDelay: "-1.2s" }}
      />
    </div>
  );
}

/** Pastille « Inspirez / Expirez » synchronisée sur le même cycle de 8 s. */
export function BreathGuide({
  inLabel,
  outLabel,
  hint,
  className = "",
}: {
  inLabel: string;
  outLabel: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <span className="relative flex h-12 w-12 flex-shrink-0 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-accent/15 animate-breath" />
        <span className="absolute inset-[30%] rounded-full bg-accent animate-breath" />
      </span>
      <span className="flex flex-col">
        <span className="relative h-6 font-serif text-lg italic text-ink" aria-hidden>
          <span className="absolute left-0 top-0 whitespace-nowrap animate-breath-in">{inLabel}…</span>
          <span className="absolute left-0 top-0 whitespace-nowrap animate-breath-out">{outLabel}…</span>
        </span>
        {hint && <span className="text-xs text-ink-muted">{hint}</span>}
      </span>
    </div>
  );
}

/** Texte circulaire en rotation très lente, avec le logo au centre. */
export function RotatingSeal({
  text,
  className = "",
  children,
}: {
  text: string;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div aria-hidden className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-spin-slow">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current font-sans text-[13px] uppercase" style={{ letterSpacing: "0.3em" }}>
          <textPath href="#seal-circle" textLength="486" lengthAdjust="spacing">{text}</textPath>
        </text>
      </svg>
      {children}
    </div>
  );
}

/** Petit ornement : fleur de lotus au trait, pour ponctuer une section. */
export function LotusMark({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 64 32" fill="none" stroke="currentColor" strokeWidth="1.1" className={className}>
      <path d="M32 30C27 22 27 12 32 3c5 9 5 19 0 27Z" />
      <path d="M32 30c-6-4-13-6-20-5 3 5 10 7 20 5Z" />
      <path d="M32 30c6-4 13-6 20-5-3 5-10 7-20 5Z" />
      <path d="M31 29C24 25 19 18 18 9c7 3 11 10 13 20Z" />
      <path d="M33 29c7-4 12-11 13-20-7 3-11 10-13 20Z" />
    </svg>
  );
}
