import React from 'react';
import { Shield } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAuth: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
          
          {/* Brand */}
          <div 
            onClick={() => {
              const el = document.getElementById('hero');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img
              src="/assets/aistudio/image_187bd153.png"
              alt="FS Academy Logo"
              className="w-9 h-9 object-contain rounded-sm group-hover:scale-105 transition-transform"
            />
            <div>
              <span className="font-bold text-lg tracking-wider text-white italic">
                FS <span className="text-purple-400">ACADEMY</span>
              </span>
              <span className="block text-[10px] text-zinc-500 tracking-widest uppercase italic">
                {t('Comportamento & Análise', 'Behavior & Analysis')}
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-zinc-300">
            <button onClick={() => onNavigate('cursos')} className="hover:text-purple-400 transition-colors">{t('Cursos', 'Courses')}</button>
            <button onClick={() => onNavigate('combo')} className="hover:text-purple-400 transition-colors">{t('Combo Black Friday', 'Black Friday Combo')}</button>
            <button onClick={() => onNavigate('ranking')} className="hover:text-purple-400 transition-colors">{t('Ranking', 'Ranking')}</button>
            <button onClick={() => onNavigate('sobre')} className="hover:text-purple-400 transition-colors">{t('Sobre', 'About')}</button>
            <button onClick={() => onNavigate('faq')} className="hover:text-purple-400 transition-colors">{t('Dúvidas', 'FAQ')}</button>
            <button onClick={() => alert(t('Entre em contato via suporte@fsacademy.com.br', 'Contact us via support@fsacademy.com.br'))} className="hover:text-purple-400 transition-colors">{t('Contato', 'Contact')}</button>
            <button onClick={() => alert(t('Termos de Uso e Políticas de Privacidade da FS Academy.', 'Terms of Use and Privacy Policies of FS Academy.'))} className="hover:text-purple-400 transition-colors">{t('Políticas', 'Policies')}</button>
          </div>

          {/* Social Links (@francielleasantana) */}
          <div className="flex items-center gap-3">
            <a
              href="https://instagram.com/francielleasantana"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              title="Instagram: @francielleasantana"
            >
              {/* Instagram SVG */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a
              href="https://tiktok.com/@francielleasantana"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              title="TikTok: @francielleasantana"
            >
              {/* TikTok SVG */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.242V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.193-4.516v-3.48a6.377 6.377 0 0 0-5.145 10.375 6.376 6.376 0 0 0 10.585-4.887V8.58a8.196 8.196 0 0 0 4.736 1.503v-3.397a4.802 4.802 0 0 1-1.003-.001z"/>
              </svg>
            </a>
            <a
              href="https://youtube.com/@francielleasantana"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-sm bg-zinc-900 border border-zinc-800 hover:border-purple-500/50 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
              title="YouTube: @francielleasantana"
            >
              {/* YouTube SVG */}
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
          </div>

        </div>

        {/* Legal notice */}
        <div className="pt-8 border-t border-zinc-900/80 text-center text-xs text-zinc-500">
          <p className="mb-2">© 2026 FS Academy • FSI Academy LTDA • CNPJ 68.813.572/0001-23</p>
          <p>
            {t(
              'Todos os direitos reservados. Proibida a reprodução total ou parcial sem autorização expressa.',
              'All rights reserved. Total or partial reproduction without express authorization is prohibited.'
            )}
          </p>
        </div>

      </div>
    </footer>
  );
};
