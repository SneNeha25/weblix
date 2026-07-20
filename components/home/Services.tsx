'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Container from '../ui/Container';
import SectionHeading from '../ui/SectionHeading';
import { services } from '@/lib/data';

export default function Services() {
  return (
    <section className="section">
      <Container>
        <SectionHeading
          eyebrow="What We Do"
          title="Premium Services Built to Grow Your Business"
          description="From first impression to first sale, we handle every part of your digital presence with precision and care."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => (
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative glass-card p-7"
            >
              <div className="absolute inset-0 rounded-xl2 bg-gradient-purple opacity-0 group-hover:opacity-[0.06] transition-opacity duration-500" />
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-purple shadow-glow-sm mb-6 group-hover:scale-110 transition-transform duration-500">
                <service.icon size={22} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
                {service.title}
                <ArrowUpRight
                  size={16}
                  className="text-white opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300"
                />
              </h3>
              <p className="text-base text-white/50 leading-relaxed mb-4">{service.description}</p>
              <ul className="space-y-1.5">
                {service.features.map((f) => (
                  <li key={f} className="text-sm text-white/50 flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-accent" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
