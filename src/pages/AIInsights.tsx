import { useState, useMemo, useEffect } from "react";
import axios from "axios";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { 
  BrainCircuit, 
  TrendingUp, 
  Droplets, 
  Flame, 
  Wind, 
  Thermometer, 
  Activity, 
  AlertTriangle, 
  ShieldAlert, 
  Clock, 
  Zap, 
  Sparkles,
  ChevronRight,
  Info,
  BarChart3,
  Dna,
  Bot
} from "lucide-react";
import { 
  LineChart, Line, AreaChart, Area, BarChart, Bar, 
  XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell
} from 'recharts';
import { cn } from "../lib/utils";

// Types
interface PredictionModel {
  id: string;
  name: string;
  risk: number; // 0-100
  probability: number;
  trend: "up" | "down" | "stable";
  timeframe: string;
  icon: any;
  color: string;
  metrics: { label: string; value: string } [];
  microclimate?: {
    elevation_impact: string;
    drainage_status: string;
  };
}

// Mock Data
const RISK_TREND_DATA = [
  { time: "00:00", score: 45 },
  { time: "04:00", score: 48 },
  { time: "08:00", score: 52 },
  { time: "12:00", score: 65 },
  { time: "16:00", score: 58 },
  { time: "20:00", score: 72 },
  { time: "24:00", score: 68 },
];

const TEMP_ANOMALY_DATA = [
  { month: "Jan", anomaly: 0.8 },
  { month: "Feb", anomaly: 1.2 },
  { month: "Mar", anomaly: 1.5 },
  { month: "Apr", anomaly: 2.1 },
  { month: "May", anomaly: 2.4 },
  { month: "Jun", anomaly: 2.8 },
];

const RAINFALL_DATA = [
  { day: "Mon", forecasted: 12, actual: 10 },
  { day: "Tue", forecasted: 15, actual: 18 },
  { day: "Wed", forecasted: 45, actual: 42 },
  { day: "Thu", forecasted: 20, actual: 25 },
  { day: "Fri", forecasted: 10, actual: 8 },
  { day: "Sat", forecasted: 5, actual: 5 },
  { day: "Sun", forecasted: 8, actual: 12 },
];

const DISASTER_HISTORY_DATA = [
  { name: "Floods", value: 40, color: "#00F0FF" },
  { name: "Wildfires", value: 25, color: "#f97316" },
  { name: "Storms", value: 20, color: "#8b5cf6" },
  { name: "Heatwaves", value: 15, color: "#ef4444" },
];

const PREDICTION_MODELS: PredictionModel[] = [
  {
    id: "flood",
    name: "Flood Neural Net",
    risk: 72,
    probability: 0.84,
    trend: "up",
    timeframe: "48 hours",
    icon: Droplets,
    color: "#00F0FF",
    metrics: [
      { label: "Saturation Index", value: "84%" },
      { label: "River Flow Rate", value: "240m³/s" },
      { label: "Predictive Confidence", value: "92%" }
    ],
    microclimate: {
      elevation_impact: "Neutral",
      drainage_status: "Optimal"
    }
  },
  {
    id: "wildfire",
    name: "Ignition Propensity",
    risk: 35,
    probability: 0.22,
    trend: "down",
    timeframe: "7 days",
    icon: Flame,
    color: "#f97316",
    metrics: [
      { label: "Aridity Level", value: "Severe" },
      { label: "Fuel Connectivity", value: "Low" },
      { label: "Confidence", value: "88%" }
    ]
  },
  {
    id: "storm",
    name: "Cyclonic Escalation",
    risk: 88,
    probability: 0.91,
    trend: "up",
    timeframe: "12 hours",
    icon: Wind,
    color: "#8b5cf6",
    metrics: [
      { label: "Wind Velocity", value: "140km/h" },
      { label: "Pressure Gradient", value: "-12hPa" },
      { label: "Confidence", value: "96%" }
    ]
  },
  {
    id: "heatwave",
    name: "Thermal Threshold",
    risk: 54,
    probability: 0.45,
    trend: "stable",
    timeframe: "5 days",
    icon: Thermometer,
    color: "#ef4444",
    metrics: [
      { label: "Dew Point", value: "22°C" },
      { label: "Heat Index", value: "38°C" },
      { label: "Confidence", value: "81%" }
    ]
  }
];

