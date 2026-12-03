import React from 'react';
import { Play, Eye, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenVideo: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVideo, onExplore }) => {
  return (
    <section id="hero" className="relative pt-24 pb-20 md:pt-36 md:pb-32 overflow-hidden bg-black">
      {/* Background radial gradient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-purple-900/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-72 h-72 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* Subtitle badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-8 shadow-inner animate-fadeIn">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          COMPORTAMENTO HUMANO APLICADO
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-6 max-w-4xl mx-auto">
          Você passa a vida inteira reagindo ao que os outros <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-purple-300 to-white">tentam esconder</span>.
        </h1>

        {/* Supporting text */}
        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed font-normal">
          Aprenda a decodificar microexpressões, linguagem corporal e contexto. Desenvolva uma presença inegável e domine as interações sociais e profissionais.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={onOpenVideo}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-bold text-base tracking-wide flex items-center justify-center gap-3 shadow-xl shadow-purple-900/30 border border-purple-400/30 transform hover:-translate-y-0.5 transition-all"
          >
            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
            </div>
            Quero assistir à apresentação
          </button>

          <button
            onClick={onExplore}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 font-semibold text-base border border-zinc-800 hover:border-zinc-700 transition-all"
          >
            Ver Trilhas de Cursos
          </button>
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-6 pt-12 border-t border-zinc-900 text-xs md:text-sm text-zinc-400 font-medium max-w-3xl mx-auto">
          <div className="flex items-center justify-center gap-2">
            <Eye className="w-4 h-4 text-purple-400" />
            <span>Método Baseado em Dados Visíveis</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-400" />
            <span>Garantia de 7 Dias</span>
          </div>
          <div className="col-span-2 md:col-span-1 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Acesso Imediato Vitalício</span>
          </div>
        </div>

      </div>

      {/* Horizontal Line divider as requested */}
      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>
    </section>
  );
};
