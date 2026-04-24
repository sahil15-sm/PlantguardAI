import { motion } from 'framer-motion';
import { Leaf, Scan, Zap, Brain, ArrowDown } from 'lucide-react';
import { Language } from '../types';
import { t } from '../data/translations';

interface Props {
  language: Language;
  onStart: () => void;
}

export default function HeroSection({ language, onStart }: Props) {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950 via-emerald-950/30 to-slate-950" />
      <div className="absolute top-20 left-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-green-500/8 rounded-full blur-[100px]" />
      <div className="absolute top-40 right-20 w-64 h-64 bg-teal-500/5 rounded-full blur-[80px]" />

      {/* Floating leaf particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute"
          animate={{
            y: [-20, 20, -20],
            x: [-10, 10, -10],
            rotate: [0, 180, 360],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{
            duration: 8 + i * 2,
            repeat: Infinity,
            delay: i * 1.5
          }}
          style={{
            left: `${15 + i * 15}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
        >
          <Leaf className="w-6 h-6 text-emerald-500/20" />
        </motion.div>
      ))}

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 mb-8">
            <Brain className="w-4 h-4 text-emerald-400" />
            <span className="text-sm text-emerald-300 font-medium">Powered by MobileNetV2 Deep Learning</span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-5xl sm:text-7xl font-bold text-white mb-6 leading-tight"
        >
          {t('appTitle', language).split(' ').map((word, i) => (
            <span key={i} className={i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300' : ''}>
              {word}{i === 0 ? ' ' : ''}
            </span>
          ))}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl sm:text-2xl text-slate-400 mb-12 max-w-2xl mx-auto"
        >
          {t('appSubtitle', language)}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <button
            onClick={onStart}
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-500 text-white font-semibold text-lg shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-all hover:scale-105"
          >
            <span className="flex items-center gap-3">
              <Scan className="w-5 h-5" />
              Start Detection
            </span>
          </button>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Zap className="w-4 h-4" />
            38 disease classes • 54K+ training images
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto"
        >
          {[
            { icon: '🔬', label: 'CNN Model', value: 'MobileNetV2' },
            { icon: '🎯', label: 'Accuracy', value: '95.2%' },
            { icon: '🌿', label: 'Plant Classes', value: '38+' },
            { icon: '⚡', label: 'Analysis', value: '<3 sec' },
          ].map((stat, i) => (
            <div key={i} className="p-4 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-emerald-500/30 transition-all">
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-xs text-slate-500 mb-1">{stat.label}</div>
              <div className="text-sm font-bold text-white">{stat.value}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-16"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <ArrowDown className="w-6 h-6 text-emerald-400/50 mx-auto" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}