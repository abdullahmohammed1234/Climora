import { motion } from "motion/react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { 
  AlertTriangle,
  ArrowUpRight,
  TrendingUp,
  MapPin,
  ClipboardList,
  Flame,
  Waves,
  Tornado,
  Sun,
  ShieldAlert,
  MessageSquare,
  Zap,
  Radio,
  BookOpen,
  Target,
  Leaf
} from "lucide-react";
import { cn } from "../lib/utils";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from "recharts";
import RadarMap from "../components/dashboard/RadarMap";
import TopSection from "../components/dashboard/TopSection";

const FORECAST_DATA = [
  { time: "08:00", temp: 21, risk: 24, wind: 32 },
  { time: "10:00", temp: 22, risk: 28, wind: 35 },
  { time: "12:00", temp: 24, risk: 45, wind: 48 },
  { time: "14:00", temp: 26, risk: 52, wind: 55 },
  { time: "16:00", temp: 25, risk: 42, wind: 50 },
  { time: "18:00", temp: 23, risk: 36, wind: 42 },
  { time: "20:00", temp: 22, risk: 30, wind: 38 },
];

const EMERGENCY_FEED = [
  { id: 1, time: "2m ago", type: "CRITICAL", msg: "Flood levels in Sector 4 exceeded safe threshold. Evacuation initiated.", icon: Waves, color: "text-red-500" },
  { id: 2, time: "12m ago", type: "WARNING", msg: "Storm system re-routing towards densely populated coastal areas.", icon: Tornado, color: "text-amber-500" },
  { id: 3, time: "45m ago", type: "INFO", msg: "Satellite link restored for Zone 09 rescue nodes.", icon: Radio, color: "text-[#00F0FF]" },
];

const REPORTS = [
  { id: 1, user: "Citizen_ID_482", sector: "Sec-04", msg: "Main bridge access blocked by rising water.", time: "5m ago" },
  { id: 2, user: "Rescue_Team_B", sector: "Sec-12", msg: "Power grid failure confirmed in downtown area.", time: "18m ago" },
  { id: 3, user: "Sensor_Node_22", sector: "Sec-07", msg: "Smoke detected in high-density forest area.", time: "32m ago" },
];

const RISK_CARDS = [
  { title: "Flood Risk", score: 84, trend: "up", icon: Waves, color: "from-blue-500/20 to-transparent", border: "border-blue-500/30" },
  { title: "Storm Risk", score: 62, trend: "up", icon: Tornado, trendVal: "+12%", color: "from-purple-500/20 to-transparent", border: "border-purple-500/30" },
  { title: "Heatwave", score: 14, trend: "down", icon: Sun, trendVal: "-4%", color: "from-orange-500/20 to-transparent", border: "border-orange-500/30" },
  { title: "Wildfire", score: 38, trend: "up", icon: Flame, trendVal: "+2%", color: "from-red-500/20 to-transparent", border: "border-red-500/30" },
];

import { registerPushNotifications } from "../lib/pushNotifications";
import { Bell, X } from "lucide-react";

