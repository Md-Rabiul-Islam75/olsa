import { Inter, Hind_Siliguri } from "next/font/google";

/**
 * Inter — the primary UI typeface across the whole site.
 * Hind Siliguri — Bengali script (motto "আলো আরও আলো", Constitution headings).
 * Loaded via next/font so weights are self-hosted and there is no layout shift.
 */
export const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bengali",
  display: "swap",
});
