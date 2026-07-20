'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import Container from '../ui/Container';

const points = [
  'Founded to help small businesses compete online',
  'Full-stack team: design, development, and SEO under one roof',
  'Transparent process with clear timelines and pricing',
  'Long-term partnerships, not just one-off projects',
];

export default function AboutStory() {
  return (
    <section className="section">
      <Container className="grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="glass-card overflow-hidden">
            <div className="relative h-80 sm:h-96">
              <Image
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200&auto=format&fit=crop"
                alt="Weblix Digital World team collaborating"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/10 to-transparent" />
            </div>
          </div>
          <div className="absolute -bottom-6 -right-6 glass-card px-6 py-5 shadow-glow hidden sm:block">
            <p className="text-4xl font-bold text-gradient">3+</p>
            <p className="text-sm text-white/50">Years of Experience</p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="eyebrow">Our Story</span>
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-6">
            Helping Businesses Turn Clicks Into Customers
          </h2>
          <p className="text-white/60 leading-relaxed mb-4">
            Weblix Digital World was founded with a simple belief: every business, regardless of size, deserves a
            website that looks world-class and performs even better. We saw too many small businesses stuck with
            outdated, slow websites that didn't reflect the quality of their work.
          </p>
          <p className="text-white/60 leading-relaxed mb-8">
            Today, we partner with restaurants, hotels, clinics, law firms, and corporate teams across Sri Lanka,
            combining premium design with technical SEO expertise to build websites that actually drive growth.
          </p>
          <ul className="space-y-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-base text-white/70">
                <CheckCircle2 size={18} className="text-accent shrink-0 mt-0.5" />
                {p}
              </li>
            ))}
          </ul>
        </motion.div>
      </Container>
    </section>
  );
}
