import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import PortfolioGrid from "@/components/home/PortfolioGrid";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse Weblix Digital World's portfolio of website design and development projects across restaurants, hotels, real estate, e-commerce, and more.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Portfolio"
        title="Work We're Proud to Show Off"
        description="A selection of websites we've designed and built for businesses across industries."
        crumb="Portfolio"
      />
      <section className="section pt-0">
        <Container>
          <PortfolioGrid showFilters />
        </Container>
      </section>
      <CTA />
    </>
  );
}
