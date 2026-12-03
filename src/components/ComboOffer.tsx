import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Check } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface ComboOfferProps {
  onBuyCombo: () => void;
}

export const ComboOffer: React.FC<ComboOfferProps> = ({ onBuyCombo }) => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-gradient-to-b from-black via-purple-950/20 to-black relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-purple-900/30 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="rounded-sm bg-gradient-to-br from-zinc-950 via-zinc-900 to-purple-950/40 border border-purple-500/30 p-8 md:p-12 shadow-2xl shadow-purple-950/50 relative overflow-hidden">
          
          {/* Top Badge */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-purple-600 text-white text-xs font-bold tracking-widest uppercase shadow-lg shadow-purple-900/50">
              <Zap className="w-4 h-4 fill-white" />
              {t('OFERTA DEFINITIVA • BLACK FRIDAY', 'DEFINITIVE OFFER • BLACK FRIDAY')}
            </div>
            <span className="text-xs text-purple-300 font-semibold uppercase tracking-wider bg-purple-950/80 px-3 py-1 rounded-sm border border-purple-800/50">
              {t('Economia de 59% (R$ 159,70 OFF)', '59% Savings ($95.00 OFF)')}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                {t(
                  'A forma mais inteligente de dominar o ecossistema completo',
                  'The smartest way to master the complete ecosystem'
                )}
              </h2>
              <p className="text-zinc-300 text-base sm:text-lg mb-6 leading-relaxed">
                {t(
                  'à vista ou em até 4x no cartão. Leve os três treinamentos pelo valor menor do que o normal de dois.',
                  'Cash or up to 4 installments on card. Get all three trainings for less than the normal price of two.'
                )}
              </p>

              <div className="space-y-3 text-sm text-zinc-300 mb-8">
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-sm bg-purple-600/20 text-purple-400 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{t('Acesso vitalício aos 3 cursos (Irresistível + Mentiroso + Presença)', 'Lifetime access to all 3 courses (Irresistible + Liar + Presence)')}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-sm bg-purple-600/20 text-purple-400 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{t('Participação automática no Ranking FS Academy com prêmios mensais', 'Automatic entry into the FS Academy Ranking with monthly prizes')}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-sm bg-purple-600/20 text-purple-400 flex items-center justify-center">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>{t('Certificados de conclusão oficiais autenticados', 'Authenticated official completion certificates')}</span>
                </div>
              </div>
            </div>

            {/* Price & CTA Box */}
            <div className="lg:col-span-5 bg-black/70 border border-purple-500/40 rounded-sm p-6 md:p-8 text-center shadow-xl backdrop-blur-md">
              <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold block mb-2">
                {t('Combo 3 Trilhas Completo', 'Complete 3-Track Combo')}
              </span>
              
              <div className="mb-4">
                <span className="text-sm text-zinc-500 line-through mr-2">
                  {t('De R$ 199,90', 'From $269.90')}
                </span>
                <span className="text-xs text-purple-400 bg-purple-950 px-2 py-0.5 rounded-sm font-bold">59% OFF</span>
              </div>

              {/* Pulsing price as requested */}
              <div className="text-4xl sm:text-5xl font-extrabold text-white mb-2 animate-pulse-slow">
                {t('R$ 110,00', '$110.00')}
              </div>
              <span className="text-xs text-zinc-400 block mb-6">
                {t('à vista ou em até 4x no cartão', 'cash or up to 4 installments on card')}
              </span>

              <button
                onClick={onBuyCombo}
                className="w-full py-4 px-6 rounded-sm bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-bold text-base shadow-lg shadow-purple-900/50 flex items-center justify-center gap-2 transform hover:-translate-y-0.5 transition-all mb-4"
              >
                {t('Quero os 3 cursos por R$ 110,00', 'I want all 3 courses for $110.00')}
                <ArrowRight className="w-5 h-5" />
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 font-medium">
                <ShieldCheck className="w-4 h-4 text-purple-400" />
                <span>{t('✓ Garantia incondicional de 7 dias. Seu risco é zero.', '✓ 7-day unconditional guarantee. Your risk is zero.')}</span>
              </div>
            </div>

          </div>

          {/* Footer note */}
          <div className="mt-8 pt-6 border-t border-zinc-800 text-center text-xs text-zinc-500">
            {t(
              'Preço promocional válido até 31/12/2026 às 23h59. A partir de 01/01/2027, os valores retornam ao normal.',
              'Promotional price valid until 12/31/2026 at 11:59 PM. Starting 01/01/2027, prices return to normal.'
            )}
          </div>

        </div>

      </div>

      {/* Horizontal Line divider */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>
    </section>
  );
};
