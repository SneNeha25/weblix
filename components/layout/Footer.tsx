'use client';

import Link from 'next/link';
import { Facebook, Instagram, Mail, Phone, MapPin, Sparkles } from 'lucide-react';
import { navLinks, services, siteConfig } from '@/lib/data';
import Container from '../ui/Container';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/5 bg-surface/60 pt-20 pb-8 grid-bg">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-purple shadow-glow-sm">
                <Sparkles size={18} className="text-white" />
              </span>
              <span className="text-xl font-bold">
                Weblix <span className="text-gradient">Digital</span>
              </span>
            </Link>
            <p className="text-base text-white/50 leading-relaxed max-w-xs">
              We design and build premium websites and SEO strategies that help businesses across Sri Lanka grow online.
            </p>
            <div className="flex items-center gap-3 mt-6">
              {[
                { Icon: Facebook, href: 'https://www.facebook.com/share/1HiN2VoWBa/?mibextid=wwXIfr' },
                { Icon: Instagram, href: 'https://www.instagram.com/weblix_dw?igsh=dnJmN2czc3JzejJp&utm_source=qr' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Social link"
                  className="flex h-9 w-9 items-center justify-center rounded-full glass hover:shadow-glow-sm hover:border-accent/60 transition-all"
                >
                  <social.Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-base font-semibold tracking-wide uppercase text-white/80 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-base text-white/50 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/privacy-policy" className="text-base text-white/50 hover:text-accent transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-conditions" className="text-base text-white/50 hover:text-accent transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold tracking-wide uppercase text-white/80 mb-5">Services</h4>
            <ul className="space-y-3">
              {services.slice(0, 6).map((s) => (
                <li key={s.slug}>
                  <Link href="/services" className="text-base text-white/50 hover:text-accent transition-colors">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-semibold tracking-wide uppercase text-white/80 mb-5">Stay Updated</h4>
            <p className="text-base text-white/50 mb-4">Subscribe for web design tips and SEO insights.</p>
            <form className="flex items-center gap-2 mb-6" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                required
                placeholder="Your email"
                className="w-full rounded-full glass px-4 py-2.5 text-base outline-none placeholder:text-white/30 focus:border-accent/60"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-gradient-purple px-4 py-2.5 text-base font-semibold shadow-glow-sm"
              >
                Join
              </button>
            </form>
            <ul className="space-y-3 text-base text-white/50">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-accent" />
                <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-accent transition-colors">
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-accent" />
                <a href={`mailto:${siteConfig.email}`} className="hover:text-accent transition-colors">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MapPin size={15} className="text-accent" />
                <a
                  href="https://maps.google.com/?q=Batticaloa,Sri+Lanka"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  {siteConfig.location}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col-reverse items-center justify-between gap-4 border-t border-white/5 pt-6 sm:flex-row">
          <p className="text-sm text-white/40">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-sm text-white/40">Designed & built with care in {siteConfig.location}</p>
        </div>
      </Container>
    </footer>
  );
}
