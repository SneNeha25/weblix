'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/lib/data';

export default function Testimonials() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((t, i) => (
        <motion.div
          key={t.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
          className="glass-card p-7"
        >
          <Quote className="text-primary/40 mb-4" size={28} />
          <p className="text-base text-white/70 leading-relaxed mb-6">{t.review}</p>
          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star key={idx} size={14} className="fill-accent text-accent" />
            ))}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative h-11 w-11 overflow-hidden rounded-full bg-white/5 border border-primary/20">
              <Image
                src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${t.avatarSeed}`}
                alt={t.name}
                fill
                sizes="44px"
                className="object-cover"
                unoptimized
              />
            </div>
            <div>
              <p className="text-base font-semibold">{t.name}</p>
              <p className="text-sm text-white/40">{t.business}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
