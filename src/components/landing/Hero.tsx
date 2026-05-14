import { motion } from "motion/react";
import { useNavigate } from "react-router-dom";
import GlobeScene from "./GlobeScene";
import { Activity, Radio, AlertTriangle } from "lucide-react";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center px-6 pt-20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-[#00F0FF]/30 bg-[#00F0FF]/10 backdrop-blur-md"
          >
            <Radio className="w-4 h-4 text-[#00F0FF] animate-pulse" />
            <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#00F0FF]">System Active: v2.4.0</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[0.95]">
              AI-POWERED <br />
              <span className="text-[#00F0FF]">DISASTER</span> <br />
              INTELLIGENCE
            </h1>
            <p className="text-lg md:text-xl text-white/60 max-w-lg leading-relaxed font-light">
              Predict. Prepare. Protect. The world's most advanced planetary monitoring platform 
              powered by neural climate modeling.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => navigate('/dashboard')}
              className="px-8 py-4 bg-[#00F0FF] text-[#05070A] font-bold rounded-lg hover:shadow-[0_0_30px_rgba(0,240,255,0.4)] transition-all active:scale-95"
            >
              Launch Dashboard
            </button>
            <button 
              onClick={() => navigate('/map')}
              className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-lg hover:bg-white/10 transition-all backdrop-blur-md flex items-center gap-3"
            >
              View Live Alerts
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="grid grid-cols-3 gap-8 pt-8 border-t border-white/5"
          >
            <div>
              <div className="text-2xl font-bold text-white tracking-tight">2.4ms</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Latency</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white tracking-tight">99.9%</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Uptime</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white tracking-tight">12.8P</div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Data Pro.</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="relative aspect-square"
        >
          <div className="absolute inset-0 bg-blue-500/10 rounded-full blur-[100px] scale-75" />
          <GlobeScene />
        </motion.div>
      </div>
    </section>
  );
}
