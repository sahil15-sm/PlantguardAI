import { motion } from 'framer-motion';
import { CloudRain, Thermometer, Droplets, Wind, AlertTriangle, ShieldCheck, MapPin, Calendar } from 'lucide-react';
import { WeatherData, Language, ForecastDay } from '../types';
import { t } from '../data/translations';

/* ═══════════════════════════════════════════════════════
   Weather Forecast — Open-Meteo + 7-Day + Disease Risk
   ═══════════════════════════════════════════════════════ */

interface Props {
  weather: WeatherData;
  language: Language;
  loading: boolean;
}

const riskColors: Record<string, { bg: string; text: string; glow: string }> = {
  low: { bg: 'from-emerald-500/20 to-green-500/20', text: 'text-emerald-400', glow: 'shadow-emerald-500/20' },
  medium: { bg: 'from-amber-500/20 to-yellow-500/20', text: 'text-amber-400', glow: 'shadow-amber-500/20' },
  high: { bg: 'from-red-500/20 to-rose-500/20', text: 'text-red-400', glow: 'shadow-red-500/20' },
};

function ForecastCard({ day, language }: { day: ForecastDay; language: Language }) {
  const riskLevel = day.diseaseRisk > 70 ? 'high' : day.diseaseRisk > 40 ? 'medium' : 'low';
  const colors = riskColors[riskLevel];
  const dayName = new Date(day.date + 'T00:00:00').toLocaleDateString(language === 'en' ? 'en-US' : language, { weekday: 'short' });

  return (
    <div className={`p-3 rounded-xl bg-gradient-to-b ${colors.bg} border border-white/5 text-center`}>
      <p className="text-xs text-slate-400 mb-1">{dayName}</p>
      <p className="text-2xl mb-1">{day.condition}</p>
      <p className="text-sm font-bold text-white">{day.tempMax}°</p>
      <p className="text-xs text-slate-500">{day.tempMin}°</p>
      <div className="mt-2 h-1 bg-black/20 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${
            riskLevel === 'high' ? 'bg-red-400' : riskLevel === 'medium' ? 'bg-amber-400' : 'bg-emerald-400'
          }`}
          style={{ width: `${day.diseaseRisk}%` }}
        />
      </div>
      <p className={`text-[10px] mt-1 ${colors.text}`}>{day.diseaseRisk}%</p>
    </div>
  );
}

export default function WeatherForecast({ weather, language, loading }: Props) {
  const riskLevel = weather.diseaseRisk > 70 ? 'high' : weather.diseaseRisk > 40 ? 'medium' : 'low';
  const colors = riskColors[riskLevel];

  if (loading) {
    return (
      <div className="space-y-6">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CloudRain className="w-5 h-5 text-emerald-400" />
          {t('weather', language)}
        </h2>
        <div className="animate-pulse space-y-4">
          <div className="h-40 rounded-3xl bg-slate-800/30" />
          <div className="grid grid-cols-4 gap-3">
            {[1,2,3,4].map(i => <div key={i} className="h-20 rounded-2xl bg-slate-800/30" />)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <CloudRain className="w-5 h-5 text-emerald-400" />
          {t('weather', language)}
        </h2>
        {weather.location && (
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="w-3 h-3" />{weather.location}
          </span>
        )}
      </div>

      {/* Main risk card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`relative rounded-3xl overflow-hidden bg-gradient-to-br ${colors.bg} border border-white/10 p-6 shadow-2xl ${colors.glow}`}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-slate-400 mb-1">{t('diseaseRisk', language)}</p>
            <div className="flex items-center gap-3">
              <span className={`text-5xl font-bold ${colors.text}`}>{weather.diseaseRisk}%</span>
              {riskLevel === 'high' ? (
                <AlertTriangle className="w-8 h-8 text-red-400" />
              ) : (
                <ShieldCheck className="w-8 h-8 text-emerald-400" />
              )}
            </div>
          </div>
          <div className="text-right">
            <p className="text-6xl font-bold text-white/10">{weather.condition}</p>
          </div>
        </div>
        <div className="h-3 bg-black/20 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${weather.diseaseRisk}%` }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r ${
              riskLevel === 'high' ? 'from-red-500 to-rose-400' :
              riskLevel === 'medium' ? 'from-amber-500 to-yellow-400' :
              'from-emerald-500 to-green-400'
            }`}
          />
        </div>
      </motion.div>

      {/* Weather details grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Thermometer, label: t('temperature', language), value: `${weather.temperature}°C`, color: 'text-red-400' },
          { icon: Droplets, label: t('humidity', language), value: `${weather.humidity}%`, color: 'text-blue-400' },
          { icon: CloudRain, label: t('rainfall', language), value: `${weather.rainfall}mm`, color: 'text-cyan-400' },
          { icon: Wind, label: t('windSpeed', language), value: `${weather.windSpeed} km/h`, color: 'text-teal-400' },
        ].map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1 }}
            className="p-4 rounded-2xl bg-slate-800/50 border border-slate-700/30"
          >
            <item.icon className={`w-5 h-5 ${item.color} mb-2`} />
            <p className="text-xs text-slate-500 mb-1">{item.label}</p>
            <p className="text-lg font-bold text-white">{item.value}</p>
          </motion.div>
        ))}
      </div>

      {/* 7-Day Forecast */}
      {weather.forecast && weather.forecast.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-white mb-3 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-400" />
            {t('forecast', language)}
          </h3>
          <div className="grid grid-cols-7 gap-2">
            {weather.forecast.map((day, i) => (
              <ForecastCard key={i} day={day} language={language} />
            ))}
          </div>
        </div>
      )}

      {/* Risk factors */}
      {weather.riskFactors.length > 0 && (
        <div className="p-5 rounded-2xl bg-slate-800/30 border border-slate-700/30">
          <h3 className="text-sm font-semibold text-amber-300 mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" />
            {t('riskFactors', language)}
          </h3>
          <div className="flex flex-wrap gap-2">
            {weather.riskFactors.map((factor, i) => (
              <span key={i} className="px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs">
                {factor}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
