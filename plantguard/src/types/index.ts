export type Language = 'en' | 'hi' | 'es' | 'fr' | 'pt' | 'de' | 'ja' | 'ko' | 'zh' | 'ar' | 'bn' | 'ur';
export type ThemeMode = 'dark' | 'light' | 'auto';
export type AccentColor = 'emerald' | 'blue' | 'violet' | 'amber' | 'rose';

export interface Disease {
  id: string;
  name: string;
  scientificName: string;
  crop: string;
  category: 'fungal' | 'bacterial' | 'viral' | 'pest' | 'nutrient' | 'healthy';
  severity: 'mild' | 'moderate' | 'severe';
  symptoms: string[];
  description: string;
  treatment: {
    chemical: string[];
    organic: string[];
    preventive: string[];
  };
  spreadRate: 'low' | 'medium' | 'high';
  affectedParts: string[];
  season: string[];
  confidence: number;
  similarDiseases?: string[];
  costEstimate?: { low: number; high: number; currency: string };
}

export interface AnalysisResult {
  id: string;
  disease: Disease;
  confidence: number;
  imageUrl: string;
  timestamp: Date;
  weatherRisk: number;
  healthScore: number;
  grade: string;
  notes: string;
  batchIndex?: number;
  batchId?: string;
}

export interface WeatherData {
  temperature: number;
  humidity: number;
  rainfall: number;
  windSpeed: number;
  condition: string;
  diseaseRisk: number;
  riskFactors: string[];
  forecast?: ForecastDay[];
  location?: string;
}

export interface ForecastDay {
  date: string;
  tempMax: number;
  tempMin: number;
  humidity: number;
  rainfall: number;
  diseaseRisk: number;
  condition: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'expert';
  message: string;
  timestamp: Date;
  quickReplies?: string[];
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
  xpReward: number;
  condition: (state: GamificationState) => boolean;
}

export interface GamificationState {
  totalScans: number;
  diseasesFound: number;
  uniqueCrops: number;
  streak: number;
  level: number;
  xp: number;
  unlockedBadges: string[];
  farmerTitle: string;
}

export interface FarmerProfile {
  name: string;
  avatar: string;
  farmSize: number;
  location: string;
  primaryCrops: string[];
  joinDate: Date;
  gamification: GamificationState;
}

export interface Settings {
  theme: ThemeMode;
  accentColor: AccentColor;
  language: Language;
  units: 'metric' | 'imperial';
  currency: 'USD' | 'INR' | 'EUR' | 'BRL' | 'JPY';
  notifications: boolean;
  reducedMotion: boolean;
  highContrast: boolean;
  textSize: 'small' | 'medium' | 'large';
}

export interface CropCalendarEntry {
  crop: string;
  plantingStart: string;
  plantingEnd: string;
  harvestStart: string;
  harvestEnd: string;
  riskPeriods: { disease: string; start: string; end: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  avatar: string;
  farmSize: number;
  location: string;
  primaryCrops: string[];
  joinDate: string;
  gamification: GamificationState;
  settings: Settings;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}
