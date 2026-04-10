export function Footer() {
  return (
    <footer className="bg-[var(--color-bg-section-dark)] pt-32 pb-16 border-t border-[var(--color-border-strong)]">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[var(--space-12)] mb-[var(--space-16)]">
          {/* Col 1 */}
          <div className="flex flex-col gap-[var(--space-6)]">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[var(--color-secondary)] rounded-md flex items-center justify-center font-bold text-[var(--color-primary)] text-xl leading-none">
                AC
              </div>
              <span className="text-[var(--color-text-primary)] font-extrabold text-xl tracking-tight">
                CaminhaLog
              </span>
            </div>
            <p className="text-[var(--color-text-muted)] text-[var(--text-sm)] leading-[var(--leading-relaxed)]">
              Transformando a logística e a proteção veicular no Brasil com foco, tecnologia e segurança. A escolha certa para o caminhoneiro.
            </p>
          </div>

          {/* Col 2 */}
          <div className="flex flex-col gap-[var(--space-4)]">
            <h4 className="text-[var(--color-text-primary)] text-[var(--text-md)] font-bold tracking-tight">Serviços</h4>
            <ul className="flex flex-col gap-[var(--space-3)]">
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Proteção de Frota</a></li>
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Assistência 24 Horas</a></li>
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Rastreamento Avançado</a></li>
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Gestão Logística</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="flex flex-col gap-[var(--space-4)]">
            <h4 className="text-[var(--color-text-primary)] text-[var(--text-md)] font-bold tracking-tight">A Empresa</h4>
            <ul className="flex flex-col gap-[var(--space-3)]">
              <li><a href="#about" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Sobre Nós</a></li>
              <li><a href="#testimonials" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Depoimentos</a></li>
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Termos de Uso</a></li>
              <li><a href="#" className="text-[var(--color-text-muted)] hover:text-[var(--color-secondary)] transition-colors text-[var(--text-sm)]">Privacidade (LGPD)</a></li>
            </ul>
          </div>

          {/* Col 4 */}
          <div className="flex flex-col gap-[var(--space-4)]">
            <h4 className="text-[var(--color-text-primary)] text-[var(--text-md)] font-bold tracking-tight">Contato</h4>
            <ul className="flex flex-col gap-[var(--space-3)]">
              <li className="text-[var(--color-text-muted)] text-[var(--text-sm)]">0800 123 4567</li>
              <li className="text-[var(--color-text-muted)] text-[var(--text-sm)]">contato@caminhalog.com.br</li>
              <li className="text-[var(--color-text-muted)] text-[var(--text-sm)]">Rodovia Anhanguera, km 55, SP</li>
            </ul>
          </div>
        </div>

        <div className="pt-[var(--space-8)] border-t border-[var(--color-border-subtle)] flex flex-col md:flex-row items-center justify-between gap-[var(--space-4)]">
          <p className="text-[var(--text-xs)] text-[var(--color-text-disabled)]">
            &copy; 2026 CaminhaLog. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-[var(--space-4)]">
            {/* Social Icons Placeholder */}
            <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.05)] hover:bg-[var(--color-secondary)] transition-colors cursor-pointer" />
            <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.05)] hover:bg-[var(--color-secondary)] transition-colors cursor-pointer" />
            <div className="w-8 h-8 rounded-full bg-[rgba(255,255,255,0.05)] hover:bg-[var(--color-secondary)] transition-colors cursor-pointer" />
          </div>
        </div>
      </div>
    </footer>
  );
}
