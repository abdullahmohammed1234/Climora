import { motion } from "motion/react";
import { 
  ShieldAlert, 
  MapPin, 
  Phone, 
  Send,
  LifeBuoy,
  WifiOff,
  Users
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export default function SOSPage() {
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);

  const triggerSOS = () => {
    setIsSending(true);
    // Simulate SOS transmission
    setTimeout(() => {
      setIsSending(false);
      setSuccess(true);
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto space-y-8"
    >
      <header className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4" />
          Emergency Response Protocol
        </div>
        <h1 className="text-4xl font-bold tracking-tighter text-white uppercase italic">Critical SOS System</h1>
        <p className="text-slate-400 max-w-xl mx-auto">
          Immediate priority transmission of location and distress data to regional emergency nodes and community response teams.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
        {/* Main SOS Trigger */}
        <div className="space-y-6">
          <div className="glass rounded-3xl p-8 border-red-500/20 flex flex-col items-center justify-center space-y-8 bg-gradient-to-b from-red-500/5 to-transparent">
            <div className="relative">
              <div className={cn(
                "absolute inset-0 rounded-full bg-red-500 opacity-20 blur-xl animate-pulse",
                isSending && "animate-ping"
              )}></div>
              <button 
                onClick={triggerSOS}
                disabled={isSending || success}
                className={cn(
                  "relative w-48 h-48 rounded-full border-4 flex flex-col items-center justify-center transition-all active:scale-95 shadow-2xl overflow-hidden",
                  success 
                    ? "bg-green-500 border-green-400/50" 
                    : "bg-red-600 border-red-400/50 hover:bg-red-500 hover:scale-105"
                )}
              >
                {isSending ? (
                  <div className="space-y-2 flex flex-col items-center">
                    <div className="inline-block w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span className="text-white font-black uppercase text-xs tracking-widest">Transmitting</span>
                  </div>
                ) : success ? (
                  <div className="text-center">
                    <LifeBuoy className="w-12 h-12 text-white mx-auto mb-2" />
                    <span className="text-white font-black uppercase text-sm tracking-widest">Rescue Pending</span>
                  </div>
                ) : (
                  <>
                    <span className="text-white font-black text-4xl mb-1 italic">SOS</span>
                    <span className="text-white/60 font-bold text-[10px] uppercase tracking-tighter">Hold to Confirm</span>
                  </>
                )}
              </button>
            </div>

            <div className="text-center space-y-2">
              <div className="flex items-center justify-center gap-2 text-slate-500 text-xs font-mono">
                <MapPin className="w-3 h-3" />
                GPS: 51.5074° N, 0.1278° W (LONDON)
              </div>
              <p className="text-slate-500 text-[10px] uppercase tracking-widest">Encrypted Burst Signal via Satellite</p>
            </div>
          </div>

          {/* Circle of Safety */}
          <div className="bg-[#0D1929] rounded-2xl p-6 border border-[#00F0FF]/10 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-white uppercase tracking-widest flex items-center gap-2">
                <Users className="w-4 h-4 text-[#00F0FF]" /> Circle of Safety
              </h3>
              <button className="text-[9px] font-black text-[#00F0FF] uppercase border border-[#00F0FF]/30 px-2 py-1 rounded hover:bg-[#00F0FF]/10 transition-colors">Manage +</button>
            </div>
            <p className="text-[10px] text-white/30 uppercase leading-relaxed font-medium">
              These contacts receive live location updates via SMS/WhatsApp when your SOS is active.
            </p>
            <div className="space-y-2">
              {[
                { name: 'Sarah (Sister)', status: 'Verified' },
                { name: 'Mike (Neighbor)', status: 'Awaiting Ack' },
              ].map((contact, i) => (
                <div key={i} className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="text-xs font-bold text-white/80">{contact.name}</span>
                  <span className={cn(
                    "text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-tighter",
                    contact.status === 'Verified' ? "bg-green-500/10 text-green-400" : "bg-amber-500/10 text-amber-400"
                  )}>{contact.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Offline & Helper Options */}
        <div className="space-y-6">
          <div className="bg-[#0D1929] rounded-2xl p-6 border border-[#00F0FF]/10 space-y-5 shadow-2xl">
            <h3 className="text-sm font-black text-white flex items-center gap-2 uppercase tracking-[0.1em]">
              <WifiOff className="w-5 h-5 text-[#00F0FF]" />
              Offline Emergency Toolkit
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <button className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-[#00F0FF]/30 hover:bg-[#00F0FF]/5 transition-all group shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] glow-cyan">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-black text-white uppercase tracking-tighter italic">Locate Shelter</p>
                    <p className="text-[10px] text-white/30 font-mono uppercase tracking-[0.1em]">Local Regional Mesh Data</p>
                  </div>
                </div>
                <Send className="w-5 h-5 text-white/10 group-hover:text-[#00F0FF] transition-colors" />
              </button>
              
              <button className="flex items-center justify-between p-5 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 hover:bg-amber-500/5 transition-all group shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 border border-amber-500/20">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-black text-white uppercase tracking-tighter italic">Tactical Mesh Pulse</p>
                    <p className="text-[10px] text-white/30 font-mono uppercase tracking-[0.1em]">Low-Bandwidth Satellite Link</p>
                  </div>
                </div>
                <Send className="w-5 h-5 text-white/10 group-hover:text-amber-500 transition-colors" />
              </button>
            </div>
          </div>

          <div className="bg-[#0D1929] rounded-2xl p-6 border border-[#00F0FF]/10 shadow-lg">
            <h3 className="text-xs font-black text-white mb-6 uppercase tracking-[0.3em] italic">Signal Infrastructure</h3>
            <div className="space-y-4">
              {[
                { label: "Emergency Beacon", status: "Active", color: "bg-green-500" },
                { label: "Satellite Mesh", status: "Searching...", color: "bg-amber-500" },
                { label: "LTE Cluster", status: "Offline", color: "bg-white/10" },
              ].map((sub, i) => (
                <div key={i} className="flex items-center justify-between py-2.5 border-b border-white/5 last:border-0">
                  <span className="text-[10px] text-white/40 uppercase font-mono tracking-widest">{sub.label}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold text-white tracking-widest">{sub.status}</span>
                    <div className={cn("w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]", sub.color)}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
