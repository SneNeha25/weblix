import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Stats from "@/components/home/Stats";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import CTA from "@/components/home/CTA";
import AboutStory from "@/components/about/AboutStory";
import AboutValues from "@/components/about/AboutValues";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Weblix Digital World, a premium web design and SEO agency helping businesses across Sri Lanka grow online.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Weblix"
        title="We Build Digital Experiences That Drive Real Growth"
        description="Weblix Digital World is a team of designers, developers, and SEO strategists dedicated to helping businesses succeed online."
        crumb="About"
      />
      <AboutStory />
      <Stats />
      <AboutValues />
      <WhyChooseUs />
      <CTA />
    </>
  );
}
