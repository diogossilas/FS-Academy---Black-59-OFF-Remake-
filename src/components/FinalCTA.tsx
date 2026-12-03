import React from 'react';
import { ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FinalCTAProps {
  onAction: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onAction }) => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-gradient-to-b from-black via-purple-950/30 to-black relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-purple-950/80 border border-purple-800/80 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-6 shadow-inner">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          {t('DECISÃO IMEDIATA', 'IMMEDIATE DECISION')}
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
          {t(
            'O conteúdo que você precisa continua esperando por você.',
            'The content you need keeps waiting for you.'
          )}
        </h2>

        <p className="text-base sm:text-lg text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
          {t(
            'Pare de tentar juntar informações fragmentadas. Comece uma jornada estruturada hoje.',
            'Stop trying to piece together fragmented information. Start a structured journey today.'
          )}
        </p>

        <button
          onClick={onAction}
          className="px-10 py-5 rounded-sm bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-extrabold text-lg shadow-2xl shadow-purple-900/60 border border-purple-400/40 inline-flex items-center gap-3 transform hover:-translate-y-1 transition-all"
        >
          {t('Quero começar agora', 'I want to start now')}
          <ArrowRight className="w-6 h-6" />
        </button>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-zinc-400 font-medium">
          <ShieldCheck className="w-4 h-4 text-purple-400" />
          <span>
            {t(
              'Garantia de 7 dias • Acesso Imediato • Pagamento 100% Seguro',
              '7-Day Guarantee • Immediate Access • 100% Secure Payment'
            )}
          </span>
        </div>

      </div>
    </section>
  );
};
