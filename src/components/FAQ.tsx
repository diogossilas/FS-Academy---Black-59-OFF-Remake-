import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { getFAQs } from '../data/faqs';
import { useLanguage } from '../context/LanguageContext';

export const FAQ: React.FC = () => {
  const { lang, t } = useLanguage();
  const faqData = getFAQs(lang);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section className="py-24 bg-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-1.5 rounded-sm bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-4">
            {t('ESCLARECIMENTOS', 'CLARIFICATIONS')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            {t('Dúvidas Frequentes', 'Frequently Asked Questions')}
          </h2>
        </div>

        <div className="space-y-4">
          {faqData.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-sm bg-zinc-950 border border-zinc-800/80 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-purple-300 transition-colors"
                >
                  <span className="text-base sm:text-lg">{item.question}</span>
                  <div className="w-8 h-8 rounded-sm bg-zinc-900 flex items-center justify-center text-purple-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-zinc-400 text-sm sm:text-base leading-relaxed border-t border-zinc-900 pt-4">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>

      {/* Horizontal Line divider */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>
    </section>
  );
};
