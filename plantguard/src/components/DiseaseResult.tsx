import { motion } from 'framer-motion';
import { AlertTriangle, CheckCircle, Shield, Bug, Biohazard, Droplets, Leaf } from 'lucide-react';
import { Disease, Language } from '../types';
import { t } from '../data/translations';
import { diseaseDatabase } from '../data/diseases';

interface Props {
  disease: Disease;
  confidence: number;
  language: Language;
  healthScore?: number;
  grade?: string;
}

const categoryIcons: Record<string, typeof Bug> = {
  fungal: Droplets,
  bacterial: Bug,
  viral: Biohazard,
  pest: Bug,
  nutrient: Leaf,
  healthy: CheckCircle,
};

const categoryColors: Record<string, string> = {
  fungal: 'from-amber-500 to-orange-500',
  bacterial: 'from-rose-500 to-red-500',
  viral: 'from-purple-500 to-fuchsia-500',
  pest: 'from-red-500 to-pink-500',
  nutrient: 'from-yellow-500 to-amber-500',
  healthy: 'from-emerald-500 to-green-500',
};

const severityColors: Record<string, { bg: string; text: string; border: string }> = {
  mild: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' },
  moderate: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  severe: { bg: 'bg-red-500/10', text: 'text-red-400', border: 'border-red-500/30' },
};

