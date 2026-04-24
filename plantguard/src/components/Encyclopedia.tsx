import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Search, X, ChevronRight, Droplets, Bug, Leaf, CheckCircle, AlertTriangle } from 'lucide-react';
import { Language, Disease } from '../types';
import { t } from '../data/translations';
import { diseaseDatabase, cropList } from '../data/diseases';
import { tCrop, getTranslatedDisease } from '../data/diseaseTranslations';

interface Props {
  language: Language;
}

const categoryIcons: Record<string, React.ElementType> = {
  fungal: Droplets, bacterial: Bug, viral: AlertTriangle, pest: Bug, nutrient: Leaf, healthy: CheckCircle,
};

const categoryColors: Record<string, string> = {
  fungal: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  bacterial: 'text-rose-400 bg-rose-500/10 border-rose-500/20',
  viral: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  pest: 'text-red-400 bg-red-500/10 border-red-500/20',
  nutrient: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20',
  healthy: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
};

const gradientColors: Record<string, string> = {
  fungal: 'from-amber-500 to-orange-500',
  bacterial: 'from-rose-500 to-red-500',
  viral: 'from-purple-500 to-fuchsia-500',
  pest: 'from-red-500 to-pink-500',
  nutrient: 'from-yellow-500 to-amber-500',
  healthy: 'from-emerald-500 to-green-500',
};

export default function Encyclopedia({ language }: Props) {
  const [search, setSearch] = useState('');
  const [cropFilter, setCropFilter] = useState('all');
  const [catFilter, setCatFilter] = useState('all');
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);

  const filtered = diseaseDatabase.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(search.toLowerCase()) ||
      d.scientificName.toLowerCase().includes(search.toLowerCase()) ||
      d.crop.toLowerCase().includes(search.toLowerCase());
    const matchCrop = cropFilter === 'all' || d.crop === cropFilter;
    const matchCat = catFilter === 'all' || d.category === catFilter;
    return matchSearch && matchCrop && matchCat;
  });

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-emerald-400" />
        {t('encyclopedia', language)}
      </h2>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search diseases, crops, scientific names..."
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500/50"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-slate-500 hover:text-white" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={cropFilter}
            onChange={(e) => setCropFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
          >
            <option value="all">{t('allCrops', language)}</option>
            {cropList.map(c => <option key={c} value={c}>{tCrop(c, language)}</option>)}
          </select>
          <select
            value={catFilter}
            onChange={(e) => setCatFilter(e.target.value)}
            className="px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white text-xs"
          >
            <option value="all">All Categories</option>
            {['fungal', 'bacterial', 'viral', 'pest', 'healthy'].map(c => (
              <option key={c} value={c}>{t(c === 'healthy' ? 'healthyCat' : c, language)}</option>
            ))}
          </select>
          <span className="text-xs text-slate-500 self-center ml-auto">{filtered.length} results</span>
        </div>
      </div>

      {/* Disease list */}
      <div className="grid gap-2">
        {filtered.map((disease, i) => {
          const Icon = categoryIcons[disease.category] || Bug;
          const catStyle = categoryColors[disease.category] || '';
          return (
            <motion.button
              key={disease.id}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.02 }}
              onClick={() => setSelectedDisease(disease)}
              className="w-full text-left flex items-center gap-3 p-3 rounded-xl bg-slate-800/30 border border-slate-700/20 hover:border-emerald-500/30 hover:bg-slate-800/50 transition-all group"
            >
              <div className={"w-10 h-10 rounded-xl flex items-center justify-center border " + catStyle}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{(getTranslatedDisease(disease, language) as any)._displayName || disease.name}</p>
                <p className="text-xs text-slate-500">{tCrop(disease.crop, language)} - {disease.scientificName}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className={"px-2 py-0.5 rounded-full text-[10px] font-semibold border " + (
                  disease.severity === 'severe' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                  disease.severity === 'moderate' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                )}>
                  {disease.severity}
                </span>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Disease Detail Modal */}
      <AnimatePresence>
        {selectedDisease && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setSelectedDisease(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[80vh] overflow-y-auto bg-slate-900 rounded-3xl border border-slate-700/50 shadow-2xl"
            >
              <div className={"h-2 bg-gradient-to-r " + (gradientColors[selectedDisease.category] || 'from-emerald-500 to-green-500')} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{(getTranslatedDisease(selectedDisease, language) as any)._displayName || selectedDisease.name}</h3>
                    <p className="text-sm text-slate-500 italic">{selectedDisease.scientificName}</p>
                  </div>
                  <button onClick={() => setSelectedDisease(null)} className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white">
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-800/30">
                    <p className="text-sm text-slate-300 leading-relaxed">{selectedDisease.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-xs text-slate-300">{tCrop(selectedDisease.crop, language)}</span>
                    <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-xs text-slate-300">{t(selectedDisease.category === 'healthy' ? 'healthyCat' : selectedDisease.category, language)}</span>
                    <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-xs text-slate-300">{t(selectedDisease.severity, language)}</span>
                    <span className="px-3 py-1 rounded-lg bg-slate-700/50 text-xs text-slate-300">{t(selectedDisease.spreadRate, language)} spread</span>
                  </div>

                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">{t('symptoms', language)}</h4>
                    <ul className="space-y-1">
                      {selectedDisease.symptoms.map((s, i) => (
                        <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />{s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-3">
                    {selectedDisease.treatment.chemical.length > 0 && (
                      <div className="p-3 rounded-xl bg-blue-500/5 border border-blue-500/20">
                        <h4 className="text-xs font-bold text-blue-300 mb-2">{t('chemical', language)}</h4>
                        {selectedDisease.treatment.chemical.map((item, i) => (
                          <p key={i} className="text-[11px] text-slate-400 mb-1">- {item}</p>
                        ))}
                      </div>
                    )}
                    <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/20">
                      <h4 className="text-xs font-bold text-emerald-300 mb-2">{t('organic', language)}</h4>
                      {selectedDisease.treatment.organic.map((item, i) => (
                        <p key={i} className="text-[11px] text-slate-400 mb-1">- {item}</p>
                      ))}
                    </div>
                    <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20">
                      <h4 className="text-xs font-bold text-amber-300 mb-2">{t('preventive', language)}</h4>
                      {selectedDisease.treatment.preventive.map((item, i) => (
                        <p key={i} className="text-[11px] text-slate-400 mb-1">- {item}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