export default function Dashboard() {
  const [showNotifyBanner, setShowNotifyBanner] = useState(
    "Notification" in window && Notification.permission === "default"
  );

  const handleEnableNotifications = async () => {
    await registerPushNotifications(true);
    setShowNotifyBanner(false);
  };

  const [isDeploying, setIsDeploying] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);

  const handleAuthorize = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      setIsAuthorized(true);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="max-w-[1600px] mx-auto pb-10"
    >
      {showNotifyBanner && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          className="mb-6 overflow-hidden"
        >
          <div className="bg-[#00F0FF]/10 border border-[#00F0FF]/30 rounded-2xl p-4 flex flex-col md:flex-row items-center justify-between gap-4 backdrop-blur-md">
            <div className="flex items-center gap-4 text-left">
              <div className="p-3 bg-[#00F0FF]/20 rounded-xl">
                <Bell className="w-6 h-6 text-[#00F0FF] animate-bounce" />
              </div>
              <div>
                <h4 className="text-sm font-black text-white italic tracking-tighter uppercase">Activate Emergency Directives</h4>
                <p className="text-[10px] text-white/50 uppercase tracking-wider">Enable push notifications for real-time survival alerts and critical weather shifts in your sector.</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleEnableNotifications}
                className="px-6 py-2 bg-[#00F0FF] text-[#05070A] rounded-xl font-black uppercase text-[10px] tracking-widest shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:scale-105 transition-all"
              >
                Enable Alerts
              </button>
              <button
                onClick={() => setShowNotifyBanner(false)}
                className="p-2 text-white/40 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}

      <TopSection />

      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Column - RADAR & ALERTS */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          
          {/* Main Radar Map */}
          <div className="h-[500px] w-full relative">
            <div className="absolute top-6 left-6 z-40 pointer-events-none">
              <div className="bg-[#070B11]/90 border border-[#00F0FF]/30 px-6 py-2.5 rounded-2xl backdrop-blur-xl flex items-center gap-6 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
                <div className="flex flex-col">
                  <div className="flex items-center gap-2 mb-0.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping shadow-[0_0_10px_red]"></div>
                    <span className="text-[9px] font-black uppercase text-red-500 tracking-[0.2em]">RADAR_ACTIVE</span>
                  </div>
                  <h4 className="text-lg font-black italic tracking-tighter text-white uppercase">Northern_Sector_07</h4>
                </div>
                <div className="w-px h-8 bg-white/10 hidden md:block" />
                <div className="hidden md:block">
                  <p className="text-[7px] text-white/30 uppercase tracking-[0.3em] font-black mb-0.5">Telemetry_Stream</p>
                  <p className="text-[10px] font-mono font-bold text-[#00F0FF] tracking-widest leading-none">42.3601 N / 71.0589 W</p>
                </div>
              </div>
            </div>
            <RadarMap center={[42.3601, -71.0589]} zoom={11} />
          </div>

          {/* AI Risk Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {RISK_CARDS.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + i * 0.05 }}
                className={`bg-[#0D1929] rounded-2xl border ${card.border} p-5 relative overflow-hidden group`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${card.color} opacity-30 group-hover:opacity-50 transition-opacity`}></div>
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <div className="bg-white/5 p-2 rounded-lg">
                      <card.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className={`w-3 h-3 ${card.trend === 'up' ? 'text-red-400 rotate-0' : 'text-green-400 rotate-90'}`} />
                      <span className="text-[10px] font-mono text-white/60">{card.trendVal || '+5%'}</span>
                    </div>
                  </div>
                  <h5 className="text-[10px] uppercase font-black tracking-widest text-white/40 mb-1">{card.title}</h5>
                  <div className="text-3xl font-black text-white italic tracking-tighter">
                    {card.score}<span className="text-sm ml-1 text-white/20">%</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full mt-4 overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} 
                      animate={{ width: `${card.score}%` }} 
                      className={`h-full bg-white shadow-[0_0_10px_white]`} 
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Forecast Charts */}
          <div className="bg-[#0D1929] rounded-2xl border border-white/5 p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-sm font-black uppercase tracking-widest text-white mb-1">Atmospheric Forecast</h3>
                <p className="text-[10px] text-white/40 uppercase">24-Hour Predictive Analysis</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-[#00F0FF]"></div>
                  <span className="text-[10px] uppercase font-bold text-white/60">Risk Profile</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-white"></div>
                  <span className="text-[10px] uppercase font-bold text-white/60">Temp Index</span>
                </div>
              </div>
            </div>
            <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={FORECAST_DATA}>
                  <defs>
                    <linearGradient id="colorRisk" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                  <XAxis 
                    dataKey="time" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fill: 'rgba(255,255,255,0.3)', fontWeight: 700 }}
                  />
                  <YAxis hide domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#141C29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                    itemStyle={{ fontSize: '10px', textTransform: 'uppercase', fontWeight: 700 }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="risk" 
                    stroke="#00F0FF" 
                    fillOpacity={1} 
                    fill="url(#colorRisk)" 
                    strokeWidth={3}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="temp" 
                    stroke="#FFFFFF" 
                    fill="transparent"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Right Column - FEED & REPORTS */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          
          {/* Active Disaster Alerts Panel */}
          <div className="bg-[#0D1929] rounded-2xl border-l-[6px] border-l-red-500 border border-white/5 p-6 shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-2 opacity-5 translate-x-4 -translate-y-4">
                <ShieldAlert className="w-24 h-24" />
             </div>
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black uppercase tracking-widest text-red-500 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Disaster Alerts
                </h3>
                <span className="text-[10px] bg-red-500/10 text-red-500 px-2 py-1 rounded border border-red-500/20 uppercase font-mono animate-pulse">Critical</span>
             </div>
             <div className="space-y-4">
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-l-2 border-l-red-500">
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-black text-white/80 uppercase">Flash Flood Warning</span>
                    <span className="text-[10px] font-mono text-red-500">EXPIRED: 2H</span>
                  </div>
                  <p className="text-xs text-white/40 leading-tight">Sector 4 coastal plains. Predicted surge: 1.2m</p>
                </div>
                <div className="p-4 bg-white/5 rounded-xl border border-white/5 border-l-2 border-l-amber-500">
                  <div className="flex justify-between mb-1">
                    <span className="text-[10px] font-black text-white/80 uppercase">Extreme Heat Warning</span>
                    <span className="text-[10px] font-mono text-amber-500">ACTIVE: 14H</span>
                  </div>
                  <p className="text-xs text-white/40 leading-tight">Eastern regions. Temps expected to hit 44°C</p>
                </div>
             </div>
          </div>

          {/* Emergency Notifications Feed */}
          <div className="bg-[#0D1929] rounded-2xl border border-white/5 p-6 shadow-2xl">
             <h3 className="text-sm font-black uppercase tracking-widest text-white mb-6 flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#00F0FF]" />
                Emergency Feed
             </h3>
             <div className="space-y-6">
                {EMERGENCY_FEED.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className={`p-2 h-fit rounded-lg bg-white/5 ${item.color}`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 pb-4 border-b border-white/5">
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${item.color}`}>{item.type}</span>
                        <span className="text-[10px] font-mono text-white/20">{item.time}</span>
                      </div>
                      <p className="text-xs text-white/60 leading-snug group-hover:text-white transition-colors">
                        {item.msg}
                      </p>
                    </div>
                  </div>
                ))}
             </div>
          </div>

          {/* AI Recommendations Panel */}
          <div className="bg-gradient-to-br from-[#00F0FF]/10 to-[#00F0FF]/0 rounded-2xl border border-[#00F0FF]/30 p-6 shadow-2xl relative overflow-hidden group">
            <div className="absolute -bottom-4 -right-4 p-4 opacity-10 group-hover:scale-110 transition-transform">
               <Zap className="w-20 h-20 text-[#00F0FF]" />
            </div>
            <h3 className="text-sm font-black uppercase tracking-widest text-[#00F0FF] mb-4 italic flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              AI STRATEGY NODE
            </h3>
            <p className="text-xs leading-relaxed text-slate-300 italic font-medium mb-6">
              "Atmospheric data suggests a 82% convergence probability in SECTOR 4 within 120 minutes. Strategic recommendation: Pre-deploy rescue assets to ZONE C and activate auxiliary drainage systems."
            </p>
            <button 
              onClick={handleAuthorize}
              disabled={isDeploying || isAuthorized}
              className={cn(
                "w-full py-3.5 rounded-xl font-black text-[11px] uppercase tracking-widest transition-all shadow-lg active:scale-[0.98]",
                isAuthorized 
                  ? "bg-green-500 text-white shadow-green-900/20" 
                  : "bg-[#00F0FF] text-[#05070A] shadow-[#00F0FF]/30 hover:bg-white"
              )}
            >
              {isDeploying ? "Deploying Assets..." : isAuthorized ? "Deployment Authorized" : "Authorize Deployment"}
            </button>
          </div>

          {/* Recent Community Reports */}
          <div className="bg-[#0D1929] rounded-2xl border border-white/5 p-6 shadow-2xl overflow-hidden">
             <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-black uppercase tracking-widest text-white flex items-center gap-2">
                  <ClipboardList className="w-4 h-4 text-white/40" />
                  Community Intel
                </h3>
                <span className="text-[10px] text-[#00F0FF] font-mono hover:underline cursor-pointer">View All</span>
             </div>
             <div className="space-y-4">
                {REPORTS.map((report) => (
                  <div key={report.id} className="p-3 bg-white/5 rounded-xl border border-white/5 flex flex-col gap-2">
                    <div className="flex justify-between items-center">
                       <div className="flex items-center gap-2">
                          <div className="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-[8px] font-bold text-white/40">ID</div>
                          <span className="text-[10px] font-bold text-white/80">{report.user}</span>
                       </div>
                       <div className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-[#00F0FF]" />
                          <span className="text-[9px] font-mono text-[#00F0FF]">{report.sector}</span>
                       </div>
                    </div>
                    <p className="text-[11px] text-white/40 leading-tight italic">"{report.msg}"</p>
                    <div className="text-[8px] text-right text-white/20 uppercase font-mono">{report.time}</div>
                  </div>
                ))}
             </div>
          </div>

          {/* Education & Prevention Quick Links */}
          <div className="grid grid-cols-2 gap-4">
             <Link to="/education" className="col-span-1 bg-[#0D1929] border border-white/5 rounded-2xl p-4 hover:border-[#00F0FF]/30 transition-all group overflow-hidden relative">
                <div className="relative z-10">
                   <BookOpen className="w-5 h-5 text-[#00F0FF] mb-2" />
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Climate_Lib</h4>
                </div>
                <div className="absolute -bottom-2 -right-2 opacity-5 scale-150 rotate-12 group-hover:scale-175 transition-transform">
                   <BookOpen className="w-12 h-12 text-[#00F0FF]" />
                </div>
             </Link>
             <Link to="/drills" className="col-span-1 bg-[#0D1929] border border-white/5 rounded-2xl p-4 hover:border-[#00F0FF]/30 transition-all group overflow-hidden relative">
                <div className="relative z-10">
                   <Target className="w-5 h-5 text-purple-400 mb-2" />
                   <h4 className="text-[10px] font-black uppercase tracking-widest text-white">Drill_Sims</h4>
                </div>
                <div className="absolute -bottom-2 -right-2 opacity-5 scale-150 rotate-12 group-hover:scale-175 transition-transform">
                   <Target className="w-12 h-12 text-purple-400" />
                </div>
             </Link>
             <Link to="/carbon" className="col-span-2 bg-gradient-to-r from-green-500/10 to-transparent border border-green-500/20 rounded-2xl p-5 hover:border-green-500/50 transition-all group flex items-center justify-between">
                <div>
                   <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white flex items-center gap-2 mb-1">
                      <Leaf className="w-4 h-4 text-green-500" />
                      Carbon Tracker
                   </h4>
                   <p className="text-[8px] text-white/40 uppercase tracking-widest font-mono">Quantify Impact Score_</p>
                </div>
                <ArrowUpRight className="w-5 h-5 text-green-500 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
             </Link>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

