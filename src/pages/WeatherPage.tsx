import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  CloudSun, 
  CloudRain, 
  CloudLightning, 
  Thermometer, 
  Wind, 
  Sun, 
  Waves, 
  Zap, 
  Sparkles,
  RefreshCw,
  Compass,
  Gauge,
  AlertTriangle
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';
import RadarMap from '../components/dashboard/RadarMap';
import { GoogleGenAI } from "@google/genai";
import { cn } from '../lib/utils';

// Types and Data
const HOURLY_FORECAST = [
  { time: '00:00', temp: 18, precip: 5 },
  { time: '03:00', temp: 17, precip: 12 },
  { time: '06:00', temp: 16, precip: 45 },
  { time: '09:00', temp: 19, precip: 80 },
  { time: '12:00', temp: 24, precip: 30 },
  { time: '15:00', temp: 26, precip: 15 },
  { time: '18:00', temp: 23, precip: 5 },
  { time: '21:00', temp: 20, precip: 0 },
];

const WEEKLY_FORECAST = [
  { day: 'MON', high: 24, low: 16, status: 'Rain' },
  { day: 'TUE', high: 26, low: 18, status: 'Cloudy' },
  { day: 'WED', high: 28, low: 19, status: 'Sunny' },
  { day: 'THU', high: 25, low: 17, status: 'Storm' },
  { day: 'FRI', high: 22, low: 15, status: 'Rain' },
  { day: 'SAT', high: 24, low: 16, status: 'Partly Cloudy' },
  { day: 'SUN', high: 27, low: 18, status: 'Sunny' },
];

