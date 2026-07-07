import Link from "next/link";
import { clsx } from "clsx";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "gold" | "navy" | "ghost" | "ghostLight";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[10px] font-bold text-center no-underline transition-transform transition-shadow duration-150 active:scale-[0.97] cursor-pointer";

const variants: Record<Variant, string> = {
  gold: "bg-gold text-[#1a1505] shadow-[0_8px_28px_rgba(201,168,76,0.4)] hover:scale-[1.03] hover:shadow-[0_12px_36px_rgba(201,168,76,0.55)]",
  navy: "bg-navy text-white border-[1.5px] border-gold shadow-[0_4px_14px_rgba(26,58,107,0.25)] hover:scale-[1.03] hover:shadow-[0_8px_22px_rgba(26,58,107,0.35)]",
  ghost:
    "text-navy border-[1.5px] border-line font-semibold hover:border-gold hover:text-gold",
  ghostLight:
    "text-white border-[1.5px] border-white/50 font-semibold hover:border-white hover:bg-white/10 hover:scale-[1.03]",
};

const sizes: Record<Size, string> = {
  md: "px-[18px] py-[10px] text-sm",
  lg: "px-7 py-[15px] text-[15.5px]",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<typeof Link>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "gold", size = "md", className, children } = props;
  const cls = clsx(base, variants[variant], sizes[size], className);

  if ("href" in props && props.href !== undefined) {
    const { href, variant: _v, size: _s, className: _c, children: _ch, ...rest } =
      props;
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } =
    props as ButtonAsButton;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
