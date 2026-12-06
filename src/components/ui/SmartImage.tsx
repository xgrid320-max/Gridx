const PLACEHOLDER_PREFIX = "placeholder://";

/**
 * Renders a real photo normally. For content GridX hasn't supplied yet, the
 * seed data uses a "placeholder://Label" src instead of a stock photo —
 * this draws an honest "add photo" slot naming what belongs there, so the
 * site never ships fake AI-generated visuals standing in for real work.
 */
export function SmartImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  if (src.startsWith(PLACEHOLDER_PREFIX)) {
    const label = src.slice(PLACEHOLDER_PREFIX.length);
    return (
      <div
        className={`flex items-center justify-center bg-navy-elevated border border-white/10 ${className}`}
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <span className="font-mono text-[10px] tracking-widest text-ink-secondary text-center px-4 uppercase">
          add photo
          <br />
          {label}
        </span>
      </div>
    );
  }

  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} loading="lazy" />;
}
