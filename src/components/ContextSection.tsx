import React from 'react';
import { ArrowDown, Search, Compass, Target } from 'lucide-react';

export const ContextSection: React.FC = () => {
  return (
    <section id="metodo" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Subtitle badge */}
        <div className="inline-block px-4 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800 text-purple-400 text-xs md:text-sm font-semibold tracking-widest uppercase mb-6">
          A RAIZ DO COMPORTAMENTO
        </div>

        {/* Title */}
        <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-8">
          Atração, detecção de mentiras e presença não são dons. São dados visíveis.
        </h2>

        {/* Supporting text */}
        <p className="text-base sm:text-lg text-zinc-400 leading-relaxed mb-12 max-w-3xl mx-auto">
          A maioria das pessoas caminha cega pelos ambientes. Uma mudança real de percepção acontece quando você abandona gestos isolados e passa a analisar o contexto, a congruência e o padrão comportamental.
        </p>

        {/* 3 mini columns explaining the method */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left mb-16">
          <div className="p-6 rounded-sm bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-sm bg-purple-950 flex items-center justify-center text-purple-400 mb-4 border border-purple-800/40">
              <Compass className="w-5 h-5" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Contexto Rigoroso</h3>
            <p className="text-sm text-zinc-400">Nenhum sinal ocorre no vácuo. Aprenda a ler o ambiente e o cenário antes de julgar qualquer gesto.</p>
          </div>

          <div className="p-6 rounded-sm bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-sm bg-purple-950 flex items-center justify-center text-purple-400 mb-4 border border-purple-800/40">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Congruência Discursiva</h3>
            <p className="text-sm text-zinc-400">Identifique microdivergências entre o que é dito verbalmente e a resposta não-verbal imediata.</p>
          </div>

          <div className="p-6 rounded-sm bg-zinc-900/50 border border-zinc-800/80 backdrop-blur-sm">
            <div className="w-10 h-10 rounded-sm bg-purple-950 flex items-center justify-center text-purple-400 mb-4 border border-purple-800/40">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-white font-bold text-lg mb-2">Padrões e Linha de Base</h3>
            <p className="text-sm text-zinc-400">Estabeleça o comportamento natural de uma pessoa para detectar desvios com precisão cirúrgica.</p>
          </div>
        </div>

        {/* Down Arrow Indicator */}
        <div className="flex flex-col items-center justify-center text-purple-400 animate-bounce">
          <span className="text-xs uppercase tracking-widest text-zinc-500 mb-2 font-semibold">Conheça as Trilhas</span>
          <ArrowDown className="w-6 h-6" />
        </div>

      </div>

      {/* Horizontal Line divider */}
      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>
    </section>
  );
};
