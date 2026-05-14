import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, ChevronLeft, Shield, Tent, Navigation } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';

// Mock Shelters
const SHELTERS = [
  { id: 1, name: 'Main Civic Shelter', lat: 51.5074, lng: -0.1278, type: 'Safe Zone', capacity: '85%' },
  { id: 2, name: 'North Tech Hub', lat: 51.515, lng: -0.09, type: 'Medical Hub', capacity: '30%' },
  { id: 3, name: 'South High Arena', lat: 51.52, lng: -0.13, type: 'Resource Hub', capacity: '60%' },
];

export default function ARShelterFinder() {
  const navigate = useNavigate();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<GeolocationCoordinates | null>(null);

  useEffect(() => {
    async function startCamera() {
      try {
        const s = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'environment' },
          audio: false 
        });
        setStream(s);
        if (videoRef.current) {
          videoRef.current.srcObject = s;
        }
      } catch (err) {
        console.error("Camera access denied:", err);
        setError("Camera permission is required for AR mode.");
      }
    }

    startCamera();

    const watchId = navigator.geolocation.watchPosition(
      (pos) => setUserLocation(pos.coords),
      (err) => console.error("Location error:", err),
      { enableHighAccuracy: true }
    );

    return () => {
      stream?.getTracks().forEach(track => track.stop());
      navigator.geolocation.clearWatch(watchId);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col overflow-hidden">
      {/* Background Camera Feed */}
      <video 
        ref={videoRef} 
        autoPlay 
        playsInline 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* AR Overlay Layer */}
      <div className="relative flex-1 flex flex-col">
        {/* HUD Top */}
        <div className="p-6 flex items-center justify-between z-20">
          <button 
            onClick={() => navigate('/emergency')}
            className="p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 text-white active:scale-95 transition-all"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col items-center">
             <div className="px-4 py-1.5 bg-[#00F0FF]/10 backdrop-blur-md rounded-full border border-[#00F0FF]/20 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-[#00F0FF] animate-pulse shadow-[0_0_8px_#00F0FF]" />
                <span className="text-[10px] font-black text-[#00F0FF] uppercase tracking-[0.2em]">AR_Active_Scanning</span>
             </div>
          </div>

          <div className="p-3 bg-black/40 backdrop-blur-md rounded-2xl border border-white/10 text-white">
            <Camera className="w-6 h-6" />
          </div>
        </div>

        {/* AR Elements (Simulated based on view) */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden">
           {error ? (
             <div className="text-center p-8 glass rounded-3xl border-red-500/20 mx-6">
                <Shield className="w-12 h-12 text-red-500 mx-auto mb-4 opacity-50" />
                <p className="text-white text-sm font-bold uppercase tracking-widest">{error}</p>
             </div>
           ) : (
             <>
               {/* Center Reticle */}
               <div className="pointer-events-none relative">
                  <div className="w-16 h-16 border-2 border-[#00F0FF]/30 rounded-full flex items-center justify-center">
                    <div className="w-1 h-1 bg-[#00F0FF] rounded-full" />
                  </div>
                  <div className="absolute top-1/2 left-full w-32 h-px bg-gradient-to-r from-[#00F0FF]/30 to-transparent ml-2" />
                  <div className="absolute top-1/2 right-full w-32 h-px bg-gradient-to-l from-[#00F0FF]/30 to-transparent mr-2" />
               </div>

               {/* Simulated AR Markers */}
               <AnimatePresence>
                 {SHELTERS.map((shelter, i) => (
                   <motion.div 
                    key={shelter.id}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: i * 0.2 }}
                    className="absolute"
                    style={{ 
                      top: `${30 + i * 15}%`, 
                      left: `${20 + i * 25}%` 
                    }}
                   >
                     <div className="relative group">
                        <div className="w-px h-16 bg-gradient-to-b from-[#00F0FF] to-transparent absolute bottom-full left-1/2 -translate-x-1/2" />
                        <div className="bg-[#0D1929]/90 backdrop-blur-md border-2 border-[#00F0FF] p-4 rounded-2xl shadow-2xl min-w-[180px]">
                           <div className="flex items-center gap-3 mb-2">
                              <div className="p-2 bg-[#00F0FF] rounded-lg text-[#05070A]">
                                 <Tent className="w-4 h-4" />
                              </div>
                              <div>
                                 <h4 className="text-[10px] font-black text-white uppercase leading-none mb-1">{shelter.name}</h4>
                                 <span className="text-[8px] font-mono text-[#00F0FF] uppercase tracking-widest">{(i + 1) * 0.8}km / {shelter.type}</span>
                              </div>
                           </div>
                           <div className="flex justify-between items-center pt-2 border-t border-white/10">
                              <span className="text-[8px] text-white/40 uppercase">Capacity</span>
                              <span className="text-[10px] font-bold text-green-400">{shelter.capacity}</span>
                           </div>
                        </div>
                     </div>
                   </motion.div>
                 ))}
               </AnimatePresence>
             </>
           )}
        </div>

        {/* HUD Bottom */}
        <div className="p-8 z-20">
           <div className="glass p-6 rounded-3xl flex items-center justify-between border-white/10">
              <div className="flex items-center gap-4">
                 <div className="p-3 bg-[#00F0FF]/10 rounded-2xl border border-[#00F0FF]/20">
                    <Navigation className="w-6 h-6 text-[#00F0FF]" />
                 </div>
                 <div>
                    <h5 className="text-[10px] font-black text-white/40 uppercase tracking-widest mb-1">Current_Heading</h5>
                    <p className="text-lg font-black text-white tracking-tighter italic uppercase">342° NW_SECTOR_07</p>
                 </div>
              </div>
              <div className="h-10 w-px bg-white/10" />
              <div className="text-right">
                 <h5 className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest mb-1">Nearby_Hubs</h5>
                 <p className="text-lg font-black text-white tracking-tighter italic">03 <span className="text-white/20 ml-1 italic">ACTIVE</span></p>
              </div>
           </div>
        </div>
      </div>

      {/* Grid Overlay */}
      <div className="absolute inset-0 pointer-events-none emergency-grid opacity-10" />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-black via-transparent to-black opacity-60" />
    </div>
  );
}
