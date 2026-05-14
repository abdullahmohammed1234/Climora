import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldAlert, 
  MapPin, 
  Phone, 
  Send, 
  Users, 
  Activity, 
  Navigation, 
  Info, 
  AlertTriangle, 
  Heart, 
  Zap,
  Radio,
  Wifi,
  Search,
  ChevronRight,
  LifeBuoy,
  Stethoscope,
  Tent,
  Home,
  Truck,
  Camera
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

// Leaflet Icon Fix
const markerIcon = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const markerShadow = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Mock Data
const INCIDENTS = [
  { id: 1, type: 'Structural Damage', severity: 'CRITICAL', time: '2m ago', location: 'Section B-12', description: 'Partial bridge collapse reported after tectonic shift.' },
  { id: 2, type: 'Medical Emergency', severity: 'HIGH', time: '8m ago', location: 'Highland Ave 43', description: 'Patient requires immediate transport. Difficulty breathing.' },
  { id: 3, type: 'Resource Shortage', severity: 'MEDIUM', time: '14m ago', location: 'Shelter Hub 03', description: 'Water supplies at 10% capacity. Requesting urgent replenishment.' },
];

const SHELTERS = [
  { id: 1, name: 'Main Civic Shelter', capacity: '85%', dist: '1.2km', status: 'Full', features: ['Medical', 'Food', 'Pets'] },
  { id: 2, name: 'North Tech Hub', capacity: '30%', dist: '3.5km', status: 'Available', features: ['Medical', 'Comms'] },
  { id: 3, name: 'South High Arena', capacity: '60%', dist: '5.1km', status: 'Available', features: ['Food', 'Emergency Power'] },
];

const RESCUE_UNITS = [
  { id: 1, name: 'ALPHA-7', type: 'SAR Team', status: 'En-Route', task: 'Bridge Extraction', progress: 45 },
  { id: 2, name: 'BRAVO-2', type: 'Medical Wing', status: 'On-Site', task: 'Patient Triage', progress: 80 },
  { id: 3, name: 'CARGO-X', type: 'Supply Drone', status: 'Loading', task: 'Water Delivery', progress: 10 },
];

const MAP_NODES = [
  { id: 1, lat: 51.5074, lng: -0.1278, type: 'Incident', severity: 'Critical', label: 'Bridge Collapse' },
  { id: 2, lat: 51.515, lng: -0.09, type: 'Shelter', severity: 'Safe', label: 'North Tech Hub' },
  { id: 3, lat: 51.52, lng: -0.13, type: 'Rescue', severity: 'Active', label: 'ALPHA-7 Team' },
  { id: 4, lat: 51.49, lng: -0.11, type: 'Danger', severity: 'Critical', label: 'Flood Zone' },
];

