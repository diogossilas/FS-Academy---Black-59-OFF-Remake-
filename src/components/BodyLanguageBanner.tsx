import React from 'react';

export const BodyLanguageBanner: React.FC = () => {
  return (
    <section className="w-full bg-black border-t border-b border-purple-500/40 py-12 overflow-hidden">
      <div className="w-full flex items-center justify-center">
        <div className="relative w-full max-w-7xl mx-auto px-0 sm:px-6 lg:px-8">
          <div className="relative bg-black overflow-hidden flex items-center justify-center">
            <img
              src="/assets/aistudio/image_cb2deae5.png"
              alt="O Corpo Não Mente - Francielle Santana"
              className="w-full h-auto object-contain max-h-[360px] bg-black"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
