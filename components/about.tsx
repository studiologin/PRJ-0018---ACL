import { FadeIn } from '@/components/fade-in';
import Image from 'next/image';

export default function About() {
  return (
    <section id="sobre-nós" className="py-24 bg-[#080246]">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <FadeIn direction="right" className="relative">
          <div className="absolute inset-0 bg-[#faeb37] rounded-[24px] rotate-3 scale-105 opacity-20 blur-sm" />
          <Image 
            src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
            alt="Nossa Estrutura" 
            width={700}
            height={500}
            className="relative z-10 w-full h-[500px] object-cover rounded-[24px] shadow-2xl border border-white/10"
            referrerPolicy="no-referrer"
          />
          <div className="absolute -bottom-8 -left-8 bg-[#151060] p-6 rounded-2xl border border-white/5 shadow-2xl z-20 flex items-center gap-4">
             <div className="w-12 h-12 bg-[#faeb37] rounded-full flex items-center justify-center text-[#060136] font-bold text-xl">10</div>
             <div>
               <p className="text-white font-bold">Anos de Experiência</p>
               <p className="text-[#7b79a8] text-sm">No mercado de logística</p>
             </div>
          </div>
        </FadeIn>
        <FadeIn direction="left" className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
            Mais que transporte, <span className="text-[#faeb37]">segurança total</span> para sua carga.
          </h2>
          <p className="text-[#7b79a8] text-lg leading-relaxed">
            Com uma década de atuação, a Caminhão Seguro se consolidou como referência em proteção e logística operacional. Nossa estrutura conta com tecnologia de ponta e uma equipe altamente qualificada para garantir que sua mercadoria chegue ao destino com total integridade.
          </p>
          <ul className="space-y-4">
            {['Monitoramento 24/7', 'Cobertura nacional', 'Equipe especializada'].map((item) => (
              <li key={item} className="flex items-center gap-3 text-white">
                <div className="w-6 h-6 rounded-full bg-[#faeb37]/20 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-[#faeb37]" />
                </div>
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  );
}
