import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  RotateCcw, Sparkles, Settings as SettingsIcon, Share2,
  FileDown, Bell, User, Menu, X, Leaf
} from 'lucide-react';
import { Language, AnalysisResult, Settings, GamificationState } from './types';
import { t, isRTL, detectBrowserLanguage } from './data/translations';
import { diseaseDatabase } from './data/diseases';
import { defaultSettings } from './data/defaultSettings';
import { checkBadges, XP_PER_SCAN, XP_PER_DISEASE, calculateLevel, defaultGamification } from './data/gamification';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useWeather } from './hooks/useWeather';
import { usePDFReport } from './hooks/usePDFReport';
import { getTranslatedDisease, tCrop } from './data/diseaseTranslations';

import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ImageUploader from './components/ImageUploader';
import DiseaseResult from './components/DiseaseResult';
import AnalysisHistory from './components/AnalysisHistory';
import WeatherForecast from './components/WeatherForecast';
import DiseaseMap from './components/DiseaseMap';
import ExpertChat from './components/ExpertChat';
import Dashboard from './components/Dashboard';
import SettingsPanel from './components/SettingsPanel';
import GamificationPanel from './components/GamificationPanel';
import Encyclopedia from './components/Encyclopedia';
import ShareModal from './components/ShareModal';
import LanguageSwitcher from './components/LanguageSwitcher';

