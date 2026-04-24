import { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, TrendingUp, AlertTriangle } from 'lucide-react';
import { Language } from '../types';
import { t } from '../data/translations';
import { cropList, getDiseasesByCrop } from '../data/diseases';
import { tCrop } from '../data/diseaseTranslations';

interface Props {
  language: Language;
}

interface RegionData {
  name: string;
  x: number;
  y: number;
  diseases: { name: string; severity: string; cases: number }[];
}

const regions: RegionData[] = [
  { name: 'Punjab', x: 32, y: 25, diseases: [{ name: 'Wheat Stripe Rust', severity: 'high', cases: 1240 }, { name: 'Rice Blast', severity: 'medium', cases: 560 }] },
  { name: 'Maharashtra', x: 28, y: 55, diseases: [{ name: 'Cotton Bacterial Blight', severity: 'high', cases: 890 }, { name: 'Grape Black Rot', severity: 'medium', cases: 430 }] },
  { name: 'Karnataka', x: 30, y: 68, diseases: [{ name: 'Grape Esca', severity: 'medium', cases: 340 }, { name: 'Tomato Late Blight', severity: 'high', cases: 720 }] },
  { name: 'Tamil Nadu', x: 38, y: 78, diseases: [{ name: 'Rice Blast', severity: 'high', cases: 980 }, { name: 'Tomato Leaf Mold', severity: 'medium', cases: 290 }] },
  { name: 'Uttar Pradesh', x: 40, y: 32, diseases: [{ name: 'Wheat Stripe Rust', severity: 'medium', cases: 670 }, { name: 'Potato Late Blight', severity: 'high', cases: 1100 }] },
  { name: 'West Bengal', x: 58, y: 38, diseases: [{ name: 'Rice Blast', severity: 'high', cases: 1560 }, { name: 'Potato Early Blight', severity: 'medium', cases: 440 }] },
  { name: 'Gujarat', x: 18, y: 45, diseases: [{ name: 'Cotton Bacterial Blight', severity: 'medium', cases: 560 }, { name: 'Groundnut Rust', severity: 'low', cases: 180 }] },
  { name: 'Madhya Pradesh', x: 32, y: 45, diseases: [{ name: 'Soybean Rust', severity: 'high', cases: 890 }, { name: 'Wheat Stripe Rust', severity: 'medium', cases: 340 }] },
  { name: 'Iowa (US)', x: 75, y: 30, diseases: [{ name: 'Corn Gray Leaf Spot', severity: 'medium', cases: 450 }, { name: 'Soybean Rust', severity: 'low', cases: 120 }] },
  { name: 'California (US)', x: 12, y: 35, diseases: [{ name: 'Grape Black Rot', severity: 'medium', cases: 380 }, { name: 'Apple Scab', severity: 'low', cases: 95 }] },
  { name: 'Florida (US)', x: 82, y: 45, diseases: [{ name: 'Tomato Yellow Leaf Curl', severity: 'high', cases: 780 }, { name: 'Citrus Canker', severity: 'medium', cases: 290 }] },
  { name: 'Kenya', x: 55, y: 62, diseases: [{ name: 'Corn Northern Leaf Blight', severity: 'high', cases: 1340 }, { name: 'Wheat Rust', severity: 'medium', cases: 560 }] },
];

const severityDot: Record<string, string> = {
  high: 'bg-red-500 shadow-red-500/50',
  medium: 'bg-amber-500 shadow-amber-500/50',
  low: 'bg-green-500 shadow-green-500/50',
};

