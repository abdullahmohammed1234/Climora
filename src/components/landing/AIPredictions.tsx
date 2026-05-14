import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { GlassCard, SectionHeader } from "./Common";
import { Brain, Cpu, Network, BarChart3, CheckCircle2 } from "lucide-react";

export default function AIPredictions() {
  const [isProcessing, setIsProcessing] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setIsProcessing(false);
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 5;
      });
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title="AI ENGINE" 
        subtitle="Predicting the Unpredictable"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlassCard className="lg:col-span-2 overflow-hidden flex flex-col md:flex-row gap-8 items-center bg-gradient-to-br from-blue-900/20 to-transparent border-blue-500/20">
          <div className="space-y-6 flex-1">
            <h3 className="text-2xl font-bold text-white">Neural Climate Engine</h3>
            <p className="text-white/60">
              Our proprietary neural network processes over 150 million data points per second from 
              IoT sensors, satellite imagery, and historical records to create a dynamic model 
              of the earth's climate.
            </p>
            <div className="flex gap-4">
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <Brain className="w-5 h-5 text-blue-400" />
              </div>
              <div className="p-3 rounded-lg bg-cyan-500/10 border border-cyan-500/20">
                <Cpu className="w-5 h-5 text-cyan-400" />
              </div>
              <div className="p-3 rounded-lg bg-indigo-500/10 border border-indigo-500/20">
                <Network className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
          </div>
          
          <div className="flex-1 w-full relative">
            <div className="aspect-video rounded-xl bg-[#0A0F16] border border-white/5 p-4 flex flex-col gap-2 overflow-hidden">
               {/* Mock AI Visualization / Illustration */}
               <div className="flex-1 flex flex-col justify-center items-center relative gap-2">
                 {isProcessing ? (
                   <div className="w-full flex flex-col gap-2">
                     {[...Array(6)].map((_, i) => (
                       <motion.div
                         key={i}
                         initial={{ scaleX: 0 }}
                         animate={{ scaleX: Math.random() * 0.5 + 0.4 }}
                         transition={{ 
                           repeat: Infinity, 
                           duration: 2, 
                           repeatType: "reverse", 
                           delay: i * 0.2 
                         }}
                         className="h-2 rounded-full origin-left bg-[#00F0FF]/20"
                       />
                     ))}
                   </div>
                 ) : (
                   <motion.div 
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center"
                   >
                     <div className="relative">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                          className="w-24 h-24 rounded-full border border-green-500/20 border-t-green-500/60"
                        />
                        <motion.div 
                          animate={{ rotate: -360 }}
                          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                          className="absolute inset-0 w-24 h-24 rounded-full border border-green-500/10 border-b-green-500/40 p-2"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                           <div className="w-12 h-12 bg-green-500/20 rounded-full blur-xl animate-pulse" />
                           <Network className="w-8 h-8 text-green-400 absolute" />
                        </div>
                     </div>
                     <motion.p 
                       initial={{ y: 10, opacity: 0 }}
                       animate={{ y: 0, opacity: 1 }}
                       transition={{ delay: 0.3 }}
                       className="text-[10px] text-green-400 mt-4 font-mono tracking-widest uppercase"
                     >
                       Logic Grid Stabilized
                     </motion.p>
                   </motion.div>
                 )}
               </div>
               
               <div className="mt-auto space-y-2">
                 <div className="flex justify-between text-[10px] uppercase tracking-widest transition-colors duration-500">
                    <span className={isProcessing ? "text-[#00F0FF]" : "text-green-400 flex items-center gap-1"}>
                      {isProcessing ? "Processing Waveform" : <><CheckCircle2 className="w-3 h-3" /> Synthesis Complete</>}
                    </span>
                    <span className={isProcessing ? "text-[#00F0FF]" : "text-green-400"}>
                      {isProcessing ? `${Math.floor(progress)}% Match` : "Verified"}
                    </span>
                 </div>
                 <div className="h-12 w-full relative bg-gradient-to-t from-[#00F0FF]/10 to-transparent rounded-lg border-t border-[#00F0FF]/30 overflow-hidden">
                    {!isProcessing && (
                      <motion.div 
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-green-500/20 to-transparent w-1/2"
                      />
                    )}
                 </div>
               </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className="flex flex-col justify-between">
          <BarChart3 className="w-12 h-12 text-[#00F0FF] mb-8" />
          <div>
            <h4 className="text-3xl font-bold text-white mb-2">94%</h4>
            <div className="text-[10px] uppercase tracking-[0.2em] text-[#00F0FF] font-bold mb-4">Accuracy Rating</div>
            <p className="text-white/60 text-sm">
              Consistently outperforming traditional meteorological models in short-term 
              extreme event prediction.
            </p>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
