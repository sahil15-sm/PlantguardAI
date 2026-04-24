import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Settings as SettingsIcon, Moon, Sun, Monitor, Palette, Globe, Bell, BellOff, Eye, Type, X, ChevronRight } from 'lucide-react';
import { Settings, ThemeMode, AccentColor, Language } from '../types';
import { t, languageList } from '../data/translations';

/* ═══════════════════════════════════════════════════════
   Settings Panel — Theme, Language, Accessibility
   ═══════════════════════════════════════════════════════ */

interface Props {
  settings: Settings;
  setSettings: (s: Settings) => void;
  language: Language;
  onClose: () => void;
}

const accentColors: { id: AccentColor; color: string; label: string }[] = [
  { id: 'emerald', color: '#16a34a', label: 'Emerald' },
  { id: 'blue', color: '#2563eb', label: 'Blue' },
  { id: 'violet', color: '#7c3aed', label: 'Violet' },
  { id: 'amber', color: '#d97706', label: 'Amber' },
  { id: 'rose', color: '#e11d48', label: 'Rose' },
];

export default function SettingsPanel({ settings, setSettings, language, onClose }: Props) {
  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings({ ...settings, [key]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg max-h-[85vh] overflow-y-auto bg-slate-900 border border-slate-700/50 sm:rounded-3xl rounded-t-3xl shadow-2xl"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-slate-700/30 bg-slate-900/95 backdrop-blur-xl">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <SettingsIcon className="w-5 h-5 text-emerald-400" />
            {t('settings', language)}
          </h2>
          <button onClick={onClose} className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 hover:text-white">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Theme */}
          <div>
            <label className="text-sm font-semibold text-slate-300 mb-3 block">{t('theme', language)}</label>
            <div className="grid grid-cols-3 gap-2">
              {([
                { id: 'dark' as ThemeMode, icon: Moon, label: t('dark', language) },
                { id: 'light' as ThemeMode, icon: Sun, label: t('light', language) },
                { id: 'auto' as ThemeMode, icon: Monitor, label: t('auto', language) },
              ]).map(opt => (
                <button
                  key={opt.id}
                  onClick={() => updateSetting('theme', opt.id)}
                  className={`flex items-center gap-2 p-3 rounded-xl text-sm font-medium transition-all ${
                    settings.theme === opt.id
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-800/50 text-slate-400 border border-slate-700/30 hover:border-slate-600'
                  }`}
                >
                  <opt.icon className="w-4 h-4" />
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accent Color */}
          <div>
            <label className="text-sm font-semibold text-slate-300 mb-3 block">
              <Palette className="w-4 h-4 inline mr-1" />Accent Color
            </label>
            <div className="flex gap-3">
              {accentColors.map(ac => (
                <button
                  key={ac.id}
                  onClick={() => updateSetting('accentColor', ac.id)}
                  className={`w-10 h-10 rounded-full transition-all ${
                    settings.accentColor === ac.id ? 'ring-2 ring-white ring-offset-2 ring-offset-slate-900 scale-110' : 'hover:scale-105'
                  }`}
                  style={{ backgroundColor: ac.color }}
                  title={ac.label}
                />
              ))}
            </div>
          </div>

          {/* Language */}
          <div>
            <label className="text-sm font-semibold text-slate-300 mb-3 block">
              <Globe className="w-4 h-4 inline mr-1" />{t('language', language)}
            </label>
            <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
              {languageList.map(l => (
                <button
                  key={l.code}
                  onClick={() => updateSetting('language', l.code)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    settings.language === l.code
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-slate-800/50 text-slate-400 border border-slate-700/30 hover:border-slate-600'
                  }`}
                >
                  <span>{l.flag}</span>
                  <span className="truncate">{l.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between">
            <label className="text-sm font-semibold text-slate-300 flex items-center gap-2">
              {settings.notifications ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
              {t('notifications', language)}
            </label>
            <button
              onClick={() => updateSetting('notifications', !settings.notifications)}
              className={`w-12 h-6 rounded-full transition-all ${settings.notifications ? 'bg-emerald-500' : 'bg-slate-700'}`}
            >
              <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.notifications ? 'translate-x-6.5' : 'translate-x-0.5'}`} />
            </button>
          </div>

          {/* Accessibility */}
          <div>
            <label className="text-sm font-semibold text-slate-300 mb-3 block">
              <Eye className="w-4 h-4 inline mr-1" />{t('accessibility', language)}
            </label>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">High Contrast</span>
                <button
                  onClick={() => updateSetting('highContrast', !settings.highContrast)}
                  className={`w-12 h-6 rounded-full transition-all ${settings.highContrast ? 'bg-emerald-500' : 'bg-slate-700'}`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.highContrast ? 'translate-x-6.5' : 'translate-x-0.5'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400">Reduced Motion</span>
                <button
                  onClick={() => updateSetting('reducedMotion', !settings.reducedMotion)}
                  className={`w-12 h-6 rounded-full transition-all ${settings.reducedMotion ? 'bg-emerald-500' : 'bg-slate-700'}`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${settings.reducedMotion ? 'translate-x-6.5' : 'translate-x-0.5'}`} />
                </button>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-400 flex items-center gap-1"><Type className="w-3.5 h-3.5" /> Text Size</span>
                <div className="flex gap-1">
                  {(['small', 'medium', 'large'] as const).map(size => (
                    <button
                      key={size}
                      onClick={() => updateSetting('textSize', size)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                        settings.textSize === size
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-slate-800 text-slate-400 hover:text-slate-300'
                      }`}
                    >
                      {size.charAt(0).toUpperCase() + size.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Units & Currency */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs text-slate-500 mb-2 block">Units</label>
              <select
                value={settings.units}
                onChange={(e) => updateSetting('units', e.target.value as 'metric' | 'imperial')}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm"
              >
                <option value="metric">Metric (°C, km/h)</option>
                <option value="imperial">Imperial (°F, mph)</option>
              </select>
            </div>
            <div>
              <label className="text-xs text-slate-500 mb-2 block">Currency</label>
              <select
                value={settings.currency}
                onChange={(e) => updateSetting('currency', e.target.value as any)}
                className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-sm"
              >
                <option value="USD">$ USD</option>
                <option value="INR">₹ INR</option>
                <option value="EUR">€ EUR</option>
                <option value="BRL">R$ BRL</option>
                <option value="JPY">¥ JPY</option>
              </select>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
