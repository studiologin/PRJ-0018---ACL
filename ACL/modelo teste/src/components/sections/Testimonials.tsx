"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

// Fake JSON data for testimonials
const testimonials = [
  {
    id: 1,
    name: "Roberto Campos",
    role: "Proprietário de Frota (12 Unidades)",
    quote: "Após o sinistro na Dutra, a ACL resolveu o resgate e o prêmio em menos de 10 dias. Zero burocracia, diferente das seguradoras tradicionais que nos amarram por meses.",
    rating: 5
  },
  {
    id: 2,
    name: "Sérgio 'Carioca' Mendes",
    role: "Caminhoneiro Autônomo",
    quote: "A tecnologia do aplicativo junto ao rastreamento deles já evitou dois roubos de carga pra mim. Não viajo sem a proteção deles e nem troco por nada.",
    rating: 5
  },
  {
    id: 3,
    name: "Júlio Arantes",
    role: "Gerente Operacional Logística S.A.",
    quote: "Encontramos na ACL o parceiro que entende a urgência comercial do caminhão parado. O suporte deles é formidável, técnico e não tem enrolação.",
    rating: 5
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-[var(--color-bg-base)] py-32 md:py-48 relative z-10">
      <div className="container-custom">
        
        <div className="flex flex-col items-center text-center mb-24 w-full">
          <span className="text-[var(--color-secondary)] uppercase tracking-[0.3em] font-extrabold text-[10px] mb-4">Confiança Comprovada</span>
          <h2 className="text-[var(--text-4xl)] md:text-[6vw] font-black tracking-tight text-[var(--color-text-primary)] leading-[1] max-w-4xl">
            QUEM APROVA A <br />
            <span className="text-stroke-small text-transparent opacity-60 italic">NOSSA ENGRENAGEM.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[var(--space-6)] items-stretch">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-[var(--color-surface-01)] p-[var(--space-8)] rounded-[var(--radius-2xl)] border border-[var(--color-border-subtle)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-[var(--space-6)]">
                  {[...Array(testimonial.rating)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-[var(--color-secondary)] text-[var(--color-secondary)]" />
                  ))}
                </div>
                <p className="text-[var(--color-text-secondary)] text-[var(--text-lg)] font-light leading-[var(--leading-relaxed)] italic mb-[var(--space-8)]">
                  "{testimonial.quote}"
                </p>
              </div>

              <div className="flex items-center gap-[var(--space-4)] border-t border-[var(--color-border-subtle)] pt-[var(--space-4)]">
                <div className="w-12 h-12 rounded-full bg-[var(--color-surface-03)] flex items-center justify-center font-bold text-[var(--color-text-primary)]">
                  {testimonial.name.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="text-[var(--color-text-primary)] font-bold text-[var(--text-base)]">{testimonial.name}</span>
                  <span className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-wide font-semibold">{testimonial.role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