const INSIGHTS = [
  {
    title: "Anomalous Rainfall Surge",
    description: "AI models detected a statistically significant deviation in precipitation patterns for Sector 4-B. Risk of flash flooding increased from 12% to 45% in 4 hours.",
    priority: "high",
    type: "Observation"
  },
  {
    title: "Vegetation Dryness Warning",
    description: "Satellite NDVI analysis indicates extreme moisture stress in the Western Ridge. Fire risk score expected to climb as wind speeds increase tomorrow.",
    priority: "medium",
    type: "Prediction"
  },
  {
    title: "Storm Cell Neutralization",
    description: "Atmospheric cooling in the coastal region has lowered the probability of cyclone formation from 15% to 8%. Monitor high-altitude pressure changes.",
    priority: "low",
    type: "Intelligence"
  }
];

export default function AIInsightsPage() {
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [models, setModels] = useState<PredictionModel[]>(PREDICTION_MODELS);
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<{ [key: string]: string[] }>({});

  const fetchPredictions = async () => {
    setIsLoading(true);
    try {
      const endpoints = [
        { id: 'flood', type: 'flood', data: { rainfall_mm: 120, river_level_m: 5.2, soil_moisture_pct: 75, upstream_discharge_m2s: 150 } },
        { id: 'wildfire', type: 'wildfire', data: { temperature_c: 38, humidity_pct: 12, wind_speed_kmh: 45, vegetation_dryness_index: 8 } },
        { id: 'storm', type: 'storm', data: { pressure_hpa: 980, wind_speed_kmh: 110, cape_index: 2500, sea_temp_c: 28 } },
        { id: 'heatwave', type: 'heatwave', data: { forecast_temp_c: 42, duration_days: 5, humidity_pct: 10, night_low_temp_c: 28 } }
      ];

      const results = await Promise.all(
        endpoints.map(ep => 
          axios.post(`/api/ai/predict/${ep.type}`, ep.type === 'vulnerability' ? {
            lat: 40.71, lng: -74.00,
            building_age_avg: 45,
            population_density: 12000,
            power_grid_resilience: 0.85,
            hospital_proximity_m: 2500,
            drainage_efficiency: 0.78
          } : ep.data)
            .then(res => ({ id: ep.id, ...res.data }))
        )
      );

      const newModels = models.map(m => {
        const result = results.find(r => r.id === m.id);
        if (result) {
          const prob = result.risk_percentage / 100;
          return {
            ...m,
            risk: result.risk_percentage,
            probability: prob,
            microclimate: result.microclimate_factors,
            metrics: m.metrics.map(metric => {
              if (metric.label.includes("Confidence")) return { ...metric, value: `${(result.confidence_score * 100).toFixed(1)}%` };
              return metric;
            })
          };
        }
        return m;
      });

      const newRecs: { [key: string]: string[] } = {};
      results.forEach(r => {
        if (r.recommendations) newRecs[r.id] = r.recommendations;
      });

      setModels(newModels);
      setRecommendations(newRecs);
    } catch (error) {
      console.error("Failed to fetch AI predictions:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchPredictions();
  }, []);

  const overallRiskScore = useMemo(() => {
    const total = models.reduce((acc, m) => acc + m.risk, 0);
    return Math.round(total / models.length);
  }, [models]);

  const riskColor = useMemo(() => {
    if (overallRiskScore > 75) return "text-red-500";
    if (overallRiskScore > 50) return "text-orange-400";
    return "text-[#00F0FF]";
  }, [overallRiskScore]);

  return (
    <div className="flex flex-col gap-8 pb-12">
      {/* Top Section: Overview & Risk Score */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <header className="lg:col-span-8 flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 rounded bg-[#00F0FF]/10 border border-[#00F0FF]/30">
              <BrainCircuit className="w-5 h-5 text-[#00F0FF]" />
            </div>
            <span className="text-[10px] font-mono text-[#00F0FF]/60 uppercase tracking-[0.3em]">Neural Analytics Console</span>
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">AI Insights <span className="text-[#00F0FF] opacity-50">&</span> Predictions</h1>
          <p className="text-white/40 text-sm max-w-2xl leading-relaxed">
            Real-time multi-hazard predictive modeling utilizing deep learning architectures and satellite-derived indicators to provide probabilistic foresight into climate-driven disasters.
          </p>
        </header>

        <div className="lg:col-span-4 bg-[#0D1929] border border-[#00F0FF]/10 rounded-3xl p-6 relative overflow-hidden flex flex-col items-center justify-center text-center group">
          <div className="absolute top-0 right-0 p-4">
             <Activity className="w-4 h-4 text-[#00F0FF]/20 animate-pulse" />
          </div>
          <div className="absolute inset-0 emergency-grid opacity-5"></div>
          
          <div className="relative">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="8"
                fill="transparent"
                className="text-white/5"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                stroke="currentColor"
                strokeWidth="8"
                strokeDasharray={440}
                initial={{ strokeDashoffset: 440 }}
                animate={{ strokeDashoffset: 440 - (440 * overallRiskScore) / 100 }}
                fill="transparent"
                strokeLinecap="round"
                className={cn("transition-colors duration-500", riskColor)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={cn("text-5xl font-black italic", riskColor)}>{overallRiskScore}</span>
              <span className="text-[8px] font-mono text-white/40 uppercase tracking-widest mt-1">Net Risk Index</span>
            </div>
          </div>
          <div className="mt-4 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-white/60 uppercase tracking-widest">
            Condition: <span className={riskColor}>ELEVATED</span>
          </div>
        </div>
      </div>

      {/* Grid of Prediction Models */}
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-white font-bold uppercase tracking-[0.2em] text-xs">Live Predictive Units</h2>
        <button 
          onClick={fetchPredictions}
          disabled={isLoading}
          className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00F0FF]/10 border border-[#00F0FF]/30 text-[#00F0FF] text-[10px] font-bold uppercase tracking-widest hover:bg-[#00F0FF]/20 transition-all disabled:opacity-50"
        >
          <Activity className={cn("w-3 h-3", isLoading && "animate-spin")} />
          {isLoading ? "Running Simulations..." : "Relaunch Analytics"}
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {models.map((model) => (
          <motion.div
            key={model.id}
            whileHover={{ y: -5 }}
            className={cn(
              "p-6 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group",
              activeModel === model.id ? "bg-[#0A0F16] border-white/40" : "bg-[#0D1929] border-white/5 hover:border-white/20"
            )}
            onClick={() => setActiveModel(model.id === activeModel ? null : model.id)}
          >
            <div className="flex justify-between items-start mb-6">
              <div className={cn("p-2 rounded-lg border", `bg-${model.color}/10`)} style={{ backgroundColor: `${model.color}15`, borderColor: `${model.color}40` }}>
                <model.icon className="w-5 h-5" style={{ color: model.color }} />
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-md border border-white/10">
                <span className="text-[10px] font-mono text-white/60">{(model.probability * 100).toFixed(0)}%</span>
                {model.trend === "up" ? <TrendingUp className="w-3 h-3 text-red-500" /> : <TrendingUp className="w-3 h-3 text-green-500 rotate-180" />}
              </div>
            </div>

            <h3 className="text-white font-bold tracking-tight uppercase text-sm mb-1">{model.name}</h3>
            <p className="text-white/40 text-[10px] font-mono uppercase tracking-widest mb-6">Foresight: {model.timeframe}</p>

            <div className="space-y-4">
              {model.metrics.map((m, i) => (
                <div key={i} className="flex justify-between items-center text-[11px]">
                  <span className="text-white/30 uppercase font-bold">{m.label}</span>
                  <span className="text-white font-mono">{m.value}</span>
                </div>
              ))}
              {model.microclimate && (
                <div className="pt-2 mt-2 border-t border-white/5 space-y-2">
                   <div className="flex justify-between items-center text-[10px]">
                      <span className="text-[#00F0FF]/40 uppercase font-bold">Elevation Impact</span>
                      <span className="text-[#00F0FF]">{model.microclimate.elevation_impact}</span>
                   </div>
                   <div className="flex justify-between items-center text-[10px]">
                      <span className="text-[#00F0FF]/40 uppercase font-bold">Drainage Efficiency</span>
                      <span className="text-[#00F0FF]">{model.microclimate.drainage_status}</span>
                   </div>
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
               <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${model.risk}%` }}
                    className="h-full"
                    style={{ backgroundColor: model.color }}
                  />
               </div>
               <ChevronRight className="w-4 h-4 text-white/20 ml-3" />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Charts Column */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <BarChart3 className="w-5 h-5 text-[#00F0FF]" />
                <h3 className="text-white font-bold uppercase tracking-tight text-lg italic">Aggregate Risk Trends</h3>
              </div>
              <div className="flex gap-2">
                 <button className="px-3 py-1 rounded bg-[#00F0FF] text-[#05070A] text-[10px] font-black uppercase tracking-widest">24H</button>
                 <button className="px-3 py-1 rounded bg-white/5 text-white/40 text-[10px] font-black uppercase tracking-widest hover:text-white transition-colors">7D</button>
              </div>
            </div>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={RISK_TREND_DATA}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis 
                    dataKey="time" 
                    stroke="#ffffff20" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: "#ffffff40" }}
                  />
                  <YAxis 
                    stroke="#ffffff20" 
                    fontSize={10} 
                    tickLine={false} 
                    axisLine={false}
                    tick={{ fill: "#ffffff40" }}
                  />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0D1929', border: '1px solid #00F0FF30', borderRadius: '8px', fontSize: '12px' }}
                    itemStyle={{ color: '#00F0FF' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#00F0FF" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorRisk)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Temp Anomalies */}
            <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Thermometer className="w-4 h-4 text-orange-500" />
                <h4 className="text-white font-bold uppercase tracking-tight text-xs">Temperature Anomalies</h4>
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={TEMP_ANOMALY_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="month" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#0D1929', border: '1px solid #ffffff10', fontSize: '10px' }} />
                    <Bar dataKey="anomaly" fill="#f97316" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Rainfall Patterns */}
            <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <Droplets className="w-4 h-4 text-blue-400" />
                <h4 className="text-white font-bold uppercase tracking-tight text-xs">Precipitation variance</h4>
              </div>
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={RAINFALL_DATA}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                    <XAxis dataKey="day" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                    <RechartsTooltip contentStyle={{ backgroundColor: '#0D1929', border: '1px solid #ffffff10', fontSize: '10px' }} />
                    <Line type="step" dataKey="actual" stroke="#00F0FF" strokeWidth={2} dot={false} />
                    <Line type="step" dataKey="forecasted" stroke="#ffffff20" strokeWidth={1} strokeDasharray="4 4" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column: Insights & Recommendations */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          <div className="bg-[#0A0F16] border border-[#00F0FF]/25 shadow-[0_0_30px_rgba(0,240,255,0.05)] rounded-3xl p-6 flex flex-col gap-6">
             <div className="flex items-center gap-3 border-b border-white/5 pb-4">
                <Sparkles className="w-5 h-5 text-[#00F0FF]" />
                <h3 className="text-white font-black italic uppercase tracking-tighter text-lg leading-none">AI Recommendations</h3>
             </div>

             <div className="space-y-6">
                {(activeModel && recommendations[activeModel]) ? (
                  recommendations[activeModel].map((rec, i) => (
                    <div key={i} className="p-4 rounded-xl bg-[#00F0FF]/5 border border-[#00F0FF]/20">
                      <div className="flex items-center gap-2 mb-2 text-[#00F0FF]">
                          <Zap className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">{activeModel} Optimization</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-medium">
                          {rec}
                      </p>
                    </div>
                  ))
                ) : (
                  <>
                    <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20">
                      <div className="flex items-center gap-2 mb-2 text-red-500">
                          <ShieldAlert className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Immediate Protocol</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-medium">
                          High-probability cyclonic escalation in 12h. Secure structural components and verify backup power systems in Sector 7.
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#00F0FF]/5 border border-[#00F0FF]/20">
                      <div className="flex items-center gap-2 mb-2 text-[#00F0FF]">
                          <Zap className="w-4 h-4" />
                          <span className="text-[10px] font-black uppercase tracking-widest">Resource Optimization</span>
                      </div>
                      <p className="text-xs text-white/80 leading-relaxed font-medium">
                          Atmospheric water generators peak efficiency window: 02:00 - 05:00. Recommend bulk extraction cycle.
                      </p>
                    </div>
                  </>
                )}

                <Link 
                  to="/ai/chat"
                  className="flex items-center justify-between p-4 rounded-xl bg-[#00F0FF] text-[#05070A] hover:scale-[1.02] transition-all group"
                >
                   <div className="flex items-center gap-3">
                      <Bot className="w-5 h-5" />
                      <span className="text-xs font-black uppercase tracking-tight">Consult Intelligence Assistant</span>
                   </div>
                   <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>

             <div className="mt-4 pt-4 border-t border-white/5">
                <h4 className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em] mb-4">Integrity Monitoring</h4>
                <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/10">
                   <div className="flex items-center gap-3">
                      <Dna className="w-4 h-4 text-[#00F0FF]" />
                      <span className="text-xs font-bold text-white uppercase tracking-tighter">AI Confidence</span>
                   </div>
                   <span className="text-xs font-mono text-[#00F0FF]">94.2%</span>
                </div>
             </div>
          </div>

          <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-6 flex flex-col gap-4">
             <div className="flex items-center justify-between mb-2">
                <h3 className="text-white font-bold uppercase tracking-tight text-sm">Historical Distribution</h3>
                <Clock className="w-4 h-4 text-white/20" />
             </div>
             <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={DISASTER_HISTORY_DATA}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {DISASTER_HISTORY_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
             </div>
             <div className="grid grid-cols-2 gap-2">
                {DISASTER_HISTORY_DATA.map((d, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: d.color }}></div>
                    <span className="text-[10px] text-white/40 uppercase font-bold">{d.name}</span>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* Intelligence Feed */}
      <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-6">
           <Info className="w-5 h-5 text-white/10" />
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h3 className="text-2xl font-black italic text-white uppercase tracking-tighter mb-2">Neural Intelligence Feed</h3>
            <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em]">Real-time pattern recognition stream</p>
          </div>
          <button className="px-6 py-2 bg-white/5 border border-white/10 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-lg hover:bg-white hover:text-[#05070A] transition-all">
            Download Intel Summary
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INSIGHTS.map((insight, i) => (
            <div key={i} className="group relative">
               <div className={cn(
                 "absolute -left-4 top-0 bottom-0 w-[2px]",
                 insight.priority === 'high' ? 'bg-red-500' : insight.priority === 'medium' ? 'bg-orange-500' : 'bg-[#00F0FF]'
               )}></div>
               <div className="flex items-center gap-2 mb-3">
                  <span className={cn(
                    "text-[8px] font-black uppercase px-2 py-0.5 rounded-full border",
                    insight.priority === 'high' ? 'text-red-500 border-red-500/20 bg-red-500/5' : insight.priority === 'medium' ? 'text-orange-500 border-orange-500/20 bg-orange-500/5' : 'text-[#00F0FF] border-[#00F0FF]/20 bg-[#00F0FF]/5'
                  )}>
                    {insight.type}
                  </span>
               </div>
               <h4 className="text-white font-bold uppercase tracking-tight text-sm mb-2 group-hover:text-[#00F0FF] transition-colors">
                 {insight.title}
               </h4>
               <p className="text-xs text-white/40 leading-relaxed">
                 {insight.description}
               </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
