import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Testimonials from "@/components/home/Testimonials";
import Stats from "@/components/home/Stats";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what our clients say about working with Weblix Digital World on their website design and SEO projects.",
  alternates: { canonical: "/testimonials" },
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Trusted by Businesses Across Sri Lanka"
        description="We measure our success by our clients' growth. Here's what a few of them have to say about working with us."
        crumb="Testimonials"
      />
      <Stats />
      <section className="section">
        <Container>
          <Testimonials />
        </Container>
      </section>
      <CTA />
    </>
  );
}
