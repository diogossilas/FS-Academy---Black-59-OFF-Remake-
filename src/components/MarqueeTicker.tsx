import React from 'react';
import { Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const MarqueeTicker: React.FC = () => {
  const { t } = useLanguage();

  const text = t(
    '⚡ BLACK FRIDAY FS ACADEMY • CONDICAO EXCLUSIVA DE 59% DE DESCONTO • ACESSO IMEDIATO • VALIDO ATE 31/12/2026 ⚡',
    '⚡ FS ACADEMY BLACK FRIDAY • EXCLUSIVE 59% OFF CONDITION • IMMEDIATE ACCESS • VALID UNTIL 12/31/2026 ⚡'
  );

  return (
    <div className="sticky top-0 z-40 bg-gradient-to-r from-purple-950 via-black to-purple-950 text-purple-200 text-xs md:text-sm font-semibold tracking-wider uppercase py-2.5 overflow-hidden border-b border-purple-900/50 shadow-lg shadow-purple-950/25">
      <div className="flex whitespace-nowrap animate-marquee items-center">
        <span className="mx-6 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          {text}
        </span>
        <span className="mx-6 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          {text}
        </span>
        <span className="mx-6 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
          {text}
        </span>
      </div>
    </div>
  );
};