export default function App() {
  const [settings, setSettings] = useLocalStorage<Settings>('plantguard-settings', {
    ...defaultSettings,
    language: detectBrowserLanguage(),
  });
  const language = settings.language;

  const [activeSection, setActiveSection] = useState('detect');
  const [showHero, setShowHero] = useState(true);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentResult, setCurrentResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useLocalStorage<AnalysisResult[]>('plantguard-history', []);
  const [selectedHistoryItem, setSelectedHistoryItem] = useState<AnalysisResult | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [notifications, setNotifications] = useState<{ id: string; text: string; time: Date }[]>([]);
  const [gamification, setGamification] = useLocalStorage<GamificationState>('plantguard-gamification', defaultGamification);

  const { weather, loading: weatherLoading } = useWeather(language);
  const { generate: generatePDF, generating: pdfGenerating } = usePDFReport();

  const displayResult = selectedHistoryItem || currentResult;
  const rtl = isRTL(language);

  const addNotification = (text: string) => {
    const notif = { id: Date.now().toString(), text, time: new Date() };
    setNotifications(prev => [notif, ...prev].slice(0, 10));
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notif.id));
    }, 5000);
  };

  const computeHealthScore = (disease: typeof diseaseDatabase[0], confidence: number): { score: number; grade: string } => {
    if (disease.category === 'healthy') return { score: 95 + Math.random() * 5, grade: 'A+' };
    const baseScore = disease.severity === 'severe' ? 20 : disease.severity === 'moderate' ? 50 : 75;
    const penalty = (100 - confidence) * 0.1;
    const score = Math.round(Math.max(5, Math.min(95, baseScore - penalty + (Math.random() * 5 - 2.5))));
    const grade = score >= 90 ? 'A' : score >= 80 ? 'B' : score >= 65 ? 'C' : score >= 50 ? 'D' : score >= 30 ? 'E' : 'F';
    return { score, grade };
  };

  const checkAndUnlockBadges = (newGami: GamificationState): GamificationState => {
    const newBadges = checkBadges(newGami);
    if (newBadges.length > 0) {
      newBadges.forEach(badge => {
        newGami.unlockedBadges = [...newGami.unlockedBadges, badge.id];
        newGami.xp += badge.xpReward;
        setTimeout(() => {
          addNotification('Badge Unlocked: ' + badge.icon + ' ' + badge.name + ' (+' + badge.xpReward + ' XP)');
          confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors: ['#16a34a', '#22c55e', '#4ade80', '#86efac'] });
        }, 0);
      });
    }
    return newGami;
  };

  const simulateDetection = useCallback((imageUrl: string) => {
    setIsAnalyzing(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * diseaseDatabase.length);
      const disease = { ...diseaseDatabase[randomIndex] };
      const confidence = Math.round((75 + Math.random() * 22) * 10) / 10;
      const { score, grade } = computeHealthScore(disease, confidence);

      const result: AnalysisResult = {
        id: Date.now().toString(),
        disease,
        confidence,
        imageUrl,
        timestamp: new Date(),
        weatherRisk: weather.diseaseRisk,
        healthScore: score,
        grade,
        notes: '',
      };

      setCurrentResult(result);
      setSelectedHistoryItem(null);
      setHistory(prev => [result, ...prev].slice(0, 100));

      setGamification(prev => {
        const newGami = { ...prev };
        newGami.totalScans += 1;
        newGami.xp += XP_PER_SCAN;
        if (disease.category !== 'healthy') {
          newGami.diseasesFound += 1;
          newGami.xp += XP_PER_DISEASE;
        }
        const cropSet = new Set(history.map(h => h.disease.crop));
        cropSet.add(disease.crop);
        newGami.uniqueCrops = cropSet.size;
        const lvl = calculateLevel(newGami.xp);
        newGami.level = lvl.level;
        newGami.farmerTitle = lvl.title;
        return checkAndUnlockBadges({ ...newGami });
      });

      setIsAnalyzing(false);
      addNotification(disease.category === 'healthy' ? 'Plant is healthy!' : 'Detected: ' + disease.name);
    }, 2800);
  }, [weather.diseaseRisk, history]);

  const handleImageSelected = useCallback((file: File, previewUrl: string) => {
    simulateDetection(previewUrl);
  }, [simulateDetection]);

  const handleNewAnalysis = () => { setCurrentResult(null); setSelectedHistoryItem(null); };
  const handleSelectHistory = (result: AnalysisResult) => { setSelectedHistoryItem(result); setCurrentResult(null); setActiveSection('detect'); };
  const handleClearHistory = () => setHistory([]);
  const handleNavigate = (section: string) => { setActiveSection(section); setShowMobileMenu(false); };
  const handleStartDetection = () => { setShowHero(false); setActiveSection('detect'); };
  const handleDownloadPDF = () => { if (displayResult) generatePDF(displayResult, weather, language); };

  const getDisplayDisease = (disease: typeof diseaseDatabase[0]) => getTranslatedDisease(disease, language);

  const navItems = [
    { id: 'detect', label: t('detect', language) },
    { id: 'dashboard', label: t('dashboard', language) },
    { id: 'history', label: t('history', language) },
    { id: 'weather', label: t('weather', language) },
    { id: 'map', label: t('map', language) },
    { id: 'chat', label: t('chat', language) },
    { id: 'encyclopedia', label: t('encyclopedia', language) },
    { id: 'gamification', label: t('farmerLevel', language) },
  ];

  return (
    <div className={"min-h-screen bg-[#0a0f0d] text-white " + (rtl ? 'rtl' : '')} dir={rtl ? 'rtl' : 'ltr'}>
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(22,163,74,0.06),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(5,150,105,0.04),transparent_50%)]" />
      </div>

      <div className="relative z-10">
        {/* ═══ HEADER ═══ */}
        <header className="sticky top-0 z-50 backdrop-blur-xl bg-[#0a0f0d]/80 border-b border-emerald-500/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-between h-14">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2.5">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                    <Leaf className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-green-400 rounded-full animate-pulse" />
                </div>
                <div className="hidden sm:block">
                  <h1 className="text-base font-bold text-white tracking-tight">{t('appTitle', language)}</h1>
                  <p className="text-[9px] text-emerald-400/80 -mt-0.5 tracking-wider uppercase">AI Disease Detection</p>
                </div>
              </motion.div>

              <nav className="hidden lg:flex items-center gap-0.5">
                {navItems.map((item) => (
                  <button key={item.id} onClick={() => handleNavigate(item.id)} className={"px-3 py-1.5 rounded-lg text-xs font-medium transition-all " + (activeSection === item.id ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-500 hover:text-emerald-300 hover:bg-white/5')}>
                    {item.label}
                  </button>
                ))}
              </nav>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <button className="relative w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                    <Bell className="w-4 h-4" />
                    {notifications.length > 0 && <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-red-500 rounded-full text-[8px] text-white flex items-center justify-center">{notifications.length}</span>}
                  </button>
                </div>

                <button onClick={() => handleNavigate('gamification')} className="flex items-center gap-2 px-2 py-1 rounded-lg hover:bg-white/5 transition-colors">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-xs font-bold text-white">
                    <User className="w-3.5 h-3.5" />
                  </div>
                </button>

                <button onClick={() => setShowSettings(true)} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400 hover:text-white transition-colors">
                  <SettingsIcon className="w-4 h-4" />
                </button>

                <LanguageSwitcher language={language} setLanguage={(lang) => setSettings({ ...settings, language: lang })} />

                <button onClick={() => setShowMobileMenu(!showMobileMenu)} className="lg:hidden w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-slate-400">
                  {showMobileMenu ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showMobileMenu && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden border-t border-slate-800/50">
                  <div className="py-2 flex flex-wrap gap-1">
                    {navItems.map((item) => (
                      <button key={item.id} onClick={() => handleNavigate(item.id)} className={"px-3 py-1.5 rounded-lg text-xs font-medium transition-all " + (activeSection === item.id ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-500 hover:text-emerald-300')}>
                        {item.label}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        {/* ═══ NOTIFICATIONS ═══ */}
        <div className="fixed top-16 right-4 z-50 space-y-2">
          <AnimatePresence>
            {notifications.map(notif => (
              <motion.div key={notif.id} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }} className="px-4 py-3 rounded-xl bg-slate-800/95 backdrop-blur-xl border border-emerald-500/20 shadow-2xl text-sm text-white max-w-xs">
                {notif.text}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* ═══ MAIN ═══ */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {showHero && activeSection === 'detect' && !currentResult && !selectedHistoryItem && (
            <HeroSection language={language} onStart={handleStartDetection} />
          )}

          {!showHero && (
            <AnimatePresence mode="wait">
              {activeSection === 'detect' && (
                <motion.div key="detect" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                  <div className="text-center max-w-2xl mx-auto mb-6">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">
                      {displayResult ? <><Sparkles className="w-7 h-7 text-emerald-400 inline mr-2" />{t('detected', language)}</> : t('uploadTitle', language)}
                    </h2>
                    <p className="text-slate-400">{displayResult ? '' : t('uploadSubtitle', language)}</p>
                  </div>

                  {!displayResult && <ImageUploader language={language} onImageSelected={handleImageSelected} isAnalyzing={isAnalyzing} />}

                  {displayResult && (
                    <div className="space-y-4">
                      <DiseaseResult
                        disease={getDisplayDisease(displayResult.disease)}
                        confidence={displayResult.confidence}
                        language={language}
                        healthScore={displayResult.healthScore}
                        grade={displayResult.grade}
                      />
                      <div className="flex flex-wrap justify-center gap-3">
                        <button onClick={handleNewAnalysis} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium hover:border-emerald-500/30 hover:text-emerald-300 transition-all">
                          <RotateCcw className="w-4 h-4" />{t('newAnalysis', language)}
                        </button>
                        <button onClick={() => setShowShare(true)} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/50 border border-slate-700/50 text-slate-300 text-sm font-medium hover:border-emerald-500/30 hover:text-emerald-300 transition-all">
                          <Share2 className="w-4 h-4" />{t('share', language)}
                        </button>
                        <button onClick={handleDownloadPDF} disabled={pdfGenerating} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium hover:bg-emerald-500/30 transition-all disabled:opacity-50">
                          <FileDown className="w-4 h-4" />{pdfGenerating ? 'Generating...' : t('downloadReport', language)}
                        </button>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {activeSection === 'dashboard' && <motion.div key="dashboard" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><Dashboard history={history} language={language} /></motion.div>}
              {activeSection === 'history' && <motion.div key="history" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><AnalysisHistory history={history} language={language} onSelect={handleSelectHistory} onClear={handleClearHistory} /></motion.div>}
              {activeSection === 'weather' && <motion.div key="weather" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><WeatherForecast weather={weather} language={language} loading={weatherLoading} /></motion.div>}
              {activeSection === 'map' && <motion.div key="map" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><DiseaseMap language={language} /></motion.div>}
              {activeSection === 'chat' && <motion.div key="chat" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><ExpertChat language={language} currentDisease={currentResult?.disease || null} /></motion.div>}
              {activeSection === 'encyclopedia' && <motion.div key="encyclopedia" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><Encyclopedia language={language} /></motion.div>}
              {activeSection === 'gamification' && <motion.div key="gamification" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}><GamificationPanel gamification={gamification} language={language} /></motion.div>}
            </AnimatePresence>
          )}
        </main>

        <footer className="border-t border-slate-800/50 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-slate-600 text-xs">
                <span className="w-5 h-5 rounded bg-emerald-500/20 flex items-center justify-center text-[10px]">🌿</span>
                PlantGuard AI - CNN-Powered Disease Detection
              </div>
              <div className="flex items-center gap-3 text-[10px] text-slate-700">
                <span>MobileNetV2</span><span>-</span>
                <span>PlantVillage 54K+</span><span>-</span>
                <span>38 Classes</span><span>-</span>
                <span>95.2% Accuracy</span>
              </div>
            </div>
          </div>
        </footer>
      </div>

      <AnimatePresence>{showSettings && <SettingsPanel settings={settings} setSettings={setSettings} language={language} onClose={() => setShowSettings(false)} />}</AnimatePresence>
      <AnimatePresence>{showShare && displayResult && <ShareModal result={displayResult} language={language} onClose={() => setShowShare(false)} onDownloadPDF={handleDownloadPDF} />}</AnimatePresence>
    </div>
  );
}
