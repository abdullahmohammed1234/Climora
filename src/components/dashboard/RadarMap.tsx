import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapContainer, TileLayer, Marker, Popup, useMap, Rectangle, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Plus, Minus, Layers, Eye, ShieldAlert, Satellite, Wind } from 'lucide-react';
import axios from 'axios';
import { cn } from '@/src/lib/utils';
import { MapZoomControl } from '../MapZoomControl';

// Wind Particle System for Map
const WindOverlay = () => {
  const map = useMap();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: { x: number; y: number; vx: number; vy: number; age: number }[] = [];
    const particleCount = 150;

    const createParticle = () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() * 2 + 1) * 0.5,
      vy: (Math.random() - 0.5) * 0.2,
      age: Math.random() * 100
    });

    for (let i = 0; i < particleCount; i++) {
      particles.push(createParticle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.lineWidth = 1;

      particles.forEach((p, i) => {
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        p.x += p.vx;
        p.y += p.vy;
        p.age += 1;
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        if (p.x > canvas.width || p.age > 100) {
          particles[i] = createParticle();
          particles[i].x = 0;
        }
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    const resize = () => {
      const size = map.getSize();
      canvas.width = size.x;
      canvas.height = size.y;
    };

    map.on('move', resize);
    map.on('resize', resize);
    resize();
    animate();

    return () => {
      cancelAnimationFrame(animationRef.current);
      map.off('move', resize);
      map.off('resize', resize);
    };
  }, [map]);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 pointer-events-none z-[400]" 
      style={{ mixBlendMode: 'screen' }}
    />
  );
};

// Fix for default marker icons in React-Leaflet
const markerIcon = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png';
const markerShadow = 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

interface RadarMapProps {
  center: [number, number];
  zoom: number;
  externalLayer?: 'base' | 'vulnerability' | 'satellite' | 'precipitation' | 'temperature' | 'wind';
}

const ZoomControl = () => {
  const map = useMap();
  const [zoomLevel, setZoomLevel] = React.useState(map.getZoom());

  React.useEffect(() => {
    const onZoom = () => setZoomLevel(map.getZoom());
    map.on('zoomend', onZoom);
    return () => {
      map.off('zoomend', onZoom);
    };
  }, [map]);

  return (
    <div className="absolute top-6 left-1/2 -translate-x-1/2 z-[9999] flex items-center bg-[#0D1929] border border-[#00F0FF] rounded-xl shadow-[0_0_30px_rgba(0,240,255,0.4)] overflow-hidden pointer-events-auto">
      <button 
        onClick={() => map.zoomOut()}
        className="p-3 bg-[#0D1929] hover:bg-red-500/20 text-[#00F0FF] border-r border-[#00F0FF]/20 transition-all flex items-center justify-center active:scale-95"
        title="Decrease Zoom"
      >
        <Minus className="w-5 h-5" />
      </button>
      <div className="px-5 py-2 flex flex-col items-center justify-center bg-black/60 min-w-[100px]">
        <span className="text-[8px] text-[#00F0FF]/60 font-black uppercase tracking-widest leading-none mb-1">Sector_Depth</span>
        <span className="text-[12px] font-mono text-[#00F0FF] font-black uppercase tracking-tighter">
          RES_{zoomLevel.toString().padStart(2, '0')}
        </span>
      </div>
      <button 
        onClick={() => map.zoomIn()}
        className="p-3 bg-[#0D1929] hover:bg-[#00F0FF]/20 text-[#00F0FF] transition-all flex items-center justify-center active:scale-95"
        title="Increase Zoom"
      >
        <Plus className="w-5 h-5" />
      </button>
    </div>
  );
};

