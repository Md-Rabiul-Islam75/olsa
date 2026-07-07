import Link from "next/link";
import Image from "next/image";
import { footerCols, socials, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="bg-navy-footer text-white">
      <div className="mx-auto grid max-w-[1180px] grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-10 px-4 pb-9 pt-12 sm:px-6 lg:px-12 lg:pt-[72px]">
        <div>
          <Image
            src="/assets/images/logo.png"
            alt="OLsA"
            width={52}
            height={52}
            className="block rounded-full bg-white"
          />
          <p className="mb-[18px] mt-3.5 max-w-[240px] text-sm leading-[1.6] text-white/60">
            Uniting Generations of Laboratorians Since {site.established}
          </p>
          <div className="flex gap-2.5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/20 text-[13px] font-bold text-white no-underline transition-all hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                {s.glyph}
              </a>
            ))}
          </div>
        </div>

        {footerCols.map((col) => (
          <div key={col.title}>
            <div className="mb-4 text-[12.5px] font-bold uppercase tracking-[0.12em] text-gold">
              {col.title}
            </div>
            {col.links.map((lnk) => (
              <Link
                key={lnk.label}
                href={lnk.href}
                className="block py-1.5 text-sm text-white/70 no-underline transition-all hover:pl-1.5 hover:text-gold"
              >
                {lnk.label}
              </Link>
            ))}
          </div>
        ))}
      </div>

      <div className="border-t border-gold/30">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-4 px-4 py-5 sm:px-6 lg:px-12">
          <span className="text-[13px] text-white/55">
            © {new Date().getFullYear()} {site.fullName} ({site.name}). All rights
            reserved.
          </span>
          <span className="flex items-center gap-[7px] text-[13px] text-white/55">
            <span className="inline-block h-[7px] w-[7px] rounded-full bg-gold" />
            <strong className="font-bold text-white">{site.pageViews}</strong> page
            views
          </span>
        </div>
      </div>
    </footer>
  );
}
