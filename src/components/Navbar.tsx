import React, { useState } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface NavbarProps {
  onOpenAuth: () => void;
  onNavigate: (sectionId: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const { t, lang, setLang } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleLanguage = () => {
    setLang(lang === 'pt' ? 'en' : 'pt');
  };

  const handleNavClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="bg-black border-b border-zinc-900 w-full relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Brand Logo */}
          <div 
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/assets/aistudio/image_187bd153.png"
              alt="FS Academy Logo"
              className="w-9 h-9 sm:w-10 sm:h-10 object-contain rounded-sm group-hover:scale-105 transition-transform"
            />
            <div className="text-right hidden sm:block">
              <span className="font-extrabold text-lg tracking-wider text-white italic block">
                FS <span className="text-purple-400">ACADEMY</span>
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase italic">
                {t('Comportamento & Análise', 'Behavior & Analysis')}
              </span>
            </div>
          </div>

          {/* Center: Reduced Name for Mobile / Small screens */}
          <div 
            onClick={() => handleNavClick('hero')}
            className="sm:hidden cursor-pointer text-center"
          >
            <span className="font-extrabold text-sm tracking-widest text-white italic">
              FS <span className="text-purple-400">ACADEMY</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-semibold text-zinc-300">
            <button onClick={() => handleNavClick('cursos')} className="hover:text-purple-400 transition-colors">
              {t('Cursos', 'Courses')}
            </button>
            <button onClick={() => handleNavClick('combo')} className="hover:text-purple-400 transition-colors">
              {t('Combo Black Friday', 'Black Friday Combo')}
            </button>
            <button onClick={() => handleNavClick('ranking')} className="hover:text-purple-400 transition-colors">
              {t('Ranking', 'Ranking')}
            </button>
            <button onClick={() => handleNavClick('sobre')} className="hover:text-purple-400 transition-colors">
              {t('Sobre', 'About')}
            </button>
            <button onClick={() => handleNavClick('faq')} className="hover:text-purple-400 transition-colors">
              {t('Dúvidas', 'FAQ')}
            </button>
          </nav>

          {/* Right: Desktop Language Toggle & Mobile Hamburger */}
          <div className="flex items-center space-x-3">
            <button
              onClick={toggleLanguage}
              className="px-3 py-1.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-xs font-bold border border-zinc-800 flex items-center gap-1.5 transition-all shadow-md"
              title="Mudar Idioma / Toggle Language"
            >
              <Globe className="w-3.5 h-3.5 text-purple-400" />
              <span className="uppercase tracking-wider">{lang}</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2.5 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white"
              aria-label="Abrir Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>

        </div>
      </div>

      {/* Full-Screen Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-8 animate-fadeIn">
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 rounded-sm bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white shadow-lg"
            aria-label="Fechar Menu"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="text-center mb-10">
            <img
              src="/assets/aistudio/image_187bd153.png"
              alt="FS Academy Logo"
              className="w-16 h-16 object-contain rounded-sm mx-auto mb-3"
            />
            <span className="font-extrabold text-2xl tracking-widest text-white italic block mb-1">
              FS <span className="text-purple-400">ACADEMY</span>
            </span>
            <span className="text-xs text-zinc-500 tracking-widest uppercase italic">
              {t('Comportamento & Análise', 'Behavior & Analysis')}
            </span>
          </div>

          <nav className="flex flex-col items-center space-y-6 text-lg font-semibold text-zinc-200">
            <button onClick={() => handleNavClick('cursos')} className="hover:text-purple-400 transition-colors">
              {t('Cursos', 'Courses')}
            </button>
            <button onClick={() => handleNavClick('combo')} className="hover:text-purple-400 transition-colors">
              {t('Combo Black Friday', 'Black Friday Combo')}
            </button>
            <button onClick={() => handleNavClick('ranking')} className="hover:text-purple-400 transition-colors">
              {t('Ranking', 'Ranking')}
            </button>
            <button onClick={() => handleNavClick('sobre')} className="hover:text-purple-400 transition-colors">
              {t('Sobre', 'About')}
            </button>
            <button onClick={() => handleNavClick('faq')} className="hover:text-purple-400 transition-colors">
              {t('Dúvidas', 'FAQ')}
            </button>
          </nav>

          <div className="mt-12 pt-8 border-t border-zinc-800/85 w-48 flex justify-center">
            <button
              onClick={toggleLanguage}
              className="px-6 py-3 rounded-sm bg-purple-950/60 border border-purple-800 text-purple-200 text-sm font-bold flex items-center justify-center gap-2 shadow-xl w-full"
            >
              <Globe className="w-4 h-4 text-purple-400" />
              <span>{lang === 'pt' ? 'English (EN)' : 'Português (PT)'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
