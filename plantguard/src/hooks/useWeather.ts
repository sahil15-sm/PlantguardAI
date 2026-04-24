import { useEffect, useRef, useState } from 'react';
import { Language, WeatherData, ForecastDay } from '../types';

/* ═══════════════════════════════════════════════════════
   Weather Hook — Open-Meteo Free API + Geolocation
   Fixed: No infinite re-render loop
   ═══════════════════════════════════════════════════════ */

interface WeatherState {
  weather: WeatherData;
  loading: boolean;
  error: string | null;
}

const defaultWeather: WeatherData = {
  temperature: 28, humidity: 78, rainfall: 12.5, windSpeed: 8,
  condition: '🌧️', diseaseRisk: 68,
  riskFactors: ['High humidity favors fungal growth', 'Recent rainfall increases spore dispersal'],
  forecast: [],
  location: 'Detecting...',
};

const computeDiseaseRisk = (temp: number, humidity: number, rain: number): number => {
  let risk = 0;
  if (temp >= 15 && temp <= 30) risk += 30;
  else if (temp > 30 && temp <= 35) risk += 15;
  else risk += 5;
  if (humidity >= 80) risk += 35;
  else if (humidity >= 60) risk += 20;
  else risk += 5;
  if (rain >= 10) risk += 25;
  else if (rain >= 5) risk += 15;
  else risk += 5;
  return Math.min(95, Math.max(5, risk));
};

const getRiskFactors = (temp: number, humidity: number, rain: number): string[] => {
  const factors: string[] = [];
  if (humidity > 75) factors.push('High humidity favors fungal growth');
  if (rain > 8) factors.push('Recent rainfall increases spore dispersal');
  if (temp >= 18 && temp <= 28) factors.push('Temperature optimal for late blight development');
  if (temp > 30) factors.push('Heat stress may weaken plant defenses');
  if (humidity < 40) factors.push('Low humidity - watch for spider mites');
  if (rain === 0 && humidity < 50) factors.push('Dry conditions - drought stress risk');
  return factors;
};

const getConditionEmoji = (code: number): string => {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 57) return '🌦️';
  if (code <= 67) return '🌧️';
  if (code <= 77) return '🌨️';
  if (code <= 82) return '🌧️';
  if (code <= 86) return '❄️';
  if (code <= 99) return '⛈️';
  return '🌤️';
};

export function useWeather(_language: Language): WeatherState {
  const [weather, setWeather] = useState<WeatherData>(defaultWeather);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const hasFetched = useRef(false);

  useEffect(() => {
    if (hasFetched.current) return;
    hasFetched.current = true;

    const fetchWeather = async (lat: number, lon: number) => {
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m,weather_code&daily=temperature_2m_max,temperature_2m_min,relative_humidity_2m_mean,precipitation_sum,weather_code&timezone=auto&forecast_days=7`;
        const res = await fetch(url);
        if (!res.ok) throw new Error('Weather API error');
        const data = await res.json();

        const current = data.current;
        const daily = data.daily;
        if (!current || !daily) throw new Error('Invalid weather data');

        const temp = current.temperature_2m ?? 28;
        const humidity = current.relative_humidity_2m ?? 78;
        const rain = current.precipitation ?? 0;
        const wind = current.wind_speed_10m ?? 8;
        const code = current.weather_code ?? 0;
        const diseaseRisk = computeDiseaseRisk(temp, humidity, rain);
        const riskFactors = getRiskFactors(temp, humidity, rain);

        const forecast: ForecastDay[] = [];
        if (daily.time && Array.isArray(daily.time)) {
          for (let i = 0; i < daily.time.length; i++) {
            const fTemp = daily.temperature_2m_max?.[i] ?? 25;
            const fHum = daily.relative_humidity_2m_mean?.[i] ?? 60;
            const fRain = daily.precipitation_sum?.[i] ?? 0;
            forecast.push({
              date: daily.time[i],
              tempMax: fTemp,
              tempMin: daily.temperature_2m_min?.[i] ?? 20,
              humidity: fHum,
              rainfall: fRain,
              diseaseRisk: computeDiseaseRisk(fTemp, fHum, fRain),
              condition: getConditionEmoji(daily.weather_code?.[i] ?? 0),
            });
          }
        }

        setWeather({
          temperature: temp, humidity, rainfall: rain, windSpeed: wind,
          condition: getConditionEmoji(code), diseaseRisk, riskFactors, forecast,
          location: `${lat.toFixed(1)}, ${lon.toFixed(1)}`,
        });
        setLoading(false);
      } catch {
        setError('Failed to fetch weather data');
        setLoading(false);
      }
    };

    try {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
          () => fetchWeather(28.6139, 77.2090),
          { timeout: 5000 }
        );
      } else {
        fetchWeather(28.6139, 77.2090);
      }
    } catch {
      fetchWeather(28.6139, 77.2090);
    }
  }, []);

  return { weather, loading, error };
}
