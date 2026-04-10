"use client";

import { motion } from "framer-motion";
import { Shield, Truck, Settings, Lock, Clock, Zap } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

const services = [
  {
    title: "Proteção contra Roubo e Furto",
    desc: "Monitoramento por satélite e tecnologia de bloqueio remoto imediato para máxima segurança da carga.",
    icon: <Lock className="w-8 h-8" />,
    features: ["Resposta imediata 24h", "Tecnologia GPS/GPRS", "Recuperação especializada"]
  },
  {
    title: "Assistência 24h em Rodovias",
    desc: "Guincho pesado, socorro mecânico e troca de pneus em qualquer ponto do território nacional.",
    icon: <Clock className="w-8 h-8" />,
    features: ["Guincho sem limite de KM", "Socorro elétrico", "Hospedagem inclusa"]
  },
  {
    title: "Seguro de Carga Integrado",
    desc: "Proteção completa para a mercadoria transportada com as menores taxas do mercado associativo.",
    icon: <Shield className="w-8 h-8" />,
    features: ["Cobertura nacional", "Sinistro simplificado", "Apoio jurídico"]
  },
  {
    title: "Gestão de Frotas Inteligente",
    desc: "Dashboards em tempo real para controle de consumo, rotas e comportamento do motorista.",
    icon: <Settings className="w-8 h-8" />,
    features: ["Telemetria avançada", "Relatórios de custos", "Manutenção preventiva"]
  },
  {
    title: "Manutenção Subvencionada",
    desc: "Rede de oficinas credenciadas com descontos exclusivos e peças originais garantidas pela ACL.",
    icon: <Truck className="w-8 h-8" />,
    features: ["Descontos em pneus", "Peças genuínas", "Prioridade no atendimento"]
  },
  {
    title: "Resgate e Apoio Especial",
    desc: "Equipes de pronto atendimento para situações de risco ou problemas operacionais críticos.",
    icon: <Zap className="w-8 h-8" />,
    features: ["Apoio tático", "Central de crise", "Consultoria logística"]
  }
];

export default function ServicosPage() {
  const router = useRouter();
  return (
    <div className="pt-48 pb-32 overflow-hidden">
      <section className="container-custom">
        <div className="mb-24 md:mb-32">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-[var(--color-secondary)] uppercase tracking-[0.3em] font-extrabold text-[10px] mb-6 block"
          >
            Nosso Portfólio
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-[8vw] font-black tracking-tighter leading-[0.85] mb-12"
          >
            SOLUÇÕES EM <br />
            <span className="text-stroke text-transparent opacity-40 italic">ALTA</span> <br />
            <span className="text-gradient-accent uppercase">Performance.</span>
          </motion.h1>
          <p className="text-[var(--color-text-secondary)] text-xl max-w-2xl leading-relaxed mb-16">
            Desenvolvemos serviços técnicos para resolver os problemas reais do asfalto. Tecnologia aplicada onde o pneu toca o chão.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-16">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 bg-[var(--color-surface-01)] border border-[var(--color-border-subtle)] hover:border-[var(--color-secondary)] transition-all duration-500 relative overflow-hidden flex flex-col justify-between min-h-[400px]"
            >
              {/* Hover Decoration */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-[var(--color-secondary)] opacity-0 group-hover:opacity-10 blur-3xl transition-opacity" />
              
              <div>
                <div className="text-[var(--color-secondary)] mb-8 transition-transform duration-500 group-hover:translate-x-2">
                  {service.icon}
                </div>
                
                <h3 className="text-2xl font-black mb-6 tracking-tight group-hover:text-[var(--color-secondary)] transition-colors uppercase leading-none">
                  {service.title}
                </h3>
                
                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-10 opacity-70">
                  {service.desc}
                </p>

                <ul className="space-y-4 mb-12">
                  {service.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-[var(--color-text-muted)]">
                      <div className="w-2 h-2 bg-[var(--color-secondary)] rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <Button variant="ghost" className="p-0 text-[var(--color-secondary)] hover:bg-transparent hover:translate-x-2 transition-transform h-auto font-black uppercase tracking-widest text-xs self-start">
                Solicitar Detalhes →
              </Button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="mt-48 md:mt-64 container-custom">
        <div className="bg-[var(--color-secondary)] p-16 md:p-32 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-16">
          <div className="relative z-10 text-[var(--color-brand-navy)] max-w-3xl">
            <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 leading-[0.85] uppercase">
              PRECISA DE UMA <br /> SOLUÇÃO <span className="italic opacity-60">SOB MEDIDA?</span>
            </h2>
            <p className="text-[var(--color-brand-navy)] text-xl font-bold opacity-80 uppercase tracking-tight">Fale agora com um especialista técnico da ACL.</p>
          </div>
          <Button 
            variant="dark" 
            size="xl" 
            className="relative z-10 rounded-[2px] font-black uppercase tracking-[0.2em] px-12 py-8 bg-[var(--color-brand-navy)] text-white hover:bg-black transition-colors"
            onClick={() => router.push('/contato')}
          >
            Falar com Especialista
          </Button>
          
          {/* Intense decoration inside CTA */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white opacity-10 -translate-y-1/2 translate-x-1/2 rounded-full blur-[100px]" />
        </div>
      </section>
    </div>
  );
}
