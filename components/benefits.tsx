'use client';
import { FadeIn } from './fade-in';
import { CheckCircle2, Zap, Shield, Map, Wrench, PhoneCall } from 'lucide-react';

const benefits = [
  {
    icon: Shield,
    title: 'Sem Análise de Perfil',
    description: 'Não importa a idade do condutor ou tempo de CNH. O veículo está protegido independentemente de quem estiver ao volante.'
  },
  {
    icon: Map,
    title: 'Cobertura Nacional',
    description: 'Proteção válida em 100% do território brasileiro. Onde quer que sua carga vá, nossa segurança acompanha.'
  },
  {
    icon: Wrench,
    title: 'Assistência 24 Horas',
    description: 'Reboque, socorro mecânico, chaveiro, troca de pneus e hospedagem em caso de imprevistos na estrada.'
  },
  {
    icon: Zap,
    title: 'Indenização 100% FIPE',
    description: 'Em caso de perda total, roubo ou furto, garantimos a indenização baseada em 100% da tabela FIPE do seu caminhão.'
  },
  {
    icon: CheckCircle2,
    title: 'Sem Burocracia',
    description: 'Adesão rápida, digital e sem consulta ao SPC/Serasa. Seu caminhão protegido no mesmo dia da vistoria.'
  },
  {
    icon: PhoneCall,
    title: 'Atendimento Humanizado',
    description: 'Esqueça os robôs. Em momentos de crise, você fala diretamente com especialistas prontos para resolver seu problema.'
  }
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-32 bg-[#060136] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#faeb37]/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/3" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn direction="up">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Vantagens Exclusivas
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Por que a ACL Líder é a escolha certa?
            </h2>
            <p className="text-[#7b79a8] text-lg">
              Desenhamos nossos planos pensando na realidade de quem vive na estrada. Mais proteção, menos letras miúdas.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <FadeIn 
              key={index} 
              direction="up" 
              delay={index * 0.1}
              className="bg-[#0d0a4a] border border-white/5 rounded-2xl p-8 hover:bg-[#151060] transition-colors group"
            >
              <div className="w-14 h-14 rounded-xl bg-[#151060] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-[#faeb37]/10 group-hover:border-[#faeb37]/30 transition-all duration-300">
                <benefit.icon className="w-7 h-7 text-[#faeb37]" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{benefit.title}</h3>
              <p className="text-[#7b79a8] leading-relaxed">
                {benefit.description}
              </p>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
