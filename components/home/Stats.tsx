'use client';

import { motion } from 'framer-motion';
import Container from '../ui/Container';
import AnimatedCounter from '../ui/AnimatedCounter';
import { stats } from '@/lib/data';

export default function Stats() {
  return (
    <section className="relative py-16 border-y border-white/5 bg-surface/40">
      <Container>
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-5xl sm:text-6xl font-bold text-gradient">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-base text-white/50">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