const WeatherPage = () => {
  const [aiSummary, setAiSummary] = useState<string>("");
  const [isLoadingAi, setIsLoadingAi] = useState(true);
  const [activeLayer, setActiveLayer] = useState<'precipitation' | 'temperature' | 'wind'>('precipitation');

  const currentCoords: [number, number] = [40.7128, -74.0060];

  useEffect(() => {
    const generateAiSummary = async () => {
      setIsLoadingAi(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Analyze current trends: 24°C, 12.4mm Rain, 42.8 km/h Wind. Rain peaks at 09:00 (80%). Provide a 2-sentence professional futuristic weather summary for Climora platform.",
        });
        setAiSummary(response.text || "Atmospheric processing stable. Hyperlocal monitoring indicates a rain peak at 09:00 followed by gradual clearing.");
      } catch (error) {
        console.error("AI Gen Failed:", error);
        setAiSummary("Atmospheric processing offline. Local stations reporting moderate precipitation with cooling trends throughout the sector.");
      } finally {
        setIsLoadingAi(false);
      }
    };

    generateAiSummary();
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-[1600px] mx-auto space-y-6 pb-12"
    >
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/5">
        <div className="space-y-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse shadow-[0_0_8px_#00F0FF]"></div>
            <span className="text-[10px] font-mono text-[#00F0FF] uppercase tracking-widest leading-none">Intelligence Feed Active</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-white">
            WEATHER <span className="text-[#00F0FF]">INTELLIGENCE</span>
          </h1>
          <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] font-bold">Station: SECTOR-04-NYC | Precision Grade: IV</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="px-5 py-3 bg-[#0D1929] border border-white/10 rounded-2xl flex items-center gap-4 hover:border-[#00F0FF]/30 transition-colors">
            <div className="p-2 bg-red-500/10 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-red-500 animate-bounce" />
            </div>
            <div>
              <div className="text-[8px] text-white/40 uppercase font-bold tracking-widest">Active Alerts</div>
              <div className="text-xs text-white font-black italic">FLASH FLOOD WATCH</div>
            </div>
          </div>
          <button className="h-12 w-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all">
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: AI & RADAR */}
        <div className="lg:col-span-8 space-y-6">
          {/* AI Summary */}
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#00F0FF]/20 to-blue-600/20 blur-xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div className="relative bg-[#0D1929] border border-[#00F0FF]/20 p-8 rounded-3xl overflow-hidden">
              <Sparkles className="absolute top-4 right-4 w-8 h-8 text-[#00F0FF]/20 animate-pulse" />
              <div className="flex items-center gap-2 mb-6 text-[#00F0FF]">
                <div className="h-5 w-[2px] bg-[#00F0FF]"></div>
                <h3 className="text-xs font-black uppercase tracking-widest">AI Forecast Summary</h3>
              </div>
              {isLoadingAi ? (
                <div className="space-y-3">
                  <div className="h-4 w-3/4 bg-white/5 animate-pulse rounded"></div>
                  <div className="h-4 w-1/2 bg-white/5 animate-pulse rounded"></div>
                </div>
              ) : (
                <p className="text-xl md:text-2xl text-white font-medium leading-tight italic">
                  "{aiSummary}"
                </p>
              )}
            </div>
          </div>

          {/* Interactive Radar */}
          <div className="bg-[#0D1929] border border-white/5 rounded-3xl overflow-hidden h-[600px] relative">
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[2000] flex gap-1 p-1 bg-[#070B11]/90 backdrop-blur-xl border border-[#00F0FF]/30 rounded-xl shadow-2xl">
              {(['precipitation', 'temperature', 'wind'] as const).map((layer) => (
                <button
                  key={layer}
                  onClick={() => setActiveLayer(layer)}
                  className={cn(
                    "px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-[0.2em] transition-all",
                    activeLayer === layer 
                      ? "bg-[#00F0FF] text-[#05070A] shadow-[0_0_15px_rgba(0,240,255,0.5)]" 
                      : "text-white/30 hover:text-white"
                  )}
                >
                  {layer}
                </button>
              ))}
            </div>
            <RadarMap center={currentCoords} zoom={9} externalLayer={activeLayer} />
          </div>

          {/* Hourly Charts */}
          <div className="bg-[#0D1929] border border-white/5 p-8 rounded-3xl">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-sm font-black uppercase tracking-widest text-white">Hourly Atmospheric Pulse</h3>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#00F0FF]"></div>
                  <span className="text-[10px] text-white/40 uppercase font-bold">Temp</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  <span className="text-[10px] text-white/40 uppercase font-bold">Precip</span>
                </div>
              </div>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={HOURLY_FORECAST}>
                  <defs>
                    <linearGradient id="tempGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)' }} />
                  <YAxis hide />
                  <Tooltip contentStyle={{ backgroundColor: '#0D1929', border: '1px solid rgba(0,240,255,0.2)', borderRadius: '16px' }} />
                  <Area type="monotone" dataKey="temp" stroke="#00F0FF" fill="url(#tempGrad)" strokeWidth={3} />
                  <Area type="monotone" dataKey="precip" stroke="#3b82f6" fill="transparent" strokeWidth={2} strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: METRICS & 7-DAY */}
        <div className="lg:col-span-4 space-y-6">
          {/* Current Stats Card */}
          <div className="bg-[#00F0FF] p-8 rounded-3xl text-[#05070A] relative overflow-hidden">
            <CloudSun className="absolute -right-8 -top-8 w-48 h-48 opacity-10" />
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h2 className="text-6xl font-black italic tracking-tighter">24°</h2>
                  <div className="text-xs font-black uppercase tracking-widest mt-2 flex items-center gap-1">
                    <Thermometer className="w-3 h-3" /> Feels like 26°
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60">S04 Sector</div>
                  <div className="text-lg font-black italic">CLOUDY RAIN</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-black/5 rounded-2xl border border-black/10">
                  <div className="text-[9px] font-black uppercase opacity-40">Wind</div>
                  <div className="text-xl font-black italic">42.8<span className="text-[10px] ml-1">KM/H</span></div>
                </div>
                <div className="p-4 bg-black/5 rounded-2xl border border-black/10">
                  <div className="text-[9px] font-black uppercase opacity-40">AQI</div>
                  <div className="text-xl font-black italic">34<span className="text-[10px] ml-1">GOOD</span></div>
                </div>
              </div>
            </div>
          </div>

          {/* Probabilities */}
          <div className="bg-[#0D1929] border border-white/5 p-6 rounded-3xl space-y-6">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-2">Predictive Risk Analysis</h3>
            <div className="space-y-4">
              {/* Flood Probability */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2 text-blue-400"><Waves className="w-4 h-4" /> Flood Risk</div>
                  <span className="text-blue-400">Moderate (42%)</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '42%' }} className="h-full bg-blue-500" />
                </div>
              </div>
              {/* Lightning Probability */}
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2 text-yellow-400"><Zap className="w-4 h-4" /> Lightning</div>
                  <span className="text-yellow-400">Low (12%)</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '12%' }} className="h-full bg-yellow-400" />
                </div>
              </div>
            </div>
          </div>

          {/* 7-Day Matrix */}
          <div className="bg-[#0D1929] border border-white/5 p-6 rounded-3xl">
            <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-6">7-Day Matrix</h3>
            <div className="space-y-3">
              {WEEKLY_FORECAST.map((day, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-white/5 transition-colors group">
                  <span className="w-12 text-[10px] font-black text-white">{day.day}</span>
                  <div className="flex items-center gap-2">
                    {day.status === 'Sunny' ? <Sun className="w-4 h-4 text-orange-400" /> : <CloudRain className="w-4 h-4 text-blue-400" />}
                    <span className="text-[10px] uppercase font-bold text-white/20 group-hover:text-white/40 transition-colors">{day.status}</span>
                  </div>
                  <div className="flex gap-3 text-xs font-mono">
                    <span className="text-white font-black">{day.high}°</span>
                    <span className="text-white/30">{day.low}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Wind Panel */}
          <div className="bg-[#0D1929] border border-white/5 p-6 rounded-3xl relative overflow-hidden">
             <Wind className="absolute -right-4 -bottom-4 w-24 h-24 text-white opacity-5" />
             <h3 className="text-xs font-black uppercase tracking-widest text-white/40 mb-4">Station Anemometer</h3>
             <div className="flex items-end gap-1 mb-2">
               <span className="text-4xl font-black italic text-white">42.8</span>
               <span className="text-xs font-black text-[#00F0FF] uppercase mb-1">KM/H</span>
             </div>
             <div className="text-[10px] font-mono text-white/40 uppercase flex items-center gap-2">
               <Compass className="w-3 h-3 text-[#00F0FF]" /> Bearing: 242° WSW
             </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default WeatherPage;

