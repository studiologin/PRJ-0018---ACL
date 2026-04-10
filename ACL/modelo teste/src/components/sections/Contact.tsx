"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, PhoneCall, Mail, MapPinned } from "lucide-react";
import { Input } from "../ui/Input";
import { Button } from "../ui/Button";

export function Contact() {
  const [isClient, setIsClient] = useState(false);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPending(true);
    setError(null);

    // Mocking an API call since this is a static export
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSuccess(true);
    } catch (err) {
      setError("Ocorreu um erro ao enviar sua mensagem. Tente novamente.");
    } finally {
      setPending(false);
    }
  };

  return (
    <section id="contact" className="bg-[var(--color-bg-base)] py-32 md:py-48 relative z-20 overflow-hidden">
      <div className="container-custom">
        <div className="bg-[var(--color-surface-01)] rounded-[var(--radius-3xl)] border border-[var(--color-border-strong)] shadow-[var(--shadow-xl)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-5 h-full">
            
            {/* Informações 40% */}
            <div className="lg:col-span-2 bg-[var(--color-surface-02)] p-[var(--space-10)] md:p-[var(--space-12)] border-b lg:border-b-0 lg:border-r border-[var(--color-border-subtle)] relative overflow-hidden flex flex-col justify-between">
              
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-secondary)] opacity-[0.04] blur-[80px] rounded-full pointer-events-none" />

              <div className="relative z-10 mb-[var(--space-12)]">
                <h3 className="text-[var(--text-3xl)] font-bold text-[var(--color-text-primary)] mb-[var(--space-4)] tracking-tight">
                  Pronto para <br />
                  <span className="text-[var(--color-secondary)] text-gradient-accent">avançar marchas?</span>
                </h3>
                <p className="text-[var(--color-text-secondary)] text-[var(--text-sm)] leading-[var(--leading-relaxed)]">
                  Nossos consultores especializados estão apostos 24 horas por dia para cotar a proteção mais assertiva e econômica para sua frota.
                </p>
              </div>

              <div className="relative z-10 flex flex-col gap-[var(--space-8)]">
                <div className="flex items-start gap-[var(--space-4)]">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center flex-shrink-0">
                    <PhoneCall className="w-5 h-5 text-[var(--color-secondary)]" />
                  </div>
                  <div>
                    <div className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-widest font-bold mb-1">Central 24h</div>
                    <div className="text-[var(--color-text-primary)] font-semibold text-[var(--text-base)]">0800 123 4567</div>
                  </div>
                </div>

                <div className="flex items-start gap-[var(--space-4)]">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5 text-[var(--color-secondary)]" />
                  </div>
                  <div>
                    <div className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-widest font-bold mb-1">Diretoria Comercial</div>
                    <div className="text-[var(--color-text-primary)] font-semibold text-[var(--text-base)]">contato@caminhalog.com.br</div>
                  </div>
                </div>

                <div className="flex items-start gap-[var(--space-4)]">
                  <div className="w-10 h-10 rounded-full bg-[rgba(255,255,255,0.05)] flex items-center justify-center flex-shrink-0">
                    <MapPinned className="w-5 h-5 text-[var(--color-secondary)]" />
                  </div>
                  <div>
                    <div className="text-[var(--color-text-muted)] text-[var(--text-xs)] uppercase tracking-widest font-bold mb-1">Carga & Sede</div>
                    <div className="text-[var(--color-text-primary)] font-semibold text-[var(--text-sm)] leading-[var(--leading-relaxed)]">
                      Rodovia Anhanguera, KM 55, Bloco 2<br />
                      Distrito Industrial - SP
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Formulário 60% */}
            <div className="lg:col-span-3 p-[var(--space-10)] md:p-[var(--space-12)] bg-[var(--color-bg-base)]">
              
              {success ? (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center text-center p-[var(--space-10)] border border-[var(--color-success)] bg-[var(--color-success-subtle)] rounded-[var(--radius-xl)]"
                >
                  <CheckCircle2 className="w-20 h-20 text-[var(--color-success)] mb-[var(--space-6)]" />
                  <h3 className="text-[var(--text-2xl)] font-bold text-[var(--color-text-primary)] mb-[var(--space-3)]">Cotação Enviada!</h3>
                  <p className="text-[var(--color-text-secondary)] text-[var(--text-base)]">Em instantes, um consultor da ACL entrará em contato com você.</p>
                  <Button 
                    variant="outline" 
                    className="mt-[var(--space-8)]"
                    onClick={() => setSuccess(false)}
                  >
                    Nova Solicitação
                  </Button>
                </motion.div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-[var(--text-2xl)] font-bold text-[var(--color-text-primary)] mb-[var(--space-8)]">Solicitar Cotação</h3>
                    
                    {error && (
                      <div className="mb-[var(--space-6)] p-[var(--space-4)] rounded-[var(--radius-md)] bg-[var(--color-error-subtle)] border border-[var(--color-error)] text-[var(--color-error)] text-[var(--text-sm)] font-semibold">
                        {error}
                      </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-5)] mb-[var(--space-5)]">
                      <Input 
                        id="name" 
                        name="name" 
                        label="Guerra / Nome Completo" 
                        placeholder="João da Silva" 
                        required
                        disabled={pending}
                      />
                      <Input 
                        id="company" 
                        name="company" 
                        label="Empresa ou Nome da Frota" 
                        placeholder="Transportes Boa Viagem" 
                        disabled={pending}
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-[var(--space-5)] mb-[var(--space-6)]">
                      <Input 
                        id="phone" 
                        name="phone" 
                        label="WhatsApp com DDD" 
                        placeholder="(11) 99999-9999" 
                        required
                        disabled={pending}
                      />
                      
                      <div className="flex flex-col gap-[var(--space-2)] w-full">
                        <label htmlFor="serviceType" className="text-[var(--text-sm)] font-bold tracking-wide text-[var(--color-text-secondary)]">
                          Serviço de Maior Interesse
                        </label>
                        <div className="relative">
                          <select 
                            id="serviceType"
                            name="serviceType"
                            disabled={pending}
                            className={`flex w-full h-[52px] px-[var(--space-4)] py-[var(--space-3)] font-primary text-[var(--text-base)] font-regular text-[var(--color-text-primary)] bg-[var(--color-surface-01)] border-2 border-[var(--color-border-default)] rounded-[var(--radius-md)] outline-none transition-all appearance-none focus:border-[var(--color-border-accent)] focus:bg-[var(--color-surface-02)] hover:not(:focus):not(:disabled):border-[var(--color-border-strong)] hover:not(:focus):not(:disabled):bg-[var(--color-surface-02)]`}
                          >
                            <option value="protecao">Proteção Veicular (Casco)</option>
                            <option value="assistencia">Assistência em Viagem 24h</option>
                            <option value="rastreamento">Rastreamento de Frota</option>
                            <option value="outro">Consultoria Integrada</option>
                          </select>
                          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-[var(--space-4)] text-[var(--color-text-muted)]">
                            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                          </div>
                        </div>
                      </div>
                    </div>

                  </div>

                  {isClient && (
                    <Button 
                      type="submit" 
                      variant="primary" 
                      size="xl" 
                      className="w-full mt-[var(--space-4)]"
                      isLoading={pending}
                    >
                      Solicitar Atendimento Expresso
                    </Button>
                  )}
                </form>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
