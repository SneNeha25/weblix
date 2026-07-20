import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import FAQAccordion from "@/components/home/FAQAccordion";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about Weblix Digital World's web design, development, and SEO services.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Frequently Asked Questions"
        description="Answers to the questions we hear most often from new clients. Can't find what you're looking for? Just reach out."
        crumb="FAQ"
      />
      <section className="section pt-0">
        <Container>
          <FAQAccordion />
        </Container>
      </section>
      <CTA />
    </>
  );
}
