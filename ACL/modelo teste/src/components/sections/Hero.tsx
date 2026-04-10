"use client";

import { motion, Variants } from "framer-motion";
import { Button } from "../ui/Button";
import Link from "next/link";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -100 },
  visible: { 
    opacity: 1, 
    x: 0, 
    transition: { 
      duration: 1, 
      ease: [0.16, 1, 0.3, 1] 
    } 
  },
};

export function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-[var(--color-brand-navy)]">
      {/* Background Layer - High Contrast Truck */}
      <div 
        className="absolute inset-x-0 bottom-0 top-0 z-0 bg-cover bg-right md:bg-center opacity-30 mix-blend-overlay grayscale pointer-events-none"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1591768793355-74d7c526cc15?q=80&w=2070&auto=format&fit=crop')",
        }}
      />
      
      {/* Radical Gradient Overlay */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-[var(--color-brand-navy)] via-[rgba(6,1,54,0.8)] to-transparent" />
      
      {/* Content Container - Extreme Asymmetry */}
      <div className="container-custom relative z-20 pt-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Overline Technical */}
          <motion.div variants={itemVariants} className="flex items-center gap-4 mb-8">
            <div className="h-[2px] w-12 bg-[var(--color-secondary)]" />
            <span className="text-[var(--color-secondary)] uppercase tracking-[0.4em] font-extrabold text-[10px]">
              Especialistas em Ativos de Pesado
            </span>
          </motion.div>

          {/* H1 Massive - Typographic Brutalism */}
          <motion.h1 
            variants={itemVariants}
            className="text-[12vw] md:text-[8vw] leading-[0.85] font-black text-[var(--color-text-primary)] tracking-[-0.05em] mb-10"
          >
            PROTEÇÃO <br />
            <span className="text-stroke text-transparent opacity-40">BRUTAL.</span> <br />
            <span className="text-[var(--color-secondary)]">ZERO CAOS.</span>
          </motion.h1>

          <div className="flex flex-col md:flex-row items-end gap-12">
            {/* Subtitle - Narrow Column */}
            <motion.p 
              variants={itemVariants}
              className="text-[var(--text-lg)] text-[var(--color-text-secondary)] font-medium leading-relaxed max-w-sm"
            >
              Forjados na necessidade crítica de movimento. A ACL entrega segurança técnica onde outras seguradoras entregam papelada.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 items-center">
              <Link href="/contato">
                <Button size="xl" className="rounded-[2px] px-12 group">
                  RECEBER ANÁLISE TÉCNICA
                  <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                </Button>
              </Link>
              <Link href="/servicos">
                <Button variant="secondary" size="xl" className="rounded-[2px] px-8 bg-transparent border-white/20 hover:border-white">
                  COBERTURAS
                </Button>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Decorative vertical line */}
      <div className="absolute left-[var(--grid-margin-desktop)] top-0 bottom-0 w-[1px] bg-white/5 hidden lg:block" />

      {/* Scroll indicator - Sophisticated */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 right-10 hidden md:flex flex-col items-center gap-4"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold rotate-90 origin-right text-white/40">Explore</span>
        <div className="w-[1px] h-20 bg-gradient-to-b from-[var(--color-secondary)] to-transparent" />
      </motion.div>

      <style jsx>{`
        .text-stroke {
          -webkit-text-stroke: 2px white;
        }
      `}</style>
    </section>
  );
}
