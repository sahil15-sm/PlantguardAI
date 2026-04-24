import { useState } from 'react';
import { Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Language } from '../types';
import { languageList } from '../data/translations';

interface Props {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function LanguageSwitcher({ language, setLanguage }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const current = languageList.find(l => l.code === language);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 transition-all text-xs"
      >
        <Globe className="w-3.5 h-3.5 text-emerald-400" />
        <span className="text-slate-300">{current?.flag}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              className="absolute right-0 mt-2 w-52 bg-slate-800/95 backdrop-blur-xl rounded-xl border border-emerald-400/20 shadow-2xl z-50 overflow-hidden"
            >
              <div className="p-2 max-h-72 overflow-y-auto">
                {languageList.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLanguage(lang.code); setIsOpen(false); }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all ${
                      language === lang.code
                        ? 'bg-emerald-500/20 text-emerald-300'
                        : 'text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <span className="text-base">{lang.flag}</span>
                    <span className="flex-1 text-left">{lang.label}</span>
                    {lang.rtl && <span className="text-[9px] text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded">RTL</span>}
                    {language === lang.code && <span className="text-emerald-400">✓</span>}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
