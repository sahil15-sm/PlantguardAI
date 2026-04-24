import { motion } from 'framer-motion';
import { Leaf, Microscope, Shield, BarChart3, Cloud, MessageCircle, Map } from 'lucide-react';
import { Language } from '../types';
import { t } from '../data/translations';

interface Props {
  language: Language;
  activeSection: string;
  onNavigate: (section: string) => void;
}

export default function Header({ language, activeSection, onNavigate }: Props) {
  const navItems = [
    { id: 'detect', label: 'Detect', icon: Microscope },
    { id: 'history', label: 'History', icon: BarChart3 },
    { id: 'weather', label: 'Weather', icon: Cloud },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'chat', label: 'Expert', icon: MessageCircle },
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-900/80 border-b border-emerald-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">{t('appTitle', language)}</h1>
              <p className="text-[10px] text-emerald-400/80 -mt-0.5 tracking-wider uppercase">AI Disease Detection</p>
            </div>
          </motion.div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    activeSection === item.id
                      ? 'bg-emerald-500/20 text-emerald-300 shadow-lg shadow-emerald-500/10'
                      : 'text-slate-400 hover:text-emerald-300 hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs text-emerald-300 font-medium">95.2% Accuracy</span>
            </div>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex items-center gap-1 pb-3 overflow-x-auto scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  activeSection === item.id
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : 'text-slate-400 hover:text-emerald-300'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}