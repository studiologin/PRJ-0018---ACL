"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Trophy, Users, Globe } from "lucide-react";
import { Button } from "@/components/ui/Button";

const stats = [
  { icon: <Trophy />, label: "Anos de Experiência", value: "15+" },
  { icon: <Users />, label: "Associados Ativos", value: "10k+" },
  { icon: <Globe />, label: "Base Operacional", value: "24/7" },
];

export default function SobrePage() {
  return (
    <div className="pt-48 pb-32 overflow-hidden">
      {/* Hero Section Page */}
      <section className="container-custom mb-32">
        <div className="flex flex-col lg:flex-row gap-20 lg:gap-32 items-center">
          <div className="lg:w-1/2">
            <motion.span 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[var(--color-secondary)] uppercase tracking-[0.3em] font-extrabold text-[10px] mb-6 block"
            >
              Nossa História
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-[8vw] font-black tracking-tighter leading-[0.85] mb-12"
            >
              FORJADOS <br />
              <span className="text-stroke text-transparent opacity-40 italic">NA</span> <br />
              <span className="text-gradient-accent">ESTRADA.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-[var(--color-text-secondary)] text-xl leading-relaxed mb-16 max-w-xl"
            >
              A ACL não é apenas uma associação de proteção. Somos um ecossistema de segurança projetado para quem carrega a economia do país nas costas. Nossa missão é eliminar a burocracia e entregar proteção real.
            </motion.p>
            
            <div className="grid grid-cols-3 gap-12">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex flex-col border-l-2 border-[var(--color-border-subtle)] pl-6"
                >
                  <span className="text-[var(--color-secondary)] mb-3 opacity-80">{stat.icon}</span>
                  <span className="text-3xl font-black tracking-tighter leading-none mb-2">{stat.value}</span>
                  <span className="text-[var(--color-text-muted)] text-[9px] uppercase tracking-[0.2em] font-bold">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Visual Layered Depth */}
          <div className="lg:w-1/2 relative h-[600px] w-full">
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center rounded-[2px] filter grayscale transition-all duration-1000 hover:grayscale-0 shadow-[var(--shadow-xl)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-brand-navy)] to-transparent opacity-60" />
            </motion.div>
            <motion.div 
              animate={{ 
                y: [0, -30, 0],
                rotate: [0, 2, 0]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-10 -left-10 w-72 h-72 bg-[var(--color-surface-02)] border border-[var(--color-border-strong)] p-10 flex flex-col justify-end shadow-[var(--shadow-glow-navy)] z-20"
            >
              <div className="text-5xl font-black text-[var(--color-secondary)] leading-none tracking-tighter">ACL</div>
              <div className="text-[var(--color-text-secondary)] text-[10px] mt-4 font-black uppercase tracking-[0.3em] leading-tight opacity-70">EXCELÊNCIA EM <br /> PROTEÇÃO PESADA</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[var(--color-bg-section-alt)] py-32 md:py-48 border-y border-[rgba(255,255,255,0.05)]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-32">
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-16 tracking-tighter leading-none">NOSSOS VALORES <br /><span className="text-[var(--color-secondary)]">INEGOCIÁVEIS.</span></h2>
              <div className="space-y-8">
                {[
                  { title: "Transparência Radical", desc: "Processos claros, sem letras miúdas ou surpresas no momento do sinistro." },
                  { title: "Agilidade Operacional", desc: "Nossa base atua em tempo recorde para garantir que seu caminhão não fique parado." },
                  { title: "Inovação Tecnológica", desc: "Rastreamento e gestão via app para controle total da sua proteção." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 p-8 bg-[var(--color-surface-01)] border-l-4 border-transparent hover:border-[var(--color-secondary)] hover:bg-[var(--color-surface-02)] transition-all duration-500 group">
                    <CheckCircle2 className="text-[var(--color-secondary)] w-8 h-8 flex-shrink-0 group-hover:scale-110 transition-transform" />
                    <div>
                      <h3 className="font-extrabold text-xl mb-2 tracking-tight">{item.title}</h3>
                      <p className="text-[var(--color-text-secondary)] text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <blockquote className="text-3xl md:text-4xl italic font-light text-[var(--color-text-secondary)] leading-[1.3] border-l-8 border-[var(--color-secondary)] pl-12 py-4">
                "Não vendemos apenas planos. Entregamos a tranquilidade necessária para que o motorista faça o que sabe de melhor: movimentar o Brasil."
              </blockquote>
              <div className="mt-16 flex items-center gap-6">
                <div className="w-16 h-16 bg-[var(--color-secondary)] rounded-[2px]" />
                <div>
                  <div className="font-black text-lg tracking-tight">DIRETORIA ACL</div>
                  <div className="text-[10px] text-[var(--color-text-muted)] uppercase tracking-[0.3em] font-bold">Fundação e Operações</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
