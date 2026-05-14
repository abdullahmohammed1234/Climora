import React from 'react';
import { useMap } from 'react-leaflet';
import { Plus, Minus } from 'lucide-react';
import { cn } from '../lib/utils';

interface MapZoomControlProps {
  className?: string;
}

export const MapZoomControl: React.FC<MapZoomControlProps> = ({ className }) => {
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
    <div className={cn(
      "absolute z-[10000] flex items-center bg-[#070B11]/90 border border-[#00F0FF]/40 rounded-xl shadow-[0_0_30px_rgba(0,0,0,0.8)] backdrop-blur-xl overflow-hidden pointer-events-auto",
      "top-4 left-1/2 -translate-x-1/2", // Default position
      className
    )}>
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
