import React from 'react';
import { X, Play, Sparkles } from 'lucide-react';

interface VideoModalProps {
  onClose: () => void;
  onOpenCombo: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ onClose, onOpenCombo }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-3xl rounded-sm bg-zinc-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl shadow-purple-950/60">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-sm bg-zinc-900 border border-zinc-800 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-widest mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Apresentação Oficial • FS Academy
        </div>

        <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
          A Engenharia do Comportamento Humano na Prática
        </h3>

        {/* Video Player Placeholder */}
        <div className="relative aspect-video rounded-sm bg-zinc-900 border border-zinc-800 overflow-hidden flex items-center justify-center mb-6 group">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-950/40 via-black to-zinc-950" />
          <img
            src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000&auto=format&fit=crop"
            alt="Presentation background"
            className="w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-sm bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shadow-2xl shadow-purple-900/80 cursor-pointer transform hover:scale-110 transition-transform">
              <Play className="w-8 h-8 fill-white ml-1" />
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 text-center text-xs text-zinc-300 bg-black/60 backdrop-blur-md py-2 rounded-sm border border-zinc-800">
            Apresentação conduzida por Francielle Santana • Duração: 12m 40s
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">
            Descubra como os padrões invisíveis determinam o sucesso em negociações, atração e liderança.
          </p>

          <button
            onClick={() => {
              onClose();
              onOpenCombo();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-sm bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-purple-900/40"
          >
            Aproveitar Black Friday 59% OFF
          </button>
        </div>

      </div>
    </div>
  );
};
