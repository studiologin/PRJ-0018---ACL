"use client";

import { motion } from "framer-motion";
import { Shield, Truck, MapPin, Activity } from "lucide-react";

const services = [
  {
    id: 1,
    title: "Proteção de Carga",
    description: "Cobertura completa contra roubo, avarias e acidentes. Sua mercadoria garantida até o destino final.",
    icon: Shield,
    delay: 0.1,
    offsetY: "md:mt-0"
  },
  {
    id: 2,
    title: "Assistência 24h",
    description: "Guincho especializado para leves e pesados em todo o território nacional. Atendimento ágil e sem burocracia.",
    icon: Truck,
    delay: 0.2,
    offsetY: "md:mt-12" // Quebra de padrão bento/linha reta
  },
  {
    id: 3,
    title: "Monitoramento Ativo",
    description: "Telemetria e controle de rota em tempo real. Identifique desvios de rota e gerencie sua frota de qualquer lugar.",
    icon: MapPin,
    delay: 0.3,
    offsetY: "md:mt-24"
  },
];

export function Services() {
  return (
    <section id="services" className="bg-[var(--color-bg-base)] py-32 md:py-48 relative z-10">
      <div className="container-custom">
        <div className="flex flex-col mb-20 md:mb-32 w-full max-w-4xl">
          <span className="text-[var(--color-secondary)] uppercase tracking-[0.3em] font-extrabold text-[10px] mb-4">O que Oferecemos</span>
          <h2 className="text-[var(--text-4xl)] md:text-[7vw] font-black tracking-tight text-[var(--color-text-primary)] leading-[0.9] mb-8">
            SOLUÇÕES QUE <br />
            <span className="text-stroke-small text-transparent opacity-60">MOVEM A SUA</span> <br />
            <span className="text-[var(--color-secondary)]">FROTA.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-8)] items-start">
          {services.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: service.delay }}
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.2 } }}
              className={`bg-[var(--color-surface-02)] rounded-[var(--radius-2xl)] p-[var(--space-8)] shadow-[var(--shadow-md)] hover:shadow-[var(--shadow-glow-yellow-strong)] border border-[var(--color-border-subtle)] hover:border-[var(--color-secondary)] transition-all duration-300 relative overflow-hidden group ${service.offsetY}`}
            >
              {/* Subtle Shine Gradient */}
              <div className="absolute inset-0 bg-[var(--gradient-card-shine)] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

              <div className="w-14 h-14 bg-[var(--color-primary)] border border-[var(--color-border-strong)] rounded-[var(--radius-xl)] flex items-center justify-center mb-[var(--space-6)] group-hover:border-[var(--color-secondary)] transition-colors">
                <service.icon className="w-6 h-6 text-[var(--color-secondary)]" />
              </div>
              
              <h3 className="text-[var(--text-xl)] font-bold text-[var(--color-text-primary)] mb-[var(--space-3)]">
                {service.title}
              </h3>
              
              <p className="text-[var(--color-text-muted)] text-[var(--text-base)] leading-[var(--leading-relaxed)]">
                {service.description}
              </p>
              
              <div className="mt-[var(--space-6)] flex items-center text-[var(--color-secondary)] font-bold text-[var(--text-sm)] tracking-wide group-hover:tracking-wider transition-all duration-300 cursor-pointer">
                Saber Mais <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
