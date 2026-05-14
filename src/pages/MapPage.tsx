import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  MapContainer, 
  TileLayer, 
  Marker, 
  Popup, 
  Circle,
  useMap 
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { 
  Search, 
  Globe, 
  Layers, 
  Navigation,
  Info,
  Maximize2,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/src/lib/utils";

// Fix Leaflet default icon issues
const markerIcon = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const markerShadow = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const DISASTER_NODES = [
  { id: 1, type: "Wildfire", lat: 38.8315, lng: -121.033, severity: "Critical", radius: 5000 },
  { id: 2, type: "Flood", lat: 29.7604, lng: -95.3698, severity: "High", radius: 8000 },
  { id: 3, type: "Storm", lat: 40.7128, lng: -74.006, severity: "Moderate", radius: 12000 },
  { id: 4, type: "Heatwave", lat: 34.0522, lng: -118.2437, severity: "High", radius: 15000 },
];

function RecenterButton({ center }: { center: [number, number] }) {
  const map = useMap();
  return (
    <button 
      onClick={() => map.flyTo(center, 12)}
      className="bg-slate-900 border border-white/10 p-2 rounded-lg text-slate-400 hover:text-cyan-400 transition-colors shadow-xl"
    >
      <Navigation className="w-5 h-5" />
    </button>
  );
}

export default function MapPage() {
  const [center, setCenter] = useState<[number, number]>([39.8283, -98.5795]); // US Center
  const [activeTab, setActiveTab] = useState("all");

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-[calc(100vh-80px)] flex flex-col gap-4 relative"
    >
      {/* HUD Header */}
      <div className="absolute top-6 left-6 right-6 z-[1000] flex justify-between items-start pointer-events-none">
        <div className="flex gap-4 pointer-events-auto">
          <div className="glass p-1.5 rounded-xl border-[#00F0FF]/10 flex gap-1">
             {["Hybrid", "Tactical", "Hazard"].map((layer) => (
                <button 
                  key={layer}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all",
                    activeTab === layer.toLowerCase() ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40 hover:text-white"
                  )}
                  onClick={() => setActiveTab(layer.toLowerCase())}
                >
                  {layer}
                </button>
             ))}
          </div>
          <div className="glass p-1.5 rounded-xl border-[#00F0FF]/10 flex items-center px-4 bg-[#0A0F16]/80">
             <Search className="w-4 h-4 text-white/30 mr-3" />
             <input 
              type="text" 
              placeholder="GEO_COORDS / SECTOR_QUERY..." 
              className="bg-transparent border-none focus:ring-0 text-[10px] font-mono text-white placeholder:text-white/20 w-48 uppercase"
             />
          </div>
        </div>

        <div className="flex flex-col gap-2 pointer-events-auto">
           <button className="glass p-3 rounded-lg border-white/10 text-[#00F0FF] hover:bg-[#00F0FF]/10 active:scale-95 transition-all">
              <Globe className="w-5 h-5" />
           </button>
           <button className="glass p-3 rounded-lg border-white/10 text-white/40 hover:text-white active:scale-95 transition-all">
              <Layers className="w-5 h-5" />
           </button>
           <button className="glass p-3 rounded-lg border-white/10 text-white/40 hover:text-white active:scale-95 transition-all">
              <Maximize2 className="w-5 h-5" />
           </button>
        </div>
      </div>

      {/* Map Content */}
      <div className="flex-1 rounded-3xl overflow-hidden glass border-[#00F0FF]/10 relative">
        <MapContainer 
          {...({
            center: center, 
            zoom: 4, 
            style: { height: "100%", width: "100%", background: "#05070A" },
            zoomControl: false
          } as any)}
        >
          <TileLayer
            {...({
              url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
              attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            } as any)}
          />
          
          {DISASTER_NODES.map((node) => (
            <div key={node.id}>
              <Marker position={[node.lat, node.lng]}>
                {/* @ts-ignore */}
                <Popup className="emergency-popup">
                  <div className="p-2 min-w-[150px]">
                    <div className="flex items-center gap-2 mb-2">
                       <div className={cn(
                        "w-2 h-2 rounded-full animate-ping",
                        node.severity === "Critical" ? "bg-red-500" : "bg-amber-500"
                       )}></div>
                       <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-900">
                         {node.type} Signal
                       </span>
                    </div>
                    <p className="text-xl font-bold text-slate-950 mb-1">{node.severity}</p>
                    <div className="flex justify-between text-[8px] font-mono text-slate-600 uppercase border-t border-slate-200 mt-2 pt-2">
                       <span>Lat: {node.lat.toFixed(4)}</span>
                       <span>Lng: {node.lng.toFixed(4)}</span>
                    </div>
                    <button className="w-full mt-3 bg-slate-950 text-white text-[10px] font-bold py-1.5 rounded uppercase tracking-widest hover:bg-cyan-500 transition-colors">Deploy Intel</button>
                  </div>
                </Popup>
              </Marker>
              <Circle 
                {...({
                  center: [node.lat, node.lng],
                  radius: node.radius,
                  pathOptions: { 
                    color: node.severity === "Critical" ? "#ef4444" : "#f59e0b",
                    fillColor: node.severity === "Critical" ? "#ef4444" : "#f59e0b",
                    fillOpacity: 0.1,
                    weight: 1
                  }
                } as any)}
              />
            </div>
          ))}
          
        </MapContainer>

        {/* Legend Overlay */}
        <div className="absolute bottom-6 left-6 z-[1000] glass p-4 rounded-xl border-white/5 space-y-3 min-w-[200px]">
           <h4 className="text-[10px] font-bold text-white uppercase tracking-widest flex items-center gap-2 mb-4">
             <AlertTriangle className="w-4 h-4 text-cyan-400" />
             Tactical Legend
           </h4>
           <div className="space-y-4">
              {[
                { label: "Critical Zone", color: "bg-red-500", desc: "Immediate evacuation" },
                { label: "High Risk", color: "bg-amber-500", desc: "Active monitoring" },
                { label: "Stability Mesh", color: "bg-green-500", desc: "Safe corridor" },
                { label: "Prediction Drift", color: "bg-cyan-500/50", desc: "Atmospheric delta" },
              ].map((item, i) => (
                <div key={i} className="flex gap-3">
                   <div className={cn("w-3 h-3 rounded shrink-0", item.color)}></div>
                   <div>
                      <p className="text-[10px] font-bold text-slate-200 uppercase leading-none">{item.label}</p>
                      <p className="text-[8px] text-slate-500 uppercase font-mono mt-1">{item.desc}</p>
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Bottom Right HUD */}
        <div className="absolute bottom-6 right-6 z-[1000] flex flex-col items-end gap-3 text-right">
           <div className="glass p-3 rounded-xl border-white/5">
              <div className="flex items-center justify-end gap-2 text-cyan-400 mb-1">
                 <span className="text-xl font-mono font-bold tracking-tighter">101.4</span>
                 <span className="text-[8px] font-mono text-slate-500 uppercase tracking-widest">MBPS</span>
              </div>
              <p className="text-[8px] text-slate-500 font-mono uppercase">Downlink Stability: Stable</p>
           </div>
           
           <div className="flex gap-2">
              <div className="glass p-4 rounded-xl border-white/5 text-right">
                 <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter mb-1">Current Sector</p>
                 <p className="text-xl font-bold text-white tracking-tighter italic uppercase">LONDON_A1</p>
              </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
