'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { portfolio, portfolioCategories } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function PortfolioGrid({ limit, showFilters = false }: { limit?: number; showFilters?: boolean }) {
  const [active, setActive] = useState('All');

  const items = useMemo(() => {
    const filtered = active === 'All' ? portfolio : portfolio.filter((p) => p.category === active);
    return limit ? filtered.slice(0, limit) : filtered;
  }, [active, limit]);

  return (
    <div>
      {showFilters && (
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                'rounded-full px-5 py-2 text-base font-medium transition-all duration-300 border',
                active === cat
                  ? 'bg-gradient-purple border-transparent shadow-glow-sm text-white'
                  : 'border-primary/20 text-white/50 hover:text-white hover:border-accent/50'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      )}

      <motion.div layout className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {items.map((item, i) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="group glass-card overflow-hidden"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
                <span className="absolute top-4 left-4 rounded-full glass px-3 py-1 text-[11px] font-medium text-accent">
                  {item.category}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-base text-white/50 leading-relaxed mb-4">{item.description}</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {item.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-full bg-white/5 border border-white/10 px-2.5 py-1 text-[10px] text-white/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-base font-medium text-accent hover:gap-2.5 transition-all"
                >
                  Live Demo <ExternalLink size={14} />
                </a>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
