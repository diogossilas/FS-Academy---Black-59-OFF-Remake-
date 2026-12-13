import React from 'react';
import { Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LanguageSelector } from './LanguageSelector';

interface NavbarProps {
  onOpenAuth: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <header className="bg-black border-b border-zinc-900 relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => onNavigate('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/assets/aistudio/image_187bd153.png"
              alt="FS Academy Logo"
              className="w-10 h-10 object-contain rounded-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="font-extrabold text-lg tracking-wider text-white">
                FS <span className="text-purple-400">ACADEMY</span>
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase">
                {t('Comportamento & Análise', 'Behavior & Analysis')}
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-zinc-300">
            <button onClick={() => onNavigate('cursos')} className="hover:text-purple-400 transition-colors">
              {t('Cursos', 'Courses')}
            </button>
            <button onClick={() => onNavigate('combo')} className="hover:text-purple-400 transition-colors">
              {t('Combo Black Friday', 'Black Friday Combo')}
            </button>
            <button onClick={() => onNavigate('ranking')} className="hover:text-purple-400 transition-colors">
              {t('Ranking', 'Ranking')}
            </button>
            <button onClick={() => onNavigate('sobre')} className="hover:text-purple-400 transition-colors">
              {t('Sobre', 'About')}
            </button>
            <button onClick={() => onNavigate('faq')} className="hover:text-purple-400 transition-colors">
              {t('Dúvidas', 'FAQ')}
            </button>
          </nav>

          {/* Language Selector (replaces Student Area) */}
          <div className="flex items-center space-x-3">
            <LanguageSelector />
          </div>

        </div>
      </div>
    </header>
  );
};
