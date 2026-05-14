import { motion } from "motion/react";
import { Shield, Map, Zap, WifiOff } from "lucide-react";
import { GlassCard, SectionHeader } from "./Common";

export default function ExtraShowcase() {
  return (
    <section className="py-24 px-6 space-y-24 bg-[#070B11]/50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeader 
            title="Emergency Response" 
            subtitle="Rapid. Coordinated. Lethal to Chaos."
          />
          <p className="text-lg text-white/60 mb-8 leading-relaxed">
            When minutes matter, Climora orchestrates response protocols across local agencies, 
            NGOs, and volunteers instantly. Our platform provides a single source of truth 
            for the most chaotic situations.
          </p>
          <div className="space-y-4">
            {[
              { icon: Map, text: "Dynamic Evacuation Mapping" },
              { icon: Zap, text: "Resource Allocation Optimization" },
              { icon: Shield, text: "Critical Infrastructure Hardening Advice" }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 text-white/80"
              >
                <div className="w-8 h-8 rounded bg-[#00F0FF]/10 flex items-center justify-center">
                   <item.icon className="w-4 h-4 text-[#00F0FF]" />
                </div>
                <span>{item.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
           <GlassCard className="aspect-square flex items-center justify-center flex-col gap-4 text-center">
              <div className="text-4xl font-mono text-white">0</div>
              <div className="text-[10px] text-[#00F0FF] uppercase tracking-widest">Lives Lost Goal</div>
           </GlassCard>
           <GlassCard className="aspect-square flex items-center justify-center flex-col gap-4 text-center mt-8">
              <div className="text-4xl font-mono text-white">421s</div>
              <div className="text-[10px] text-[#00F0FF] uppercase tracking-widest">Avg Response Save</div>
           </GlassCard>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center lg:flex-row-reverse">
        <div className="lg:order-2">
          <SectionHeader 
            title="Offline resilience" 
            subtitle="Connectivity: Optional. Safety: Mandatory."
          />
          <p className="text-lg text-white/60 mb-8 leading-relaxed">
            Disasters don't wait for a signal. Climora's PWA technology ensures that critical 
            maps, protocols, and data are stored locally and synced via mesh networking when 
            traditional infrastructure fails.
          </p>
          <div className="p-4 rounded-xl border border-orange-500/20 bg-orange-500/5 flex items-start gap-4">
            <WifiOff className="w-6 h-6 text-orange-400 shrink-0 mt-1" />
            <div>
              <h4 className="text-white font-bold">Mesh Sync Mode</h4>
              <p className="text-sm text-white/50">Device-to-device synchronization when the global grid is unreachable.</p>
            </div>
          </div>
        </div>
        <div className="lg:order-1 flex justify-center">
           <div className="relative w-full max-w-sm aspect-[9/16] rounded-3xl border-4 border-white/10 bg-[#0A111A] overflow-hidden shadow-2xl">
              <div className="absolute top-0 inset-x-0 h-6 bg-white/5 flex justify-center items-center gap-1">
                 <div className="w-12 h-1 bg-white/20 rounded-full" />
              </div>
              <div className="p-6 pt-12 space-y-6">
                <div className="h-6 w-1/2 bg-white/10 rounded" />
                <div className="h-32 w-full bg-[#00F0FF]/5 rounded-xl border border-[#00F0FF]/10 flex items-center justify-center">
                   <WifiOff className="w-12 h-12 text-[#00F0FF]/20" />
                </div>
                <div className="space-y-4">
                  <div className="h-4 w-full bg-white/5 rounded" />
                  <div className="h-4 w-full bg-white/5 rounded" />
                  <div className="h-4 w-3/4 bg-white/5 rounded" />
                </div>
                <div className="mt-auto h-12 w-full bg-orange-500/20 rounded-lg border border-orange-500/40" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
           </div>
        </div>
      </div>
    </section>
  );
}
