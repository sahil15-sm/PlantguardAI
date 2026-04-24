import { motion } from 'framer-motion';
import { Trophy, Star, Zap, Lock } from 'lucide-react';
import { GamificationState, Language } from '../types';
import { t } from '../data/translations';
import { badges, farmerLevels, calculateLevel, xpProgress } from '../data/gamification';

/* ═══════════════════════════════════════════════════════
   Gamification — Badges, Levels, XP Progress
   ═══════════════════════════════════════════════════════ */

interface Props {
  gamification: GamificationState;
  language: Language;
}

export default function GamificationPanel({ gamification, language }: Props) {
  const currentLevel = calculateLevel(gamification.xp);
  const progress = xpProgress(gamification.xp);
  const nextLevelIdx = farmerLevels.indexOf(currentLevel) + 1;
  const nextLevel = nextLevelIdx < farmerLevels.length ? farmerLevels[nextLevelIdx] : null;

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <Trophy className="w-5 h-5 text-amber-400" />
        {t('farmerLevel', language)}
      </h2>

      {/* Current Level Card */}
      <div className="relative p-6 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-green-500/5 border border-emerald-500/20 overflow-hidden">
        <div className="absolute top-0 right-0 text-8xl opacity-10">{currentLevel.icon}</div>
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-3xl">
            {currentLevel.icon}
          </div>
          <div>
            <p className="text-2xl font-bold text-white">{currentLevel.title}</p>
            <p className="text-sm text-emerald-400">Level {currentLevel.level}</p>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-slate-400">{gamification.xp} XP</span>
            {nextLevel && <span className="text-slate-500">{nextLevel.minXp} XP</span>}
          </div>
          <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-green-400"
            />
          </div>
        </div>
        {nextLevel && (
          <p className="text-xs text-slate-500">
            {nextLevel.minXp - gamification.xp} XP to {nextLevel.title}
          </p>
        )}

        {/* Quick stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="text-center p-2 rounded-xl bg-slate-800/30">
            <p className="text-lg font-bold text-white">{gamification.totalScans}</p>
            <p className="text-[10px] text-slate-500">Scans</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-800/30">
            <p className="text-lg font-bold text-white">{gamification.diseasesFound}</p>
            <p className="text-[10px] text-slate-500">Diseases</p>
          </div>
          <div className="text-center p-2 rounded-xl bg-slate-800/30">
            <p className="text-lg font-bold text-white">{gamification.streak}</p>
            <p className="text-[10px] text-slate-500">Day Streak</p>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div>
        <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
          <Star className="w-4 h-4 text-amber-400" />
          {t('badges', language)} ({gamification.unlockedBadges.length}/{badges.length})
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {badges.map((badge, i) => {
            const unlocked = gamification.unlockedBadges.includes(badge.id);
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={`relative p-4 rounded-2xl text-center transition-all ${
                  unlocked
                    ? 'bg-emerald-500/10 border border-emerald-500/30'
                    : 'bg-slate-800/30 border border-slate-700/20 opacity-50'
                }`}
              >
                <div className="text-3xl mb-2">{unlocked ? badge.icon : '🔒'}</div>
                <p className="text-xs font-semibold text-white mb-1">{badge.name}</p>
                <p className="text-[10px] text-slate-500">{badge.description}</p>
                {unlocked && (
                  <div className="absolute top-2 right-2">
                    <Zap className="w-3 h-3 text-amber-400" />
                  </div>
                )}
                <p className="text-[10px] text-emerald-400 mt-1">+{badge.xpReward} XP</p>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Farmer levels roadmap */}
      <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-700/20">
        <h3 className="text-sm font-semibold text-white mb-4">Level Roadmap</h3>
        <div className="space-y-3">
          {farmerLevels.map((lvl, i) => {
            const isCurrent = lvl.level === currentLevel.level;
            const isPast = gamification.xp >= lvl.minXp;
            return (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${isCurrent ? 'bg-emerald-500/10 border border-emerald-500/20' : ''}`}>
                <span className="text-2xl">{isPast ? lvl.icon : '🔒'}</span>
                <div className="flex-1">
                  <p className={`text-sm font-semibold ${isPast ? 'text-white' : 'text-slate-500'}`}>{lvl.title}</p>
                  <p className="text-xs text-slate-500">Level {lvl.level} • {lvl.minXp} XP</p>
                </div>
                {isCurrent && <span className="text-xs text-emerald-400 font-semibold">Current</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
