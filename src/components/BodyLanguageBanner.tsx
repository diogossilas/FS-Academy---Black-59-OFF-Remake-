import React from 'react';

export const BodyLanguageBanner: React.FC = () => {
  return (
    <section className="py-12 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-sm overflow-hidden border border-purple-500/40 shadow-2xl shadow-purple-950/40 bg-zinc-950 h-[190px] sm:h-auto">
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none z-10" />
          <img
            src="/assets/aistudio/image_10ee7ba2.png"
            alt="O Corpo Não Mente - Francielle Santana"
            className="w-full h-full sm:h-auto object-cover sm:object-contain object-center"
          />
        </div>
      </div>
    </section>
  );
};
