import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  WifiOff, 
  Map as MapIcon, 
  Radio, 
  Battery, 
  LifeBuoy, 
  Zap, 
  MessageSquare, 
  Download, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  ChevronRight,
  Shield,
  Smartphone,
  MapPin,
  ClipboardCheck,
  MoreVertical,
  Activity,
  Droplets,
  BriefcaseMedical,
  Home,
  BellRing
} from 'lucide-react';
import { cn } from '../lib/utils';

// --- Types ---
interface Resource {
  id: string;
  title: string;
  category: 'Survival' | 'Medical' | 'Shelter' | 'Maps';
  description: string;
  content: string;
  downloaded: boolean;
}

// --- Mock Data ---
const SURVIVAL_GUIDES: Resource[] = [
  {
    id: 's1',
    title: 'Water Purification',
    category: 'Survival',
    description: 'Emergency methods to make water safe for drinking.',
    content: '1. Filter large particles. 2. Boil for at least 1 minute. 3. Use purification tablets if available. 4. Distillation as a last resort.',
    downloaded: true
  },
  {
    id: 's2',
    title: 'Emergency Shelter Building',
    category: 'Survival',
    description: 'Constructing temporary protection from elements.',
    content: 'Find a natural hollow or use a lean-to structure. Insulate the floor with dry leaves. Avoid flood plains and dead trees.',
    downloaded: false
  }
];

const FIRST_AID: Resource[] = [
  {
    id: 'f1',
    title: 'Treating Shock',
    category: 'Medical',
    description: 'Immediate response for trauma-induced shock.',
    content: 'Lay the person down. Keep them warm and comfortable. Loosen tight clothing. Do not give fluids if they are unconscious.',
    downloaded: true
  }
];

const SHELTERS = [
  { id: 'sh1', name: 'Sector 4 Community Bunker', status: 'OPEN', distance: '1.2km', capacity: '85%' },
  { id: 'sh2', name: 'Highlands Safety Node', status: 'READY', distance: '3.5km', capacity: '20%' },
];

const EMERGENCY_CHECKLIST = [
  { id: 1, label: '3-Day Water Supply (3L/day)', checked: true },
  { id: 2, label: 'Non-perishable food items', checked: true },
  { id: 3, label: 'Flashlight & Extra Batteries', checked: false },
  { id: 4, label: 'First Aid Kit (Complete)', checked: true },
  { id: 5, label: 'Solar/Crank Power Bank', checked: false },
];

// --- Components ---

const StatusBadge = ({ label, active }: { label: string; active: boolean }) => (
  <div className={cn(
    "flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border",
    active ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-red-500/10 text-red-400 border-red-500/20"
  )}>
    <div className={cn("w-1.5 h-1.5 rounded-full animate-pulse", active ? "bg-green-400 shadow-[0_0_8px_#4ade80]" : "bg-red-400 shadow-[0_0_8px_#f87171]")} />
    {label}
  </div>
);

