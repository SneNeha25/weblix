import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${siteConfig.name}'s website and services.`,
  alternates: { canonical: "/terms-conditions" },
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By accessing our website or engaging our services, you agree to be bound by these Terms & Conditions. If you do not agree, please do not use our website or services.",
  },
  {
    title: "2. Services",
    body: "Weblix Digital World provides website design, development, SEO optimization, and related digital services as outlined in individual project proposals or agreements.",
  },
  {
    title: "3. Project Timelines",
    body: "Delivery timelines communicated during the quotation process are estimates. Timelines may be affected by the timely provision of content, feedback, and approvals from the client.",
  },
  {
    title: "4. Payments",
    body: "Payment terms will be outlined in your project proposal. Typically, a deposit is required before work begins, with the remaining balance due upon completion or in agreed milestones.",
  },
  {
    title: "5. Revisions",
    body: "Each package includes a specified number of revision rounds. Additional revisions beyond the included scope may incur extra charges, communicated in advance.",
  },
  {
    title: "6. Intellectual Property",
    body: "Upon full payment, ownership of the final website design and content transfers to the client. Weblix Digital World retains the right to showcase completed work in its portfolio unless otherwise agreed.",
  },
  {
    title: "7. Limitation of Liability",
    body: "Weblix Digital World is not liable for any indirect, incidental, or consequential damages arising from the use of our website or services.",
  },
  {
    title: "8. Governing Law",
    body: "These terms are governed by the laws applicable in Sri Lanka, without regard to conflict of law principles.",
  },
  {
    title: "9. Contact",
    body: `Questions about these Terms & Conditions can be directed to ${siteConfig.email} or ${siteConfig.phone}.`,
  },
];

export default function TermsConditionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="Last updated: July 17, 2026. Please read these terms carefully before using our website or services."
        crumb="Terms & Conditions"
      />
      <section className="section pt-0">
        <Container className="max-w-3xl">
          <div className="glass-card p-8 sm:p-10 space-y-8">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-lg font-semibold mb-3">{s.title}</h2>
                <p className="text-sm text-white/55 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
