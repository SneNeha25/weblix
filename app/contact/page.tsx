import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Weblix Digital World for a free quotation on your next website design, development, or SEO project.",
  alternates: { canonical: "/contact" },
};

const contactInfo = [
  { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: "#map" },
  { icon: Clock, label: "Working Hours", value: "Mon - Sat: 9AM - 6PM", href: undefined },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Let's Build Something Great Together"
        description="Tell us about your project and we'll get back to you within 24 hours with a free quotation."
        crumb="Contact"
      />

      <section className="section pt-0">
        <Container className="grid lg:grid-cols-[1fr_1.3fr] gap-10">
          <div className="space-y-5">
            {contactInfo.map((info) => {
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-purple shadow-glow-sm">
                    <info.icon size={18} className="text-white" />
                  </span>
                  <div>
                    <p className="text-xs text-white/40">{info.label}</p>
                    <p className="text-sm font-medium">{info.value}</p>
                  </div>
                </>
              );
              return info.href ? (
                <a key={info.label} href={info.href} className="glass-card flex items-center gap-4 p-6">
                  {content}
                </a>
              ) : (
                <div key={info.label} className="glass-card flex items-center gap-4 p-6">
                  {content}
                </div>
              );
            })}

            <div id="map" className="glass-card overflow-hidden h-64">
              <iframe
                title="Weblix Digital World Location"
                className="h-full w-full grayscale invert-[0.92] contrast-[1.1] opacity-80"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Batticaloa,Sri+Lanka&output=embed"
              />
            </div>
          </div>

          <ContactForm />
        </Container>
      </section>
    </>
  );
}
