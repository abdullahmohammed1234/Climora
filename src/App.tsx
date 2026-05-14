/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  CloudSun, 
  BellRing, 
  BrainCircuit, 
  LifeBuoy, 
  ClipboardList, 
  PackageSearch, 
  Settings,
  Shield,
  ShieldAlert,
  Search,
  Bell,
  WifiOff,
  Download,
  BookOpen,
  Target,
  Leaf
} from "lucide-react";

import { cn } from "./lib/utils";
import { usePWAInstall } from "./lib/pwa";
import { registerPushNotifications } from "./lib/pushNotifications";

// Pages
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import MapPage from "./pages/MapPage";
import EmergencyResponse from "./pages/EmergencyResponse";
import SOSPage from "./pages/SOS";
import ReportsPage from "./pages/Reports";
import AIChatPage from "./pages/AIChat";
import AIInsightsPage from "./pages/AIInsights";
import WeatherPage from "./pages/WeatherPage";
import AlertsPage from "./pages/AlertsPage";
import OfflineSolutions from "./pages/OfflineSolutions";
import OfflineFallback from "./pages/OfflineFallback";
import FirstResponderDashboard from "./pages/FirstResponderDashboard";
import ARShelterFinder from "./pages/ARShelterFinder";
import Education from "./pages/Education";
import Drills from "./pages/Drills";
import CarbonTracker from "./pages/CarbonTracker";
import SettingsPage from "./pages/Settings";

// Components
import FloatingChatbot from "./components/FloatingChatbot";

// Placeholder for non-existent pages
const Placeholder = ({ name }: { name: string }) => (
  <div className="flex items-center justify-center h-[calc(100vh-120px)]">
    <div className="text-center p-12 border border-white/5 bg-[#0D1929] rounded-3xl">
      <Shield className="w-16 h-16 text-[#00F0FF] mx-auto mb-6 opacity-20 animate-pulse" />
      <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-2">{name}</h2>
      <p className="text-white/40 text-sm uppercase font-mono tracking-widest">Protocol Initializing_</p>
    </div>
  </div>
);

function Sidebar() {
  const location = useLocation();
  const { canInstall, install } = usePWAInstall();

  const navItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Weather", path: "/weather", icon: CloudSun },
    { name: "Alerts", path: "/alerts", icon: BellRing },
    { name: "AI Insights", path: "/ai", icon: BrainCircuit },
    { name: "Emergency Center", path: "/emergency", icon: Shield },
    { name: "Responder Portal", path: "/responder", icon: ShieldAlert },
    { name: "Community Reports", path: "/reports", icon: ClipboardList },
    { name: "Offline & Rural", path: "/toolkit", icon: PackageSearch },
    { name: "Library", path: "/education", icon: BookOpen },
    { name: "Drills", path: "/drills", icon: Target },
    { name: "Carbon Track", path: "/carbon", icon: Leaf },
  ];

  return (
    <aside className="w-[84px] h-full bg-[#070B11] border-r border-[#00F0FF]/10 z-50 flex flex-col items-center py-6 gap-6 shrink-0 shadow-2xl">
      <Link to="/" className="flex items-center gap-3 mb-6 transition-transform hover:scale-110">
        <div className="w-12 h-12 rounded-lg bg-[#00F0FF] flex items-center justify-center glow-cyan shadow-[0_0_20px_rgba(0,240,255,0.3)]">
          <Shield className="w-7 h-7 text-[#05070A]" />
        </div>
      </Link>

      <nav className="flex flex-col gap-4 flex-1 overflow-y-auto scrollbar-none w-full items-center px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              title={item.name}
              className={cn(
                "p-3.5 rounded-xl transition-all group relative flex items-center justify-center",
                isActive 
                  ? "bg-[#00F0FF]/15 text-[#00F0FF] shadow-[inset_0_0_10px_rgba(0,240,255,0.1)] border border-[#00F0FF]/20" 
                  : "text-white/30 hover:text-white/80 hover:bg-white/5"
              )}
            >
              <item.icon className={cn("w-6 h-6")} />
              {isActive && (
                <motion.div 
                  layoutId="activeNavIndicator"
                  className="absolute -right-[10px] w-1 h-8 bg-[#00F0FF] rounded-l-full shadow-[0_0_10px_#00F0FF]"
                />
              )}
              {/* Tooltip on hover */}
              <div className="absolute left-[70px] px-3 py-1.5 bg-[#141C29] border border-white/10 text-[#00F0FF] text-[10px] font-bold uppercase tracking-widest rounded opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity whitespace-nowrap z-[60] shadow-xl">
                {item.name}
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4 border-t border-white/5 pt-6 w-full items-center">
        <Link
          to="/settings"
          className={cn(
            "p-3.5 rounded-xl transition-all text-white/30 hover:text-white/80",
            location.pathname === "/settings" && "text-[#00F0FF]"
          )}
        >
          <Settings className="w-6 h-6" />
        </Link>
        {canInstall && (
          <button
            onClick={install}
            className="p-3.5 rounded-xl bg-[#00F0FF]/10 text-[#00F0FF] hover:bg-[#00F0FF]/20 transition-all cursor-pointer border border-[#00F0FF]/20 animate-pulse"
            title="Install Climora PWA"
          >
            <Download className="w-6 h-6" />
          </button>
        )}
        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_8px_#ef4444]"></div>
      </div>
    </aside>
  );
}

