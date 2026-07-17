import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import Services from "@/components/home/Services";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Stats from "@/components/home/Stats";
import PortfolioGrid from "@/components/home/PortfolioGrid";
import Pricing from "@/components/home/Pricing";
import Testimonials from "@/components/home/Testimonials";
import FAQAccordion from "@/components/home/FAQAccordion";
import CTA from "@/components/home/CTA";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Weblix Digital World | Professional Web Design & SEO Services in Sri Lanka",
  description:
    "Weblix Digital World creates premium websites, eCommerce stores, SEO strategies, digital marketing campaigns, and responsive business websites for companies across Sri Lanka.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <WhyChooseUs />

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Our Work"
            title="Recent Projects We're Proud Of"
            description="A glimpse at how we've helped businesses across industries build a stronger online presence."
          />
          <div className="mt-16">
            <PortfolioGrid limit={6} />
          </div>
          <div className="mt-12 text-center">
            <Link href="/portfolio" className="btn-outline">
              View Full Portfolio <ArrowRight size={16} />
            </Link>
          </div>
        </Container>
      </section>

      <section className="section bg-surface/40">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, Transparent Pricing"
            description="Choose the package that fits your business, with no hidden fees."
          />
          <div className="mt-16">
            <Pricing />
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <SectionHeading
            eyebrow="Testimonials"
            title="What Our Clients Say"
            description="We measure success by our clients' growth. Here's what a few of them have to say."
          />
          <div className="mt-16">
            <Testimonials />
          </div>
        </Container>
      </section>

      <section className="section bg-surface/40">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Frequently Asked Questions"
            description="Answers to the questions we hear most often from new clients."
          />
          <div className="mt-16">
            <FAQAccordion />
          </div>
        </Container>
      </section>

      <CTA />
    </>
  );
}
