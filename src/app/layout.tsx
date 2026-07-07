import type { Metadata } from "next";
import { inter, hindSiliguri } from "@/lib/fonts";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://laboratorians.net"),
  title: {
    default: `${site.name} — ${site.fullName}`,
    template: `%s · ${site.name}`,
  },
  description:
    "One School. One Brotherhood. A Lifetime of Bonds. The alumni network of Government Laboratory High School, Dhaka — established 1961.",
  openGraph: {
    title: `${site.name} — ${site.fullName}`,
    description:
      "Celebrating 65 years of Laboratorians — across generations, across borders.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${hindSiliguri.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
