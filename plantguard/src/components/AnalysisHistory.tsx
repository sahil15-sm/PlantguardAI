import { motion } from 'framer-motion';
import { Clock, Trash2, Leaf, Bug } from 'lucide-react';
import { AnalysisResult, Language } from '../types';
import { t } from '../data/translations';
import { tCrop, getTranslatedDisease } from '../data/diseaseTranslations';

interface Props {
  history: AnalysisResult[];
  language: Language;
  onSelect: (result: AnalysisResult) => void;
  onClear: () => void;
}

const severityBadge: Record<string, string> = {
  mild: 'bg-green-500/10 text-green-400 border-green-500/30',
  moderate: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  severe: 'bg-red-500/10 text-red-400 border-red-500/30',
};

export default function AnalysisHistory({ history, language, onSelect, onClear }: Props) {
  if (history.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 rounded-2xl bg-slate-800/50 border border-slate-700/50 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-10 h-10 text-slate-600" />
        </div>
        <p className="text-slate-500">{t('noHistory', language)}</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Clock className="w-5 h-5 text-emerald-400" />
          {t('history', language)}
          <span className="text-sm font-normal text-slate-500">({history.length})</span>
        </h2>
        <button
          onClick={onClear}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-500/20 transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
          {t('clearHistory', language)}
        </button>
      </div>

      <div className="grid gap-3">
        {history.map((result, i) => (
          <motion.button
            key={result.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onSelect(result)}
            className="w-full text-left flex items-center gap-4 p-4 rounded-2xl bg-slate-800/50 border border-slate-700/30 hover:border-emerald-500/30 hover:bg-slate-800/80 transition-all group"
          >
            {/* Thumbnail */}
            <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-700 shrink-0">
              <img
                src={result.imageUrl}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-sm font-semibold text-white truncate">{(getTranslatedDisease(result.disease, language) as any)._displayName || result.disease.name}</h3>
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${severityBadge[result.disease.severity]}`}>
                  {t(result.disease.severity, language)}
                </span>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  {result.disease.category === 'healthy' ? <Leaf className="w-3 h-3" /> : <Bug className="w-3 h-3" />}
                  {tCrop(result.disease.crop, language)}
                </span>
                <span>•</span>
                <span>{result.confidence.toFixed(1)}%</span>
                <span>•</span>
                <span>{new Date(result.timestamp).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="text-emerald-400/0 group-hover:text-emerald-400/80 transition-all text-xs">
              View →
            </div>
          </motion.button>
        ))}
      </div>
    </div>
  );
}