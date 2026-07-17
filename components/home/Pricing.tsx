'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Clock, LifeBuoy, Sparkles } from 'lucide-react';
import { pricingPlans } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function Pricing() {
  return (
    <div className="grid gap-7 lg:grid-cols-3 items-stretch">
      {pricingPlans.map((plan, i) => (
        <motion.div
          key={plan.name}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -8 }}
          className={cn(
            'relative flex flex-col rounded-xl2 p-8',
            plan.highlighted
              ? 'glass border-2 border-primary/60 shadow-glow bg-gradient-to-b from-primary/10 to-transparent scale-[1.02]'
              : 'glass-card'
          )}
        >
          {plan.highlighted && (
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 rounded-full bg-gradient-purple px-4 py-1.5 text-sm font-semibold shadow-glow-sm">
              <Sparkles size={13} /> Most Popular
            </span>
          )}
          <h3 className="text-2xl font-semibold">{plan.name}</h3>
          <p className="mt-2 text-base text-white/50 leading-relaxed min-h-[40px]">{plan.description}</p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-5xl font-bold text-gradient">{plan.price}</span>
            <span className="text-base text-white/40">/ {plan.period}</span>
          </div>

          <div className="mt-6 flex items-center gap-4 text-sm text-white/50">
            <span className="flex items-center gap-1.5">
              <Clock size={13} className="text-accent" /> {plan.delivery}
            </span>
            <span className="flex items-center gap-1.5">
              <LifeBuoy size={13} className="text-accent" /> {plan.support}
            </span>
          </div>

          <ul className="mt-7 space-y-3 flex-1">
            {plan.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-base text-white/70">
                <Check size={16} className="text-accent mt-0.5 shrink-0" />
                {f}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className={cn('mt-8 w-full text-center', plan.highlighted ? 'btn-gradient' : 'btn-outline')}
          >
            Get Started
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
