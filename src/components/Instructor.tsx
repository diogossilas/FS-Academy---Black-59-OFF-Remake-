import React from 'react';
import { Award, Shield, ArrowUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const Instructor: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Instructor Photo */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-purple-600/30 to-purple-900/30 rounded-sm blur-2xl opacity-70 pointer-events-none" />
            <div className="relative rounded-sm overflow-hidden border border-purple-500/30 shadow-2xl bg-zinc-900 aspect-[3/4]">
              <img
                src="/assets/aistudio/image_2b103564.png"
                alt="Francielle Santana"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="text-xs uppercase tracking-widest text-purple-400 font-bold block mb-1">
                  {t('Fundadora & Instrutora Chefe', 'Founder & Head Instructor')}
                </span>
                <h3 className="text-2xl font-extrabold text-white">Francielle Santana</h3>
              </div>
            </div>
          </div>

          {/* Instructor Bio */}
          <div className="lg:col-span-7">
            <div className="inline-block px-4 py-1.5 rounded-sm bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-6">
              {t('QUEM CONDUZ A ACADEMY', 'WHO LEADS THE ACADEMY')}
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
              Francielle Santana
            </h2>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-6">
              {t(
                'Especialista em linguagem corporal e análise comportamental humana. Formada em Direito e Perícia Forense, com atuação focada em forenses comportamentais e comunicação de alta precisão.',
                'Specialist in body language and human behavioral analysis. Graduated in Law and Forensic Expertise, with work focused on behavioral forensics and high-precision communication.'
              )}
            </p>

            <p className="text-zinc-400 text-base leading-relaxed mb-8">
              {t(
                'A FS Academy traduz esse rigor técnico em uma experiência prática para a sua vida real. Nossa missão é elevar o padrão de percepção, negociação e presença dos nossos alunos no Brasil e no mundo.',
                'FS Academy translates this technical rigor into a practical experience for your real life. Our mission is to elevate the standard of perception, negotiation, and presence of our students in Brazil and worldwide.'
              )}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 p-4 rounded-sm bg-zinc-900/60 border border-zinc-800">
                <div className="w-8 h-8 rounded-sm bg-purple-950 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">{t('Perícia Forense', 'Forensic Expertise')}</h4>
                  <p className="text-xs text-zinc-400">
                    {t('Métodos científicos de decodificação de microexpressões e contexto.', 'Scientific methods for decoding microexpressions and context.')}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 rounded-sm bg-zinc-900/60 border border-zinc-800">
                <div className="w-8 h-8 rounded-sm bg-purple-950 flex items-center justify-center text-purple-400 shrink-0 mt-0.5">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">{t('Alta Precisão', 'High Precision')}</h4>
                  <p className="text-xs text-zinc-400">
                    {t('Abordagem prática voltada para resultados reais em interações sociais.', 'Practical approach focused on real results in social interactions.')}
                  </p>
                </div>
              </div>

              {/* Back to Hero / Top Button */}
              <div className="mt-8 flex justify-center">
                <button
                  onClick={() => {
                    const el = document.getElementById('hero');
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    } else {
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }
                  }}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-zinc-900 hover:bg-purple-950 border border-zinc-800 hover:border-purple-500/50 text-zinc-300 hover:text-white text-xs font-semibold uppercase tracking-widest transition-all shadow-xl"
                >
                  <ArrowUp className="w-4 h-4 text-purple-400 group-hover:-translate-y-1 transition-transform" />
                  {t('Voltar ao Início', 'Back to Top')}
                </button>
              </div>
            </div>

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
