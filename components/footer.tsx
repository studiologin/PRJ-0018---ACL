import { Phone, Clock, Instagram } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#05012e] text-white py-16 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 text-center md:text-left">
          {/* Logo & Description */}
          <div className="space-y-4 flex flex-col items-center md:items-start">
            <div className="flex items-center gap-2 text-[#faeb37]">
              <div className="text-2xl font-bold">ACL Líder</div>
            </div>
            <p className="text-[#7b79a8] leading-relaxed max-w-xs md:max-w-none">
              Tranquilidade e segurança para quem move o Brasil.
            </p>
          </div>

          {/* Links Úteis */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Links Úteis</h3>
            <ul className="space-y-2 text-[#7b79a8]">
              <li><Link href="/sobre" className="hover:text-[#faeb37] transition-colors">Sobre nós</Link></li>
              <li><Link href="/#beneficios" className="hover:text-[#faeb37] transition-colors">Benefícios</Link></li>
              <li><Link href="/servicos" className="hover:text-[#faeb37] transition-colors">Serviços</Link></li>
            </ul>
          </div>

          {/* Atendimento */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Atendimento</h3>
            <ul className="space-y-3 text-[#7b79a8] flex flex-col items-center md:items-start">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#faeb37]" /> (74) 99816-0837
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#faeb37]" /> (74) 99134-4251
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#faeb37] mt-1" /> 
                <span>Seg a Sex – 08h às 17h</span>
              </li>
            </ul>
          </div>

          {/* Redes Sociais */}
          <div className="space-y-4">
            <h3 className="font-bold text-lg">Redes Sociais</h3>
            <div className="flex items-center justify-center md:justify-start gap-3">
              <a 
                href="https://www.instagram.com/acl_lider/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/70 hover:border-[#faeb37] hover:text-[#faeb37] transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 text-center text-[#7b79a8] text-sm space-y-2">
          <p>© 2026 Associação de Caminhoneiros Líder. Todos os direitos reservados. CNPJ: 00.000.000/0001-00</p>
          <p>
            Desenvolvido por{' '}
            <a 
              href="https://studiologin.com.br" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-[#faeb37] hover:underline transition-all"
            >
              Studio Login
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
