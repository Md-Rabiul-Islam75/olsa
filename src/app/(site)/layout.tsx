import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

/**
 * Chrome for the public marketing pages: transparent-over-hero header + footer.
 * Auth (/login), the member dashboard (/portal) and the solid-header legal page
 * (/data-deletion) sit outside this group and supply their own chrome.
 */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  );
}
