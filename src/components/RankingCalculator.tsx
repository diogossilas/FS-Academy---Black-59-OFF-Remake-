import React, { useState } from 'react';
import { Trophy, TrendingUp, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export const RankingCalculator: React.FC = () => {
  const { t, lang } = useLanguage();
  const [studyHours, setStudyHours] = useState(8);
  const [exercises, setExercises] = useState(12);
  const [cases, setCases] = useState(5);

  // Calculate simulated points
  const totalPoints = studyHours * 125 + exercises * 50 + cases * 200;
  
  // Estimate rank position based on points
  let rankPosition = Math.max(1, Math.floor(1450 - totalPoints / 4));
  if (totalPoints > 4000) rankPosition = Math.floor(Math.random() * 3) + 1;

  let tier = lang === 'en' ? 'Observing Beginner' : 'Iniciante Observador';
  let badgeColor = 'bg-zinc-800 text-zinc-300 border-zinc-700';
  let prizeEligible = false;

  if (totalPoints > 1500) {
    tier = lang === 'en' ? 'Junior Analyst' : 'Analista Júnior';
    badgeColor = 'bg-purple-950 text-purple-300 border-purple-800';
  }
  if (totalPoints > 2800) {
    tier = lang === 'en' ? 'Behavioral Expert' : 'Perito Comportamental';
    badgeColor = 'bg-indigo-950 text-indigo-300 border-indigo-800';
    prizeEligible = true;
  }
  if (totalPoints > 4500) {
    tier = lang === 'en' ? 'FS Academy Elite (TOP 1)' : 'Elite FS Academy (TOP 1)';
    badgeColor = 'bg-gradient-to-r from-amber-500 to-amber-700 text-white border-amber-400';
    prizeEligible = true;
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
            {t('Estude. Pratique. Evolua. E seja recompensado por isso.', 'Study. Practice. Evolve. And get rewarded for it.')}
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            {t(
              'O Ranking FS Academy transforma sua evolução em uma jornada contínua. Prêmios em dinheiro mensais para o TOP 1 de cada trilha.',
              'The FS Academy Ranking transforms your evolution into a continuous journey. Monthly cash prizes for the TOP 1 of each track.'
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
                'Ajuste suas métricas de dedicação semanal para projetar sua posição no ranking nacional da FS Academy:',
                'Adjust your weekly dedication metrics to project your position in the national FS Academy ranking:'
              )}
            </p>

            {/* Slider 1: Study hours */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Horas de Estudo por Semana', 'Study Hours per Week')}</span>
                <span className="text-purple-400 font-bold">{studyHours}h / {t('semana', 'week')}</span>
              </div>
              <input
                type="range"
                min="2"
                max="25"
                value={studyHours}
                onChange={(e) => setStudyHours(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            {/* Slider 2: Exercises */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Exercícios Práticos Resolvidos', 'Practical Exercises Solved')}</span>
                <span className="text-purple-400 font-bold">{exercises} {t('exercícios', 'exercises')}</span>
              </div>
              <input
                type="range"
                min="0"
                max="30"
                value={exercises}
                onChange={(e) => setExercises(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            {/* Slider 3: Cases */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-300">{t('Casos Forenses Simulados Analisados', 'Simulated Forensic Cases Analyzed')}</span>
                <span className="text-purple-400 font-bold">{cases} {t('casos', 'cases')}</span>
              </div>
              <input
                type="range"
                min="0"
                max="15"
                value={cases}
                onChange={(e) => setCases(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-sm appearance-none cursor-pointer accent-purple-600"
              />
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs text-zinc-400">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <span>{t('Prêmios mensais em dinheiro para os primeiros colocados de cada módulo.', 'Monthly cash prizes for top performers in each module.')}</span>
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
                <span className="text-zinc-400">{t('Elegível ao Prêmio Mensal:', 'Monthly Prize Eligible:')}</span>
                <span className={`font-bold ${prizeEligible ? 'text-emerald-400 font-bold' : 'text-zinc-400'}`}>
                  {prizeEligible 
                    ? t('Sim (R$ 1.500,00)', 'Yes ($350.00)') 
                    : t('Ainda não (Suba de nível)', 'Not yet (Level up)')}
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
