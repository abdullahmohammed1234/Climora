import React from 'react';
import { motion } from 'motion/react';
import { 
  CloudRain, 
  Wind, 
  Droplets, 
  AlertCircle, 
  Thermometer,
  Zap
} from 'lucide-react';

const TopSection = () => {
  const stats = [
    { label: "Temp", value: "24°C", sub: "+2.1°", icon: Thermometer, color: "text-white" },
    { label: "Condition", value: "Stormy", sub: "Heavy Rain", icon: CloudRain, color: "text-[#00F0FF]" },
    { label: "Wind", value: "48km/h", sub: "NW Gusts", icon: Wind, color: "text-white" },
    { label: "Humidity", value: "82%", sub: "Rising", icon: Droplets, color: "text-white" },
    { label: "AQI", value: "42", sub: "Healthy", icon: Zap, color: "text-green-400" },
    { label: "Alerts", value: "3 Active", sub: "Critical", icon: AlertCircle, color: "text-red-500" },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-[#0D1929] border border-white/5 p-4 rounded-xl hover:border-[#00F0FF]/30 transition-all group overflow-hidden relative"
        >
          <div className="absolute -right-2 -bottom-2 opacity-5 scale-150 rotate-12 group-hover:opacity-10 transition-opacity">
            <stat.icon className="w-16 h-16" />
          </div>
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg bg-white/5 ${stat.color}`}>
              <stat.icon className="w-4 h-4" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-white/40 font-bold">
              {stat.label}
            </span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-black text-white tracking-tight">{stat.value}</span>
            <span className={`text-[9px] font-mono ${stat.color} font-bold`}>{stat.sub}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default TopSection;