import { useTheme } from "./lib/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="h-16 border-b border-[#00F0FF]/15 bg-[#090E14]/95 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-40">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-xl font-black tracking-tighter text-white">
            CLIMORA<span className="text-[#00F0FF] font-light ml-1">OS</span>
          </span>
          <div className="h-4 w-[1px] bg-white/10 mx-2"></div>
          <div className="text-[10px] font-mono text-[#00F0FF]/60 uppercase tracking-[0.2em]">
            Command_Center / v4.2.0
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6">
        <button 
          onClick={toggleTheme}
          className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all text-[10px] font-black uppercase tracking-widest active:scale-95",
            theme === 'emergency' 
              ? "bg-red-600 border-red-400 text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]" 
              : "bg-white/5 border-white/10 text-white/40 hover:text-white hover:border-white/20"
          )}
        >
          <ShieldAlert className={cn("w-3.5 h-3.5", theme === 'emergency' && "animate-pulse")} />
          {theme === 'emergency' ? "Emergency Mode Active" : "Emergency Mode"}
        </button>

        <div className="hidden lg:flex items-center gap-4 bg-white/5 rounded-full px-4 py-1.5 border border-white/10">
          <Search className="w-3.5 h-3.5 text-white/40" />
          <input 
            type="text" 
            placeholder="LAT / LONG / SECTOR..." 
            className="bg-transparent border-none outline-none text-[10px] font-mono w-48 text-white placeholder:text-white/20"
          />
        </div>

        <div className="flex items-center gap-4 border-l border-white/10 pl-6">
          <div className="relative cursor-pointer group">
            <Bell className="w-5 h-5 text-white/40 group-hover:text-[#00F0FF] transition-colors" />
            <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#090E14] animate-pulse"></div>
          </div>
          <div className="flex items-center gap-3 bg-[#0CF]/10 px-3 py-1 rounded-lg border border-[#0CF]/20">
            <div className="flex flex-col items-end">
              <span className="text-[8px] text-[#00F0FF]/60 uppercase leading-none font-bold">Health Status</span>
              <span className="text-[10px] text-green-400 font-mono leading-none mt-1">NOMINAL</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#0090FF] p-[1.5px]">
              <div className="w-full h-full rounded-full bg-[#090E14] flex items-center justify-center text-[10px] font-bold">AB</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MainFooter() {
  return (
    <footer className="h-8 bg-[#00F0FF] flex items-center px-6 gap-6 text-[#05070A] font-bold text-[10px] uppercase tracking-[0.2em] shrink-0 z-40">
      <div className="flex items-center gap-2">● SYSTEM ACTIVE</div>
      <div className="flex items-center gap-2">● ENCRYPTION: AES-256</div>
      <div className="flex items-center gap-2">● SATELLITE: CLIM-SAT-4</div>
      <div className="ml-auto">© 2026 CLIMORA INFRASTRUCTURE GROUP</div>
    </footer>
  );
}

function AppContent() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();
  const isLanding = location.pathname === "/";

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      registerPushNotifications();
    };
    const handleOffline = () => setIsOnline(false);

    if (isOnline) {
      registerPushNotifications();
    }

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [isOnline]);

  if (isLanding) {
    return (
      <div className="bg-[#05070A] selection:bg-[#00F0FF] selection:text-[#05070A]">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Landing />} />
          </Routes>
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="flex bg-[#05070A] h-screen text-[#E0E6ED] overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden">
        <Header />
        <main className="flex-1 p-8 emergency-grid scrollbar-thin overflow-x-hidden">
          {!isOnline && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8 p-4 bg-red-600 rounded-2xl flex items-center justify-between shadow-lg shadow-red-900/20"
            >
              <div className="flex items-center gap-4">
                <div className="p-2 bg-white/20 rounded-lg">
                  <WifiOff className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="text-xs font-black text-white uppercase italic tracking-tight">Active Connection Severed</h4>
                  <p className="text-[10px] text-white/70 font-bold uppercase tracking-wider">Switching to Satellite Mesh + Local Cache. SOS Payloads queued.</p>
                </div>
              </div>
              <Link to="/toolkit" className="px-4 py-2 bg-white text-red-600 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/90 transition-colors">
                Toolkit
              </Link>
            </motion.div>
          )}
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/weather" element={<WeatherPage />} />
              <Route path="/alerts" element={<AlertsPage />} />
              <Route path="/map" element={<MapPage />} />
              <Route path="/sos" element={<SOSPage />} />
              <Route path="/emergency" element={<EmergencyResponse />} />
              <Route path="/responder" element={<FirstResponderDashboard />} />
              <Route path="/reports" element={<ReportsPage />} />
              <Route path="/ai" element={<AIInsightsPage />} />
              <Route path="/ai/chat" element={<AIChatPage />} />
              <Route path="/toolkit" element={<OfflineSolutions />} />
              <Route path="/offline" element={<OfflineFallback />} />
              <Route path="/ar" element={<ARShelterFinder />} />
              <Route path="/education" element={<Education />} />
              <Route path="/drills" element={<Drills />} />
              <Route path="/carbon" element={<CarbonTracker />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <MainFooter />
      </div>
      <FloatingChatbot />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
