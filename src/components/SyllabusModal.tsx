import React from 'react';
import { X, BookOpen, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { Course } from '../types';

interface SyllabusModalProps {
  course: Course | null;
  onClose: () => void;
  onBuy: (course: Course) => void;
}

export const SyllabusModal: React.FC<SyllabusModalProps> = ({ course, onClose, onBuy }) => {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-sm bg-zinc-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl shadow-purple-950/50">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-sm bg-zinc-900 border border-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-widest mb-2">
          <BookOpen className="w-4 h-4" />
          Programa Detalhado do Curso
        </div>

        <h3 className="text-3xl font-extrabold text-white mb-3">{course.name}</h3>
        <p className="text-zinc-300 text-base mb-6">{course.description}</p>

        <div className="flex flex-wrap gap-4 mb-8 text-xs text-zinc-400 font-medium">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800">
            <Clock className="w-4 h-4 text-purple-400" />
            <span>Carga Horária: {course.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-zinc-900 border border-zinc-800">
            <CheckCircle2 className="w-4 h-4 text-purple-400" />
            <span>{course.lessonsCount}</span>
          </div>
        </div>

        {/* Syllabus Modules */}
        <div className="space-y-4 mb-8">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Módulos do Treinamento</h4>
          {course.syllabus.map((mod, idx) => (
            <div key={idx} className="p-4 rounded-sm bg-zinc-900/60 border border-zinc-800">
              <h5 className="text-white font-bold text-sm mb-1">{mod.title}</h5>
              <p className="text-xs text-zinc-400">{mod.desc}</p>
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-xs text-zinc-500 line-through mr-2">{course.oldPrice}</span>
            <span className="text-2xl font-extrabold text-white">{course.price}</span>
            <span className="text-xs text-purple-400 font-semibold ml-2">à vista</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onBuy(course);
            }}
            className="w-full sm:w-auto px-6 py-3.5 rounded-sm bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2 transition-all"
          >
            Quero garantir minha vaga
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};
