import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  User, 
  Bell, 
  Shield, 
  Smartphone, 
  Satellite, 
  Database, 
  Lock, 
  Moon, 
  Sun, 
  Volume2, 
  Globe,
  Save,
  Trash2,
  AlertTriangle,
  History,
  Activity,
  Heart
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../lib/ThemeContext';

const SettingsSection = ({ title, icon: Icon, children }: { title: string, icon: any, children: React.ReactNode }) => (
  <section className="bg-[#0D1929]/50 border border-white/5 rounded-3xl p-6 mb-6">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-2 bg-[#00F0FF]/10 rounded-lg">
        <Icon className="w-5 h-5 text-[#00F0FF]" />
      </div>
      <h3 className="text-sm font-black text-white uppercase tracking-widest">{title}</h3>
    </div>
    <div className="space-y-4">
      {children}
    </div>
  </section>
);

const SettingItem = ({ 
  label, 
  description, 
  children, 
  danger = false 
}: { 
  label: string, 
  description?: string, 
  children: React.ReactNode,
  danger?: boolean 
}) => (
  <div className="flex items-center justify-between py-2">
    <div>
      <p className={cn("text-xs font-bold uppercase tracking-tight", danger ? "text-red-400" : "text-white/80")}>
        {label}
      </p>
      {description && <p className="text-[10px] text-white/30 uppercase tracking-wide mt-0.5">{description}</p>}
    </div>
    {children}
  </div>
);

const Toggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
  <button 
    onClick={onToggle}
    className={cn(
      "w-10 h-5 rounded-full relative transition-colors duration-200 focus:outline-none border",
      active ? "bg-[#00F0FF]/20 border-[#00F0FF]/30" : "bg-white/5 border-white/10"
    )}
  >
    <div className={cn(
      "absolute top-1 w-2.5 h-2.5 rounded-full transition-all duration-200",
      active ? "right-1 bg-[#00F0FF] shadow-[0_0_8px_#00F0FF]" : "left-1 bg-white/20"
    )} />
  </button>
);

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState('identity');
  const [notifications, setNotifications] = useState({
    push: true,
    emergency: true,
    weather: true,
    community: false
  });
  const [units, setUnits] = useState('metric');
  const [satellite, setSatellite] = useState('high');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  const navItems = [
    { id: 'identity', label: 'Identity Node', icon: User },
    { id: 'security', label: 'Biometrics & Security', icon: Shield },
    { id: 'medical', label: 'Medical ID', icon: Activity },
    { id: 'logs', label: 'Operation Logs', icon: History },
  ];

  return (
    <motion.div 
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-4xl mx-auto"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white uppercase tracking-tighter italic">
            System <span className="text-[#00F0FF]">Configuration</span>
          </h1>
          <p className="text-white/40 text-xs font-mono uppercase tracking-[0.2em] mt-2">
            Terminal Control / User Node: AX-902
          </p>
        </div>
        <button className="flex items-center gap-2 px-6 py-2 bg-[#00F0FF] text-[#05070A] rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_0_20px_rgba(0,240,255,0.3)]">
          <Save className="w-4 h-4" />
          Synchronize
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar Nav (Desktop) */}
        <div className="md:col-span-1 space-y-4">
          <div className="bg-[#0D1929]/50 border border-white/5 rounded-3xl p-6">
            <div className="flex flex-col items-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00F0FF] to-[#0090FF] p-[2px] mb-4">
                <div className="w-full h-full rounded-full bg-[#05070A] flex items-center justify-center border-2 border-white/5 overflow-hidden">
                  <span className="text-2xl font-black text-white">U</span>
                </div>
              </div>
              <h2 className="text-sm font-black text-white uppercase tracking-widest">User</h2>
              <p className="text-[10px] text-[#00F0FF] font-mono uppercase">Level 4 Administrator</p>
            </div>
            
            <nav className="space-y-2">
              {navItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest text-left transition-all border",
                    activeTab === item.id 
                      ? "bg-[#00F0FF]/10 text-[#00F0FF] border-[#00F0FF]/20" 
                      : "text-white/40 border-transparent hover:text-white/80 hover:bg-white/5"
                  )}
                >
                  <item.icon className="w-3.5 h-3.5" />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="bg-[#0D1929]/50 border border-white/5 rounded-3xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-4 h-4 text-green-400" />
              <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Vault Status</h4>
            </div>
            <div className="space-y-3">
              <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                <div className="bg-[#00F0FF] h-full w-3/4 shadow-[0_0_8px_#00F0FF]" />
              </div>
              <div className="flex justify-between text-[8px] font-mono uppercase text-white/40">
                <span>Local Cache</span>
                <span>75% Capacity</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="md:col-span-2">
          {activeTab === 'identity' && (
            <>
              <motion.div variants={itemVariants} initial="hidden" animate="visible">
                <SettingsSection title="Communications Protocol" icon={Bell}>
                  <SettingItem label="Neural Push Alerts" description="Immediate notifications for critical system updates">
                    <Toggle 
                      active={notifications.push} 
                      onToggle={() => setNotifications({...notifications, push: !notifications.push})} 
                    />
                  </SettingItem>
                  <SettingItem label="Climate Catastrophe Warnings" description="Tier-1 alerts for floods, storms, and disasters">
                    <Toggle 
                      active={notifications.emergency} 
                      onToggle={() => setNotifications({...notifications, emergency: !notifications.emergency})} 
                    />
                  </SettingItem>
                  <SettingItem label="Satellite Comms Sync" description="Keep weather data updated via satellite mesh">
                    <Toggle 
                      active={notifications.weather} 
                      onToggle={() => setNotifications({...notifications, weather: !notifications.weather})} 
                    />
                  </SettingItem>
                </SettingsSection>
              </motion.div>

              <motion.div variants={itemVariants} initial="hidden" animate="visible">
                <SettingsSection title="Visual Interface" icon={Sun}>
                  <SettingItem label="Interface Luminescence" description="Toggle high-contrast emergency display">
                    <button 
                      onClick={toggleTheme}
                      className={cn(
                        "px-3 py-1 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all",
                        theme === 'emergency' ? "bg-red-600 text-white" : "bg-white/5 text-white/40 hover:text-white"
                      )}
                    >
                      {theme === 'emergency' ? 'Force Active' : 'Normal'}
                    </button>
                  </SettingItem>
                  <SettingItem label="Measurement Schema" description="Global standards for data interpretation">
                    <div className="flex bg-white/5 rounded-lg p-1">
                      <button 
                        onClick={() => setUnits('metric')}
                        className={cn(
                          "px-3 py-1 rounded-md text-[8px] font-black uppercase tracking-widest transition-all",
                          units === 'metric' ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40"
                        )}
                      >
                        Metric
                      </button>
                      <button 
                        onClick={() => setUnits('imperial')}
                        className={cn(
                          "px-3 py-1 rounded-md text-[8px] font-black uppercase tracking-widest transition-all",
                          units === 'imperial' ? "bg-[#00F0FF] text-[#05070A]" : "text-white/40"
                        )}
                      >
                        Imperial
                      </button>
                    </div>
                  </SettingItem>
                </SettingsSection>
              </motion.div>
            </>
          )}

          {activeTab === 'security' && (
            <motion.div variants={itemVariants} initial="hidden" animate="visible">
              <SettingsSection title="Infrastructure & Security" icon={Database}>
                <SettingItem label="Biometric Override" description="Enable facial recognition for mission-critical access">
                  <Toggle active={true} onToggle={() => {}} />
                </SettingItem>
                <SettingItem label="Encryption Matrix" description="Regenerate local encryption keys (Dangerous)">
                  <button className="flex items-center gap-2 text-xs font-black text-[#00F0FF] uppercase tracking-widest hover:underline active:scale-95 transition-all">
                    Rotate Keys
                  </button>
                </SettingItem>
                <SettingItem label="Wipe Local Data" description="Purge all cached satellite data and offline maps" danger>
                  <button className="flex items-center gap-2 p-2 bg-red-600/10 text-red-500 rounded-lg hover:bg-red-600/20 transition-all active:scale-95">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </SettingItem>
              </SettingsSection>
            </motion.div>
          )}

          {activeTab === 'medical' && (
            <motion.div variants={itemVariants} initial="hidden" animate="visible">
              <SettingsSection title="Survival & Bio-ID" icon={Heart}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[8px] font-black text-[#00F0FF] uppercase tracking-widest ml-1">Blood Type</label>
                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-[#00F0FF]/50 uppercase font-bold tracking-widest appearance-none">
                      <option>O Positive</option>
                      <option>O Negative</option>
                      <option>A Positive</option>
                      <option>B Positive</option>
                      <option>AB Positive</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[8px] font-black text-[#00F0FF] uppercase tracking-widest ml-1">Allergies</label>
                    <input 
                      type="text" 
                      placeholder="None detected"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-xs text-white outline-none focus:border-[#00F0FF]/50 uppercase font-bold tracking-widest"
                    />
                  </div>
                </div>
                <div className="mt-6">
                  <SettingItem label="Organ Donor Status" description="Emergency survival protocol preference">
                    <Toggle active={false} onToggle={() => {}} />
                  </SettingItem>
                  <SettingItem label="Emergency Contacts" description="Notify selected nodes during Tier-1 events">
                    <button className="text-[10px] font-black text-[#00F0FF] uppercase tracking-widest">Configure</button>
                  </SettingItem>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          {activeTab === 'logs' && (
            <motion.div variants={itemVariants} initial="hidden" animate="visible">
              <SettingsSection title="Operation Logs" icon={History}>
                <div className="space-y-4">
                  {[
                    { time: 'T-Minus 2m', event: 'Satellite Sync Successful', status: 'OK' },
                    { time: 'T-Minus 15m', event: 'Biometric Access Granted', status: 'SECURE' },
                    { time: 'T-Minus 1h', event: 'System Configuration Updated', status: 'INFO' },
                    { time: 'T-Minus 4h', event: 'Emergency Drill Completed', status: 'DRILL' },
                  ].map((log, i) => (
                    <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                      <div>
                        <p className="text-[10px] font-black text-white/80 uppercase">{log.event}</p>
                        <p className="text-[8px] font-mono text-white/30 uppercase">{log.time}</p>
                      </div>
                      <span className={cn(
                        "text-[8px] font-black px-2 py-0.5 rounded uppercase tracking-tighter",
                        log.status === 'OK' || log.status === 'SECURE' ? "bg-green-500/20 text-green-400" : "bg-[#00F0FF]/20 text-[#00F0FF]"
                      )}>
                        {log.status}
                      </span>
                    </div>
                  ))}
                  <button className="w-full py-3 border border-dashed border-white/10 rounded-xl text-[8px] font-black text-white/20 uppercase tracking-widest hover:border-white/20 hover:text-white/40 transition-all">
                    Export Full History Archive
                  </button>
                </div>
              </SettingsSection>
            </motion.div>
          )}

          <div className="mt-8 p-6 border border-[#00F0FF]/20 bg-[#00F0FF]/5 rounded-3xl flex items-center gap-4">
            <div className="p-3 bg-[#00F0FF]/20 rounded-2xl">
              <AlertTriangle className="w-6 h-6 text-[#00F0FF]" />
            </div>
            <div>
              <h4 className="text-xs font-black text-white uppercase tracking-widest mb-1">Satellite Precision Warning</h4>
              <p className="text-[10px] text-white/40 uppercase tracking-wider leading-relaxed">
                Low-power mode reduces satellite ping frequency. This may delay Tier-1 alerts by up to 120 seconds in rural sectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
