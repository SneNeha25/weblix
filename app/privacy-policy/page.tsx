import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name}. Learn how we collect, use, and protect your information.`,
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "1. Information We Collect",
    body: "When you use our website or contact us for a quotation, we may collect information such as your name, email address, phone number, company name, and project details that you voluntarily provide through our contact forms.",
  },
  {
    title: "2. How We Use Your Information",
    body: "We use the information you provide to respond to your inquiries, prepare quotations, deliver our services, and communicate with you about your project. We do not sell or rent your personal information to third parties.",
  },
  {
    title: "3. Cookies & Analytics",
    body: "Our website may use cookies and analytics tools to understand how visitors use our site, which helps us improve the experience we provide. You can disable cookies through your browser settings at any time.",
  },
  {
    title: "4. Data Security",
    body: "We implement reasonable technical and organizational measures to protect the information you share with us from unauthorized access, disclosure, or misuse.",
  },
  {
    title: "5. Third-Party Links",
    body: "Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of those external sites.",
  },
  {
    title: "6. Your Rights",
    body: "You may request access to, correction of, or deletion of your personal information at any time by contacting us using the details below.",
  },
  {
    title: "7. Changes to This Policy",
    body: "We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated revision date.",
  },
  {
    title: "8. Contact Us",
    body: `If you have any questions about this Privacy Policy, please contact us at ${siteConfig.email} or ${siteConfig.phone}.`,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated: July 17, 2026. This policy explains how Weblix Digital World collects and uses your information."
        crumb="Privacy Policy"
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
