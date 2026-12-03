import React, { useState } from 'react';
import { X, User, ArrowRight } from 'lucide-react';

interface AuthModalProps {
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert('Por favor, informe e-mail e senha.');
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md rounded-sm bg-zinc-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl shadow-purple-950/50">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-sm bg-zinc-900 border border-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-widest mb-2">
              <User className="w-3.5 h-3.5" />
              Área do Aluno FS Academy
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">Acesse sua Conta</h3>
            <p className="text-zinc-400 text-sm mb-6">Entre para acessar seus cursos, aulas e o ranking exclusivo.</p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">E-mail Cadastrado</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seu.email@exemplo.com"
                  className="w-full px-4 py-3 rounded-sm bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">Senha</label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-sm bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-sm bg-purple-600 hover:bg-purple-500 text-white font-bold text-sm shadow-lg shadow-purple-900/40 flex items-center justify-center gap-2 transition-all mt-2"
              >
                Entrar na Plataforma
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-sm bg-purple-500/20 border border-purple-500/50 flex items-center justify-center mx-auto mb-4 text-purple-400 font-bold text-xl">
              ✓
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Login Simulado com Sucesso!</h3>
            <p className="text-zinc-400 text-sm mb-6">Redirecionando para o painel de aulas de Francielle Santana...</p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold border border-zinc-700"
            >
              Fechar
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
