import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Services from "@/components/home/Services";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Pricing from "@/components/home/Pricing";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Weblix Digital World's full range of services: website design, development, SEO optimization, e-commerce, landing pages, and more.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Everything Your Business Needs to Succeed Online"
        description="From stunning design to technical SEO, we offer a complete suite of digital services under one roof."
        crumb="Services"
      />
      <Services />
      <section className="section bg-surface/40">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Packages for Every Stage of Growth"
            description="Transparent pricing with no hidden costs. Choose a package or request a custom quote."
          />
          <div className="mt-16">
            <Pricing />
          </div>
        </Container>
      </section>
      <CTA />
    </>
  );
}