export default function DiseaseMap({ language }: Props) {
  const [selectedRegion, setSelectedRegion] = useState<RegionData | null>(null);
  const [selectedCrop, setSelectedCrop] = useState<string>('all');

  const filteredRegions = selectedCrop === 'all'
    ? regions
    : regions.filter(r => r.diseases.some(d => {
        const cropDiseases = getDiseasesByCrop(selectedCrop);
        return cropDiseases.some(cd => d.name.includes(cd.crop));
      }));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <MapPin className="w-5 h-5 text-emerald-400" />
          {t('diseaseMap', language)}
        </h2>

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
          className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm focus:outline-none focus:border-emerald-500"
        >
          <option value="all">{t('allCrops', language)}</option>
          {cropList.map(crop => (
            <option key={crop} value={crop}>{tCrop(crop, language)}</option>
          ))}
        </select>
      </div>

      {/* Map visualization */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-700/30 bg-slate-800/30">
        <div className="aspect-[2/1] relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          {/* Grid lines */}
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '10% 10%'
          }} />

          {/* Continent outlines (simplified) */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 50" preserveAspectRatio="none">
            {/* Simplified world shapes */}
            <ellipse cx="50" cy="25" rx="45" ry="22" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="0.3" />
            <line x1="5" y1="25" x2="95" y2="25" stroke="rgba(255,255,255,0.03)" strokeWidth="0.2" />
            <line x1="50" y1="3" x2="50" y2="47" stroke="rgba(255,255,255,0.03)" strokeWidth="0.2" />
          </svg>

          {/* Region dots */}
          {filteredRegions.map((region, i) => (
            <motion.button
              key={i}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedRegion(selectedRegion?.name === region.name ? null : region)}
              className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer group`}
              style={{ left: `${region.x}%`, top: `${region.y}%` }}
            >
              {/* Pulse ring */}
              <span className={`absolute inset-0 w-6 h-6 -ml-1.5 -mt-1.5 rounded-full ${severityDot[region.diseases[0]?.severity || 'low']} opacity-30 animate-ping`} />
              {/* Dot */}
              <span className={`relative block w-3 h-3 rounded-full ${severityDot[region.diseases[0]?.severity || 'low']} shadow-lg`} />
              {/* Label */}
              <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[9px] text-slate-400 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {region.name}
              </span>
            </motion.button>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 p-3 border-t border-slate-700/30 bg-slate-800/50">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500" /> Low Risk
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Medium Risk
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500" /> High Risk
          </div>
        </div>
      </div>

      {/* Selected region detail */}
      {selectedRegion && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/30"
        >
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">{selectedRegion.name}</h3>
          </div>
          <div className="space-y-3">
            {selectedRegion.diseases.map((d, i) => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-700/20">
                <div className="flex items-center gap-3">
                  <TrendingUp className={`w-4 h-4 ${d.severity === 'high' ? 'text-red-400' : d.severity === 'medium' ? 'text-amber-400' : 'text-green-400'}`} />
                  <span className="text-sm text-slate-300">{d.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${
                    d.severity === 'high' ? 'bg-red-500/10 text-red-400 border-red-500/30' :
                    d.severity === 'medium' ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' :
                    'bg-green-500/10 text-green-400 border-green-500/30'
                  }`}>
                    {d.severity}
                  </span>
                  <span className="text-xs text-slate-500">{d.cases} cases</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="p-4 rounded-2xl bg-red-500/5 border border-red-500/20 text-center">
          <p className="text-2xl font-bold text-red-400">{regions.reduce((a, r) => a + r.diseases.filter(d => d.severity === 'high').length, 0)}</p>
          <p className="text-xs text-slate-500 mt-1">High Risk Zones</p>
        </div>
        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 text-center">
          <p className="text-2xl font-bold text-amber-400">{regions.reduce((a, r) => a + r.diseases.filter(d => d.severity === 'medium').length, 0)}</p>
          <p className="text-xs text-slate-500 mt-1">Medium Risk Zones</p>
        </div>
        <div className="p-4 rounded-2xl bg-green-500/5 border border-green-500/20 text-center">
          <p className="text-2xl font-bold text-green-400">{regions.reduce((a, r) => a + r.diseases.filter(d => d.severity === 'low').length, 0)}</p>
          <p className="text-xs text-slate-500 mt-1">Low Risk Zones</p>
        </div>
      </div>
    </div>
  );
}