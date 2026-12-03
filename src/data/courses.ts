import { Course } from '../types';

export const getCourses = (lang: 'pt' | 'en'): Course[] => {
  if (lang === 'en') {
    return [
      {
        id: 'irresistivel',
        name: 'How to Be Irresistible',
        image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
        tags: ['Attraction', 'Connection', 'Social Dynamics'],
        description: 'Understand the triggers of attraction and genuine connection. Project value and build presence without artificial formulas.',
        oldPrice: '$89.90',
        price: '$49.90',
        lessonsCount: '12 Practical Lessons',
        duration: '3h 40min',
        syllabus: [
          { title: 'Module 1: The neurobiology of attraction and interest', desc: 'How the human brain processes value, mystery, and polarity.' },
          { title: 'Module 2: The power of active listening and subtext reading', desc: 'How to identify what is not being said in a one-on-one conversation.' },
          { title: 'Module 3: Architecture of magnetic conversations', desc: 'Dynamics of tension and harmony without artificial effort.' },
          { title: 'Module 4: Projecting value and unforgettable presence', desc: 'How to leave a lasting and magnetic impression in environments.' }
        ]
      },
      {
        id: 'mentiroso',
        name: 'Decipher the Liar',
        image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
        tags: ['Forensic Analysis', 'Context', 'Incongruences'],
        description: 'Learn to map inconsistencies between speech and body language. Shield yourself against bluffs and manipulations.',
        oldPrice: '$89.90',
        price: '$49.90',
        lessonsCount: '14 Practical Lessons',
        duration: '4h 15min',
        syllabus: [
          { title: 'Module 1: Fundamentals of Behavioral Forensic Analysis', desc: 'Neutral observation protocols and establishment of baseline.' },
          { title: 'Module 2: Facial microexpressions and emotional leaks', desc: 'Reading 1/25th second expressions and reaction control.' },
          { title: 'Module 3: Verbal and non-verbal incongruences', desc: 'When the body says one thing and words say another.' },
          { title: 'Module 4: Shielding against manipulations and bluffs', desc: 'Ethical cross-examination techniques for negotiations and relationships.' }
        ]
      },
      {
        id: 'presenca',
        name: 'Presence and Power',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
        tags: ['Posture', 'Voice', 'Authority'],
        description: 'Master the engineering of your non-verbal communication. Align posture, voice, and space occupation to project authority.',
        oldPrice: '$89.90',
        price: '$49.90',
        lessonsCount: '10 Practical Lessons',
        duration: '3h 10min',
        syllabus: [
          { title: 'Module 1: Posture Engineering and Space Occupation', desc: 'How body positioning commands respect in boardroom meetings.' },
          { title: 'Module 2: Vocal modulation, rhythm, and command pauses', desc: 'The magnetic power of silence and cadence in speech.' },
          { title: 'Module 3: Managing internal states under pressure', desc: 'Eliminating nervous ticks and projecting unshakable calm.' },
          { title: 'Module 4: Silent leadership and executive impact', desc: 'How to command an audience\'s attention without raising your voice.' }
        ]
      }
    ];
  }

  return [
    {
      id: 'irresistivel',
      name: 'Como Ser Irresistível',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?q=80&w=800&auto=format&fit=crop',
      tags: ['Atração', 'Conexão', 'Dinâmica Social'],
      description: 'Compreenda os gatilhos da atração e da conexão genuína. Projete valor e construa presença sem fórmulas artificiais.',
      oldPrice: 'R$ 89,90',
      price: 'R$ 49,90',
      lessonsCount: '12 Aulas Práticas',
      duration: '3h 40min',
      syllabus: [
        { title: 'Módulo 1: A neurobiologia da atração e interesse', desc: 'Como o cérebro humano processa valor, mistério e polaridade.' },
        { title: 'Módulo 2: O poder da escuta ativa e leitura de subtexto', desc: 'Como identificar o que não está sendo dito em uma conversa a dois.' },
        { title: 'Módulo 3: Arquitetura de conversas magnéticas', desc: 'Dinâmicas de tensão e harmonia sem esforço artificial.' },
        { title: 'Módulo 4: Projetando valor e presença inesquecível', desc: 'Como deixar uma impressão duradoura e magnética nos ambientes.' }
      ]
    },
    {
      id: 'mentiroso',
      name: 'Decifre o Mentiroso',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop',
      tags: ['Análise Forense', 'Contexto', 'Incongruências'],
      description: 'Aprenda a mapear inconsistências entre o discurso e a linguagem corporal. Blinde-se contra blefes e manipulações.',
      oldPrice: 'R$ 89,90',
      price: 'R$ 49,90',
      lessonsCount: '14 Aulas Práticas',
      duration: '4h 15min',
      syllabus: [
        { title: 'Módulo 1: Fundamentos da Análise Forense Comportamental', desc: 'Protocolos de observação neutra e estabelecimento de linha de base.' },
        { title: 'Módulo 2: Microexpressões faciais e vazamentos emocionais', desc: 'Leitura de expressões de 1/25 de segundo e controle de reações.' },
        { title: 'Módulo 3: Incongruências verbais e não-verbais', desc: 'Quando o corpo diz uma coisa e as palavras dizem outra.' },
        { title: 'Módulo 4: Blindagem contra manipulações e blefes', desc: 'Técnicas de contra-interrogatório ético para negociações e relações.' }
      ]
    },
    {
      id: 'presenca',
      name: 'Presença e Poder',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800&auto=format&fit=crop',
      tags: ['Postura', 'Voz', 'Autoridade'],
      description: 'Domine a engenharia da sua comunicação não-verbal. Alinhe postura, voz e ocupação de espaço para projetar autoridade.',
      oldPrice: 'R$ 89,90',
      price: 'R$ 49,90',
      lessonsCount: '10 Aulas Práticas',
      duration: '3h 10min',
      syllabus: [
        { title: 'Módulo 1: Engenharia da Postura e Ocupação de Espaço', desc: 'Como o posicionamento corporal comanda o respeito em salas de reunião.' },
        { title: 'Módulo 2: Modulação vocal, ritmo e pausas de comando', desc: 'O poder magnético do silêncio e da cadência na fala.' },
        { title: 'Módulo 3: Gestão de estados internos sob pressão', desc: 'Eliminando tiques de nervosismo e projetando calma inabalável.' },
        { title: 'Módulo 4: Liderança silenciosa e impacto executivo', desc: 'Como comandar a atenção de um auditório sem levantar a voz.' }
      ]
    }
  ];
};

export const COURSES_DATA = getCourses('pt');
