import Header from '@/components/header';
import Footer from '@/components/footer';
import CtaSection from '@/components/cta-section';
import { FadeIn } from '@/components/fade-in';
import { Target, Eye, Heart, ShieldCheck, Users, MapPin } from 'lucide-react';
import Image from 'next/image';

export default function Sobre() {
  return (
    <main className="bg-[#060136] min-h-screen pt-20">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542362567-b05e81799a14?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060136] via-[#060136]/80 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <FadeIn direction="up">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Nossa História
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Muito mais que proteção, <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#faeb37] to-[#ffc107]">
                somos uma família.
              </span>
            </h1>
            <p className="text-[#7b79a8] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              A Associação de Caminhoneiros Líder (ACL) nasceu da necessidade real de quem vive na estrada. Entendemos as dores, os riscos e a importância de cada viagem.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Quem Somos */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <FadeIn direction="right" className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Nascemos na estrada, <br />
              <span className="text-[#faeb37]">para proteger quem é da estrada.</span>
            </h2>
            <p className="text-[#7b79a8] text-lg leading-relaxed">
              Fundada por profissionais que conhecem a realidade do transporte rodoviário de cargas no Brasil, a ACL Líder não é uma seguradora tradicional. Somos uma associação de proteção veicular baseada no mutualismo.
            </p>
            <p className="text-[#7b79a8] text-lg leading-relaxed">
              Isso significa que dividimos os riscos e multiplicamos a segurança. Sem burocracia excessiva, sem análise de perfil discriminatória e com um atendimento humano que entende a urgência de um caminhão parado.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="bg-[#0d0a4a] p-6 rounded-2xl border border-white/5">
                <div className="text-4xl font-bold text-[#faeb37] mb-2">+10k</div>
                <div className="text-white font-medium">Associados Ativos</div>
              </div>
              <div className="bg-[#0d0a4a] p-6 rounded-2xl border border-white/5">
                <div className="text-4xl font-bold text-[#faeb37] mb-2">24/7</div>
                <div className="text-white font-medium">Suporte Nacional</div>
              </div>
            </div>
          </FadeIn>
          
          <FadeIn direction="left" className="relative">
            <div className="absolute inset-0 bg-[#faeb37] rounded-[32px] rotate-3 scale-105 opacity-10 blur-xl" />
            <Image 
              src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
              alt="Frota de caminhões" 
              width={800}
              height={600}
              className="relative z-10 w-full h-[500px] object-cover rounded-[32px] shadow-2xl border border-white/10"
              referrerPolicy="no-referrer"
            />
          </FadeIn>
        </div>
      </section>

      {/* Missão, Visão e Valores */}
      <section className="py-24 bg-[#0d0a4a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <FadeIn direction="up">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 tracking-tight">
                Nossos Pilares
              </h2>
              <p className="text-[#7b79a8] text-lg">
                O que nos guia todos os dias para entregar o melhor serviço aos nossos associados.
              </p>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FadeIn direction="up" delay={0.1} className="bg-[#060136] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#faeb37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#faeb37]/10 transition-colors" />
              <Target className="w-12 h-12 text-[#faeb37] mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Missão</h3>
              <p className="text-[#7b79a8] leading-relaxed">
                Proteger o patrimônio dos nossos associados com agilidade, transparência e preço justo, garantindo tranquilidade para que possam focar no que fazem de melhor: movimentar o país.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.2} className="bg-[#060136] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#faeb37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#faeb37]/10 transition-colors" />
              <Eye className="w-12 h-12 text-[#faeb37] mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Visão</h3>
              <p className="text-[#7b79a8] leading-relaxed">
                Ser reconhecida como a maior e mais confiável associação de proteção veicular para veículos pesados do Brasil, destacando-se pela inovação e excelência no atendimento.
              </p>
            </FadeIn>

            <FadeIn direction="up" delay={0.3} className="bg-[#060136] p-8 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#faeb37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#faeb37]/10 transition-colors" />
              <Heart className="w-12 h-12 text-[#faeb37] mb-6" />
              <h3 className="text-2xl font-bold text-white mb-4">Valores</h3>
              <ul className="text-[#7b79a8] space-y-2">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#faeb37]" /> Mutualismo e União</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#faeb37]" /> Transparência Total</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#faeb37]" /> Agilidade na Resolução</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#faeb37]" /> Respeito ao Caminhoneiro</li>
              </ul>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Diferenciais Institucionais */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right" className="order-2 lg:order-1 grid grid-cols-2 gap-4">
              <div className="space-y-4 mt-8">
                <div className="bg-[#0d0a4a] p-6 rounded-3xl border border-white/5 text-center">
                  <ShieldCheck className="w-10 h-10 text-[#faeb37] mx-auto mb-4" />
                  <h4 className="text-white font-bold mb-2">Fundo de Reserva</h4>
                  <p className="text-[#7b79a8] text-sm">Garantia financeira sólida para indenizações.</p>
                </div>
                <div className="bg-[#0d0a4a] p-6 rounded-3xl border border-white/5 text-center">
                  <Users className="w-10 h-10 text-[#faeb37] mx-auto mb-4" />
                  <h4 className="text-white font-bold mb-2">Clube de Benefícios</h4>
                  <p className="text-[#7b79a8] text-sm">Descontos em peças, pneus e postos parceiros.</p>
                </div>
              </div>
              <div className="space-y-4">
                <div className="bg-[#0d0a4a] p-6 rounded-3xl border border-white/5 text-center">
                  <MapPin className="w-10 h-10 text-[#faeb37] mx-auto mb-4" />
                  <h4 className="text-white font-bold mb-2">Bases de Apoio</h4>
                  <p className="text-[#7b79a8] text-sm">Pontos estratégicos nas principais rodovias.</p>
                </div>
                <div className="bg-[#faeb37] p-6 rounded-3xl border border-[#faeb37] text-center shadow-[0_0_30px_rgba(250,235,55,0.2)]">
                  <h4 className="text-[#060136] font-extrabold text-2xl mb-2">100%</h4>
                  <p className="text-[#060136]/80 font-medium text-sm">Comprometimento com você.</p>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="left" className="order-1 lg:order-2 space-y-6">
              <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
                Estrutura Sólida
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Preparados para qualquer desafio na estrada.
              </h2>
              <p className="text-[#7b79a8] text-lg leading-relaxed">
                Nossa infraestrutura foi desenhada para oferecer respostas rápidas. Contamos com uma central de monitoramento 24 horas e uma rede de prestadores de serviço rigorosamente selecionada em todo o país.
              </p>
              <p className="text-[#7b79a8] text-lg leading-relaxed">
                Quando você se associa à ACL Líder, você não está apenas contratando uma proteção, está entrando para um grupo forte que defende os interesses de quem move a economia do Brasil.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  );
}
