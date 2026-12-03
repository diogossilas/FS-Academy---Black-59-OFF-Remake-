import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Check } from 'lucide-react';

export const LanguageSelector: React.FC = () => {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3.5 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 hover:text-white font-semibold text-xs sm:text-sm border border-zinc-800 hover:border-purple-500/50 transition-all flex items-center gap-2 shadow-md group"
        title="Alterar Idioma / Change Language"
      >
        <span className="text-base animate-pulse">
          {lang === 'pt' ? '🇧🇷' : '🇺🇸'}
        </span>
        <span className="uppercase tracking-wider text-xs font-bold text-zinc-300 group-hover:text-white">
          {lang}
        </span>
        <Globe className="w-3.5 h-3.5 text-purple-400 ml-0.5 group-hover:rotate-45 transition-transform duration-300" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-44 rounded-xl bg-zinc-900 border border-zinc-800 shadow-2xl py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="px-3 py-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest border-b border-zinc-800/80 mb-1">
            Selecionar Idioma / Language
          </div>
          <button
            onClick={() => {
              setLang('pt');
              setIsOpen(false);
            }}
            className={`w-full px-4 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between transition-colors ${
              lang === 'pt'
                ? 'bg-purple-950/60 text-purple-300 font-bold border-l-2 border-purple-500'
                : 'text-zinc-300 hover:bg-zinc-800/80 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="text-lg">🇧🇷</span> Português (BR)
            </span>
            {lang === 'pt' && <Check className="w-4 h-4 text-purple-400" />}
          </button>
          
          <button
            onClick={() => {
              setLang('en');
              setIsOpen(false);
            }}
            className={`w-full px-4 py-2.5 text-left text-xs sm:text-sm flex items-center justify-between transition-colors ${
              lang === 'en'
                ? 'bg-purple-950/60 text-purple-300 font-bold border-l-2 border-purple-500'
                : 'text-zinc-300 hover:bg-zinc-800/80 hover:text-white'
            }`}
          >
            <span className="flex items-center gap-2.5">
              <span className="text-lg">🇺🇸</span> English (US)
            </span>
            {lang === 'en' && <Check className="w-4 h-4 text-purple-400" />}
          </button>
        </div>
      )}
    </div>
  );
};
