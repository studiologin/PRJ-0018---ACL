'use client';
import { ShieldCheck, Clock, MapPin } from 'lucide-react';
import { FadeIn } from './fade-in';

export default function TrustStrip() {
  return (
    <div className="bg-[#060136] border-b border-white/5 relative z-20">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-white/10">
          
          <FadeIn direction="up" delay={0.1} className="flex items-center justify-center gap-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center text-[#faeb37] shadow-[0_0_15px_rgba(250,235,55,0.1)]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">100% FIPE</p>
              <p className="text-[#7b79a8] text-sm">Garantia de Indenização</p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2} className="flex items-center justify-center gap-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center text-[#faeb37] shadow-[0_0_15px_rgba(250,235,55,0.1)]">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Assistência 24h</p>
              <p className="text-[#7b79a8] text-sm">Atendimento Imediato</p>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.3} className="flex items-center justify-center gap-4 pt-4 md:pt-0">
            <div className="w-12 h-12 rounded-full bg-[#151060] flex items-center justify-center text-[#faeb37] shadow-[0_0_15px_rgba(250,235,55,0.1)]">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Nacional</p>
              <p className="text-[#7b79a8] text-sm">Cobertura em todo Brasil</p>
            </div>
          </FadeIn>

        </div>
      </div>
    </div>
  );
}
