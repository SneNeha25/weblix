import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Pricing from "@/components/home/Pricing";
import FAQAccordion from "@/components/home/FAQAccordion";
import SectionHeading from "@/components/ui/SectionHeading";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Simple, transparent pricing for website design, development, and SEO packages from Weblix Digital World.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title="Simple, Transparent Pricing"
        description="No hidden fees. No surprises. Choose the package that fits your business, or request a custom enterprise quote."
        crumb="Pricing"
      />
      <section className="section pt-0">
        <Container>
          <Pricing />
        </Container>
      </section>
      <section className="section bg-surface/40">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Pricing Questions" />
          <div className="mt-16">
            <FAQAccordion />
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
