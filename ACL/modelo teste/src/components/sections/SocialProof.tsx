"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";

function AnimatedNumber({ value }: { value: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const frames = 60;
      const step = value / (duration / (1000 / frames));
      let count = 0;

      const timer = setInterval(() => {
        count += step;
        if (count >= value) {
          setCurrent(value);
          clearInterval(timer);
        } else {
          setCurrent(Math.floor(count));
        }
      }, 1000 / frames);

      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return <span ref={ref}>{current}</span>;
}

const stats = [
  { id: 1, value: 5000, suffix: "+", label: "Associados Protegidos" },
  { id: 2, value: 12, suffix: "k", label: "Cargas Rastreadas" },
  { id: 3, value: 99, suffix: "%", label: "Índice de Satisfação" },
  { id: 4, value: 24, suffix: "h", label: "Assistência Direta" },
];

export function SocialProof() {
  return (
    <section className="bg-[var(--color-surface-01)] py-20 md:py-32 border-y border-[var(--color-border-subtle)] relative z-20">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-[var(--space-10)]">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center justify-center text-center space-y-2"
            >
              <div className="text-[var(--text-4xl)] md:text-[var(--text-5xl)] font-extrabold text-[var(--color-secondary)] tracking-tight">
                <AnimatedNumber value={stat.value} />
                {stat.suffix}
              </div>
              <div className="text-[var(--color-text-secondary)] font-bold text-[var(--text-sm)] tracking-widest uppercase">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
