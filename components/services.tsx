'use client';
import {motion} from 'motion/react';
import {Truck, ShieldCheck, MapPin} from 'lucide-react';

const services = [
  {
    title: 'Proteção Veicular',
    description: 'Cobertura completa contra roubo, furto e colisão para seu caminhão.',
    icon: ShieldCheck,
  },
  {
    title: 'Logística Operacional',
    description: 'Gestão inteligente de rotas e monitoramento em tempo real.',
    icon: MapPin,
  },
  {
    title: 'Frota Especializada',
    description: 'Suporte 24h para frotas de todos os portes e tipos.',
    icon: Truck,
  },
];

export default function Services() {
  return (
    <section id="serviços" className="py-24 bg-[var(--color-bg-base)]">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          transition={{duration: 0.5}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-[var(--color-text-primary)] mb-4">Nossos Serviços</h2>
          <div className="w-16 h-1 bg-[var(--color-secondary)] mx-auto rounded-full" />
        </motion.div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: index * 0.1}}
              className="card card--interactive p-8 bg-[var(--color-surface-01)] rounded-xl border border-[var(--color-border-default)] hover:border-[var(--color-border-strong)] transition-all"
            >
              <div className="w-12 h-12 bg-[rgba(250,235,55,0.1)] rounded-lg flex items-center justify-center mb-6 text-[var(--color-secondary)]">
                <service.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">{service.title}</h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
