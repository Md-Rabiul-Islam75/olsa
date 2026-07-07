import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";

export const metadata = {
  title: "User Data Deletion Policy",
};

type Section = {
  num: number;
  title: string;
  body: string[];
  list?: string[];
};

const sections: Section[] = [
  {
    num: 1,
    title: "Who Can Request Deletion",
    body: [
      "Any registered member of the Old Laboratorians Association, or a verified representative acting on their behalf, may request deletion of their personal data. Requests must be made from — or confirmed by — the email address associated with the account so that we can be certain the request is genuine.",
    ],
  },
  {
    num: 2,
    title: "What We Delete",
    body: [
      "When a deletion request is verified and processed, we permanently remove the personal data we hold about you, including:",
    ],
    list: [
      "Profile information such as your name, contact details, address, date of birth, and bio.",
      "Professional details including job title, employer, industry, and any uploaded résumé.",
      "Social links, profile photo, and your listing in the alumni directory.",
      "Account credentials and login history.",
    ],
  },
  {
    num: 3,
    title: "What We May Retain",
    body: [
      "Certain records may be retained where we have a legal obligation or legitimate interest to keep them. These include:",
    ],
    list: [
      "Financial and donation records, where retention is required by tax or audit law.",
      "Anonymised, aggregate statistics that can no longer identify you.",
      "Records reasonably necessary to resolve disputes or enforce our agreements.",
    ],
  },
  {
    num: 4,
    title: "Identity Verification",
    body: [
      "Before processing any deletion request, we verify the identity of the requester using the registered email address, batch code, or membership details on file. We will not action a request that we are unable to verify, in order to protect members from fraudulent deletion attempts.",
    ],
  },
  {
    num: 5,
    title: "Processing Timeline",
    body: [
      "Verified requests are processed within 30 working days. If we anticipate a delay, we will notify you and explain the reason. Once your data has been removed, we send a confirmation to your registered email address.",
    ],
  },
  {
    num: 6,
    title: "Third-Party Services",
    body: [
      "Where your data has been shared with the service providers who help us operate — such as email delivery and payment processors — we instruct them to delete it as well. Some providers may retain limited records briefly under their own legal obligations before erasing them.",
    ],
  },
];

export default function DataDeletionPage() {
  return (
    <>
      <Header solid />

      <main className="bg-cloud pb-[clamp(64px,9vw,110px)] pt-[calc(var(--header-h)+clamp(40px,6vw,72px))]">
        <Container width="prose">
          {/* intro */}
          <Reveal>
            <div className="eyebrow mb-3">Legal</div>
            <h1 className="m-0 text-[clamp(30px,4.5vw,42px)] font-extrabold tracking-[-0.02em] text-navy">
              User Data Deletion Policy
            </h1>
            <div className="mt-4 text-[13.5px] font-semibold uppercase tracking-[0.08em] text-muted-2">
              Effective Date: May 08, 2026
            </div>
            <p className="mt-6 text-[16.5px] leading-[1.75] text-ink-2">
              This policy explains how members of the Old Laboratorians
              Association (OLsA) may request deletion of their personal data,
              what will be removed, and what we are obligated to retain.
            </p>
          </Reveal>

          {/* sections */}
          <div className="mt-12 flex flex-col gap-9">
            {sections.map((s) => (
              <Reveal key={s.num}>
                <section className="border-l-[3px] border-gold pl-6">
                  <h2 className="m-0 text-[21px] font-bold tracking-[-0.01em] text-navy">
                    {s.num}. {s.title}
                  </h2>
                  {s.body.map((p, i) => (
                    <p
                      key={i}
                      className="mt-4 text-[15.5px] leading-[1.75] text-ink-2"
                    >
                      {p}
                    </p>
                  ))}
                  {s.list ? (
                    <ul className="mt-4 flex flex-col gap-2.5">
                      {s.list.map((item) => (
                        <li
                          key={item}
                          className="relative pl-6 text-[15.5px] leading-[1.65] text-ink-2 before:absolute before:left-0 before:top-[9px] before:h-[7px] before:w-[7px] before:rounded-full before:bg-gold"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </section>
              </Reveal>
            ))}
          </div>

          {/* request CTA card */}
          <Reveal>
            <div className="mt-14 rounded-2xl border border-line bg-white p-8 text-center shadow-card">
              <h2 className="m-0 text-[22px] font-extrabold tracking-[-0.01em] text-navy">
                Ready to request deletion?
              </h2>
              <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.7] text-muted">
                Email us from your registered address, or submit a request from
                your account settings. We respond within 30 working days.
              </p>
              <div className="mt-6">
                <Button href="mailto:info@laboratorians.net" variant="navy">
                  Contact OLsA
                </Button>
              </div>
            </div>
          </Reveal>
        </Container>
      </main>

      <Footer />
    </>
  );
}
