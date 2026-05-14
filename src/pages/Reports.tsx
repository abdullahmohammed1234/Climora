import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FilePlus, 
  MapPin, 
  Clock, 
  Filter,
  CheckCircle2,
  AlertCircle,
  FileText,
  Search,
  Users,
  Send,
  Image as ImageIcon,
  ShieldCheck,
  ShieldAlert,
  Trash2,
  ChevronDown,
  X,
  Map as MapIcon,
  LayoutGrid,
  Settings2
} from "lucide-react";
import { cn } from "@/src/lib/utils";
import axios from "axios";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Bypassing Leaflet default icon issues by using CDN URLs
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

interface Incident {
  _id: string;
  type: string;
  severity: string;
  location: {
    lat: number;
    lng: number;
    name: string;
  };
  message: string;
  imageUrl?: string;
  isVerified: boolean;
  timestamp: string;
}

const REPORT_TYPES = ["Flood", "Fire", "Road Block", "Injury", "Power Outage", "Wildfire", "Storm", "Drought", "Earthquake", "Other"];
const SEVERITIES = ["Low", "Medium", "High", "Critical"];

export default function ReportsPage() {
  const [reports, setReports] = useState<Incident[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [viewMode, setViewMode] = useState<"list" | "map">("list");
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("All");
  const [filterSeverity, setFilterSeverity] = useState("All");
  const [filterVerified, setFilterVerified] = useState("All");

  const [newReport, setNewReport] = useState({
    type: "Flood",
    severity: "Medium",
    message: "",
    location: { name: "Sector 4-B", lat: 34.0522, lng: -118.2437 },
    imageUrl: ""
  });

  const fetchReports = async () => {
    try {
      const res = await axios.get("/api/alerts");
      setReports(res.data);
    } catch (err) {
      console.error("Tactical intel fetch failure:", err instanceof Error ? err.message : String(err));
    }
  };

  useEffect(() => {
    fetchReports();
    const interval = setInterval(fetchReports, 10000); // Poll every 10s
    return () => clearInterval(interval);
  }, []);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewReport({ ...newReport, imageUrl: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post("/api/reports", newReport);
      setShowForm(false);
      setNewReport({ 
        type: "Flood", 
        severity: "Medium", 
        message: "", 
        location: { name: "Sector 4-B", lat: 34.0522, lng: -118.2437 },
        imageUrl: "" 
      });
      fetchReports();
    } catch (err) {
      console.error("Report submission failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  const verifyReport = async (id: string) => {
    try {
      await axios.patch(`/api/reports/${id}/verify`);
      fetchReports();
    } catch (err) {
      console.error("Verification failed");
    }
  };

  const deleteReport = async (id: string) => {
    if (!window.confirm("Confirm decommissioning of this tactical log?")) return;
    try {
      await axios.delete(`/api/reports/${id}`);
      fetchReports();
    } catch (err) {
      console.error("Deletion failed");
    }
  };

  const filteredReports = useMemo(() => {
    return reports.filter(report => {
      const matchesSearch = report.message.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            report.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            report.location.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = filterType === "All" || report.type === filterType;
      const matchesSeverity = filterSeverity === "All" || report.severity === filterSeverity;
      const matchesVerified = filterVerified === "All" || 
                              (filterVerified === "Verified" && report.isVerified) ||
                              (filterVerified === "Unverified" && !report.isVerified);
      
      return matchesSearch && matchesType && matchesSeverity && matchesVerified;
    });
  }, [reports, searchQuery, filterType, filterSeverity, filterVerified]);

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-12 px-4 emergency-grid min-h-screen">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pt-8">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-4xl font-black tracking-tighter text-white italic uppercase">Operations Hub</h1>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-[#00F0FF]/10 text-[#00F0FF] rounded-full border border-[#00F0FF]/20">
               <span className="w-1.5 h-1.5 bg-[#00F0FF] rounded-full animate-pulse" />
               <span className="text-[10px] font-mono font-bold uppercase tracking-widest">Live Network</span>
            </div>
          </div>
          <p className="text-slate-400 font-mono text-xs uppercase tracking-widest flex items-center gap-2">
            <Users className="w-3.5 h-3.5 text-cyan-400" />
            Decentralized Incident Logging & Emergency Mesh
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="flex bg-[#0D1929] p-1 rounded-xl border border-white/5">
             <button 
              onClick={() => setViewMode("list")}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all flex items-center gap-2",
                viewMode === "list" ? "bg-cyan-600 text-slate-950 shadow-lg" : "text-white/40 hover:text-white"
              )}
             >
                <LayoutGrid className="w-3.5 h-3.5" />
                List
             </button>
             <button 
              onClick={() => setViewMode("map")}
              className={cn(
                "px-4 py-2 rounded-lg text-xs font-bold uppercase transition-all flex items-center gap-2",
                viewMode === "map" ? "bg-cyan-600 text-slate-950 shadow-lg" : "text-white/40 hover:text-white"
              )}
             >
                <MapIcon className="w-3.5 h-3.5" />
                Map
             </button>
          </div>

          <button 
            onClick={() => setIsAdminMode(!isAdminMode)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-xl font-bold uppercase text-xs tracking-widest transition-all shadow-xl active:scale-95 border",
              isAdminMode 
                ? "bg-red-600/10 border-red-500/50 text-red-500" 
                : "bg-white/5 border-white/10 text-white/60 hover:text-white"
            )}
          >
            <Settings2 className="w-4 h-4" />
            Moderator {isAdminMode ? "ON" : "OFF"}
          </button>

          <button 
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-6 py-3 bg-cyan-600 text-slate-950 rounded-xl font-bold uppercase text-xs tracking-widest hover:bg-cyan-500 transition-all shadow-xl active:scale-95"
          >
            <FilePlus className="w-4 h-4" />
            Record Incident
          </button>
        </div>
      </header>

      {/* Stats Quick Look */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
         {[
           { label: "Active Logs", value: reports.length, icon: FileText, color: "text-cyan-400" },
           { label: "Verified Hits", value: reports.filter(r => r.isVerified).length, icon: ShieldCheck, color: "text-green-400" },
           { label: "High Priority", value: reports.filter(r => r.severity === "High" || r.severity === "Critical").length, icon: AlertCircle, color: "text-red-400" },
           { label: "Sectors Online", value: 12, icon: MapPin, color: "text-white/60" }
         ].map((stat, i) => (
           <div key={i} className="glass p-4 rounded-xl border-white/5 flex items-center gap-4">
              <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                 <stat.icon className="w-5 h-5" />
              </div>
              <div>
                 <p className="text-[10px] text-white/30 uppercase font-mono">{stat.label}</p>
                 <p className="text-xl font-black font-mono tracking-tighter text-white">{stat.value}</p>
              </div>
           </div>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Pillar */}
        <aside className="lg:col-span-1 space-y-6">
           <div className="glass rounded-2xl p-6 border-white/5 space-y-8 sticky top-8">
              <div>
                <h3 className="text-white font-bold italic uppercase tracking-tighter mb-4 flex items-center gap-2">
                   <Filter className="w-4 h-4 text-[#00F0FF]" />
                   Tactical Filters
                </h3>
                
                <div className="space-y-6">
                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Search Mesh</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20" />
                        <input 
                          type="text" 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="ID, Sector, Detail..." 
                          className="w-full bg-slate-950 border border-white/10 rounded-lg pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-[#00F0FF]/50 uppercase font-mono"
                        />
                      </div>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Hazard Type</label>
                      <select 
                        value={filterType}
                        onChange={(e) => setFilterType(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-xs text-white focus:border-[#00F0FF]/50 uppercase font-mono"
                      >
                         <option>All</option>
                         {REPORT_TYPES.map(t => <option key={t}>{t}</option>)}
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Priority Index</label>
                      <select 
                        value={filterSeverity}
                        onChange={(e) => setFilterSeverity(e.target.value)}
                        className="w-full bg-slate-950 border border-white/10 rounded-lg p-3 text-xs text-white focus:border-[#00F0FF]/50 uppercase font-mono"
                      >
                         <option>All</option>
                         {SEVERITIES.map(s => <option key={s}>{s}</option>)}
                      </select>
                   </div>

                   <div className="space-y-2">
                      <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Verification Status</label>
                      <div className="flex flex-col gap-2">
                         {["All", "Verified", "Unverified"].map((v) => (
                           <button 
                            key={v}
                            onClick={() => setFilterVerified(v)}
                            className={cn(
                              "text-left px-4 py-2.5 rounded-lg text-[10px] font-bold uppercase transition-all border",
                              filterVerified === v ? "bg-[#00F0FF]/10 border-[#00F0FF]/30 text-[#00F0FF]" : "bg-white/5 border-white/5 text-white/40 hover:text-white"
                            )}
                           >
                             {v}
                           </button>
                         ))}
                      </div>
                   </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/5">
                 <div className="p-4 rounded-xl bg-cyan-600/5 border border-cyan-500/10 flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-cyan-400" />
                    <p className="text-[10px] text-cyan-400 font-bold uppercase leading-tight italic">
                      All logs are subject to algorithmic verification.
                    </p>
                 </div>
              </div>
           </div>
        </aside>

        {/* Main Content Area */}
        <div className="lg:col-span-3 space-y-6">
          <AnimatePresence mode="wait">
             {viewMode === "list" ? (
               <motion.div 
                key="list"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-6"
               >
                 {filteredReports.length > 0 ? (
                    filteredReports.map((report) => (
                      <IncidentCard 
                        key={report._id} 
                        report={report} 
                        isAdmin={isAdminMode} 
                        onVerify={verifyReport}
                        onDelete={deleteReport}
                      />
                    ))
                 ) : (
                    <div className="md:col-span-2 text-center py-40 bg-[#0D1929] rounded-2xl border border-white/5 flex flex-col items-center justify-center">
                       <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
                          <AlertCircle className="w-10 h-10 text-white/20" />
                       </div>
                       <h3 className="text-xl font-bold text-white mb-2 uppercase italic tracking-widest">No Tactical Intel Detected</h3>
                       <p className="text-white/30 font-mono text-[10px] max-w-xs uppercase tracking-tighter">Adjust your filter sweep or report a new incident from your sector.</p>
                       <button 
                        onClick={() => {setFilterType("All"); setSearchQuery(""); setFilterSeverity("All");}}
                        className="mt-8 px-6 py-2 bg-white/5 text-white/60 rounded-full text-[10px] font-bold uppercase tracking-widest hover:text-white border border-white/10"
                       >
                         Reset Calibration
                       </button>
                    </div>
                 )}
               </motion.div>
             ) : (
               <motion.div 
                key="map"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="h-[600px] rounded-3xl overflow-hidden border border-white/5 relative shadow-2xl"
               >
                 <MapContainer 
                  {...({
                    center: [34.0522, -118.2437],
                    zoom: 10,
                    style: { height: "100%", width: "100%" },
                    className: "z-0"
                  } as any)}
                 >
                    <TileLayer
                      {...({
                        url: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
                        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                      } as any)}
                    />
                    {filteredReports.map((report) => (
                      <Marker 
                        key={report._id} 
                        position={[report.location.lat, report.location.lng]}
                      >
                        <Popup {...({ className: "custom-popup" } as any)}>
                           <div className="p-2 space-y-2">
                              <h4 className="font-bold uppercase text-xs italic">{report.type}</h4>
                              <p className="text-[10px] leading-tight">{report.message}</p>
                              <div className="flex justify-between items-center pt-2 border-t border-slate-200">
                                 <span className={cn(
                                   "text-[8px] font-bold px-1.5 py-0.5 rounded",
                                   report.severity === "Critical" ? "bg-red-100 text-red-600" : "bg-slate-100 text-slate-600"
                                 )}>{report.severity}</span>
                                 <span className="text-[8px] opacity-50">{report.location.name}</span>
                              </div>
                           </div>
                        </Popup>
                      </Marker>
                    ))}
                 </MapContainer>
                 {/* Map Overlay Info */}
                 <div className="absolute top-4 right-4 z-[1000] glass p-4 rounded-xl pointer-events-none">
                    <p className="text-[10px] text-cyan-400 font-bold uppercase tracking-widest flex items-center gap-2">
                       <ImageIcon className="w-3 h-3" />
                       Scanning active markers: {filteredReports.length}
                    </p>
                 </div>
               </motion.div>
             )}
          </AnimatePresence>
        </div>
      </div>

      {/* Submission Overlay */}
      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
             <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowForm(false)}
              className="absolute inset-0 bg-[#05070A]/80 backdrop-blur-sm"
             />
             <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-[#0D1929] w-full max-w-2xl rounded-3xl border border-[#00F0FF]/20 shadow-[0_0_100px_rgba(0,240,255,0.05)] relative overflow-hidden flex flex-col max-h-[90vh]"
             >
                <div className="p-6 border-b border-white/5 flex justify-between items-center bg-white/5">
                   <div>
                      <h3 className="text-white text-2xl font-black italic uppercase tracking-tighter">Initialize Tactical Log</h3>
                      <p className="text-[10px] text-white/40 uppercase font-mono tracking-widest mt-1">New mission intelligence deployment</p>
                   </div>
                   <button 
                    onClick={() => setShowForm(false)}
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white border border-white/5"
                   >
                      <X className="w-5 h-5" />
                   </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto">
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Hazard Category</label>
                        <div className="relative">
                          <select 
                            value={newReport.type}
                            onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                            className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:border-cyan-500/50 appearance-none uppercase font-mono"
                          >
                             {REPORT_TYPES.map(t => <option key={t}>{t}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                        </div>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Priority Index</label>
                        <div className="relative">
                          <select 
                            value={newReport.severity}
                            onChange={(e) => setNewReport({...newReport, severity: e.target.value})}
                            className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:border-cyan-500/50 appearance-none uppercase font-mono"
                          >
                             {SEVERITIES.map(s => <option key={s}>{s}</option>)}
                          </select>
                          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/20 pointer-events-none" />
                        </div>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-1.5">
                        <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Sector Name</label>
                        <input 
                          type="text"
                          value={newReport.location.name}
                          onChange={(e) => setNewReport({...newReport, location: {...newReport.location, name: e.target.value}})}
                          placeholder="e.g. North Ridge Area"
                          className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white focus:border-cyan-500/50 uppercase font-mono"
                        />
                      </div>
                      <div className="space-y-1.5">
                         <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Imagery Attachment</label>
                         <label className="flex items-center gap-3 w-full bg-slate-950 border border-white/10 rounded-xl p-4 cursor-pointer hover:border-cyan-500/30 transition-all">
                            <ImageIcon className="w-5 h-5 text-cyan-400" />
                            <span className="text-xs text-white/40 font-mono uppercase truncate">
                               {newReport.imageUrl ? "Ready for transmission" : "Capture Incident Image"}
                            </span>
                            <input 
                              type="file" 
                              accept="image/*" 
                              onChange={handleImageUpload}
                              className="hidden" 
                            />
                         </label>
                      </div>
                   </div>

                   <div className="space-y-1.5">
                      <label className="text-[10px] font-bold text-white/30 uppercase tracking-widest">Tactical Memo</label>
                      <textarea 
                        value={newReport.message}
                        onChange={(e) => setNewReport({...newReport, message: e.target.value})}
                        required
                        placeholder="Detail the specific situation for command evaluation..."
                        className="w-full bg-slate-950 border border-white/10 rounded-xl p-4 text-xs text-white h-32 focus:border-cyan-500/50 uppercase font-mono resize-none"
                      />
                   </div>

                   <div className="flex gap-4 pt-4">
                      <button 
                        type="button"
                        onClick={() => setShowForm(false)}
                        className="flex-1 py-4 bg-white/5 text-white underline underline-offset-4 font-bold uppercase text-[10px] rounded-2xl hover:bg-white/10 transition-all border border-white/5"
                      >
                         Discard Init
                      </button>
                      <button 
                        type="submit" 
                        disabled={isSubmitting}
                        className="flex-[2] py-4 bg-cyan-600 font-bold uppercase text-[10px] text-slate-950 rounded-2xl hover:bg-cyan-500 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
                      >
                        {isSubmitting ? "Syncing Mesh..." : "Transmit Log"}
                        <Send className="w-4 h-4" />
                      </button>
                   </div>
                </form>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function IncidentCard({ report, isAdmin, onVerify, onDelete }: { 
  report: Incident; 
  isAdmin: boolean;
  onVerify: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#0D1929] rounded-2xl border border-white/5 hover:border-[#00F0FF]/30 transition-all group overflow-hidden shadow-2xl flex flex-col"
    >
      {report.imageUrl && (
        <div className="h-48 overflow-hidden relative">
           <img src={report.imageUrl} alt={report.type} className="w-full h-full object-cover grayscale-[0.5] group-hover:grayscale-0 transition-all duration-500" />
           <div className="absolute inset-0 bg-gradient-to-t from-[#0D1929] to-transparent opacity-60" />
           <div className="absolute top-4 left-4 flex gap-2">
              <span className={cn(
                "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest shadow-lg",
                report.severity === "Critical" ? "bg-red-600 text-white" : "bg-slate-950/80 text-white"
              )}>
                {report.severity}
              </span>
           </div>
        </div>
      )}

      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-4">
           <div>
              <div className="flex items-center gap-2 mb-1">
                 <h4 className="text-white font-black italic uppercase tracking-tighter text-xl leading-none">
                    {report.type} Log
                 </h4>
                 {report.isVerified ? (
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-green-500/10 text-green-500 rounded border border-green-500/20" title="Community Verified">
                       <ShieldCheck className="w-3 h-3" />
                       <span className="text-[8px] font-black uppercase">Verified</span>
                    </div>
                 ) : (
                    <div className="flex items-center gap-1 px-1.5 py-0.5 bg-amber-500/10 text-amber-500 rounded border border-amber-500/20" title="Awaiting Verification">
                       <ShieldAlert className="w-3 h-3" />
                       <span className="text-[8px] font-black uppercase">Pending</span>
                    </div>
                 )}
              </div>
              <p className="text-[10px] text-white/40 font-mono uppercase tracking-widest">SEC_{report.location.name} :: {report._id.slice(-8)}</p>
           </div>
           {!report.imageUrl && (
              <span className={cn(
                "px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest border",
                report.severity === "Critical" ? "bg-red-600/10 border-red-500/30 text-red-500" : "bg-white/5 border-white/10 text-white/40"
              )}>
                {report.severity}
              </span>
           )}
        </div>

        <p className="text-slate-300 text-sm leading-relaxed mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
           {report.message}
        </p>

        <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto">
           <div className="flex items-center gap-4 text-[9px] font-mono text-white/30 uppercase tracking-tighter">
              <div className="flex items-center gap-1.5">
                 <MapPin className="w-3 h-3 text-[#00F0FF]" />
                 {report.location.lat.toFixed(2)}, {report.location.lng.toFixed(2)}
              </div>
              <div className="flex items-center gap-1.5">
                 <Clock className="w-3 h-3 text-[#00F0FF]/60" />
                 {new Date(report.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} UTC
              </div>
           </div>
           
           {isAdmin && (
              <div className="flex gap-2">
                 {!report.isVerified && (
                    <button 
                      onClick={() => onVerify(report._id)}
                      className="p-1.5 rounded bg-green-600/10 text-green-500 hover:bg-green-600 hover:text-white transition-all border border-green-500/20"
                    >
                       <ShieldCheck className="w-3.5 h-3.5" />
                    </button>
                 )}
                 <button 
                  onClick={() => onDelete(report._id)}
                  className="p-1.5 rounded bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white transition-all border border-red-500/20"
                 >
                    <Trash2 className="w-3.5 h-3.5" />
                 </button>
              </div>
           )}
        </div>
      </div>
    </motion.div>
  );
}
