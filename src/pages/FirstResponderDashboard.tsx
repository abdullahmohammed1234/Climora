import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  MapPin, 
  Activity, 
  Users, 
  Clock, 
  ChevronRight,
  Search,
  Bell,
  Filter,
  CheckCircle2,
  AlertTriangle,
  Zap
} from 'lucide-react';
import { cn } from '../lib/utils';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapZoomControl } from '../components/MapZoomControl';

// Fix for leaflet marker icons
const markerIcon = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const markerShadow = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// --- Mock Data ---
const SOS_REQUESTS = [
  { id: '1', name: 'John Doe', location: [51.505, -0.09], priority: 'critical', time: '2m ago', message: 'Trapped in flooded basement', status: 'pending' },
  { id: '2', name: 'Maria Smith', location: [51.51, -0.1], priority: 'high', time: '5m ago', message: 'Injured during evacuation', status: 'dispatched' },
  { id: '3', name: 'Tech Park A', location: [51.49, -0.08], priority: 'medium', time: '12m ago', message: 'Micro-grid failure', status: 'resolved' },
];

export default function FirstResponderDashboard() {
  const [activeTab, setActiveTab] = useState<'map' | 'list'>('map');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSOS, setSelectedSOS] = useState<any>(null);

  // Map components as any for React 19 safety
  const MapContainerAny = MapContainer as any;
  const TileLayerAny = TileLayer as any;
  const MarkerAny = Marker as any;
  const CircleAny = Circle as any;

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-20 px-4">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex gap-4 items-center">
          <div className="w-14 h-14 bg-red-500/10 rounded-2xl flex items-center justify-center border border-red-500/20">
            <ShieldAlert className="w-8 h-8 text-red-500" />
          </div>
          <div>
            <h1 className="text-3xl font-black italic text-white tracking-tighter uppercase">Pulse Map Central</h1>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] mt-1 font-bold">Authority Response Node v3.4</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <div className="relative">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
             <input 
               type="text" 
               placeholder="SEARCH_BY_ID_OR_NAME..."
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="bg-[#0D1929] border border-white/10 rounded-xl py-3 pl-12 pr-6 text-[10px] font-mono text-white outline-none focus:border-red-500/50 w-64"
             />
           </div>
           <button className="p-3 bg-[#0D1929] border border-white/10 rounded-xl text-white/60 hover:text-white transition-colors relative">
             <Bell className="w-5 h-5" />
             <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-ping" />
           </button>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Active SOS', value: '14', icon: Activity, color: 'text-red-500' },
          { label: 'Dispatched', value: '08', icon: Users, color: 'text-[#00F0FF]' },
          { label: 'Avg Response', value: '4m 12s', icon: Clock, color: 'text-amber-500' },
          { label: 'Resolved Today', value: '43', icon: CheckCircle2, color: 'text-green-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-[#0D1929] border border-white/5 p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-4">
              <stat.icon className={cn("w-5 h-5", stat.color)} />
              <span className="text-[8px] font-mono text-white/20 uppercase tracking-widest">Live telemetry</span>
            </div>
            <div className="text-2xl font-black text-white italic tracking-tighter">{stat.value}</div>
            <div className="text-[9px] text-white/40 uppercase tracking-widest mt-1">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Main View Toggle */}
      <div className="flex gap-2 p-1 bg-[#0D1929] border border-white/5 rounded-2xl w-fit">
        <button 
          onClick={() => setActiveTab('map')}
          className={cn(
            "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
            activeTab === 'map' ? "bg-red-500 text-white shadow-lg shadow-red-900/20" : "text-white/40 hover:text-white"
          )}
        >
          Tactical Map
        </button>
        <button 
          onClick={() => setActiveTab('list')}
          className={cn(
            "px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all",
            activeTab === 'list' ? "bg-red-500 text-white shadow-lg shadow-red-900/20" : "text-white/40 hover:text-white"
          )}
        >
          Incident List
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-[700px]">
        {/* Left: Interactive Map or List */}
        <div className="lg:col-span-8 bg-[#0D1929] border border-white/5 rounded-3xl overflow-hidden relative">
          {activeTab === 'map' ? (
            <div className="w-full h-full z-0">
              <MapContainerAny center={[51.505, -0.09]} zoom={13} style={{ height: '100%', width: '100%' }} zoomControl={false}>
                <TileLayerAny
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />
                {SOS_REQUESTS.map((req: any) => (
                  <React.Fragment key={req.id}>
                    <MarkerAny position={req.location as [number, number]} eventHandlers={{ click: () => setSelectedSOS(req) }}>
                      <Popup>
                        <div className="p-2 space-y-2">
                           <h4 className="font-bold text-red-600">{req.name}</h4>
                           <p className="text-[10px] uppercase font-bold">{req.message}</p>
                           <span className="text-[8px] bg-red-100 p-1 rounded uppercase tracking-tighter">{req.priority}</span>
                        </div>
                      </Popup>
                    </MarkerAny>
                    {req.priority === 'critical' && (
                      <CircleAny 
                        center={req.location as [number, number]} 
                        pathOptions={{ color: 'red', fillColor: 'red', fillOpacity: 0.1 }} 
                        radius={500} 
                      />
                    )}
                  </React.Fragment>
                ))}
                <MapZoomControl />
              </MapContainerAny>
              
              {/* Overlay: Pulse Effect */}
              <div className="absolute top-6 left-6 z-[1000] bg-black/60 backdrop-blur-md p-4 rounded-2xl border border-white/10 pointer-events-none">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  <span className="text-[10px] font-black text-white uppercase tracking-widest">Scanning Active SOS Clusters</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-6 space-y-4 overflow-y-auto h-full scrollbar-thin scrollbar-thumb-white/10">
              {SOS_REQUESTS.map((req) => (
                <div 
                  key={req.id} 
                  onClick={() => setSelectedSOS(req)}
                  className={cn(
                    "p-6 rounded-2xl border transition-all cursor-pointer group",
                    selectedSOS?.id === req.id ? "bg-red-500/10 border-red-500/30" : "bg-white/5 border-white/5 hover:bg-white/10"
                  )}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        req.priority === 'critical' ? 'bg-red-500 animate-pulse' : 'bg-amber-500'
                      )} />
                      <h4 className="text-sm font-black text-white uppercase">{req.name}</h4>
                    </div>
                    <span className="text-[9px] font-mono text-white/30 tracking-widest uppercase">{req.time}</span>
                  </div>
                  <p className="text-xs text-white/60 mb-4 font-medium uppercase tracking-tight">{req.message}</p>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-black/40 border border-white/10 text-[9px] font-bold text-white/40 uppercase tracking-widest">
                      <MapPin className="w-3 h-3" />
                      Sector 04
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-black/40 border border-white/10 text-[9px] font-bold text-white/40 uppercase tracking-widest">
                      <Activity className="w-3 h-3" />
                      {req.priority}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Incident Details / Dispatch Control */}
        <div className="lg:col-span-4 space-y-6">
          <AnimatePresence mode="wait">
            {selectedSOS ? (
              <motion.div 
                key={selectedSOS.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-[#0D1929] border border-red-500/20 rounded-3xl p-8 h-full flex flex-col"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="p-4 bg-red-500/10 rounded-2xl text-red-500">
                    <AlertTriangle className="w-8 h-8" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[8px] text-white/30 uppercase font-black">Ticket ID</span>
                    <span className="text-xs font-mono font-bold text-white tracking-widest">SOS-{selectedSOS.id.padStart(4, '0')}</span>
                  </div>
                </div>

                <div className="space-y-6 flex-1">
                  <div>
                    <h3 className="text-xl font-black text-white italic uppercase tracking-tighter">{selectedSOS.name}</h3>
                    <p className="text-[10px] text-red-400 uppercase font-bold tracking-[0.2em] mt-1">Priority: {selectedSOS.priority}</p>
                  </div>

                  <div className="p-4 bg-black/40 rounded-2xl border border-white/5 space-y-3">
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="uppercase font-bold text-white/30 tracking-widest font-mono">Location</span>
                      <span className="text-white/80 font-mono">51.505, -0.09</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="uppercase font-bold text-white/30 tracking-widest font-mono">Status</span>
                      <span className="text-white/80 uppercase font-bold text-amber-500">{selectedSOS.status}</span>
                    </div>
                    <div className="flex justify-between items-center text-[10px]">
                      <span className="uppercase font-bold text-white/30 tracking-widest font-mono">Last Pulse</span>
                      <span className="text-white/80 font-mono">{selectedSOS.time}</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-2">Detailed Intel</h4>
                    <p className="text-xs text-white/60 leading-relaxed italic uppercase font-mono">
                      "{selectedSOS.message}"
                    </p>
                  </div>

                   <div className="pt-6 border-t border-white/5 space-y-3">
                    <button className="w-full py-4 bg-red-600 hover:bg-red-500 text-white font-black rounded-2xl uppercase text-[11px] tracking-widest transition-all shadow-lg shadow-red-900/20">
                      Dispatch Ground Team
                    </button>
                    <button className="w-full py-4 bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] font-black rounded-2xl uppercase text-[11px] tracking-widest hover:bg-[#00F0FF]/25 transition-all flex items-center justify-center gap-2">
                       <Zap className="w-4 h-4" />
                       Request Drone Logistics
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="h-full bg-[#0D1929] border border-white/5 rounded-3xl p-8 flex flex-col items-center justify-center text-center">
                <Activity className="w-16 h-16 text-white/5 mb-6" />
                <h3 className="text-sm font-black text-white/20 uppercase tracking-[0.3em] italic">No Incident Selected</h3>
                <p className="text-[10px] text-white/10 uppercase tracking-widest mt-4">Select an active pulse from the map or list to begin dispatch protocols.</p>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

import { AnimatePresence } from 'motion/react';
