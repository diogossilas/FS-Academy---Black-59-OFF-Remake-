import React from 'react';
import { Star, Quote } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Testimonial {
  id: number;
  quotePt: string;
  quoteEn: string;
  name: string;
  rolePt: string;
  roleEn: string;
  avatar: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quotePt: "A plataforma é extremamente intuitiva, rápida e organizada em módulos práticos. Como empresário e fundador, utilizei o curso de microexpressões no meu dia a dia de reuniões contratuais. O conhecimento adquirido sobre leitura de base, desalinhamentos e reações involuntárias me deu o vocabulário visual exato para proteger minha empresa e evitar contratos desastrosos.",
    quoteEn: "The platform is extremely intuitive, fast, and organized into practical modules. As an entrepreneur and founder, I used the microexpression course in my daily contract meetings. The knowledge acquired about baseline reading, misalignments, and involuntary reactions gave me the exact visual vocabulary to protect my company.",
    name: "Marcos Vinícius",
    rolePt: "Empresário & Fundador",
    roleEn: "Entrepreneur & Founder",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5
  },
  {
    id: 2,
    quotePt: "Estudar na plataforma foi uma experiência incrível, com aulas em vídeo diretas ao ponto e material de apoio excelente. Como advogada, fiz o curso para aplicar em mediações complexas. O aprendizado sobre microexpressões faciais e microgestos me deu uma clareza impressionante sobre o caso e sobre como identificar quando havia ocultação de fatos reais.",
    quoteEn: "Studying on the platform was an incredible experience, with straight-to-the-point video lessons and excellent support material. As an attorney, I took the course to apply in complex mediations. The learning about facial microexpressions and microgestures gave me impressive clarity.",
    name: "Camila Duarte",
    rolePt: "Advogada & Aluna",
    roleEn: "Attorney & Student",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    rating: 4
  },
  {
    id: 3,
    quotePt: "A interface da plataforma é impecável e os exercícios visuais são altamente imersivos. Sendo executiva de contas, utilizei a metodologia assistindo às aulas pelo celular entre uma viagem e outra. O conhecimento profundo sobre padrões comportamentais e detecção de microexpressões me permitiu identificar sinais clássicos de omissão e salvar parcerias comerciais.",
    quoteEn: "The platform's interface is impeccable and the visual exercises are highly immersive. As an account executive, I used the methodology by watching classes on my phone. The deep knowledge about behavioral patterns and microexpression detection allowed me to identify omission signs.",
    name: "Beatriz Alencar",
    rolePt: "Executiva de Contas",
    roleEn: "Account Executive",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    rating: 5
  },
  {
    id: 4,
    quotePt: "A navegação pela plataforma é muito fluida, com ótima qualidade de reprodução e exemplos reais do cotidiano. Como diretor comercial, apliquei o treinamento prático de presença e microexpressões para mudar minha postura e leitura de equipe. O conhecimento sobre dinâmica não-verbal transformou minha forma de liderar e fechar negócios.",
    quoteEn: "Platform navigation is very fluid, with great playback quality and real daily examples. As a commercial director, I applied the practical training of presence and microexpressions to change my posture and team reading. The knowledge of non-verbal dynamics transformed my leadership.",
    name: "Renato Silveira",
    rolePt: "Diretor Comercial",
    roleEn: "Commercial Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    rating: 4
  },
  {
    id: 5,
    quotePt: "Plataforma fantástica, organizada e com suporte impecável. Utilizei os módulos de análise comportamental diariamente para estudar casos reais. O conhecimento adquirido sobre microexpressões e rigidez corporal foi fundamental no meu trabalho como gerente de operações, me permitindo desmascarar falsas desculpas de fornecedores com total precisão.",
    quoteEn: "Fantastic platform, organized and with impeccable support. I used the behavioral analysis modules daily to study real cases. The knowledge acquired about microexpressions and body rigidity was fundamental in my work as operations manager.",
    name: "Juliana Menezes",
    rolePt: "Gerente de Operações",
    roleEn: "Operations Manager",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5
  }
];

export const TestimonialsMarquee: React.FC = () => {
  const { lang, t } = useLanguage();

  return (
    <section className="py-20 bg-white text-black overflow-hidden relative border-y border-zinc-200 shadow-2xl">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div className="inline-block px-4 py-1.5 rounded-full bg-zinc-100 border border-zinc-300 text-zinc-800 text-xs md:text-sm font-bold tracking-widest uppercase mb-4 shadow-sm">
          {t('Foco em Resultados Reais', 'Focus on Real Results')}
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-zinc-900 tracking-tight">
          {t('O Que Nossos Alunos Vivenciaram', 'What Our Students Experienced')}
        </h2>
        <p className="text-zinc-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
          {t(
            'Histórias reais de quem utilizou a plataforma de análise de microexpressões em negociações, empresas e relações.',
            'Real stories from those who used the microexpression analysis platform in negotiations, businesses, and relationships.'
          )}
        </p>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden py-4">
        {/* Gradient Masks for edges */}
        <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        <div className="flex whitespace-nowrap animate-marquee-ltr items-stretch">
          {[...testimonials, ...testimonials, ...testimonials].map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="mx-3 sm:mx-4 w-[80vw] max-w-[310px] sm:max-w-[420px] sm:w-[420px] flex-shrink-0 bg-zinc-50 border border-zinc-200/90 rounded-2xl p-5 sm:p-8 shadow-lg hover:shadow-2xl hover:border-purple-600/50 transition-all duration-300 flex flex-col justify-between whitespace-normal group"
            >
              <div>
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <div className="flex text-amber-500 gap-0.5">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    ))}
                    {[...Array(5 - item.rating)].map((_, i) => (
                      <Star key={`empty-${i}`} className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-300" />
                    ))}
                  </div>
                  <Quote className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600/20 group-hover:text-purple-600/40 transition-colors" />
                </div>
                <p className="text-zinc-800 text-xs sm:text-sm md:text-base leading-relaxed font-medium italic mb-6">
                  "{lang === 'en' ? item.quoteEn : item.quotePt}"
                </p>
              </div>

              <div className="flex items-center gap-3 sm:gap-4 pt-4 border-t border-zinc-200 mt-auto">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover border-2 border-purple-600/30 shadow-md group-hover:border-purple-600 transition-colors"
                />
                <div>
                  <h4 className="font-extrabold text-zinc-900 text-xs sm:text-sm md:text-base">{item.name}</h4>
                  <span className="text-[10px] sm:text-xs text-purple-700 font-semibold tracking-wide uppercase">
                    {lang === 'en' ? item.roleEn : item.rolePt}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
