import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, Scan, Bug, Wheat, Target, TrendingUp, Activity } from 'lucide-react';
import { AnalysisResult, Language } from '../types';
import { t } from '../data/translations';
import { tCrop, tCategory } from '../data/diseaseTranslations';
import { diseaseDatabase } from '../data/diseases';

/* ═══════════════════════════════════════════════════════
   Dashboard — Stats, Charts, Risk Matrix
   ═══════════════════════════════════════════════════════ */

interface Props {
  history: AnalysisResult[];
  language: Language;
}

/** Animated count-up hook */
function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef<number>(undefined as unknown as number);
  useEffect(() => {
    const start = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setCount(Math.round(progress * target));
      if (progress < 1) ref.current = requestAnimationFrame(step);
    };
    ref.current = requestAnimationFrame(step);
    return () => { if (ref.current) cancelAnimationFrame(ref.current); };
  }, [target, duration]);
  return count;
}

export default function Dashboard({ history, language }: Props) {
  const totalScans = history.length;
  const diseasesFound = history.filter(h => h.disease.category !== 'healthy').length;
  const uniqueCrops = new Set(history.map(h => h.disease.crop)).size;
  const avgConfidence = history.length > 0
    ? Math.round(history.reduce((a, h) => a + h.confidence, 0) / history.length)
    : 95;

  const animScans = useCountUp(totalScans);
  const animDiseases = useCountUp(diseasesFound);
  const animCrops = useCountUp(uniqueCrops);
  const animAccuracy = useCountUp(avgConfidence);

  // Disease distribution for bar chart
  const categoryCounts: Record<string, number> = {};
  history.forEach(h => {
    categoryCounts[h.disease.category] = (categoryCounts[h.disease.category] || 0) + 1;
  });

  // Crop distribution
  const cropCounts: Record<string, number> = {};
  history.forEach(h => {
    cropCounts[h.disease.crop] = (cropCounts[h.disease.crop] || 0) + 1;
  });

  // Severity timeline (last 10 scans)
  const recentScans = history.slice(0, 10);
  const severityMap: Record<string, number> = { mild: 33, moderate: 66, severe: 100 };

  // Risk matrix data
  const riskMatrix = [
    { crop: 'Tomato', risk: Math.min(95, (cropCounts['Tomato'] || 0) * 15 + 20) },
    { crop: 'Potato', risk: Math.min(90, (cropCounts['Potato'] || 0) * 15 + 15) },
    { crop: 'Corn', risk: Math.min(85, (cropCounts['Corn'] || 0) * 15 + 10) },
    { crop: 'Apple', risk: Math.min(80, (cropCounts['Apple'] || 0) * 15 + 12) },
    { crop: 'Grape', risk: Math.min(85, (cropCounts['Grape'] || 0) * 15 + 18) },
    { crop: 'Rice', risk: Math.min(90, (cropCounts['Rice'] || 0) * 15 + 25) },
    { crop: 'Wheat', risk: Math.min(88, (cropCounts['Wheat'] || 0) * 15 + 22) },
  ];

  const statCards = [
    { icon: Scan, label: t('totalScans', language), value: animScans, color: 'from-emerald-500 to-green-500', textColor: 'text-emerald-400' },
    { icon: Bug, label: t('diseasesFound', language), value: animDiseases, color: 'from-red-500 to-rose-500', textColor: 'text-red-400' },
    { icon: Wheat, label: t('cropsAnalyzed', language), value: animCrops, color: 'from-amber-500 to-yellow-500', textColor: 'text-amber-400' },
    { icon: Target, label: t('avgAccuracy', language), value: animAccuracy, suffix: '%', color: 'from-blue-500 to-indigo-500', textColor: 'text-blue-400' },
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-emerald-400" />
        {t('dashboard', language)}
      </h2>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {statCards.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="relative p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30 overflow-hidden"
          >
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${stat.color}`} />
            <stat.icon className={`w-5 h-5 ${stat.textColor} mb-3`} />
            <p className="text-3xl font-bold text-white">
              {stat.value}{stat.suffix || ''}
            </p>
            <p className="text-xs text-slate-500 mt-1">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Disease category distribution */}
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-emerald-400" />
            Disease Categories
          </h3>
          <div className="space-y-3">
            {['fungal', 'bacterial', 'viral', 'pest', 'healthy'].map(cat => {
              const count = categoryCounts[cat] || 0;
              const maxCount = Math.max(...Object.values(categoryCounts), 1);
              const pct = (count / maxCount) * 100;
              const colors: Record<string, string> = {
                fungal: 'from-amber-500 to-orange-500',
                bacterial: 'from-rose-500 to-red-500',
                viral: 'from-purple-500 to-fuchsia-500',
                pest: 'from-red-500 to-pink-500',
                healthy: 'from-emerald-500 to-green-500',
              };
              return (
                <div key={cat}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-400">{tCategory(cat === 'healthy' ? 'healthy' : cat, language)}</span>
                    <span className="text-slate-500">{count}</span>
                  </div>
                  <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 1, delay: 0.3 }}
                      className={`h-full rounded-full bg-gradient-to-r ${colors[cat]}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Crop distribution */}
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Wheat className="w-4 h-4 text-amber-400" />
            Crop Distribution
          </h3>
          <div className="flex flex-wrap gap-2">
            {Object.entries(cropCounts).length > 0 ? Object.entries(cropCounts).map(([crop, count]) => (
              <div key={crop} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-700/30">
                <span className="text-sm text-white font-medium">{tCrop(crop, language)}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold">{count}</span>
              </div>
            )) : (
              <p className="text-sm text-slate-500">No data yet. Start scanning!</p>
            )}
          </div>
        </div>
      </div>

      {/* Risk Matrix */}
      <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30">
        <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-red-400" />
          Disease Risk Matrix by Crop
        </h3>
        <div className="space-y-3">
          {riskMatrix.map(item => (
            <div key={item.crop} className="flex items-center gap-4">
              <span className="text-sm text-slate-300 w-20">{item.crop}</span>
              <div className="flex-1 h-4 bg-slate-700/50 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.risk}%` }}
                  transition={{ duration: 1 }}
                  className={`h-full rounded-full ${
                    item.risk > 70 ? 'bg-gradient-to-r from-red-500 to-rose-400' :
                    item.risk > 40 ? 'bg-gradient-to-r from-amber-500 to-yellow-400' :
                    'bg-gradient-to-r from-emerald-500 to-green-400'
                  }`}
                />
              </div>
              <span className={`text-sm font-bold w-12 text-right ${
                item.risk > 70 ? 'text-red-400' : item.risk > 40 ? 'text-amber-400' : 'text-emerald-400'
              }`}>
                {item.risk}%
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Severity Timeline */}
      {recentScans.length > 0 && (
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <Activity className="w-4 h-4 text-purple-400" />
            Severity Timeline (Recent Scans)
          </h3>
          <div className="flex items-end gap-2 h-32">
            {recentScans.map((scan, i) => {
              const val = severityMap[scan.disease.severity] || 33;
              return (
                <motion.div
                  key={scan.id}
                  initial={{ height: 0 }}
                  animate={{ height: `${val}%` }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className={`flex-1 rounded-t-lg ${
                    scan.disease.severity === 'severe' ? 'bg-red-500/60' :
                    scan.disease.severity === 'moderate' ? 'bg-amber-500/60' :
                    'bg-emerald-500/60'
                  }`}
                  title={`${scan.disease.name}: ${scan.disease.severity}`}
                />
              );
            })}
          </div>
          <div className="flex gap-4 mt-3">
            <span className="flex items-center gap-1 text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-emerald-500" /> Mild</span>
            <span className="flex items-center gap-1 text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-amber-500" /> Moderate</span>
            <span className="flex items-center gap-1 text-xs text-slate-500"><span className="w-2 h-2 rounded-full bg-red-500" /> Severe</span>
          </div>
        </div>
      )}

      {/* Treatment comparison table */}
      {history.length > 0 && (
        <div className="p-5 rounded-2xl bg-slate-800/50 border border-slate-700/30 overflow-x-auto">
          <h3 className="text-sm font-semibold text-white mb-4">Treatment Comparison</h3>
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-700/50">
                <th className="text-left py-2 text-slate-400 font-medium">Disease</th>
                <th className="text-left py-2 text-slate-400 font-medium">Severity</th>
                <th className="text-left py-2 text-slate-400 font-medium">Chemical</th>
                <th className="text-left py-2 text-slate-400 font-medium">Organic</th>
                <th className="text-left py-2 text-slate-400 font-medium">Cost/ha</th>
              </tr>
            </thead>
            <tbody>
              {history.slice(0, 8).map(h => (
                <tr key={h.id} className="border-b border-slate-700/20">
                  <td className="py-2 text-white">{h.disease.name}</td>
                  <td className="py-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      h.disease.severity === 'severe' ? 'bg-red-500/10 text-red-400' :
                      h.disease.severity === 'moderate' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-emerald-500/10 text-emerald-400'
                    }`}>
                      {h.disease.severity}
                    </span>
                  </td>
                  <td className="py-2 text-slate-400 max-w-[150px] truncate">{h.disease.treatment.chemical[0] || 'N/A'}</td>
                  <td className="py-2 text-slate-400 max-w-[150px] truncate">{h.disease.treatment.organic[0] || 'N/A'}</td>
                  <td className="py-2 text-emerald-400">${h.disease.costEstimate?.low || 10}-${h.disease.costEstimate?.high || 50}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
