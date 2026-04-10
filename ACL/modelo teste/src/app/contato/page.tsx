"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MessageSquare, Clock } from "lucide-react";
import { Contact as ContactForm } from "@/components/sections/Contact";

export default function ContatoPage() {
  return (
    <div className="pt-48 pb-32 overflow-hidden">
      <section className="container-custom">
        <div className="flex flex-col lg:flex-row gap-24 lg:gap-32">
          {/* Info Sidebar */}
          <div className="lg:w-1/3">
            <motion.span 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[var(--color-secondary)] uppercase tracking-[0.3em] font-extrabold text-[10px] mb-6 block"
            >
              Canais de Atendimento
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-[8vw] font-black tracking-tighter leading-[0.85] mb-12"
            >
              FALE <br />
              <span className="text-gradient-accent">CONOSCO.</span>
            </motion.h1>

            <div className="space-y-10">
              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[var(--color-surface-01)] flex items-center justify-center border border-[var(--color-border-subtle)] group-hover:bg-[var(--color-secondary)] group-hover:text-[var(--color-brand-navy)] transition-all duration-500 rounded-[2px]">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[var(--color-text-muted)] text-[10px] uppercase font-black tracking-[0.2em] mb-2">TELEFONE</div>
                  <div className="text-xl font-black tracking-tight">0800 123 4567</div>
                  <div className="text-xs text-[var(--color-text-secondary)] opacity-60">Central 24 horas</div>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[var(--color-surface-01)] flex items-center justify-center border border-[var(--color-border-subtle)] group-hover:bg-[var(--color-secondary)] group-hover:text-[var(--color-brand-navy)] transition-all duration-500 rounded-[2px]">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[var(--color-text-muted)] text-[10px] uppercase font-black tracking-[0.2em] mb-2">E-MAIL</div>
                  <div className="text-xl font-black tracking-tight">contato@aclogistica.com.br</div>
                </div>
              </div>

              <div className="flex gap-6 group">
                <div className="w-16 h-16 bg-[var(--color-surface-01)] flex items-center justify-center border border-[var(--color-border-subtle)] group-hover:bg-[var(--color-secondary)] group-hover:text-[var(--color-brand-navy)] transition-all duration-500 rounded-[2px]">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[var(--color-text-muted)] text-[10px] uppercase font-black tracking-[0.2em] mb-2">ESCRITÓRIO CENTRAL</div>
                  <div className="text-xl font-black leading-none tracking-tight">ROD. FERNÃO DIAS, KM 230 <br /> GUARULHOS - SP</div>
                </div>
              </div>
            </div>

            <div className="mt-20 p-10 bg-[var(--color-surface-02)] border-l-8 border-[var(--color-secondary)] shadow-2xl">
              <div className="flex items-center gap-3 mb-6 text-[var(--color-secondary)]">
                <MessageSquare className="w-6 h-6" />
                <span className="font-black uppercase tracking-[0.3em] text-[10px]">Suporte Rápido</span>
              </div>
              <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed font-bold opacity-80">
                Nossa equipe técnica está pronta para responder suas dúvidas sobre proteção e logística em até 15 minutos via WhatsApp.
              </p>
            </div>
          </div>

          {/* Form Container */}
          <div className="lg:w-2/3 bg-[var(--color-surface-01)] border border-[var(--color-border-strong)] p-12 md:p-20 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--color-secondary)] opacity-[0.03] filter blur-[100px]" />
            
            <div className="mb-16 relative z-10">
              <h2 className="text-4xl font-black tracking-tighter mb-4 uppercase">SOLICITE SUA COTAÇÃO.</h2>
              <p className="text-[var(--color-text-secondary)] text-base font-bold opacity-60">Preencha os dados abaixo e receba uma análise técnica completa.</p>
            </div>

            {/* Reusing existing contact form section without its own container padding */}
            <div className="relative z-10 [&>section]:p-0 [&>section]:bg-transparent [&>section]:border-none">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder or Visual Asset */}
      <section className="mt-48 h-[500px] grayscale hover:grayscale-0 transition-all duration-1000 border-y border-[var(--color-border-strong)] opacity-50 hover:opacity-100">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.197!2d-46.65!3d-23.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAwLjAiUyA0NsKwMzknMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen 
          loading="lazy"
        />
      </section>
    </div>
  );
}
