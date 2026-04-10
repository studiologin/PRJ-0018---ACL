'use client';
import Header from '@/components/header';
import Footer from '@/components/footer';
import { FadeIn } from '@/components/fade-in';
import { Phone, Mail, MapPin, MessageSquare, Send, Clock } from 'lucide-react';

export default function Contato() {
  return (
    <main className="bg-[#060136] min-h-screen pt-20">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0d0a4a] to-[#060136]" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <FadeIn direction="up">
            <span className="text-[#faeb37] font-bold tracking-widest uppercase text-sm mb-4 block">
              Fale Conosco
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Estamos aqui para <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#faeb37] to-[#ffc107]">
                ajudar você.
              </span>
            </h1>
            <p className="text-[#7b79a8] text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Dúvidas, cotações ou necessidade de assistência? Nossa equipe está pronta para atender você com a agilidade que a estrada exige.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <FadeIn direction="right" className="space-y-8">
              <h2 className="text-3xl font-bold text-white mb-8">Informações de Contato</h2>
              
              <div className="flex items-start gap-6 bg-[#0d0a4a] p-6 rounded-2xl border border-white/5 hover:border-[#faeb37]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center shrink-0 text-[#faeb37]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Central de Atendimento (24h)</h3>
                  <p className="text-[#7b79a8] mb-2">Para emergências e assistência na estrada.</p>
                  <a href="tel:08001234567" className="text-[#faeb37] font-bold text-xl hover:underline">0800 123 4567</a>
                </div>
              </div>

              <div className="flex items-start gap-6 bg-[#0d0a4a] p-6 rounded-2xl border border-white/5 hover:border-[#faeb37]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center shrink-0 text-[#faeb37]">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">WhatsApp (Comercial)</h3>
                  <p className="text-[#7b79a8] mb-2">Para cotações, dúvidas e segunda via de boletos.</p>
                  <a href="#" className="text-[#faeb37] font-bold text-xl hover:underline">(11) 99999-9999</a>
                </div>
              </div>

              <div className="flex items-start gap-6 bg-[#0d0a4a] p-6 rounded-2xl border border-white/5 hover:border-[#faeb37]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center shrink-0 text-[#faeb37]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">E-mail</h3>
                  <p className="text-[#7b79a8] mb-2">Envie suas dúvidas ou documentos.</p>
                  <a href="mailto:contato@acllider.com.br" className="text-white hover:text-[#faeb37] transition-colors">contato@acllider.com.br</a>
                </div>
              </div>

              <div className="flex items-start gap-6 bg-[#0d0a4a] p-6 rounded-2xl border border-white/5 hover:border-[#faeb37]/30 transition-colors">
                <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center shrink-0 text-[#faeb37]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg mb-1">Sede Administrativa</h3>
                  <p className="text-[#7b79a8]">Av. Paulista, 1000 - Bela Vista<br/>São Paulo - SP, 01310-100</p>
                </div>
              </div>
            </FadeIn>

            {/* Contact Form */}
            <FadeIn direction="left">
              <div className="bg-[#0d0a4a] p-8 md:p-10 rounded-[32px] border border-white/10 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-[#faeb37]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                
                <h2 className="text-2xl font-bold text-white mb-2 relative z-10">Solicite uma Cotação</h2>
                <p className="text-[#7b79a8] mb-8 relative z-10">Preencha os dados abaixo e retornaremos rapidamente.</p>
                
                <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Nome Completo</label>
                      <input 
                        type="text" 
                        placeholder="João da Silva"
                        className="w-full bg-[#060136] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#faeb37] focus:ring-1 focus:ring-[#faeb37] transition-all"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Telefone / WhatsApp</label>
                      <input 
                        type="tel" 
                        placeholder="(11) 90000-0000"
                        className="w-full bg-[#060136] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#faeb37] focus:ring-1 focus:ring-[#faeb37] transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Placa do Veículo</label>
                      <input 
                        type="text" 
                        placeholder="ABC-1234"
                        className="w-full bg-[#060136] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#faeb37] focus:ring-1 focus:ring-[#faeb37] transition-all uppercase"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-white/80">Tipo de Veículo</label>
                      <select className="w-full bg-[#060136] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#faeb37] focus:ring-1 focus:ring-[#faeb37] transition-all appearance-none">
                        <option value="">Selecione...</option>
                        <option value="cavalo">Cavalo Mecânico</option>
                        <option value="truck">Caminhão Truck</option>
                        <option value="toco">Caminhão Toco</option>
                        <option value="vuc">VUC / Utilitário</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-white/80">Mensagem (Opcional)</label>
                    <textarea 
                      rows={4}
                      placeholder="Como podemos ajudar?"
                      className="w-full bg-[#060136] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-[#faeb37] focus:ring-1 focus:ring-[#faeb37] transition-all resize-none"
                    />
                  </div>

                  <button 
                    type="button"
                    className="w-full bg-[#faeb37] text-[#060136] font-bold rounded-xl px-4 py-4 hover:bg-white transition-all shadow-[0_0_20px_rgba(250,235,55,0.2)] hover:shadow-[0_0_30px_rgba(250,235,55,0.4)] flex items-center justify-center gap-2 text-lg"
                  >
                    <Send className="w-5 h-5" />
                    Enviar Solicitação
                  </button>
                  <p className="text-center text-[#7b79a8] text-xs mt-4 flex items-center justify-center gap-1">
                    <Clock className="w-3 h-3" /> Resposta em até 15 minutos em horário comercial.
                  </p>
                </form>
              </div>
            </FadeIn>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
