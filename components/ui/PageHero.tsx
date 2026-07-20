'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import Container from './Container';
import GlowBackground from './GlowBackground';

export default function PageHero({
  eyebrow,
  title,
  description,
  crumb,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  crumb: string;
}) {
  return (
    <section className="relative pt-40 pb-20 grid-bg">
      <GlowBackground />
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl"
        >
          <div className="flex items-center gap-2 text-base text-white/50 mb-6">
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight size={14} />
            <span className="text-white/80">{crumb}</span>
          </div>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.1]">{title}</h1>
          {description && <p className="mt-6 text-xl text-white/60 leading-relaxed max-w-2xl">{description}</p>}
        </motion.div>
      </Container>
    </section>
  );
}
