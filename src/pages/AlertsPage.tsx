import React from 'react';
import { motion } from 'motion/react';
import { BellRing, ShieldAlert, AlertTriangle, Info, MapPin, Zap } from 'lucide-react';

const ACTIVE_ALERTS = [
  { id: 1, type: 'CRITICAL', title: 'Flood Risk Level IV', area: 'Sector 04 North', time: '12m ago', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
  { id: 2, type: 'WARNING', title: 'High Wind Velocity', area: 'Coastal Zone C', time: '45m ago', color: 'text-orange-500', bg: 'bg-orange-500/10', border: 'border-orange-500/30' },
  { id: 3, type: 'ALERT', title: 'Seismic Activity Detected', area: 'Continental Shelf', time: '1h ago', color: 'text-yellow-500', bg: 'bg-yellow-500/10', border: 'border-yellow-500/30' },
  { id: 4, type: 'INFO', title: 'Satellite Maintenance', area: 'Global', time: '2h ago', color: 'text-[#00F0FF]', bg: 'bg-[#00F0FF]/10', border: 'border-[#00F0FF]/30' },
];

const AlertsPage = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <div className="flex items-center justify-between border-b border-white/5 pb-8">
        <div>
          <h1 className="text-3xl font-black italic tracking-tighter text-white">ACTIVE ALERTS</h1>
          <p className="text-xs uppercase tracking-widest text-red-500 font-bold animate-pulse">Monitoring Global Threats</p>
        </div>
        <button className="px-6 py-2.5 bg-red-500 text-white rounded-xl font-bold text-xs uppercase tracking-widest shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all hover:scale-105 active:scale-95">
          Broadcast Alert
        </button>
      </div>

      <div className="grid gap-4">
        {ACTIVE_ALERTS.map((alert, i) => (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`flex items-center gap-6 p-6 rounded-2xl border ${alert.bg} ${alert.border} group hover:bg-white/5 transition-all cursor-pointer`}
          >
            <div className={`p-4 rounded-xl bg-black/20 ${alert.color}`}>
              <ShieldAlert className="w-8 h-8" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded ${alert.bg} ${alert.color}`}>
                  {alert.type}
                </span>
                <span className="text-[10px] font-mono text-white/40">{alert.time}</span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">{alert.title}</h3>
              <div className="flex items-center gap-2 text-xs text-white/40 mt-1">
                <MapPin className="w-3 h-3" />
                {alert.area}
              </div>
            </div>
            <div className="hidden md:block">
              <Zap className="w-6 h-6 text-white/10 group-hover:text-[#00F0FF] transition-colors" />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-[#0D1929] border border-white/5 p-8 rounded-3xl text-center">
        <AlertTriangle className="w-12 h-12 text-white/10 mx-auto mb-4" />
        <p className="text-white/40 text-xs uppercase tracking-[0.2em] font-bold">End of Log — System Baseline Nominal</p>
      </div>
    </motion.div>
  );
};

export default AlertsPage;
