import { motion } from 'motion/react';
import { Send, CheckCircle2, AlertCircle } from 'lucide-react';
import React, { useState, useEffect } from 'react';
import { useTranslation, Trans } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');
  const [email, setEmail] = useState('');
  const [confirmEmail, setConfirmEmail] = useState('');
  const [emailError, setEmailError] = useState(false);

  useEffect(() => {
    if (confirmEmail && email !== confirmEmail) {
      setEmailError(true);
    } else {
      setEmailError(false);
    }
  }, [email, confirmEmail]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (email !== confirmEmail) {
      setEmailError(true);
      return;
    }
    setFormState('submitting');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setFormState('success');
  };

  return (
    <section id="contacto" className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 font-display leading-[0.9] break-words">
              <Trans 
                i18nKey="contact.title"
                components={{ 
                  br: <br />, 
                  span: <span className="text-brand-cyan text-gradient" /> 
                }}
              >
                Crea tu<br /> <span className="text-brand-cyan text-gradient">Activo de Libertad.</span>
              </Trans>
            </h2>
            <p className="text-slate-400 text-lg font-light mb-12 leading-relaxed max-w-md">
              {t('contact.description')}
            </p>

            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 glass rounded-xl flex items-center justify-center">
                  <Send className="w-5 h-5 text-brand-cyan" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono">Email Directo</p>
                  <p className="text-white font-bold">hola@webpro360.com</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 md:p-12 rounded-[3rem] border-white/5 relative overflow-hidden"
          >
            {formState === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12"
              >
                <div className="w-20 h-20 bg-brand-cyan/20 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-10 h-10 text-brand-cyan" />
                </div>
                <h3 className="text-3xl font-black uppercase italic font-display">¡Nodo Recibido!</h3>
                <p className="text-slate-400">Un arquitecto digital se pondrá en contacto contigo en menos de 24h.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono ml-2">{t('contact.labels.name')}</label>
                  <input 
                    required
                    type="text" 
                    placeholder={t('contact.placeholders.name')}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-cyan transition-colors"
                  />
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono ml-2">{t('contact.labels.email')}</label>
                    <input 
                      required
                      type="email" 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('contact.placeholders.email')}
                      className={`w-full bg-white/5 border ${emailError ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-cyan transition-colors`}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono ml-2">{t('contact.labels.confirmEmail')}</label>
                    <input 
                      required
                      type="email" 
                      value={confirmEmail}
                      onChange={(e) => setConfirmEmail(e.target.value)}
                      placeholder={t('contact.placeholders.confirmEmail')}
                      className={`w-full bg-white/5 border ${emailError ? 'border-red-500/50' : 'border-white/10'} rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-cyan transition-colors`}
                    />
                  </div>
                </div>
                
                {emailError && (
                  <motion.div 
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center space-x-2 text-red-400 text-[10px] font-bold uppercase tracking-widest ml-2"
                  >
                    <AlertCircle className="w-3 h-3" />
                    <span>{t('contact.error')}</span>
                  </motion.div>
                )}

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-mono ml-2">{t('contact.labels.nicho')}</label>
                  <select className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-brand-cyan transition-colors appearance-none">
                    <option value="corretaje">{t('contact.options.corretaje')}</option>
                    <option value="medico">{t('contact.options.medico')}</option>
                    <option value="zapatillas">{t('contact.options.zapatillas')}</option>
                    <option value="legal">{t('contact.options.legal')}</option>
                    <option value="otro">{t('contact.options.otro')}</option>
                  </select>
                </div>
                <button 
                  disabled={formState === 'submitting' || emailError}
                  className="w-full btn-primary py-6 rounded-2xl text-xs font-black uppercase tracking-[0.3em] shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {formState === 'submitting' ? 'PROCESANDO...' : t('contact.cta')}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
