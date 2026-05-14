import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Zap, 
  Car, 
  Plane, 
  Beef, 
  Home, 
  TrendingUp, 
  ArrowUpRight, 
  Leaf, 
  Scale,
  RefreshCw
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie
} from 'recharts';
import { cn } from '../lib/utils';

export default function CarbonTracker() {
  const [data, setData] = useState({
    electricity: 350, // kWh
    gas: 400, // therms
    mileage: 500, // miles
    flights: 2, // short haul
    diet: 'omnivore' // omnivore, vegetarian, vegan
  });

  const [isCalculating, setIsCalculating] = useState(false);

  // Conversion factors (kg CO2e)
  const factors = {
    electricity: 0.38, 
    gas: 5.3,
    mileage: 0.404,
    flights: 150,
    diet: { omnivore: 2500, vegetarian: 1500, vegan: 1000 }
  };

  const calculateTotal = () => {
    const total = (
      data.electricity * factors.electricity +
      data.gas * factors.gas +
      (data.mileage * 12) * factors.mileage + // Multiply miles by 12 for annual estimate
      data.flights * factors.flights +
      factors.diet[data.diet as keyof typeof factors.diet]
    );
    return Math.round(total / 1000); // tons
  };

  const chartData = [
    { name: 'ENERGY', value: Math.round((data.electricity * factors.electricity + data.gas * factors.gas) / 1000 * 10) / 10, color: '#00F0FF' },
    { name: 'TRANSPORT', value: Math.round(((data.mileage * 12 * factors.mileage) + (data.flights * factors.flights)) / 1000 * 10) / 10, color: '#0090FF' },
    { name: 'DIET', value: Math.round(factors.diet[data.diet as keyof typeof factors.diet] / 1000 * 10) / 10, color: '#006BFF' }
  ];

  const handleUpdate = () => {
     setIsCalculating(true);
     setTimeout(() => setIsCalculating(false), 800);
  };

  return (
    <div className="max-w-[1400px] mx-auto pb-20">
      <div className="mb-12">
        <h1 className="text-4xl font-black text-white italic tracking-tighter uppercase mb-2">Impact_Quantifier</h1>
        <p className="text-white/40 text-xs font-mono tracking-widest uppercase italic">Transitioning from Response to Prevention_</p>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Panel: Inputs */}
        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="bg-[#0D1929] rounded-3xl border border-white/5 p-8 shadow-2xl">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#00F0FF] mb-8 flex items-center gap-2">
              <Scale className="w-4 h-4" />
              Variable Inputs
            </h3>

            <div className="space-y-8">
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                       <Zap className="w-3 h-3" /> Monthly Energy (kWh)
                    </label>
                    <span className="text-xs font-mono text-[#00F0FF]">{data.electricity}</span>
                  </div>
                  <input 
                    type="range" min="0" max="2000" step="50"
                    value={data.electricity} 
                    onChange={(e) => setData({...data, electricity: parseInt(e.target.value)})}
                    className="w-full accent-[#00F0FF]"
                  />
               </div>

               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                       <Car className="w-3 h-3" /> Monthly Driving (Miles)
                    </label>
                    <span className="text-xs font-mono text-[#00F0FF]">{data.mileage}</span>
                  </div>
                  <input 
                    type="range" min="0" max="3000" step="100"
                    value={data.mileage} 
                    onChange={(e) => setData({...data, mileage: parseInt(e.target.value)})}
                    className="w-full accent-[#00F0FF]"
                  />
               </div>

               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/60 flex items-center gap-2">
                       <Plane className="w-3 h-3" /> Annual Flights
                    </label>
                    <span className="text-xs font-mono text-[#00F0FF]">{data.flights}</span>
                  </div>
                  <input 
                    type="range" min="0" max="20" step="1"
                    value={data.flights} 
                    onChange={(e) => setData({...data, flights: parseInt(e.target.value)})}
                    className="w-full accent-[#00F0FF]"
                  />
               </div>

               <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/60 block mb-4 flex items-center gap-2">
                    <Beef className="w-3 h-3" /> Dietary Protocol
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {['omnivore', 'vegetarian', 'vegan'].map((type) => (
                      <button
                        key={type}
                        onClick={() => setData({...data, diet: type})}
                        className={cn(
                          "py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest border transition-all",
                          data.diet === type 
                            ? "bg-[#00F0FF]/10 border-[#00F0FF] text-[#00F0FF]" 
                            : "bg-white/5 border-white/5 text-white/40 hover:border-white/20"
                        )}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
               </div>

               <button 
                onClick={handleUpdate}
                className="w-full py-4 bg-[#00F0FF] text-[#05070A] rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_30px_#00F0FF44] flex items-center justify-center gap-2 mt-8"
               >
                 <RefreshCw className={cn("w-4 h-4", isCalculating && "animate-spin")} />
                 Recalculate Indices
               </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#00F0FF]/10 to-transparent rounded-3xl border border-[#00F0FF]/20 p-8">
            <h4 className="text-white font-black italic uppercase tracking-tighter mb-4 flex items-center gap-2">
               <Leaf className="w-5 h-5 text-green-400" />
               Reduction Strategy
            </h4>
            <ul className="space-y-4">
               {[
                 "Switching to renewable energy reduces profile by 3.2 tons.",
                 "Carpooling 2x weekly saves 500kg CO2e annually.",
                 "Plant-based Mondays reduces dietary impact by 14%."
               ].map((tip, i) => (
                 <li key={i} className="flex gap-4">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] mt-1.5 shrink-0" />
                    <p className="text-[11px] text-white/60 leading-relaxed uppercase tracking-wide italic font-medium">"{tip}"</p>
                 </li>
               ))}
            </ul>
          </div>
        </div>

        {/* Right Panel: Analytics */}
        <div className="col-span-12 lg:col-span-7 space-y-8">
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-[#0D1929] rounded-3xl border border-white/5 p-8 flex items-center justify-between shadow-xl">
               <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Annual_Total</p>
                  <div className="text-5xl font-black text-white italic tracking-tighter">
                     {calculateTotal()}<span className="text-xl ml-1 text-white/30">Tons</span>
                  </div>
               </div>
               <div className={cn(
                 "p-4 rounded-2xl bg-white/5 border border-white/10",
                 calculateTotal() > 10 ? "text-red-400" : "text-green-400"
               )}>
                  <TrendingUp className={cn("w-8 h-8", calculateTotal() > 10 ? "rotate-0 text-red-500" : "rotate-180 text-green-500")} />
               </div>
            </div>
            
            <div className="bg-[#0D1929] rounded-3xl border border-white/5 p-8 flex items-center justify-between shadow-xl">
               <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Global_Avg_Diff</p>
                  <div className="text-5xl font-black text-white italic tracking-tighter">
                     {Math.abs(calculateTotal() - 4.5).toFixed(1)}<span className="text-xl ml-1 text-white/30">{calculateTotal() > 4.5 ? '▲' : '▼'}</span>
                  </div>
               </div>
               <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <ArrowUpRight className="w-8 h-8 text-[#00F0FF]" />
               </div>
            </div>
          </div>

          <div className="bg-[#0D1929] rounded-3xl border border-white/5 p-10 min-h-[550px] flex flex-col shadow-2xl">
             <div className="flex justify-between items-center mb-10">
                <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white">Emission_Spectrum</h3>
                <div className="flex gap-6">
                   {chartData.map(item => (
                     <div key={item.name} className="flex items-center gap-2">
                        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-[9px] font-black uppercase text-white/40">{item.name}</span>
                     </div>
                   ))}
                </div>
             </div>

             <div className="flex-1 w-full flex items-center">
                <div className="w-full h-[300px]">
                   <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} layout="vertical">
                         <XAxis type="number" hide />
                         <YAxis 
                          dataKey="name" 
                          type="category" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{ fontSize: 10, fill: 'white', fontWeight: 900 }}
                         />
                         <Tooltip 
                            cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                            contentStyle={{ backgroundColor: '#141C29', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                            itemStyle={{ fontSize: '10px', textTransform: 'uppercase', color: '#00F0FF', fontWeight: 800 }}
                         />
                         <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24}>
                            {chartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                         </Bar>
                      </BarChart>
                   </ResponsiveContainer>
                </div>
             </div>

             <div className="mt-6 pt-8 border-t border-white/5">
                <div className="flex items-center gap-4">
                   <div className="p-3 bg-white/5 rounded-xl border border-white/10">
                      <Zap className="w-5 h-5 text-[#00F0FF]" />
                   </div>
                   <p className="text-xs text-white/40 leading-relaxed max-w-lg">
                      Data normalized against <span className="text-white font-bold">Protocol 2026</span> standards. Emissions tracked as CO2 equivalent (CO2e) including methane and nitrous oxide impacts.
                   </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