const RadarMap: React.FC<RadarMapProps> = ({ center, zoom, externalLayer }) => {
  const [vulnerabilityData, setVulnerabilityData] = useState<any[]>([]);
  const [activeLayer, setActiveLayer] = useState<'base' | 'vulnerability' | 'satellite' | 'precipitation' | 'temperature' | 'wind'>('base');
  const [satelliteAnalysis, setSatelliteAnalysis] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(false);

  useEffect(() => {
    if (externalLayer) {
      setActiveLayer(externalLayer);
    }
  }, [externalLayer]);

  // Generate random vulnerability points around center
  useEffect(() => {
    const points = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      lat: center[0] + (Math.random() - 0.5) * 0.05,
      lng: center[1] + (Math.random() - 0.5) * 0.05,
      risk: Math.random() * 100,
      building_age: Math.floor(Math.random() * 80),
      density: Math.floor(Math.random() * 20000)
    }));
    setVulnerabilityData(points);
  }, [center]);

  const runSatelliteAnalysis = async () => {
    setIsScanning(true);
    setSatelliteAnalysis(null);
    try {
      const response = await axios.post('/api/ai/analyze/satellite', {
        region_id: `sector-${center[0].toFixed(2)}-${center[1].toFixed(2)}`,
        image_url: 'placeholder_satellite_feed'
      });
      setSatelliteAnalysis(response.data);
      setActiveLayer('satellite');
    } catch (error) {
      console.error("Satellite analysis failed:", error);
    } finally {
      setIsScanning(false);
    }
  };

  const MapContainerAny = MapContainer as any;
  const TileLayerAny = TileLayer as any;
  const MarkerAny = Marker as any;
  const CircleMarkerAny = CircleMarker as any;

  return (
    <div className="w-full h-full rounded-xl overflow-hidden border border-[#00F0FF]/20 shadow-[0_0_30px_rgba(0,240,255,0.1)] relative">
      <MapContainerAny 
        center={center} 
        zoom={zoom} 
        scrollWheelZoom={false}
        zoomControl={false}
        className="w-full h-full z-10"
      >
        <TileLayerAny
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
          url={activeLayer === 'satellite' 
            ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            : activeLayer === 'precipitation'
            ? "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" // Placeholder for precipitation
            : "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          }
        />
        
        {activeLayer === 'wind' && <WindOverlay />}

        {/* Vulnerability Heatmap Points */}
        {activeLayer === 'vulnerability' && vulnerabilityData.map(point => (
          <CircleMarkerAny 
            key={point.id}
            center={[point.lat, point.lng]}
            radius={10 + point.risk/5}
            pathOptions={{
              fillColor: point.risk > 70 ? '#ef4444' : point.risk > 40 ? '#f97316' : '#eab308',
              fillOpacity: 0.6,
              color: 'transparent'
            }}
          >
            <Popup>
              <div className="text-[10px] font-mono p-1">
                <div className="font-bold border-b border-black/10 pb-1 mb-1 uppercase tracking-tighter">Vulnerability Node_{point.id}</div>
                <div className="flex justify-between gap-4"><span>Risk Score:</span> <span className="font-bold">{point.risk.toFixed(1)}</span></div>
                <div className="flex justify-between gap-4"><span>Pop Density:</span> <span className="font-bold">{point.density}/km²</span></div>
                <div className="flex justify-between gap-4"><span>Infrastructure:</span> <span className="font-bold">{point.building_age}yr Avg</span></div>
              </div>
            </Popup>
          </CircleMarkerAny>
        ))}

        <MarkerAny position={center}>
          <Popup>
            <div className="text-[#05070A] font-bold">
              Current Ops Center
            </div>
          </Popup>
        </MarkerAny>
        <MapZoomControl className="top-auto bottom-4 left-4 translate-x-0" />
      </MapContainerAny>
      
      {/* HUD Overlays */}
      <div className="absolute top-4 right-4 z-40 flex flex-col gap-2 items-end">
        <div className="bg-[#070B11]/90 backdrop-blur-xl border border-[#00F0FF]/30 p-2.5 rounded-xl text-[9px] font-mono text-[#00F0FF] uppercase tracking-widest shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex flex-col">
              <span className="text-white/40 text-[7px] leading-none mb-1 uppercase tracking-tighter">Station_Link</span>
              <span className="font-black">Sector_04_Active</span>
            </div>
            <div className="w-px h-6 bg-white/10" />
            <div className="flex items-center gap-2">
              <div className={cn("w-1.5 h-1.5 rounded-full", isScanning ? "bg-red-500 animate-pulse" : "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]")}></div>
              <span className="text-[8px]">{isScanning ? "SYNC..." : "STABLE"}</span>
            </div>
          </div>
        </div>

        {/* Layer Controls - Compact & Themed */}
        <div className="bg-[#070B11]/90 backdrop-blur-xl border border-[#00F0FF]/30 p-1 rounded-xl flex items-center gap-1 shadow-2xl">
          <button 
            onClick={() => setActiveLayer('wind')}
            className={cn("p-2 rounded-lg transition-all", activeLayer === 'wind' ? "text-cyan-400 bg-cyan-400/25" : "text-white/30 hover:text-white")}
            title="Wind Currents"
          >
            <Wind className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => setActiveLayer('base')}
            className={cn("p-2 rounded-lg transition-all", activeLayer === 'base' ? "text-[#00F0FF] bg-[#00F0FF]/25" : "text-white/30 hover:text-white")}
            title="Base Map"
          >
            <Layers className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={() => setActiveLayer('vulnerability')}
            className={cn("p-2 rounded-lg transition-all", activeLayer === 'vulnerability' ? "text-orange-500 bg-orange-500/25" : "text-white/30 hover:text-white")}
            title="Vulnerability"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
          </button>
          <button 
            onClick={runSatelliteAnalysis}
            className={cn("p-2 rounded-lg transition-all", isScanning || activeLayer === 'satellite' ? "text-[#00F0FF] bg-[#00F0FF]/25" : "text-white/30 hover:text-white")}
            title="Satellite"
          >
            <Satellite className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {satelliteAnalysis && (
          <div className="absolute bottom-4 right-4 z-40 w-64">
             <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: 20 }}
               className="bg-[#070B11]/95 backdrop-blur-xl border border-[#00F0FF]/40 p-4 rounded-xl shadow-[0_10px_40px_rgba(0,0,0,0.9)]"
             >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-[#00F0FF]">
                     <Eye className="w-4 h-4" />
                     <span className="text-[10px] font-black uppercase tracking-widest italic">Satellite_Intel</span>
                  </div>
                  <button onClick={() => setSatelliteAnalysis(null)} className="text-white/20 hover:text-white p-1">
                    <Plus className="w-3 h-3 rotate-45" />
                  </button>
                </div>
                <div className="space-y-2">
                   {satelliteAnalysis.detected_hazards.length > 0 ? (
                      satelliteAnalysis.detected_hazards.map((h: any, i: number) => (
                         <div key={i} className="p-2.5 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <div className="flex justify-between items-start mb-1">
                              <span className="text-[8px] font-black text-red-500 uppercase tracking-tighter">{h.type}</span>
                              <span className="text-[7px] font-mono text-white/30 uppercase">Conf: {(h.confidence * 100).toFixed(0)}%</span>
                            </div>
                            <div className="text-[10px] text-white font-bold leading-tight uppercase tracking-tight">{h.location}</div>
                         </div>
                      ))
                   ) : (
                      <div className="text-[9px] text-white/40 italic p-2 border border-white/5 rounded-lg">No tactical threats identified in optical sweep.</div>
                   )}
                </div>
                <div className="mt-4 pt-2 border-t border-white/5 flex justify-between items-center">
                  <span className="text-[7px] text-white/20 font-mono uppercase">Last_Update: {new Date(satelliteAnalysis.analysis_timestamp).toLocaleTimeString()}</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] shadow-[0_0_8px_#00F0FF] animate-pulse" />
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
      
      <div className="absolute bottom-20 left-4 z-40">
        <div className="bg-[#070B11]/90 backdrop-blur-xl border border-[#00F0FF]/30 p-2.5 rounded-xl flex gap-4 shadow-2xl">
          <div className="flex flex-col">
            <span className="text-[7px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">Precipitation</span>
            <span className="text-[11px] font-bold text-[#00F0FF] leading-none font-mono">12.4mm/h</span>
          </div>
          <div className="h-full w-[0.5px] bg-white/10"></div>
          <div className="flex flex-col">
            <span className="text-[7px] text-white/40 uppercase font-black tracking-widest leading-none mb-1">Visibility</span>
            <span className="text-[11px] font-bold text-white leading-none font-mono">14.2km</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RadarMap;
