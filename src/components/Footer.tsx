import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="py-20 border-t border-white/5 text-center">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center">
        <div className="text-2xl font-black tracking-tighter uppercase mb-6 font-display">
          WEB PRO <span className="text-brand-cyan">360</span>
        </div>
        <div className="flex flex-wrap justify-center gap-8 mb-12 opacity-40 grayscale font-mono">
          <span className="text-[10px] font-bold tracking-widest">GOOGLE CLOUD</span>
          <span className="text-[10px] font-bold tracking-widest">NEUROMARKETING</span>
          <span className="text-[10px] font-bold tracking-widest">AI POWERED</span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.5em] text-slate-600 font-bold">
          {t('footer.rights')}
        </p>
      </div>
    </footer>
  );
}
