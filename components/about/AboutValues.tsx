'use client';

import { motion } from 'framer-motion';
import { Target, Eye, Heart } from 'lucide-react';
import Container from '../ui/Container';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To empower businesses of every size with premium websites and digital strategies that generate real, measurable growth.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    description:
      "To become Sri Lanka's most trusted digital agency, known for design quality, technical excellence, and honest partnerships.",
  },
  {
    icon: Heart,
    title: 'Our Values',
    description:
      "Craftsmanship, transparency, and results. We treat every project like it's our own business on the line.",
  },
];

export default function AboutValues() {
  return (
    <section className="section bg-surface/40">
      <Container>
        <div className="grid gap-6 sm:grid-cols-3">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-8 text-center"
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-purple shadow-glow-sm">
                <v.icon size={24} className="text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{v.title}</h3>
              <p className="text-base text-white/55 leading-relaxed">{v.description}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
