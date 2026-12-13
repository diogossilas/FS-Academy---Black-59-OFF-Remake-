import React, { useState } from 'react';
import { X, ShieldCheck, QrCode, CreditCard, CheckCircle2, Lock } from 'lucide-react';
import { Course } from '../types';
import { useLanguage } from '../context/LanguageContext';

interface CheckoutModalProps {
  item: Course | 'combo' | null;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ item, onClose }) => {
  const { t, ts } = useLanguage();
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit'>('pix');
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');

  if (!item) return null;

  const itemName = item === 'combo' ? t('Combo Black Friday (3 Trilhas Completas)', 'Black Friday Combo (3 Complete Tracks)') : item.name;
  const itemPrice = item === 'combo' ? t('R$ 110,00', '$110.00') : item.price;
  const itemOldPrice = item === 'combo' ? t('R$ 199,90', '$269.90') : item.oldPrice;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert(t('Por favor, preencha seu nome e e-mail.', 'Please fill in your name and email.'));
      return;
    }
    setStep('success');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn overflow-y-auto">
      <div className="relative w-full max-w-lg my-auto max-h-[90vh] overflow-y-auto rounded-sm bg-zinc-950 border border-purple-500/40 p-6 md:p-8 shadow-2xl shadow-purple-950/50">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 rounded-sm bg-zinc-900 border border-zinc-800"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'form' ? (
          <div>
            <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold uppercase tracking-widest mb-2">
              <Lock className="w-3.5 h-3.5" />
              {t('Checkout Seguro FS Academy', 'FS Academy Secure Checkout')}
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{t('Finalizar Inscrição', 'Complete Registration')}</h3>
            <p className="text-zinc-400 text-sm mb-6">{t('Preencha seus dados para garantir acesso imediato.', 'Fill in your details to secure immediate access.')}</p>

            {/* Summary Box */}
            <div className="p-4 rounded-sm bg-zinc-900 border border-zinc-800 mb-6">
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-white text-base">{itemName}</span>
                <div className="text-right">
                  <span className="text-xs text-zinc-500 line-through block">{itemOldPrice}</span>
                  <span className="text-xl font-extrabold text-purple-400">{itemPrice}</span>
                </div>
              </div>
              <span className="text-xs text-emerald-400 font-medium">
                {t('✓ Acesso vitalício + Atualizações + Bônus', '✓ Lifetime access + Updates + Bonuses')}
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  {t('Nome Completo', 'Full Name')}
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={ts('Seu nome completo', 'Your full name')}
                  className="w-full px-4 py-3 rounded-sm bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  {t('E-mail Principal', 'Primary Email')}
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-sm bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-1">
                  {t('CPF / ID Tax Number', 'Tax ID / SSN')}
                </label>
                <input
                  type="text"
                  required
                  value={cpf}
                  onChange={(e) => setCpf(e.target.value)}
                  placeholder="000.000.000-00"
                  className="w-full px-4 py-3 rounded-sm bg-zinc-900 border border-zinc-800 text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 text-sm"
                />
              </div>

              {/* Payment Method selector */}
              <div>
                <label className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider mb-2">
                  {t('Forma de Pagamento', 'Payment Method')}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('pix')}
                    className={`py-3 px-4 rounded-sm font-semibold text-xs border flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === 'pix'
                        ? 'bg-purple-950/80 border-purple-500 text-white shadow-lg'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <QrCode className="w-4 h-4 text-purple-400" />
                    {t('PIX (Aprovação Imediata)', 'Instant Payment')}
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('credit')}
                    className={`py-3 px-4 rounded-sm font-semibold text-xs border flex items-center justify-center gap-2 transition-all ${
                      paymentMethod === 'credit'
                        ? 'bg-purple-950/80 border-purple-500 text-white shadow-lg'
                        : 'bg-zinc-900 border-zinc-800 text-zinc-400'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 text-purple-400" />
                    {t('Cartão de Crédito / Débito', 'Credit / Debit Card')}
                  </button>
                </div>
              </div>

              {paymentMethod === 'pix' ? (
                <div className="p-4 rounded-sm bg-zinc-900/50 border border-zinc-800 text-center text-xs text-zinc-400">
                  <p className="mb-1 text-purple-300 font-semibold">{t('⚡ Pagamento via PIX', '⚡ Instant Transfer')}</p>
                  <p>{t('O QR Code e a chave copia-e-cola serão gerados instantaneamente após confirmar.', 'The QR code and copy-paste key will be generated instantly upon confirmation.')}</p>
                </div>
              ) : (
                <div className="space-y-3 pt-2">
                  <input
                    type="text"
                    placeholder={ts('Número do Cartão (0000 0000 0000 0000)', 'Card Number (0000 0000 0000 0000)')}
                    className="w-full px-4 py-2.5 rounded-sm bg-zinc-900 border border-zinc-800 text-white text-xs"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-2.5 rounded-sm bg-zinc-900 border border-zinc-800 text-white text-xs"
                    />
                    <input
                      type="text"
                      placeholder="CVV"
                      className="w-full px-4 py-2.5 rounded-sm bg-zinc-900 border border-zinc-800 text-white text-xs"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 rounded-sm bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white font-bold text-base shadow-lg shadow-purple-900/50 transition-all mt-4"
              >
                {t('Confirmar Pagamento', 'Confirm Payment')} ({itemPrice})
              </button>
            </form>

            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-500">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>{t('Ambiente 100% Seguro • Criptografia SSL de 256-bits', '100% Secure Environment • 256-bit SSL Encryption')}</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 rounded-sm bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center mx-auto mb-6 text-emerald-400">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{t('Pedido Realizado com Sucesso!', 'Order Placed Successfully!')}</h3>
            <p className="text-zinc-300 text-sm mb-6">
              {t(
                <>Enviamos os dados de acesso à <span className="text-purple-400 font-bold">FS Academy</span> para o e-mail <span className="text-white font-semibold">{email}</span>.</>,
                <>We sent the <span className="text-purple-400 font-bold">FS Academy</span> access details to the email <span className="text-white font-semibold">{email}</span>.</>
              )}
            </p>

            {paymentMethod === 'pix' && (
              <div className="p-4 rounded-sm bg-zinc-900 border border-zinc-800 mb-6 text-xs text-zinc-300">
                <p className="font-bold text-purple-300 mb-2">{t('Chave PIX Simulada Gerada:', 'Simulated Transfer Key Generated:')}</p>
                <div className="bg-black p-3 rounded-sm border border-zinc-800 text-zinc-400 font-mono text-[11px] select-all mb-2">
                  00020126580014br.gov.bcb.pix...fsacademy2026safe
                </div>
                <p className="text-zinc-500">{t('Escaneie no app do seu banco ou utilize o copia-e-cola.', 'Scan in your banking app or use copy-and-paste.')}</p>
              </div>
            )}

            <button
              onClick={onClose}
              className="px-8 py-3 rounded-sm bg-zinc-900 hover:bg-zinc-800 text-white font-semibold text-sm border border-zinc-700"
            >
              {t('Concluir e Fechar', 'Finish and Close')}
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
