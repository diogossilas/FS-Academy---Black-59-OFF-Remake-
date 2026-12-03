import { FAQItem } from '../types';

export const getFAQs = (lang: 'pt' | 'en'): FAQItem[] => {
  if (lang === 'en') {
    return [
      {
        question: 'Do the courses include PDF support material and exclusive eBooks?',
        answer: 'Yes. Each track provides practical workbooks, executive summaries, and in-depth eBooks in the student area. We developed these materials with mind maps and immediate application scripts so you can review fundamental concepts offline and solidify the methodology with technical rigor.'
      },
      {
        question: 'How do answers and support work for doubts during learning?',
        answer: 'Our teaching ecosystem has dedicated channels and interactive support sections integrated into the platform. Whenever a question arises regarding microexpressions, negotiation scenarios, or context analysis, our technical team and specialized tutors respond with grounded analyses and practical guidance.'
      },
      {
        question: 'Is access to the courses lifetime?',
        answer: 'Yes! Once you purchase the individual course or the Black Friday Combo, you will have unlimited access to all video lessons, complementary PDF materials, and future content updates, with no monthly fees or hidden charges.'
      },
      {
        question: 'Until when is the 59% discount Black Friday promotion valid?',
        answer: 'The exclusive promotional condition is valid strictly until 12/31/2026 at 11:59 PM. After this date, prices return fully to the regular table.'
      },
      {
        question: 'Can I buy just one course or do I need to get the combo?',
        answer: 'You can purchase individual tracks according to your main focus. However, the Black Friday Combo brings together all three complete training courses for a price lower than two isolated courses, ensuring full access to the entire ecosystem.'
      },
      {
        question: 'How does the 7-day unconditional guarantee work?',
        answer: 'We fully trust the density and effectiveness of our methodology. If within 7 days after purchase you feel the content did not meet your expectations, simply request a refund directly on the platform and we will return 100% of your investment without bureaucracy.'
      }
    ];
  }

  return [
    {
      question: 'Os cursos contam com material de apoio em PDF e eBooks exclusivos?',
      answer: 'Sim. Cada trilha disponibiliza na área do aluno workbooks práticos, resumos executivos e eBooks de aprofundamento. Desenvolvemos esses materiais com mapas mentais e roteiros de aplicação imediata para que você possa revisar os conceitos fundamentais off-line e fixar a metodologia com rigor técnico.'
    },
    {
      question: 'Como funcionam as respostas e o suporte para dúvidas durante o aprendizado?',
      answer: 'Nosso ecossistema de ensino possui canais dedicados e seções de suporte interativas integradas à plataforma. Sempre que surgir um questionamento sobre microexpressões, cenários de negociação ou análise de contexto, nossa equipe técnica e tutores especializados respondem com análises fundamentadas e orientações práticas.'
    },
    {
      question: 'O acesso aos cursos é vitalício?',
      answer: 'Sim! Uma vez adquirido o curso individual ou o Combo Black Friday, você terá acesso ilimitado a todas as videoaulas, materiais complementares em PDF e futuras atualizações de conteúdo, sem mensalidades ou taxas ocultas.'
    },
    {
      question: 'Até quando vale a promoção de Black Friday de 59% de desconto?',
      answer: 'A condição promocional exclusiva é válida estritamente até 31/12/2026 às 23h59 (horário de Brasília). Após esta data, os valores retornam integralmente à tabela regular.'
    },
    {
      question: 'Posso comprar apenas um curso ou preciso adquirir o combo?',
      answer: 'Você pode adquirir trilhas individuais de acordo com o seu foco principal. No entanto, o Combo Black Friday reúne as três formações completas por um valor inferior ao de dois cursos isolados, garantindo acesso integral a todo o ecossistema.'
    },
    {
      question: 'Como funciona a garantia incondicional de 7 dias?',
      answer: 'Confiamos plenamente na densidade e eficácia da nossa metodologia. Se dentro de 7 dias após a compra você entender que o conteúdo não atendeu às suas expectativas, basta solicitar o reembolso direto na plataforma e devolveremos 100% do seu investimento sem burocracia.'
    }
  ];
};

export const FAQ_DATA = getFAQs('pt');
