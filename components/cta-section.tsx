'use client';
import { FadeIn } from './fade-in';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-24 bg-[#060136] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <FadeIn direction="up">
          <div className="bg-gradient-to-br from-[#faeb37] to-[#ffc107] rounded-[32px] p-10 md:p-16 text-center relative overflow-hidden shadow-[0_0_50px_rgba(250,235,55,0.2)]">
            
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjIiIGZpbGw9IiMwMDAiLz48L3N2Zz4=')] [mask-image:linear-gradient(to_bottom,white,transparent)]" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 bg-[#060136] rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
                <ShieldCheck className="w-8 h-8 text-[#faeb37]" />
              </div>
              
              <h2 className="text-4xl md:text-5xl font-extrabold text-[#060136] mb-6 tracking-tight">
                Pronto para rodar com tranquilidade?
              </h2>
              
              <p className="text-[#060136]/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-medium">
                Junte-se a milhares de caminhoneiros que já confiam na ACL Líder. Faça sua cotação agora e descubra o valor da verdadeira proteção.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="#cotacao"
                  className="px-8 py-4 bg-[#060136] text-white font-bold rounded-xl hover:bg-[#0d0a4a] transition-all flex items-center justify-center gap-2 text-lg group"
                >
                  Garantir Minha Proteção
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="#whatsapp"
                  className="px-8 py-4 bg-white/20 text-[#060136] font-bold rounded-xl hover:bg-white/30 transition-all border border-[#060136]/10 backdrop-blur-sm flex items-center justify-center text-lg"
                >
                  Falar no WhatsApp
                </Link>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
