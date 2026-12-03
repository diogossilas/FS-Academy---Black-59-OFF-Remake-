import React from 'react';
import { Shield, User } from 'lucide-react';

interface NavbarProps {
  onOpenAuth: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenAuth, onNavigate }) => {
  return (
    <header className="bg-black border-b border-zinc-900 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-sm bg-gradient-to-br from-purple-600 to-purple-900 flex items-center justify-center text-white shadow-lg shadow-purple-950/50 group-hover:scale-105 transition-transform">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-wider text-white">
                FS <span className="text-purple-400">ACADEMY</span>
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase">Comportamento & Análise</span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-zinc-300">
            <button onClick={() => onNavigate('cursos')} className="hover:text-purple-400 transition-colors">
              Cursos
            </button>
            <button onClick={() => onNavigate('combo')} className="hover:text-purple-400 transition-colors">
              Combo Black Friday
            </button>
            <button onClick={() => onNavigate('ranking')} className="hover:text-purple-400 transition-colors">
              Ranking
            </button>
            <button onClick={() => onNavigate('sobre')} className="hover:text-purple-400 transition-colors">
              Sobre
            </button>
            <button onClick={() => onNavigate('faq')} className="hover:text-purple-400 transition-colors">
              Dúvidas
            </button>
          </nav>

          {/* Student Area Action */}
          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenAuth}
              className="px-5 py-2.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-semibold text-xs sm:text-sm border border-zinc-800 hover:border-purple-500/50 transition-all flex items-center gap-2 shadow-md"
            >
              <User className="w-4 h-4 text-purple-400" />
              Área do Aluno
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