export default function DiseaseResult({ disease, confidence, language, healthScore = 75, grade = 'C' }: Props) {
  const isHealthy = disease.category === 'healthy';
  const CategoryIcon = categoryIcons[disease.category] || Bug;
  const catColor = categoryColors[disease.category] || 'from-slate-500 to-slate-400';
  const sevColors = severityColors[disease.severity];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="w-full max-w-4xl mx-auto space-y-6"
    >
      {/* Main Result Card */}
      <div className={`relative rounded-3xl overflow-hidden border ${
        isHealthy ? 'border-emerald-500/30' : 'border-slate-700/50'
      } bg-slate-800/50 backdrop-blur-xl`}>
        {/* Gradient header */}
        <div className={`relative h-2 bg-gradient-to-r ${catColor}`} />
        
        <div className="p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            {/* Disease icon */}
            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${catColor} flex items-center justify-center shadow-lg shrink-0`}>
              <CategoryIcon className="w-8 h-8 text-white" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h2 className="text-2xl sm:text-3xl font-bold text-white">
                  {isHealthy ? t('healthy', language) : t('detected', language)}
                </h2>
                <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${sevColors.bg} ${sevColors.text} ${sevColors.border}`}>
                  {disease.severity === 'severe' && <AlertTriangle className="w-3 h-3" />}
                  {disease.severity === 'mild' && <Shield className="w-3 h-3" />}
                  {t(disease.severity, language)}
                </span>
              </div>

              <h3 className="text-xl font-semibold text-emerald-300 mb-1">{(disease as any)._displayName || disease.name}</h3>
              {disease.scientificName !== 'N/A' && (
                <p className="text-sm text-slate-500 italic mb-4">{disease.scientificName}</p>
              )}

              {/* Confidence bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-slate-400">{t('confidence', language)}</span>
                  <span className="text-sm font-bold text-emerald-400">{confidence.toFixed(1)}%</span>
                </div>
                <div className="h-3 bg-slate-700/50 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${catColor}`}
                  />
                </div>
              </div>

              {/* Health Score */}
              <div className="flex items-center gap-4 mb-4">
                <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-700/30 border border-slate-600/20">
                  <div className="relative w-12 h-12">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                      <circle cx="18" cy="18" r="15.5" fill="none" stroke={healthScore >= 70 ? '#22c55e' : healthScore >= 40 ? '#f59e0b' : '#ef4444'} strokeWidth="3" strokeDasharray={`${healthScore * 0.97} 100`} strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-white">{healthScore}</span>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">{t('healthScore', language)}</p>
                    <p className={`text-lg font-bold ${healthScore >= 70 ? 'text-emerald-400' : healthScore >= 40 ? 'text-amber-400' : 'text-red-400'}`}>Grade {grade}</p>
                  </div>
                </div>
                {disease.costEstimate && (
                  <div className="px-4 py-2.5 rounded-xl bg-slate-700/30 border border-slate-600/20">
                    <p className="text-xs text-slate-400">Est. Cost/ha</p>
                    <p className="text-sm font-bold text-white">${disease.costEstimate.low}–${disease.costEstimate.high}</p>
                  </div>
                )}
              </div>

              {/* Quick info chips */}
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-medium">
                  🌱 {t('crop', language)}: {(disease as any)._displayCrop || disease.crop}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-medium">
                  🦠 {(disease as any)._displayCategory || t(disease.category === 'healthy' ? 'healthyCat' : disease.category, language)}
                </span>
                <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-medium">
                  📈 {t('spreadRate', language)}: {(disease as any)._displaySpreadRate || t(disease.spreadRate, language)}
                </span>
                {disease.affectedParts.length > 0 && (
                  <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-medium">
                    🎯 {disease.affectedParts.join(', ')}
                  </span>
                )}
                <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-slate-300 text-xs font-medium">
                  🗓️ {disease.season.join(', ')}
                </span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mt-6 p-4 rounded-2xl bg-slate-700/30 border border-slate-600/30">
            <p className="text-slate-300 leading-relaxed">{(disease as any)._displayDescription || disease.description}</p>
          </div>
        </div>
      </div>

      {/* Symptoms */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-3xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-6 sm:p-8"
      >
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <span className="text-xl">🔍</span> {t('symptoms', language)}
        </h3>
        <div className="grid sm:grid-cols-2 gap-3">
          {disease.symptoms.map((symptom, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="flex items-start gap-3 p-3 rounded-xl bg-slate-700/20"
            >
              <div className="w-2 h-2 rounded-full bg-amber-400 mt-1.5 shrink-0" />
              <span className="text-slate-300 text-sm">{symptom}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Treatment Cards */}
      <div className="grid sm:grid-cols-3 gap-4">
        {/* Chemical Treatment */}
        {disease.treatment.chemical.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5"
          >
            <h4 className="text-sm font-bold text-blue-300 mb-3 flex items-center gap-2">
              🧪 {t('chemical', language)}
            </h4>
            <ul className="space-y-2">
              {disease.treatment.chemical.map((item, i) => (
                <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                  <span className="text-blue-400 mt-0.5">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}

        {/* Organic Remedies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5"
        >
          <h4 className="text-sm font-bold text-emerald-300 mb-3 flex items-center gap-2">
            🌿 {t('organic', language)}
          </h4>
          <ul className="space-y-2">
            {disease.treatment.organic.map((item, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                <span className="text-emerald-400 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Preventive Measures */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-5"
        >
          <h4 className="text-sm font-bold text-amber-300 mb-3 flex items-center gap-2">
            🛡️ {t('preventive', language)}
          </h4>
          <ul className="space-y-2">
            {disease.treatment.preventive.map((item, i) => (
              <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                <span className="text-amber-400 mt-0.5">•</span>
                {item}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Similar Diseases */}
      {disease.similarDiseases && disease.similarDiseases.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="rounded-3xl border border-slate-700/50 bg-slate-800/50 backdrop-blur-xl p-6"
        >
          <h3 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
            🔗 Similar Diseases
          </h3>
          <div className="flex flex-wrap gap-2">
            {disease.similarDiseases.map(sdId => {
              const sd = diseaseDatabase.find(dd => dd.id === sdId);
              if (!sd) return null;
              return (
                <div key={sdId} className="px-4 py-2 rounded-xl bg-slate-700/30 border border-slate-600/20">
                  <p className="text-sm font-medium text-white">{sd.name}</p>
                  <p className="text-xs text-slate-500">{sd.crop} • {sd.severity}</p>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}