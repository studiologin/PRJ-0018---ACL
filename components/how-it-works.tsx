'use client';
import { FadeIn } from './fade-in';
import { FileText, Camera, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

const steps = [
  {
    icon: FileText,
    title: '1. Cotação Personalizada',
    description: 'Preencha os dados do seu caminhão em menos de 2 minutos e receba uma proposta sob medida para sua necessidade.'
  },
  {
    icon: Camera,
    title: '2. Vistoria Digital',
    description: 'Faça a vistoria do seu veículo pelo próprio celular, de onde estiver, sem precisar se deslocar ou agendar visitas.'
  },
  {
    icon: ShieldCheck,
    title: '3. Proteção Ativa',
    description: 'Após a aprovação da vistoria digital, seu caminhão já está protegido e pronto para rodar com total segurança.'
  }
];

export default function HowItWorks() {
  return (
    <section className="py-32 bg-[#0d0a4a] relative border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <FadeIn direction="right">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Simples e Rápido
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              Proteção ativada sem sair da boleia.
            </h2>
            <p className="text-[#7b79a8] text-lg mb-10 leading-relaxed">
              Sabemos que tempo é dinheiro na estrada. Por isso, eliminamos a burocracia para que você possa proteger seu patrimônio de forma 100% digital e ágil.
            </p>
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="flex gap-6 relative">
                  {/* Connector Line */}
                  {index !== steps.length - 1 && (
                    <div className="absolute left-7 top-14 bottom-[-2rem] w-[2px] bg-white/10" />
                  )}
                  
                  <div className="relative z-10 w-14 h-14 shrink-0 rounded-full bg-[#151060] border border-[#faeb37]/30 flex items-center justify-center shadow-[0_0_15px_rgba(250,235,55,0.1)]">
                    <step.icon className="w-6 h-6 text-[#faeb37]" />
                  </div>
                  
                  <div className="pt-3">
                    <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                    <p className="text-[#7b79a8] leading-relaxed">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn direction="left" className="relative hidden lg:block">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#faeb37]/20 to-transparent rounded-[32px] blur-2xl" />
            <div className="relative rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
              <Image 
                src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
                alt="Motorista usando celular" 
                width={800}
                height={600}
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#060136] via-transparent to-transparent" />
              
              {/* Floating Card */}
              <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-lg">Vistoria Aprovada</p>
                    <p className="text-green-400 text-sm">Veículo protegido com sucesso</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </section>
  );
}
