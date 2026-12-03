import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Course } from '../types';
import { getCourses } from '../data/courses';
import { useLanguage } from '../context/LanguageContext';

interface CourseCatalogProps {
  onSelectCourse: (course: Course) => void;
  onBuyCourse: (course: Course) => void;
}

export const CourseCatalog: React.FC<CourseCatalogProps> = ({ onSelectCourse, onBuyCourse }) => {
  const { lang, t } = useLanguage();
  const courses = getCourses(lang);

  return (
    <section id="cursos" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-4 py-1.5 rounded-sm bg-purple-950/60 border border-purple-800/60 text-purple-300 text-xs md:text-sm font-semibold tracking-widest uppercase mb-4">
            {t('TRILHA DE DESENVOLVIMENTO', 'DEVELOPMENT TRACK')}
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            {t('Três habilidades. Uma vantagem competitiva absoluta.', 'Three skills. One absolute competitive advantage.')}
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg">
            {t('Escolha sua trilha individual ou evolua em todas as frentes com o ecossistema completo.', 'Choose your individual track or evolve on all fronts with the complete ecosystem.')}
          </p>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="group rounded-sm bg-zinc-950 border border-zinc-800 hover:border-purple-500/50 transition-all duration-300 overflow-hidden flex flex-col shadow-xl hover:shadow-purple-950/30 hover:-translate-y-1"
            >
              {/* Card Image */}
              <div className="relative h-56 overflow-hidden bg-zinc-900">
                <img
                  src={course.image}
                  alt={course.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-1.5">
                  {course.tags.map((tag, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-sm bg-black/80 backdrop-blur-md text-purple-300 text-xs font-semibold border border-purple-500/30">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-purple-300 transition-colors">
                    {course.name}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                    {course.description}
                  </p>
                </div>

                <div>
                  {/* Price Block */}
                  <div className="flex items-baseline gap-3 mb-6 pt-4 border-t border-zinc-900">
                    <span className="text-sm text-zinc-500 line-through">{course.oldPrice}</span>
                    <span className="text-2xl font-extrabold text-white">{course.price}</span>
                    <span className="text-xs text-purple-400 font-semibold ml-auto">{t('à vista', 'cash')}</span>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => onSelectCourse(course)}
                      className="px-4 py-3 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white font-semibold text-xs border border-zinc-800 transition-colors flex items-center justify-center gap-1.5"
                    >
                      <BookOpen className="w-3.5 h-3.5 text-purple-400" />
                      {t('Ver Programa', 'View Program')}
                    </button>
                    <button
                      onClick={() => onBuyCourse(course)}
                      className="px-4 py-3 rounded-sm bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-lg shadow-purple-900/40 transition-colors flex items-center justify-center gap-1.5"
                    >
                      {t('Quero este curso', 'I want this course')}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Horizontal Line divider */}
      <div className="max-w-7xl mx-auto px-4 mt-24">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      </div>
    </section>
  );
};
