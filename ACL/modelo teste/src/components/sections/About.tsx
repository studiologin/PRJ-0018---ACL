"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "../ui/Button";

const attributes = [
  "Atendimento especializado 24/7",
  "Base operacional inteligente",
  "Rastreamento de ponta-a-ponta",
  "Sem burocracia na hora do sinistro",
];

export function About() {
  return (
    <section id="about" className="bg-[var(--color-bg-section-alt)] py-32 md:py-48 overflow-hidden relative border-y border-[var(--color-border-subtle)]">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[var(--color-secondary)] opacity-[0.03] blur-[100px] rounded-full pointer-events-none" />

      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center gap-24 lg:gap-32">
          {/* Image Container - Layered Depth */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-1/2 relative min-h-[400px] md:min-h-[600px]"
          >
            {/* Base Image */}
            <div 
              className="absolute inset-[var(--space-4)] md:inset-[var(--space-8)] rounded-[var(--radius-3xl)] overflow-hidden shadow-[var(--shadow-xl)] z-10 filter grayscale hover:grayscale-0 transition-all duration-700"
              style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop')",
                backgroundSize: "cover",
                backgroundPosition: "center"
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-brand-navy)] to-transparent opacity-80" />
            </div>

            {/* Back Asset (Offset Box) */}
            <div className="absolute top-0 right-0 bottom-16 left-16 border-2 border-[var(--color-border-strong)] rounded-[var(--radius-3xl)] z-0 hidden md:block" />
            
            {/* Floating Info Card */}
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="absolute bottom-0 left-0 bg-[var(--color-surface-02)] border border-[var(--color-border-strong)] p-[var(--space-6)] rounded-[var(--radius-xl)] shadow-[var(--shadow-lg)] z-20 max-w-[280px]"
            >
              <div className="text-[var(--color-secondary)] font-extrabold text-[var(--text-3xl)] mb-1">15+</div>
              <div className="text-[var(--color-text-secondary)] font-bold text-[var(--text-sm)] uppercase tracking-wider">Anos de Estrada</div>
            </motion.div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="w-full lg:w-1/2 flex flex-col"
          >
            <span className="text-[var(--color-secondary)] uppercase tracking-widest font-bold text-[var(--text-sm)] mb-[var(--space-2)]">Quem Somos</span>
            <h2 className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-bold tracking-tight text-[var(--color-text-primary)] leading-[var(--leading-tight)] mb-[var(--space-6)]">
              Projetados para suportar o <span className="text-gradient-accent">peso da sua jornada.</span>
            </h2>
            
            <p className="text-[var(--color-text-secondary)] text-[var(--text-lg)] leading-[var(--leading-relaxed)] mb-[var(--space-8)]">
              Nascemos da necessidade de proteger quem move esse país. Diferente de seguradoras burocráticas, nossa associação atua de forma direta, tecnológica e voltada exclusivamente ao transportador frotista.
            </p>

            <ul className="space-y-[var(--space-4)] mb-[var(--space-10)]">
              {attributes.map((attr, idx) => (
                <li key={idx} className="flex items-center gap-[var(--space-4)]">
                  <CheckCircle2 className="text-[var(--color-secondary)] w-6 h-6 flex-shrink-0" />
                  <span className="text-[var(--color-text-primary)] text-[var(--text-base)] font-semibold">{attr}</span>
                </li>
              ))}
            </ul>

            <Button size="lg" className="self-start">Conhecer Base Operacional</Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
