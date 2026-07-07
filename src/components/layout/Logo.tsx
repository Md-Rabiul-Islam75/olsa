import Link from "next/link";
import Image from "next/image";
import { clsx } from "clsx";

/**
 * The circular OLsA crest. Falls back to the "OLsA" wordmark styling used on the
 * auth / legal pages via the `variant` prop.
 */
export function Logo({
  size = 74,
  href = "/",
  variant = "image",
  className,
}: {
  size?: number;
  href?: string;
  variant?: "image" | "wordmark";
  className?: string;
}) {
  if (variant === "wordmark") {
    return (
      <Link
        href={href}
        aria-label="OLsA — Old Laboratorians Association"
        className={clsx(
          "font-extrabold tracking-[-0.04em] text-navy no-underline",
          className,
        )}
        style={{ fontSize: size * 0.34 }}
      >
        OL<span className="text-gold">s</span>A
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label="OLsA — Old Laboratorians Association"
      className={clsx("block flex-none", className)}
    >
      <Image
        src="/assets/images/logo.png"
        alt="OLsA — Old Laboratorians Association"
        width={size}
        height={size}
        priority
        className="block rounded-full bg-white shadow-[0_2px_10px_rgba(0,0,0,0.12)]"
      />
    </Link>
  );
}
