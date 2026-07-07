import Link from "next/link";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-navy-deep px-6 text-center">
      <div aria-hidden className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_20%,rgba(201,168,76,0.14),transparent_55%)]" />
        <div className="hero-grid-mask absolute inset-0 opacity-[0.05]" />
      </div>
      <div className="relative">
        <div className="text-[clamp(90px,18vw,160px)] font-extrabold leading-none tracking-[-0.04em] text-white">
          4<span className="text-gold">0</span>4
        </div>
        <div className="eyebrow mt-2">Page not found</div>
        <p className="mx-auto mt-5 max-w-[440px] text-[17px] leading-[1.6] text-white/70">
          This corridor doesn&apos;t lead anywhere. Let&apos;s get you back to the
          brotherhood.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3.5">
          <Button href="/" variant="gold" size="lg">
            Back to home
          </Button>
          <Button href="/albums" variant="ghostLight" size="lg">
            Browse albums
          </Button>
        </div>
        <Link
          href="/"
          className="mt-8 inline-block font-bengali text-sm text-white/50 no-underline"
        >
          আলো আরও আলো
        </Link>
      </div>
    </main>
  );
}
