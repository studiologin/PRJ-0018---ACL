import Header from '@/components/header';
import Footer from '@/components/footer';
import CtaSection from '@/components/cta-section';
import { FadeIn } from '@/components/fade-in';
import { ShieldAlert, CarFront, Users, Wrench, Map, Eye, CheckCircle2 } from 'lucide-react';

const services = [
  {
    icon: ShieldAlert,
    title: 'Roubo e Furto',
    description: 'Indenização de 100% da tabela FIPE em caso de roubo ou furto do seu caminhão. Segurança financeira para você não parar.',
    features: ['Pagamento ágil', 'Sem burocracia', 'Garantia FIPE']
  },
  {
    icon: CarFront,
    title: 'Colisão e Capotamento',
    description: 'Cobertura completa para reparos em caso de acidentes, colisões ou capotamentos. Oficinas credenciadas de alta qualidade.',
    features: ['Peças originais', 'Rede credenciada', 'Reparo rápido']
  },
  {
    icon: Users,
    title: 'Danos a Terceiros',
    description: 'Proteção contra danos materiais e corporais causados a terceiros. Viaje com a consciência tranquila.',
    features: ['Danos materiais', 'Danos corporais', 'Assessoria jurídica']
  },
  {
    icon: Wrench,
    title: 'Assistência 24 Horas',
    description: 'Socorro elétrico/mecânico, guincho, chaveiro, troca de pneus e hospedagem. Estamos com você em qualquer emergência.',
    features: ['Guincho sem limite', 'Socorro no local', 'Hospedagem']
  },
  {
    icon: Eye,
    title: 'Proteção de Vidros',
    description: 'Reparo ou troca de para-brisas, vidros laterais, traseiros, retrovisores e faróis. Visibilidade e segurança sempre.',
    features: ['Troca imediata', 'Faróis e lanternas', 'Retrovisores']
  },
  {
    icon: Map,
    title: 'Rastreamento 24/7',
    description: 'Equipamento de rastreamento de última geração com monitoramento em tempo real e equipe de pronta resposta.',
    features: ['App exclusivo', 'Pronta resposta', 'Bloqueio remoto']
  }
];

export default function Servicos() {
  return (
    <main className="bg-[#060136] min-h-screen pt-20">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542362567-b05e81799a14?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#060136] via-[#060136]/80 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <FadeIn direction="up">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Nossas Coberturas
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Proteção completa para <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#faeb37] to-[#ffc107]">
                cada quilômetro rodado.
              </span>
            </h1>
            <p className="text-[#7b79a8] text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
              Conheça em detalhes todas as soluções que a ACL Líder oferece para garantir que seu caminhão, sua carga e sua vida estejam sempre protegidos.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <FadeIn 
                key={index} 
                direction="up" 
                delay={index * 0.1}
                className="bg-[#0d0a4a] border border-white/5 rounded-3xl p-8 hover:bg-[#151060] transition-all duration-300 group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#faeb37]/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2 group-hover:bg-[#faeb37]/10 transition-colors" />
                
                <div className="w-16 h-16 rounded-2xl bg-[#060136] border border-white/10 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:border-[#faeb37]/30 transition-all duration-300 shadow-lg">
                  <service.icon className="w-8 h-8 text-[#faeb37]" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-[#7b79a8] leading-relaxed mb-8">
                  {service.description}
                </p>
                
                <ul className="space-y-3 border-t border-white/5 pt-6">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-white/90 text-sm font-medium">
                      <CheckCircle2 className="w-4 h-4 text-[#faeb37]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Como Acionar */}
      <section className="py-24 bg-[#0d0a4a] border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <FadeIn direction="up">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-16 tracking-tight">
              Precisou? É fácil acionar.
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Connecting Line */}
              <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[2px] bg-gradient-to-r from-transparent via-[#faeb37]/30 to-transparent" />
              
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto bg-[#060136] border-2 border-[#faeb37] rounded-full flex items-center justify-center text-3xl font-bold text-[#faeb37] mb-6 shadow-[0_0_30px_rgba(250,235,55,0.2)]">
                  1
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Ligue 0800</h3>
                <p className="text-[#7b79a8]">Nossa central atende 24h por dia, 7 dias por semana.</p>
              </div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto bg-[#060136] border-2 border-[#faeb37] rounded-full flex items-center justify-center text-3xl font-bold text-[#faeb37] mb-6 shadow-[0_0_30px_rgba(250,235,55,0.2)]">
                  2
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Informe o Ocorrido</h3>
                <p className="text-[#7b79a8]">Passe os detalhes e sua localização para o atendente.</p>
              </div>
              
              <div className="relative z-10">
                <div className="w-24 h-24 mx-auto bg-[#060136] border-2 border-[#faeb37] rounded-full flex items-center justify-center text-3xl font-bold text-[#faeb37] mb-6 shadow-[0_0_30px_rgba(250,235,55,0.2)]">
                  3
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Aguarde o Socorro</h3>
                <p className="text-[#7b79a8]">Enviaremos a equipe mais próxima imediatamente.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <CtaSection />
      <Footer />
    </main>
  );
}