export default function OfflineSolutions() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncing, setSyncing] = useState(false);
  const [lightweightMode, setLightweightMode] = useState(false);
  const [downloadedCount, setDownloadedCount] = useState(12);
  const [activeTab, setActiveTab] = useState<'guides' | 'sms' | 'shelter' | 'checklist' | 'mesh'>('guides');
  
  // SMS States
  const [smsPhone, setSmsPhone] = useState('');
  const [smsMessage, setSmsMessage] = useState('');
  const [smsLoading, setSmsLoading] = useState(false);
  const [smsStatus, setSmsStatus] = useState<{ type: 'success' | 'error', message: string } | null>(null);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleSync = async () => {
    setSyncing(true);
    // Simulate sync
    await new Promise(r => setTimeout(r, 2000));
    setDownloadedCount(15);
    setSyncing(false);
  };

  const handleSendSOS = async () => {
    if (!smsPhone) return setSmsStatus({ type: 'error', message: 'Phone number required' });
    setSmsLoading(true);
    try {
      const res = await fetch('/api/sms/sos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          phone: smsPhone, 
          message: smsMessage || "Emergency detected at user location",
          location: "Sector 04, Rural Highlands" 
        })
      });
      const data = await res.json();
      if (data.success) {
        setSmsStatus({ type: 'success', message: 'SOS SMS Sent Successfully' });
        setSmsMessage('');
      } else {
        setSmsStatus({ type: 'error', message: data.error || 'Failed to send' });
      }
    } catch (err) {
      setSmsStatus({ type: 'error', message: 'Network or configuration error' });
    } finally {
      setSmsLoading(false);
    }
  };

  const handleSubscribe = async () => {
    if (!smsPhone) return setSmsStatus({ type: 'error', message: 'Phone number required' });
    setSmsLoading(true);
    try {
      const res = await fetch('/api/sms/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone: smsPhone, sector: '04' })
      });
      const data = await res.json();
      if (data.success) {
        setSmsStatus({ type: 'success', message: 'Subscription confirmed via SMS' });
      } else {
        setSmsStatus({ type: 'error', message: data.error || 'Failed to subscribe' });
      }
    } catch (err) {
      setSmsStatus({ type: 'error', message: 'Network or configuration error' });
    } finally {
      setSmsLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "max-w-6xl mx-auto space-y-8 pb-20 px-4",
        lightweightMode && "font-mono"
      )}
    >
      {/* Header & Status Bar */}
      <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0D1929] border border-white/5 p-6 rounded-3xl">
        <div className="flex gap-4 items-center">
          <div className="w-14 h-14 bg-[#00F0FF]/10 rounded-2xl flex items-center justify-center border border-[#00F0FF]/20">
            <Radio className="w-8 h-8 text-[#00F0FF]" />
          </div>
          <div>
            <h1 className="text-3xl font-black italic text-white tracking-tighter">OFFLINE & RURAL MESH</h1>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mt-1 font-bold">Resilient Resource Network v2.1</p>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <StatusBadge label={isOnline ? "Cloud Connected" : "Local-Only Mode"} active={isOnline} />
          <div className="h-4 w-px bg-white/10 hidden sm:block mx-2" />
          <div className="flex items-center gap-4">
            <div className="text-right">
              <span className="block text-[8px] text-white/30 uppercase font-black font-semibold">Mesh Storage</span>
              <span className="text-sm font-mono font-bold text-[#00F0FF]">{downloadedCount} Modules</span>
            </div>
            <button 
              onClick={handleSync}
              disabled={syncing}
              className={cn(
                "p-3 rounded-xl border transition-all",
                syncing ? "bg-white/5 border-white/10 text-white/20 animate-spin" : "bg-[#00F0FF]/10 border-[#00F0FF]/20 text-[#00F0FF] hover:bg-[#00F0FF]/20 cursor-pointer"
              )}
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-4">
          {[
            { id: 'guides', label: 'Survival Guides', icon: LifeBuoy },
            { id: 'sms', label: 'SMS Response', icon: Smartphone },
            { id: 'shelter', label: 'Nearby Shelters', icon: Home },
            { id: 'checklist', label: 'Emergency Kit', icon: ClipboardCheck },
            { id: 'mesh', label: 'P2P Mesh Network', icon: Zap },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-2xl border transition-all group",
                activeTab === tab.id 
                  ? "bg-[#00F0FF] border-[#00F0FF] text-[#05070A] shadow-[0_0_20px_rgba(0,240,255,0.2)]" 
                  : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10 hover:text-white"
              )}
            >
              <div className="flex items-center gap-4">
                <tab.icon className="w-5 h-5" />
                <span className="text-[11px] font-black uppercase tracking-widest">{tab.label}</span>
              </div>
              <ChevronRight className={cn("w-4 h-4 transition-transform", activeTab === tab.id ? "translate-x-1" : "opacity-0")} />
            </button>
          ))}

          <div className="pt-6 border-t border-white/5 mt-8">
            <label className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <Activity className="w-4 h-4 text-orange-400" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/60">Lightweight UI</span>
              </div>
              <input 
                type="checkbox" 
                checked={lightweightMode}
                onChange={(e) => setLightweightMode(e.target.checked)}
                className="hidden"
              />
              <div className={cn(
                "w-10 h-5 rounded-full p-1 transition-colors",
                lightweightMode ? "bg-orange-500" : "bg-white/20"
              )}>
                <div className={cn(
                  "w-3 h-3 bg-white rounded-full transition-transform",
                  lightweightMode ? "translate-x-5" : "translate-x-0"
                )} />
              </div>
            </label>
            <p className="text-[9px] text-white/20 mt-3 px-2 leading-relaxed italic">
              * Redraws UI with high-contrast, text-only primitives to conserve battery and viewport bandwidth.
            </p>
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="lg:col-span-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {activeTab === 'guides' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-6 bg-[#0CF]/5 border border-[#0CF]/10 rounded-3xl">
                      <div className="flex items-center gap-3 mb-4">
                        <Droplets className="w-5 h-5 text-[#00F0FF]" />
                        <h3 className="text-sm font-black text-white uppercase tracking-wider">Water & Food</h3>
                      </div>
                      <div className="space-y-3">
                        {SURVIVAL_GUIDES.filter(g => g.category === 'Survival').map(guide => (
                          <details key={guide.id} className="group bg-white/5 border border-white/5 rounded-xl transition-all hover:border-white/10">
                            <summary className="p-4 cursor-pointer flex justify-between items-center list-none">
                              <span className="text-[11px] font-bold text-white/80 uppercase tracking-wide">{guide.title}</span>
                              <ChevronRight className="w-4 h-4 text-white/20 transition-transform group-open:rotate-90" />
                            </summary>
                            <div className="px-4 pb-4 border-t border-white/5 pt-4 text-xs text-white/40 leading-relaxed">
                              {guide.content}
                            </div>
                          </details>
                        ))}
                      </div>
                    </div>

                    <div className="p-6 bg-red-500/5 border border-red-500/10 rounded-3xl">
                      <div className="flex items-center gap-3 mb-4">
                        <BriefcaseMedical className="w-5 h-5 text-red-400" />
                        <h3 className="text-sm font-black text-white uppercase tracking-wider">Medical Protocols</h3>
                      </div>
                      <div className="space-y-3">
                        {FIRST_AID.map(guide => (
                          <details key={guide.id} className="group bg-white/5 border border-white/5 rounded-xl transition-all hover:border-white/10">
                            <summary className="p-4 cursor-pointer flex justify-between items-center list-none">
                              <span className="text-[11px] font-bold text-white/80 uppercase tracking-wide">{guide.title}</span>
                              <ChevronRight className="w-4 h-4 text-white/20 transition-transform group-open:rotate-90" />
                            </summary>
                            <div className="px-4 pb-4 border-t border-white/5 pt-4 text-xs text-white/40 leading-relaxed">
                              {guide.content}
                            </div>
                          </details>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 bg-[#0D1929] border border-white/5 rounded-3xl">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-3">
                        <MapIcon className="w-5 h-5 text-amber-400" />
                        <h3 className="text-sm font-black text-white uppercase tracking-wider">Offline Map Fragments</h3>
                      </div>
                      <span className="text-[9px] font-mono text-white/30">CACHED_VERSION_4.2.1</span>
                    </div>
                    <div className="aspect-video w-full bg-[#05070A] rounded-2xl border border-white/10 relative overflow-hidden flex items-center justify-center group overflow-hidden">
                      <div className="absolute inset-0 opacity-20 pointer-events-none grid grid-cols-12 grid-rows-12">
                        {Array.from({ length: 144 }).map((_, i) => (
                          <div key={i} className="border-[0.5px] border-white/20" />
                        ))}
                      </div>
                      <div className="z-10 text-center">
                        <MapPin className="w-12 h-12 text-[#00F0FF] mx-auto mb-4 animate-bounce" />
                        <p className="text-[10px] font-mono text-white/50 uppercase tracking-widest">Topological Cache: Sector 04 - Rural Highlands</p>
                        <button className="mt-4 px-6 py-2 bg-white/5 border border-white/10 rounded-full text-[9px] font-black uppercase text-white hover:bg-[#00F0FF]/20 hover:text-[#00F0FF] transition-all">
                          Expand Tactical Grid
                        </button>
                      </div>
                      <div className="absolute bottom-4 left-4 bg-black/80 p-2 rounded-lg border border-white/10">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          <span className="text-[8px] font-mono text-white">4 Satellite Fixes</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'sms' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="p-6 bg-red-500/10 border border-red-500/20 rounded-3xl">
                      <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-red-500" /> Panic SMS Protocol
                      </h3>
                      <p className="text-[10px] text-white/50 mb-6 uppercase leading-relaxed">
                        Immediately triggers a tactical SOS payload to local response centers via Climora Mesh integration.
                      </p>
                      <div className="space-y-4">
                        <input 
                          type="tel" 
                          placeholder="TRUSTED_CONTACT_PHONE"
                          value={smsPhone}
                          onChange={(e) => setSmsPhone(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-[10px] font-mono text-white outline-none focus:border-red-500/50"
                        />
                        <textarea 
                          placeholder="ADDITIONAL_SITUATION_INTEL..."
                          value={smsMessage}
                          onChange={(e) => setSmsMessage(e.target.value)}
                          className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-[10px] font-mono text-white outline-none h-24 resize-none focus:border-red-500/50"
                        />
                        <button 
                          onClick={handleSendSOS}
                          disabled={smsLoading}
                          className="w-full bg-red-600 hover:bg-red-500 text-white font-black py-4 rounded-2xl uppercase text-[11px] tracking-widest shadow-lg shadow-red-900/20 active:scale-[0.98] transition-all disabled:opacity-50"
                        >
                          {smsLoading ? "TRANSMITTING..." : "FIRE SOS PAYLOAD"}
                        </button>
                      </div>
                    </div>

                    <div className="p-6 bg-[#0CF]/5 border border-[#0CF]/10 rounded-3xl">
                      <h3 className="text-sm font-black text-white uppercase tracking-widest mb-4 flex items-center gap-2">
                        <BellRing className="w-4 h-4 text-[#00F0FF]" /> Alert Subscriptions
                      </h3>
                      <p className="text-[10px] text-white/50 mb-6 uppercase leading-relaxed">
                        Subscribe for zero-bandwidth SMS alerts triggered by AI disaster detection models.
                      </p>
                      <div className="space-y-4">
                        <div className="p-4 bg-white/5 border border-white/5 rounded-2xl flex items-center justify-between">
                          <span className="text-[10px] font-bold text-white/60">Current Sector</span>
                          <span className="text-[10px] font-mono text-[#00F0FF]">S_04_HIGHLANDS</span>
                        </div>
                        <button 
                          onClick={handleSubscribe}
                          disabled={smsLoading}
                          className="w-full bg-[#00F0FF]/10 hover:bg-[#00F0FF]/25 border border-[#00F0FF]/30 text-[#00F0FF] font-black py-4 rounded-2xl uppercase text-[11px] tracking-widest transition-all disabled:opacity-50"
                        >
                          {smsLoading ? "PROCESSING..." : "ACTIVATE SMS ALERTS"}
                        </button>
                        {smsStatus && (
                          <div className={cn(
                            "p-3 rounded-xl text-[9px] font-bold uppercase text-center",
                            smsStatus.type === 'success' ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"
                          )}>
                            {smsStatus.message}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-[#090E14] border border-white/5 p-6 rounded-3xl flex flex-col md:flex-row items-center gap-6">
                    <div className="p-4 bg-white/5 rounded-2xl shrink-0">
                      <div className="w-10 h-10 border-2 border-dashed border-white/20 rounded-full flex items-center justify-center">
                        <div className="w-2 h-2 bg-[#00F0FF] rounded-full animate-ping" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xs font-black text-white uppercase mb-1">Lo-Band Mesh Overlay</h4>
                      <p className="text-[10px] text-white/30 leading-relaxed uppercase">
                        This system uses local GSM bridges and Climora Satellite relays to provide ultra-resilient communication for rural zones with zero data coverage.
                      </p>
                    </div>
                    <div className="flex gap-2">
                       <Shield className="w-5 h-5 text-green-400 opacity-20" />
                       <Smartphone className="w-5 h-5 text-[#00F0FF] opacity-20" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'shelter' && (
                <div className="space-y-6">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {SHELTERS.map(shelter => (
                      <div key={shelter.id} className="bg-[#0D1929] border border-white/5 p-6 rounded-3xl group hover:border-[#00F0FF]/30 transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="p-3 bg-white/5 rounded-xl text-[#00F0FF]">
                            <Home className="w-6 h-6" />
                          </div>
                          <span className={cn(
                            "text-[8px] font-black px-2 py-0.5 rounded border uppercase tracking-widest",
                            shelter.status === 'OPEN' ? "bg-green-500/10 text-green-400 border-green-500/20" : "bg-[#0CF]/10 text-[#0CF] border-[#0CF]/20"
                          )}>
                            {shelter.status}
                          </span>
                        </div>
                        <h3 className="text-sm font-black text-white mb-1">{shelter.name}</h3>
                        <p className="text-[10px] text-white/30 uppercase font-mono mb-4">{shelter.distance} • GPS FIX: 34.05, -118.24</p>
                        
                        <div className="space-y-2 mb-6">
                           <div className="flex justify-between items-center text-[9px] uppercase font-bold text-white/40">
                             <span>Occupancy</span>
                             <span>{shelter.capacity}</span>
                           </div>
                           <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                             <div 
                               className="h-full bg-gradient-to-r from-[#00F0FF] to-[#0090FF]" 
                               style={{ width: shelter.capacity }}
                             />
                           </div>
                        </div>
                        
                        <button className="w-full py-2 bg-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest text-white/80 hover:bg-[#00F0FF] hover:text-[#05070A] transition-all">
                          Get Directions (Offline)
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'mesh' && (
                <div className="space-y-6">
                  <div className="p-8 bg-[#0D1929] border border-white/5 rounded-3xl">
                    <div className="flex items-center gap-4 mb-8">
                      <div className="w-12 h-12 bg-[#00F0FF]/10 rounded-2xl flex items-center justify-center border border-[#00F0FF]/20">
                        <Radio className="w-6 h-6 text-[#00F0FF]" />
                      </div>
                      <div>
                        <h3 className="text-xl font-black text-white uppercase italic tracking-tighter">Bluetooth/Wi-Fi Direct P2P</h3>
                        <p className="text-[10px] text-white/30 uppercase tracking-widest mt-1">Mesh Protocol v4.0 • Zero-Infrastructure Link</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-[#00F0FF]/20 transition-all">
                        <Smartphone className="w-6 h-6 text-[#00F0FF] mb-4" />
                        <h4 className="text-xs font-black text-white uppercase mb-2 text-white/80">Device discovery</h4>
                        <p className="text-[10px] text-white/40 leading-relaxed uppercase">Activates high-gain Bluetooth & Wi-Fi Direct scanning to detect nearby nodes (up to 200m).</p>
                        <button className="mt-4 text-[9px] font-black text-[#00F0FF] underline uppercase tracking-widest">Enable Scanning</button>
                      </div>
                      <div className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-[#00F0FF]/20 transition-all">
                        <Zap className="w-6 h-6 text-amber-500 mb-4" />
                        <h4 className="text-xs font-black text-white uppercase mb-2 text-white/80">Daisy-Chain Link</h4>
                        <p className="text-[10px] text-white/40 leading-relaxed uppercase">Each device acts as a repeater, allowing data to hop across the community to reach a backhaul node.</p>
                      </div>
                      <div className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-[#00F0FF]/20 transition-all">
                        <MessageSquare className="w-6 h-6 text-green-500 mb-4" />
                        <h4 className="text-xs font-black text-white uppercase mb-2 text-white/80">Low-Latency Chat</h4>
                        <p className="text-[10px] text-white/40 leading-relaxed uppercase">Send emergency text-only payloads even when all cellular towers are completely non-functional.</p>
                      </div>
                    </div>

                    <div className="bg-black/40 border border-white/5 p-6 rounded-2xl">
                      <h4 className="text-xs font-black text-white uppercase mb-4 tracking-widest">Protocol Setup Procedure</h4>
                      <ol className="space-y-4">
                        {[
                          "Disable standard cellular data to conserve battery for mesh operations.",
                          "Enable 'Background Mesh Discovery' in individual app settings.",
                          "Pair with at least 3 neighbors to form a resilient triangular node group.",
                          "Verify that your local Climora micro-mesh ID is broadcasting successfully."
                        ].map((step, i) => (
                          <li key={i} className="flex gap-4 items-start">
                            <span className="w-5 h-5 rounded bg-white/10 flex items-center justify-center text-[10px] font-black text-[#00F0FF] shrink-0 mt-0.5">{i+1}</span>
                            <span className="text-[11px] text-white/60 font-medium leading-relaxed">{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>

                  <div className="p-6 bg-amber-500/10 border border-amber-500/20 rounded-3xl flex items-center gap-6">
                    <AlertTriangle className="w-10 h-10 text-amber-500 shrink-0" />
                    <div>
                      <h4 className="text-xs font-black text-white uppercase mb-1">Range Limitation Notice</h4>
                      <p className="text-[10px] text-white/50 leading-relaxed uppercase tracking-tighter">
                        P2P range depends on environmental occlusion. In dense vegetation or urban debris, range may drop below 50m. Place stationary repeaters on elevated terrain for maximum coverage.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'checklist' && (
                <div className="bg-[#0D1929] border border-white/5 rounded-3xl p-8 max-w-2xl mx-auto">
                  <div className="text-center mb-8">
                    <ClipboardCheck className="w-12 h-12 text-[#00F0FF] mx-auto mb-4 opacity-50" />
                    <h3 className="text-xl font-black text-white uppercase tracking-tighter italic">Critical Emergency Kit</h3>
                    <p className="text-[10px] text-white/30 uppercase mt-2">Inventory verification required every 30 days</p>
                  </div>
                  
                  <div className="space-y-3">
                    {EMERGENCY_CHECKLIST.map((item) => (
                      <div key={item.id} className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-[#00F0FF]/20 transition-all cursor-pointer group">
                        <div className={cn(
                          "w-6 h-6 rounded-lg flex items-center justify-center transition-all",
                          item.checked ? "bg-[#00F0FF] text-[#05070A]" : "bg-white/10 text-white/40 border border-white/10 group-hover:border-[#00F0FF]/40"
                        )}>
                          {item.checked && <CheckCircle2 className="w-4 h-4" />}
                        </div>
                        <span className={cn(
                          "text-[11px] font-bold uppercase tracking-wide",
                          item.checked ? "text-white" : "text-white/30"
                        )}>
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  <button className="w-full mt-8 py-4 bg-white/5 border border-dashed border-white/20 rounded-2xl text-[10px] font-black uppercase text-white/40 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 transition-all">
                    Register Custom Log Entry +
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Warning Toast */}
      {!isOnline && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-24 right-8 left-8 lg:left-auto lg:w-96 bg-red-600 p-4 rounded-2xl shadow-2xl z-[100] border border-red-400/30 flex items-center gap-4"
        >
          <AlertTriangle className="w-8 h-8 text-white animate-pulse shrink-0" />
          <div>
            <h4 className="text-xs font-black text-white uppercase tracking-tight">Active Connection Severed</h4>
            <p className="text-[10px] text-white/80 font-medium leading-tight">Switching to Satellite Mesh and Local Cached Database. Real-time insights may be delayed.</p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
