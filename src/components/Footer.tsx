import React from 'react';
import { Shield } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAuth }) => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-sm bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center text-white shadow-lg">
              <Shield className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-lg tracking-wider text-white">
                FS <span className="text-purple-400">ACADEMY</span>
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase">Análise e Comportamento</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-zinc-300">
            <button onClick={() => onNavigate('cursos')} className="hover:text-purple-400 transition-colors">Cursos</button>
            <button onClick={() => onNavigate('combo')} className="hover:text-purple-400 transition-colors">Combo Black Friday</button>
            <button onClick={() => onNavigate('ranking')} className="hover:text-purple-400 transition-colors">Ranking</button>
            <button onClick={() => onNavigate('sobre')} className="hover:text-purple-400 transition-colors">Sobre</button>
            <button onClick={() => onNavigate('faq')} className="hover:text-purple-400 transition-colors">Dúvidas</button>
            <button onClick={() => alert('Entre em contato via suporte@fsacademy.com.br')} className="hover:text-purple-400 transition-colors">Contato</button>
            <button onClick={() => alert('Termos de Uso e Políticas de Privacidade da FS Academy.')} className="hover:text-purple-400 transition-colors">Políticas</button>
            <button onClick={onOpenAuth} className="text-purple-400 hover:text-purple-300 transition-colors">Área do Aluno</button>
          </div>

        </div>

        {/* Legal notice */}
        <div className="pt-8 border-t border-zinc-900/80 text-center text-xs text-zinc-500">
          <p className="mb-2">© 2026 FS Academy • FSI Academy LTDA • CNPJ 68.813.572/0001-23</p>
          <p>Todos os direitos reservados. Proibida a reprodução total ou parcial sem autorização expressa.</p>
        </div>

      </div>
    </footer>
  );
};
