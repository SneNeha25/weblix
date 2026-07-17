"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Home, ArrowLeft, Compass } from "lucide-react";
import Container from "@/components/ui/Container";
import GlowBackground from "@/components/ui/GlowBackground";

export default function NotFound() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 grid-bg">
      <GlowBackground />
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full glass shadow-glow"
        >
          <Compass size={40} className="text-accent animate-spin-slow" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-7xl sm:text-8xl font-bold text-gradient mb-4"
        >
          404
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl sm:text-2xl font-semibold mb-4"
        >
          Looks Like This Page Got Lost in the Web
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-white/50 max-w-md mx-auto mb-10"
        >
          The page you're looking for doesn't exist or may have been moved.
          Let's get you back on track.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <Link href="/" className="btn-gradient">
            <Home size={17} /> Back to Home
          </Link>
          <Link href="/contact" className="btn-outline">
            <ArrowLeft size={16} /> Contact Us
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}
