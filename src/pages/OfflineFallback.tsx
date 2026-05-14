import React from 'react';
import { motion } from 'motion/react';
import { WifiOff, AlertTriangle, Shield, HardDrive, RefreshCcw } from 'lucide-react';

const OfflineFallback = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="w-24 h-24 bg-red-500/10 rounded-3xl flex items-center justify-center border border-red-500/20 mb-8"
      >
        <WifiOff className="w-12 h-12 text-red-500" />
      </motion.div>

      <h1 className="text-3xl font-black text-white italic tracking-tighter mb-4 uppercase">
        Connection Severed
      </h1>
      <p className="text-white/40 max-w-md mx-auto mb-12 uppercase text-[11px] font-mono tracking-widest leading-relaxed">
        You are currently operating in local mesh mode. Most critical emergency services and survival guides are still accessible via your local system cache.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        <div className="p-6 bg-[#0D1929] border border-white/5 rounded-3xl text-left flex items-start gap-4">
          <div className="p-3 bg-[#0CF]/10 rounded-xl">
             <Shield className="w-6 h-6 text-[#0CF]" />
          </div>
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-tight mb-1">SOS Protocol</h3>
            <p className="text-[10px] text-white/30 uppercase tracking-wider">Background sync active. Your SOS payloads will transmit as soon as bridge connectivity is restored.</p>
          </div>
        </div>

        <div className="p-6 bg-[#0D1929] border border-white/5 rounded-3xl text-left flex items-start gap-4">
          <div className="p-3 bg-amber-500/10 rounded-xl">
             <HardDrive className="w-6 h-6 text-amber-500" />
          </div>
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-tight mb-1">Cached Intelligence</h3>
            <p className="text-[10px] text-white/30 uppercase tracking-wider">Access downloaded survival kits, shelter maps, and first-aid protocols in the Offline Toolkit.</p>
          </div>
        </div>
      </div>

      <div className="mt-12 flex flex-col md:flex-row gap-4">
        <button 
          onClick={() => window.location.reload()}
          className="px-8 py-4 bg-[#00F0FF] text-[#05070A] rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:scale-105 transition-all flex items-center gap-3"
        >
          <RefreshCcw className="w-4 h-4" />
          Reconnect
        </button>
        <button 
          onClick={() => window.location.href = '/toolkit'}
          className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.2em] hover:bg-white/10 transition-all flex items-center gap-3"
        >
          Go to Offline Toolkit
        </button>
      </div>

      <div className="mt-12 flex items-center gap-3 px-4 py-2 bg-red-600/10 border border-red-600/20 rounded-full">
        <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse" />
        <span className="text-[9px] font-mono text-red-400 font-bold uppercase tracking-widest">CRITICAL_MODE: ACTIVE_OFFLINE_MESH</span>
      </div>
    </div>
  );
};

export default OfflineFallback;
