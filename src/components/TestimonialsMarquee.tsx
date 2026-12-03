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
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quotePt: "Evitei assinar um contrato desastroso no mês passado. Durante a reunião final, notei claramente a incongruência na microexpressão do meu suposto 'parceiro' quando ele tentou omitir uma cláusula de exclusividade. O curso me deu o vocabulário visual exato para proteger minha empresa a tempo.",
    quoteEn: "I avoided signing a disastrous contract last month. During the final meeting, I clearly noticed the incongruence in my supposed 'partner's' microexpression when he tried to omit an exclusivity clause. The course gave me the exact visual vocabulary to protect my company in time.",
    name: "Marcos Vinícius",
    rolePt: "Empresário & Fundador",
    roleEn: "Entrepreneur & Founder",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 2,
    quotePt: "O 'Decifre o Mentiroso' transformou a forma como lido com conversas difíceis no meu casamento. Parei de reagir por impulso e passei a enxergar o contexto real por trás das defesas emocionais, o que eliminou ruídos e discussões vazias que duravam anos.",
    quoteEn: "Decipher the Liar transformed how I handle difficult conversations in my marriage. I stopped reacting on impulse and started seeing the real context behind emotional defenses, which eliminated noise and empty arguments that lasted for years.",
    name: "Camila Duarte",
    rolePt: "Advogada & Aluna",
    roleEn: "Attorney & Student",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 3,
    quotePt: "Estava em vias de firmar uma sociedade comercial quando reparei em sinais clássicos de omissão e desconforto que antes passavam batidos. Pedi uma pausa estratégica, reconsiderei os termos e descobri uma tentativa deliberada de ocultar passivos. Essa formação se pagou na primeira semana de uso.",
    quoteEn: "I was in the process of establishing a commercial partnership when I noticed classic signs of omission and discomfort that used to go unnoticed. I asked for a strategic pause, reconsidered the terms, and discovered a deliberate attempt to conceal liabilities. This training paid for itself in the first week of use.",
    name: "Beatriz Alencar",
    rolePt: "Executiva de Contas",
    roleEn: "Account Executive",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 4,
    quotePt: "Minha postura em mesas de negociação era o meu maior ponto cego. Depois dos módulos de presença, mudei a forma como ocupo o espaço e controlo o tom da voz. Fechei duas contas corporativas importantes simplesmente porque passei a transmitir uma segurança inegável.",
    quoteEn: "My posture in negotiation tables was my biggest blind spot. After the presence modules, I changed how I occupy space and control my tone of voice. I closed two major corporate accounts simply because I started projecting undeniable confidence.",
    name: "Renato Silveira",
    rolePt: "Diretor Comercial",
    roleEn: "Commercial Director",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 5,
    quotePt: "A grande virada de chave para mim foi entender que o comportamento humano obedece a regras rígidas de contexto, e não a achismos. Consegui salvar uma parceria de negócios crucial que estava ruindo por puro desalinhamento de expectativas e falta de leitura mútua.",
    quoteEn: "The big turning point for me was understanding that human behavior obeys rigid rules of context, not guesswork. I was able to save a crucial business partnership that was collapsing due to pure misalignment of expectations and lack of mutual reading.",
    name: "Lucas Guimarães",
    rolePt: "Consultor de Negócios",
    roleEn: "Business Consultant",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 6,
    quotePt: "Numa auditoria interna, um fornecedor tentou me convencer de que um atraso grave era culpa exclusiva da alfândega. Graças ao que aprendi sobre conjuntos comportamentais, isolei o gatilho, notei a alteração na rigidez corporal e confrontei os fatos na hora, evitando um prejuízo de mais de trinta mil reais.",
    quoteEn: "During an internal audit, a supplier tried to convince me that a severe delay was solely the customs' fault. Thanks to what I learned about behavioral sets, I isolated the trigger, noticed the change in body rigidity, and confronted the facts on the spot, avoiding a loss of over thirty thousand reals.",
    name: "Juliana Menezes",
    rolePt: "Gerente de Operações",
    roleEn: "Operations Manager",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  {
    id: 7,
    quotePt: "Eu sempre me sentia invisível em reuniões de diretoria. As aulas sobre dinâmica social me ensinaram que o magnetismo não depende de falar mais alto, mas de dominar o ritmo da sala. Hoje, o ambiente se altera no instante em que eu adentro o espaço.",
    quoteEn: "I always felt invisible in board meetings. The social dynamics classes taught me that magnetism doesn't depend on speaking louder, but on mastering the room's rhythm. Today, the environment changes the moment I step into the space.",
    name: "Felipe Siqueira",
    rolePt: "Gerente de Projetos",
    roleEn: "Project Manager",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80"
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
            'Histórias reais de quem aplicou a leitura comportamental e a análise de microexpressões em negociações, empresas e relações.',
            'Real stories from those who applied behavioral reading and microexpression analysis in negotiations, businesses, and relationships.'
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
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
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
