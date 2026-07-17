'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, Play, CheckCircle2, TrendingUp, Zap } from 'lucide-react';
import Container from '../ui/Container';
import GlowBackground from '../ui/GlowBackground';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-8, 8]), { stiffness: 120, damping: 18 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden grid-bg"
    >
      <GlowBackground />

      <Container className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm font-medium text-white/70 mb-8"
          >
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            Trusted by 20+ businesses across Sri Lanka
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.08] tracking-tight"
          >
            Professional Web Design{' '}
            <div className="text-gradient bg-300% animate-gradient-move">&amp; SEO Services</div>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-xl text-white/60 leading-relaxed max-w-xl"
          >
            We help businesses grow online with stunning websites, SEO optimization, and digital marketing strategies
            that convert visitors into loyal customers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Link href="/contact" className="btn-gradient">
              Get Started <ArrowRight size={18} />
            </Link>
            <Link href="/portfolio" className="btn-outline">
              <Play size={16} /> View Portfolio
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap items-center gap-8"
          >
            {[
              { icon: CheckCircle2, label: '25 +' },
              { icon: TrendingUp, label: '98% Satisfaction' },
              { icon: Zap, label: 'Fast Delivery' },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-2 text-base text-white/50">
                <item.icon size={16} className="text-accent" />
                {item.label}
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          style={{ rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative h-[420px] sm:h-[480px] lg:h-[520px]"
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-6 w-[82%] -translate-x-1/2 glass-card p-3 shadow-glow"
          >
            <div className="flex items-center gap-1.5 mb-3 px-1">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-surface/50">
              <Image
                src="/images/hero-dashboard.png"
                alt="Weblix digital agency dashboard preview"
                width={900}
                height={600}
                className="h-44 w-full object-cover sm:h-56"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute right-0 bottom-24 w-[38%] glass-card p-2.5 rotate-[6deg] shadow-glow-sm"
          >
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/images/hero-mobile.png"
                alt="Mobile website preview"
                width={400}
                height={300}
                className="h-28 w-full object-cover sm:h-32"
              />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
            className="absolute left-0 bottom-0 w-[36%] glass-card p-2 -rotate-[8deg] shadow-glow-lg"
          >
            <div className="overflow-hidden rounded-lg">
              <Image
                src="/images/hero-tablet.png"
                alt="Tablet website preview"
                width={400}
                height={260}
                className="h-36 w-full object-cover sm:h-40"
              />
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-2 top-10 glass-card px-4 py-3 flex items-center gap-2 shadow-glow-sm"
          >
            <TrendingUp size={16} className="text-accent" />
            <div>
              <p className="text-[10px] text-white/40">Google Ranking</p>
              <p className="text-base font-semibold">+240%</p>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
            className="absolute right-2 top-1/2 glass-card px-4 py-3 flex items-center gap-2 shadow-glow-sm"
          >
            <CheckCircle2 size={16} className="text-primary" />
            <div>
              <p className="text-[10px] text-white/40">Project Status</p>
              <p className="text-base font-semibold">Delivered</p>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}