function RecenterMap({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

export default function EmergencyResponse() {
  const navigate = useNavigate();
  const [sosActive, setSosActive] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>([51.505, -0.09]);
  const [activeTab, setActiveTab] = useState<'alerts' | 'rescue' | 'shelters' | 'logistics'>('alerts');

  // Map components as any for React 19 safety
  const MapContainerAny = MapContainer as any;
  const TileLayerAny = TileLayer as any;
  const MarkerAny = Marker as any;
  const CircleAny = Circle as any;

  return (
    <div className="flex flex-col gap-6 h-full">
      {/* Priority Alert Banner */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-red-600/20 border border-red-500/30 rounded-2xl p-4 flex items-center justify-between shadow-[0_0_30px_rgba(239,68,68,0.1)]"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-red-600 flex items-center justify-center animate-pulse">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-sm font-black text-white uppercase italic tracking-tighter">Evacuation Order: SECTOR 4-9</h2>
            <p className="text-[10px] text-red-100/60 uppercase font-mono">Immediate displacement required due to flash flood risk.</p>
          </div>
        </div>
        <button 
          onClick={() => setMapCenter([51.49, -0.11])}
          className="px-4 py-2 bg-white text-red-600 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-red-50 transition-colors active:scale-95"
        >
          View Route
        </button>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 flex-1 min-h-0">
        
        {/* Left Column: Comms & SOS (4cols) */}
        <div className="xl:col-span-4 flex flex-col gap-6 h-full overflow-y-auto pr-2">
          
          {/* SOS Panel */}
          <div className="glass rounded-3xl p-6 border-red-500/20 flex flex-col items-center gap-6 bg-gradient-to-br from-red-600/10 to-[#0A0E14]">
             <h3 className="text-xs font-black text-white uppercase tracking-[0.3em] flex items-center gap-2">
               <Radio className="w-4 h-4 text-red-500" />
               SOS Request Panel
             </h3>
             <div className="relative">
                <motion.div 
                  animate={sosActive ? { scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className={cn(
                    "absolute inset-0 rounded-full bg-red-500 blur-2xl",
                    !sosActive && "hidden"
                  )}
                />
                <button 
                  onClick={() => setSosActive(!sosActive)}
                  className={cn(
                    "relative w-32 h-32 rounded-full border-4 flex items-center justify-center transition-all active:scale-95 shadow-2xl",
                    sosActive 
                      ? "bg-red-700 border-red-400 animate-pulse" 
                      : "bg-red-600 border-red-400 group hover:scale-105"
                  )}
                >
                  <span className="text-white font-black text-2xl italic">SOS</span>
                </button>
             </div>
             <div className="text-center">
                <p className="text-[10px] text-white/40 font-mono uppercase">Current Location</p>
                <p className="text-xs font-bold text-[#00F0FF]">51.5074° N, 0.1278° W</p>
                <p className="text-[8px] text-red-500/60 uppercase font-bold mt-2 tracking-widest animate-pulse">
                  {sosActive ? "Transmitting Position..." : "Signal Ready"}
                </p>
             </div>
          </div>

          {/* Nav Tabs */}
          <div className="flex gap-2 p-1 bg-white/5 rounded-2xl">
             <button 
                onClick={() => setActiveTab('alerts')}
                className={cn("flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", activeTab === 'alerts' ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40 hove:text-white")}
             >
               Incidents
             </button>
             <button 
                onClick={() => setActiveTab('rescue')}
                className={cn("flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", activeTab === 'rescue' ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40 hove:text-white")}
             >
               Rescue
             </button>
             <button 
                onClick={() => setActiveTab('shelters')}
                className={cn("flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all", activeTab === 'shelters' ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40 hove:text-white")}
             >
               Shelters
             </button>
          </div>

          {/* Content List */}
          <div className="flex-1 space-y-4">
            <AnimatePresence mode="wait">
              {activeTab === 'alerts' && (
                <motion.div 
                  key="alerts"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-3"
                >
                  {INCIDENTS.map((inc) => (
                    <div key={inc.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-red-500/30 transition-all cursor-pointer group">
                      <div className="flex items-center justify-between mb-2">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[8px] font-black tracking-widest",
                          inc.severity === 'CRITICAL' ? "bg-red-500/20 text-red-500" : "bg-amber-500/20 text-amber-500"
                        )}>
                          {inc.severity}
                        </span>
                        <span className="text-[10px] font-mono text-white/20">{inc.time}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white mb-1">{inc.type}</h4>
                      <p className="text-[10px] text-white/40 line-clamp-2 leading-relaxed">{inc.description}</p>
                      <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/5 text-[9px] font-mono text-[#00F0FF]">
                        <MapPin className="w-3 h-3" /> {inc.location}
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'rescue' && (
                <motion.div 
                  key="rescue"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-3"
                >
                  {RESCUE_UNITS.map((unit) => (
                    <div key={unit.id} className="p-4 rounded-2xl bg-[#0D1929] border border-white/5">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-[#00F0FF]/10 text-[#00F0FF]">
                          {unit.type === 'SAR Team' ? <Users className="w-4 h-4" /> : unit.type === 'Medical Wing' ? <Stethoscope className="w-4 h-4" /> : <Truck className="w-4 h-4" />}
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between items-center">
                            <h4 className="text-sm font-bold text-white uppercase italic">{unit.name}</h4>
                            <span className="text-[9px] font-bold text-green-400 uppercase tracking-widest">{unit.status}</span>
                          </div>
                          <p className="text-[10px] text-white/30 uppercase tracking-widest">{unit.task}</p>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-[8px] font-mono text-white/40 uppercase">
                          <span>Status Progress</span>
                          <span>{unit.progress}%</span>
                        </div>
                        <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${unit.progress}%` }}
                            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'shelters' && (
                <motion.div 
                  key="shelters"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-3"
                >
                  {SHELTERS.map((shelter) => (
                    <div key={shelter.id} className="p-4 rounded-2xl bg-white/5 border border-white/5 flex gap-4 items-center">
                       <div className="w-12 h-12 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center shrink-0">
                          <Tent className="w-6 h-6" />
                       </div>
                       <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="text-sm font-bold text-white truncate">{shelter.name}</h4>
                            <span className="text-[9px] font-bold text-white/20 uppercase">{shelter.dist}</span>
                          </div>
                          <div className="flex items-center gap-3 mt-1">
                             <div className="flex items-center gap-1">
                               <div className={cn("w-1.5 h-1.5 rounded-full", shelter.status === 'Full' ? "bg-red-500" : "bg-green-500")}></div>
                               <span className="text-[9px] text-white/40 uppercase">{shelter.status} ({shelter.capacity})</span>
                             </div>
                          </div>
                       </div>
                       <ChevronRight className="w-4 h-4 text-white/10" />
                    </div>
                  ))}
                </motion.div>
              )}

              {activeTab === 'logistics' && (
                <motion.div 
                  key="logistics"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="space-y-4"
                >
                  <div className="p-6 bg-[#0D1929] border border-[#00F0FF]/10 rounded-3xl">
                     <div className="flex items-center gap-3 mb-6">
                        <Zap className="w-5 h-5 text-amber-500" />
                        <h3 className="text-sm font-black text-white uppercase italic tracking-tighter">Drone Integration Module</h3>
                     </div>
                     
                     <div className="space-y-4">
                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3">
                           <div className="flex justify-between items-center">
                              <span className="text-[10px] font-black text-white/60 uppercase">Supply Drop Status</span>
                              <span className="text-[10px] font-mono text-green-400 uppercase">AWAITING_COORDINATES</span>
                           </div>
                           <div className="grid grid-cols-2 gap-2">
                              <button className="py-3 px-4 bg-white/5 hover:bg-[#00F0FF]/10 border border-white/10 rounded-xl text-[9px] font-black uppercase text-white/80 transition-all flex items-center justify-center gap-2">
                                 <Truck className="w-3 h-3" />
                                 Med-Kit Drop
                              </button>
                              <button className="py-3 px-4 bg-white/5 hover:bg-[#00F0FF]/10 border border-white/10 rounded-xl text-[9px] font-black uppercase text-white/80 transition-all flex items-center justify-center gap-2">
                                 <Info className="w-3 h-3" />
                                 Ration Drop
                              </button>
                           </div>
                        </div>

                        <div className="p-4 bg-black/40 rounded-2xl border border-white/5">
                           <h4 className="text-[9px] font-black text-[#00F0FF] uppercase mb-4 tracking-widest">Active Air Corridors</h4>
                           <div className="space-y-2">
                              {['CORRIDOR_ALPHA_CLEAR', 'CORRIDOR_BETA_WIND_WARNING', 'CORRIDOR_GAMMA_NO_FLY'].map((cor, i) => (
                                <div key={i} className="flex justify-between items-center text-[8px] font-mono p-2 bg-white/5 rounded-lg">
                                   <span className="text-white/40">{cor.split('_')[1]} {cor.split('_')[2]}</span>
                                   <span className={cn(
                                     "font-bold px-1.5 py-0.5 rounded",
                                     cor.includes('CLEAR') ? "bg-green-500/10 text-green-400" : 
                                     cor.includes('WARNING') ? "bg-amber-500/10 text-amber-400" : "bg-red-500/10 text-red-400"
                                   )}>{cor.split('_')[cor.split('_').length - 1]}</span>
                                </div>
                              ))}
                           </div>
                        </div>

                        <button className="w-full py-4 bg-[#00F0FF] text-[#05070A] font-black rounded-2xl uppercase text-[11px] tracking-widest shadow-lg shadow-cyan-900/20 active:scale-[0.98] transition-all">
                           Request Tactical Supply Drop
                        </button>
                     </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                     <p className="text-[9px] text-white/30 uppercase leading-relaxed font-medium">
                       Drone-based supply drops are prioritized based on AI-calculated vulnerability heatmaps and active SOS pulse density.
                     </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Center */}
          <div className="mt-auto flex flex-col gap-3">
            <button 
              onClick={() => navigate('/ar')}
              className="w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 border border-purple-500/30 rounded-2xl text-[11px] font-black uppercase tracking-widest text-white shadow-xl shadow-purple-900/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3"
            >
              <Camera className="w-5 h-5" />
              Launch AR Shelter Finder
            </button>
            <div className="p-5 rounded-2xl bg-white/5 border border-white/10">
              <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#00F0FF]" />
                Emergency Support
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <button className="p-3 rounded-xl bg-[#00F0FF] text-[#050700] flex flex-col items-center justify-center gap-1 group transition-transform hover:scale-105 active:scale-95 shadow-lg">
                  <LifeBuoy className="w-5 h-5" />
                  <span className="text-[8px] font-black uppercase tracking-tighter">Support Line</span>
                </button>
                <button className="p-3 rounded-xl border border-white/10 text-white flex flex-col items-center justify-center gap-1 hover:bg-white/5 transition-all">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="text-[8px] font-black uppercase tracking-tighter">Volunteer Hub</span>
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Tactical Map (8cols) */}
        <div className="xl:col-span-8 flex flex-col gap-4 min-h-[500px]">
           <div className="flex-1 rounded-3xl overflow-hidden border border-[#00F0FF]/15 relative glass">
              <MapContainerAny 
                center={mapCenter} 
                zoom={13} 
                className="w-full h-full z-0"
                zoomControl={false}
              >
                <TileLayerAny
                  url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                />
                
                <RecenterMap center={mapCenter} />

                {MAP_NODES.map((node) => (
                  <React.Fragment key={node.id}>
                    <MarkerAny position={[node.lat, node.lng]}>
                      <Popup>
                        <div className="p-1 min-w-[120px]">
                           <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{node.type}</span>
                           <h5 className="text-sm font-bold text-slate-900 mt-1">{node.label}</h5>
                           <p className={cn(
                             "text-[10px] font-bold mt-2",
                             node.severity === 'Critical' ? "text-red-600" : node.severity === 'Safe' ? "text-green-600" : "text-cyan-600"
                           )}>STATUS: {node.severity.toUpperCase()}</p>
                        </div>
                      </Popup>
                    </MarkerAny>
                    {node.severity === 'Critical' && (
                      <CircleAny 
                        center={[node.lat, node.lng]}
                        radius={800}
                        pathOptions={{ color: '#ef4444', fillColor: '#ef4444', fillOpacity: 0.1 }}
                      />
                    )}
                  </React.Fragment>
                ))}
              </MapContainerAny>

              {/* Map HUD Overlays */}
              <div className="absolute top-6 left-6 z-[1000] flex flex-col gap-2 pointer-events-none">
                 <div className="glass p-3 rounded-xl border-white/10 pointer-events-auto">
                    <div className="flex items-center gap-3">
                       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                       <span className="text-[9px] font-mono text-green-400 uppercase tracking-widest">Grid_Pulse_Sync: OK</span>
                    </div>
                 </div>
                 <div className="flex gap-2 pointer-events-auto">
                    <button className="p-2.5 rounded-lg bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-all">
                       <Navigation className="w-4 h-4" />
                    </button>
                    <button className="p-2.5 rounded-lg glass border border-white/10 text-white/40 hover:text-white transition-all">
                       <Search className="w-4 h-4" />
                    </button>
                 </div>
              </div>

              {/* Legend Overlay */}
              <div className="absolute bottom-6 right-6 z-[1000] glass p-4 rounded-2xl border-white/5 space-y-3 min-w-[160px] pointer-events-none">
                 <h4 className="text-[9px] font-black text-white/40 uppercase tracking-widest mb-3">Tactical Legend</h4>
                 <div className="space-y-2.5">
                    {[
                      { icon: <AlertTriangle className="w-3 h-3 text-red-500" />, label: "Danger Zones" },
                      { icon: <Tent className="w-3 h-3 text-green-500" />, label: "Safe Hubs" },
                      { icon: <Activity className="w-3 h-3 text-[#00F0FF]" />, label: "Active Ops" },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-2">
                         {item.icon}
                         <span className="text-[9px] font-bold text-white uppercase tracking-tighter">{item.label}</span>
                      </div>
                    ))}
                 </div>
              </div>

              {/* Sector Info Overlay */}
              <div className="absolute bottom-6 left-6 z-[1000] pointer-events-none">
                 <div className="glass px-5 py-3 rounded-2xl border-white/5 flex flex-col items-start gap-1">
                    <span className="text-[9px] text-white/30 font-black uppercase tracking-[0.2em]">Operational Sector</span>
                    <span className="text-xl font-black text-white italic tracking-tighter uppercase">LONDON_CORE_A2</span>
                 </div>
              </div>
           </div>

           {/* Emergency Comms Feed */}
           <div className="h-48 glass rounded-3xl border-white/10 p-6 flex flex-col gap-4 overflow-hidden">
             <div className="flex items-center justify-between shrink-0">
               <h3 className="text-[10px] font-black text-[#00F0FF] uppercase tracking-[0.2em] flex items-center gap-2">
                 <Radio className="w-4 h-4" />
                 Encrypted Incident Feed
               </h3>
               <span className="text-[8px] font-mono text-white/20 uppercase tracking-[0.2em]">Live Protocol_v2.0</span>
             </div>
             <div className="flex-1 overflow-y-auto space-y-3 pr-2">
                {[
                  { time: '14:22:10', msg: 'Drone [DR-4] dispatched to Sector 04' },
                  { time: '14:21:45', msg: 'Evacuation Corridor C remains open' },
                  { time: '14:20:12', msg: 'Local mesh network stability increased to 88%' },
                  { time: '14:18:05', msg: 'Heavy wind advisory issued for coastal regions' },
                ].map((log, i) => (
                  <div key={i} className="flex gap-4 items-start py-2 border-b border-white/5 last:border-0 opacity-80 hover:opacity-100 transition-opacity">
                    <span className="text-[9px] font-mono text-[#00F0FF] shrink-0">{log.time}</span>
                    <span className="text-[10px] text-white/60 font-medium tracking-tight uppercase">{log.msg}</span>
                  </div>
                ))}
             </div>
           </div>
        </div>

      </div>
    </div>
  );
}
