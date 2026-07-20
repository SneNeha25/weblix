'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Container from '../ui/Container';

export default function CTA() {
  return (
    <section className="section">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-xl2 glass p-12 sm:p-16 text-center shadow-glow"
        >
          <div className="absolute inset-0 bg-gradient-purple opacity-10" />
          <div className="blob w-72 h-72 bg-primary -top-20 -left-10" />
          <div className="blob w-72 h-72 bg-accent -bottom-20 -right-10" />
          <div className="relative">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold max-w-2xl mx-auto leading-tight">
              Ready to Grow Your Business Online?
            </h2>
            <p className="mt-5 text-white/60 max-w-xl mx-auto">
              Get a free, no-obligation quotation for your project. We'll respond within 24 hours with a plan tailored
              to your goals.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" className="btn-gradient">
                Request Free Quote <ArrowRight size={18} />
              </Link>
              <Link href="/portfolio" className="btn-outline">
                See Our Work
              </Link>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
