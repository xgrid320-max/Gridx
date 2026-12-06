import Image from "next/image";

/**
 * Wraps next/image so admin-entered content never crashes the page:
 * - "placeholder://Some label" renders a labeled placeholder box instead of
 *   calling next/image with a URL that doesn't exist.
 * - anything else that isn't a valid absolute URL or root-relative path also
 *   falls back to a placeholder box, labeled with the raw value.
 */
export default function SmartImage({
  src,
  alt,
  fill,
  sizes,
  className,
  priority,
}: {
  src: string | undefined | null;
  alt: string;
  fill?: boolean;
  sizes?: string;
  className?: string;
  priority?: boolean;
}) {
  const label = src?.startsWith("placeholder://") ? src.slice("placeholder://".length) : null;
  const isUsable = !!src && !label && (src.startsWith("/") || /^https?:\/\//.test(src));

  if (!isUsable) {
    return (
      <div
        className={`flex items-center justify-center border border-dashed border-white/15 bg-white/5 p-4 text-center text-xs text-gx-white/40 ${
          fill ? "absolute inset-0" : "aspect-[4/3] w-full"
        } ${className ?? ""}`}
      >
        {label || alt}
      </div>
    );
  }

  return (
    <Image src={src} alt={alt} fill={fill} sizes={sizes} className={className} priority={priority} />
  );
}
