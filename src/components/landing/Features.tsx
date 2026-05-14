import { motion } from "motion/react";
import { ArrowRight, Activity, Zap, Shield, Database } from "lucide-react";
import { GlassCard, SectionHeader } from "./Common";
import { cn } from "@/src/lib/utils";

const features = [
  {
    title: "AI Forecasting",
    description: "Deep learning models predict extreme weather events up to 72 hours in advance with 94% accuracy.",
    icon: Activity,
    color: "text-blue-400"
  },
  {
    title: "Real-time Response",
    description: "Automated alert systems and coordination protocols for rapid emergency deployment.",
    icon: Zap,
    color: "text-[#00F0FF]"
  },
  {
    title: "Global Grid",
    description: "Multi-satellite network monitoring atmospheric shifts across the entire planetary surface.",
    icon: Shield,
    color: "text-indigo-400"
  },
  {
    title: "Predictive Analytics",
    description: "Analysis of historical data patterns to identify emerging climate risks and long-term trends.",
    icon: Database,
    color: "text-cyan-400"
  }
];

export default function Features() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <SectionHeader 
        title="capabilities" 
        subtitle="Unparalleled Disaster Intelligence"
        centered
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((feature, i) => (
          <GlassCard key={feature.title} delay={i * 0.1}>
            <feature.icon className={cn("w-10 h-10 mb-4", feature.color)} />
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">{feature.description}</p>
            <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#00F0FF] hover:translate-x-2 transition-transform">
              Learn more <ArrowRight className="w-3 h-3" />
            </button>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
