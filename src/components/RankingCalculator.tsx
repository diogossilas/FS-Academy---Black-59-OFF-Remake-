import React, { useState } from 'react';
import { Trophy, TrendingUp, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const RankingCalculator: React.FC = () => {
  const { t, lang } = useLanguage();
  const [studyHours, setStudyHours] = useState(10);
  const [completedLessons, setCompletedLessons] = useState(15);
  const [ratingScore, setRatingScore] = useState(9);
  const [commentsCount, setCommentsCount] = useState(5);

  // Calculate simulated points with fixed evaluation submission bonus (independent of rating 1-10)
  const evaluationBonus = 150;
  const totalPoints = studyHours * 100 + completedLessons * 40 + evaluationBonus + commentsCount * 80;
  
  // Estimate rank position based on points
  let rankPosition = Math.max(1, Math.floor(1450 - totalPoints / 4));
  if (totalPoints > 4000) rankPosition = Math.floor(Math.random() * 3) + 1;

  let tier = lang === 'en' ? 'Observing Beginner' : 'Iniciante Observador';
  let badgeColor = 'bg-zinc-800 text-zinc-300 border-zinc-700';

  if (totalPoints > 1500) {
    tier = lang === 'en' ? 'Junior Analyst' : 'Analista Júnior';
    badgeColor = 'bg-purple-950 text-purple-300 border-purple-800';
  }
  if (totalPoints > 2800) {
    tier = lang === 'en' ? 'Behavioral Expert' : 'Perito Comportamental';
    badgeColor = 'bg-indigo-950 text-indigo-300 border-indigo-800';
  }
  if (totalPoints > 4500) {
    tier = lang === 'en' ? 'FS Academy Elite (TOP 1)' : 'Elite FS Academy (TOP 1)';
    badgeColor = 'bg-gradient-to-r from-amber-500 to-amber-700 text-white border-amber-400';
  }

  return (
    <section id="ranking" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-4">
            {t('RECONHECIMENTO DE DESEMPENHO', 'PERFORMANCE RECOGNITION')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t('Estude, pratique, evolua e seja recompensado por seu mérito.', 'Study, practice, evolve, and be rewarded for your merit.')}
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            {t(
              'O ranking da FS Academy transforma sua evolução em uma jornada contínua, destacando o empenho e a dedicação de cada aluno.',
              'The FS Academy ranking transforms your evolution into a continuous journey, highlighting the dedication of each student.'
            )}
          </p>
        </div>

        {/* Interactive Gamification Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-5xl mx-auto rounded-sm bg-zinc-950 border border-zinc-800 p-6 md:p-10 shadow-2xl">
          
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-400" />
              {t('Simulador de Pontuação e Ranking', 'Score and Ranking Simulator')}
            </h3>
            <p className="text-sm text-zinc-400">
              {t(
                'Ajuste suas métricas de dedicação e desempenho para projetar sua posição no ranking acadêmico:',
                'Adjust your dedication and performance metrics to project your position in the academic ranking:'
              )}
            </p>

            {/* Metric 1: Study hours & Completed lessons */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Horas de Estudo por Semana / Aulas Concluídas', 'Study Hours per Week / Completed Lessons')}</span>
                <span className="text-purple-400 font-bold">{studyHours}h / {completedLessons} {t('aulas', 'lessons')}</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <span className="text-[11px] text-zinc-500 block mb-1">{t('Horas semanais', 'Weekly hours')} ({studyHours}h)</span>
                  <input
                    type="range"
                    min="2"
                    max="30"
                    value={studyHours}
                    onChange={(e) => setStudyHours(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
                  />
                </div>
                <div>
                  <span className="text-[11px] text-zinc-500 block mb-1">{t('Aulas concluídas', 'Completed lessons')} ({completedLessons})</span>
                  <input
                    type="range"
                    min="0"
                    max="50"
                    value={completedLessons}
                    onChange={(e) => setCompletedLessons(Number(e.target.value))}
                    className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
                  />
                </div>
              </div>
            </div>

            {/* Metric 2: Ratings 1-10 & Recommendation */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Avaliações (1 a 10) e Grau de Recomendação', 'Ratings (1 - 10) & Recommendation Score')}</span>
                <span className="text-purple-400 font-bold">{ratingScore} / 10</span>
              </div>
              <input
                type="range"
                min="1"
                max="10"
                value={ratingScore}
                onChange={(e) => setRatingScore(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
              />
              <span className="text-[11px] text-zinc-500 block">
                {t('Avaliação média atribuída aos módulos e grau de recomendação das aulas.', 'Average rating assigned to modules and class recommendation score.')}
              </span>
            </div>

            {/* Metric 3: Comments */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Comentários e Interações Acadêmicas', 'Comments & Academic Interactions')}</span>
                <span className="text-purple-400 font-bold">{commentsCount} {t('comentários', 'comments')}</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={commentsCount}
                onChange={(e) => setCommentsCount(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
              />
              <span className="text-[11px] text-zinc-500 block">
                {t('Participação ativa e comentários construtivos nas aulas da plataforma.', 'Active participation and constructive comments in platform lessons.')}
              </span>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-zinc-400">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{t('Plataforma oficial de progressão acadêmica com validação de desempenho em tempo real.', 'Official academic progression platform with real-time performance validation.')}</span>
            </div>
          </div>

          {/* Results Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-purple-950/40 via-zinc-900 to-black border border-purple-500/40 rounded-sm p-6 md:p-8 text-center flex flex-col justify-center shadow-xl">
            <div className="w-14 h-14 rounded-sm bg-purple-900/40 border border-purple-500/50 flex items-center justify-center mx-auto mb-4 text-purple-300 shadow-lg">
              <Trophy className="w-7 h-7 text-amber-400" />
            </div>

            <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-1">
              {t('Seu Desempenho Projetado', 'Your Projected Performance')}
            </span>
            
            <div className="text-4xl font-extrabold text-white mb-2">
              {totalPoints.toLocaleString()} <span className="text-sm font-normal text-purple-400">pts</span>
            </div>

            <div className={`inline-block px-3 py-1 rounded-sm text-xs font-bold border mb-6 mx-auto ${badgeColor}`}>
              {tier}
            </div>

            <div className="space-y-3 text-left bg-black/60 p-4 rounded-sm border border-zinc-800 text-xs text-zinc-300 mb-6">
              <div className="flex justify-between">
                <span className="text-zinc-400">{t('Posição no Ranking:', 'Ranking Position:')}</span>
                <span className="font-bold text-white">#{rankPosition} {t('Brasil', 'Global')}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">{t('Nível Acadêmico:', 'Academic Tier:')}</span>
                <span className="font-bold text-purple-400">
                  {totalPoints > 3000 ? t('Avançado', 'Advanced') : totalPoints > 1500 ? t('Intermediário', 'Intermediate') : t('Iniciante', 'Beginner')}
                </span>
              </div>
            </div>

            <div className="text-[11px] text-zinc-500">
              {t(
                'Calculadora em tempo real baseada no algoritmo oficial de progressão FS Academy.',
                'Real-time calculator based on the official FS Academy progression algorithm.'
              )}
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
