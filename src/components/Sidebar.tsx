import { motion } from "motion/react";
import { 
  Compass, 
  UserRound, 
  MapPin, 
  Terminal, 
  Award, 
  MessageSquareCode, 
  FileCheck2, 
  TrendingUp, 
  LogOut,
  ChevronLeft,
  ChevronRight,
  Sparkles
} from "lucide-react";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  hasProfile: boolean;
}

export default function Sidebar({ 
  activeTab, 
  setActiveTab, 
  collapsed, 
  setCollapsed,
  hasProfile 
}: SidebarProps) {
  
  const menuItems = [
    { id: "dashboard", label: "Odyssey Command", icon: Compass, disabled: !hasProfile },
    { id: "profiler", label: "AI Core Profiler", icon: UserRound, disabled: false },
    { id: "roadmap", label: "Roadmap Explorer", icon: MapPin, disabled: !hasProfile },
    { id: "skills", label: "Skills & Starters", icon: Terminal, disabled: !hasProfile },
    { id: "interview", label: "Interview Arena", icon: MessageSquareCode, disabled: !hasProfile },
    { id: "resume", label: "ATS Resume Forge", icon: FileCheck2, disabled: !hasProfile },
    { id: "insights", label: "Global Insights", icon: TrendingUp, disabled: !hasProfile },
  ];

  return (
    <motion.div
      id="aether-sidebar"
      animate={{ width: collapsed ? "76px" : "280px" }}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="h-screen sticky top-0 left-0 bg-slate-950/70 backdrop-blur-xl border-r border-slate-800/60 text-slate-100 flex flex-col justify-between shrink-0 z-40 shadow-xl"
    >
      {/* Upper Brand Info */}
      <div>
        <div className="p-4 flex items-center justify-between border-b border-slate-800/50">
          <motion.div 
            initial={false}
            animate={{ opacity: collapsed ? 0.3 : 1 }}
            className="flex items-center gap-2 overflow-hidden whitespace-nowrap"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-teal-400 to-amber-400 flex items-center justify-center shadow-lg shadow-cyan-500/10">
              <Sparkles className="w-5 h-5 text-slate-950" />
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-bold tracking-tight text-sm bg-gradient-to-r from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                  AETHERPATH
                </span>
                <span className="text-[10px] text-slate-400 font-mono tracking-wider uppercase">
                  Career Universe
                </span>
              </div>
            )}
          </motion.div>

          <button
            id="toggle-sidebar-btn"
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800/80 hover:text-cyan-400 border border-slate-800 text-slate-400 transition-all cursor-pointer"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* Dynamic Navigation Links */}
        <div className="p-3 space-y-1.5 mt-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                id={`sidebar-link-${item.id}`}
                key={item.id}
                disabled={item.disabled}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-xl text-left transition-all relative group cursor-pointer ${
                  isActive
                    ? "text-slate-950 font-medium"
                    : item.disabled
                      ? "text-slate-650 opacity-40 cursor-not-allowed"
                      : "text-slate-350 hover:bg-slate-900/50 hover:text-cyan-400"
                }`}
              >
                {/* Active Indicator Slide and Glow */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavigationGlow"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-teal-400 to-emerald-400 rounded-xl shadow-lg shadow-cyan-500/20"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}

                <div className="relative z-10 flex items-center justify-center">
                  <Icon className={`w-5 h-5 transition-colors ${
                    isActive 
                      ? "text-slate-950 shrink-0" 
                      : "text-slate-400 group-hover:text-cyan-400 shrink-0"
                  }`} />
                </div>

                {!collapsed && (
                  <span className="text-sm relative z-10 truncate font-sans">
                    {item.label}
                  </span>
                )}

                {/* Tooltip for collapsed states */}
                {collapsed && (
                  <div className="absolute left-16 bg-slate-950 text-slate-100 text-xs px-2.5 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-slate-800 shadow-md">
                    {item.label} {item.disabled && "(Needs Core Blueprint)"}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Branding Section */}
      <div className="p-4 border-t border-slate-900">
        {!collapsed ? (
          <div className="bg-slate-900/40 border border-slate-850 p-3 rounded-xl text-xs text-slate-450 text-center font-mono relative">
            <div className="absolute top-1/2 left-3 w-1.5 h-1.5 rounded-full bg-emerald-500 -translate-y-1/2 animate-pulse" />
            <span className="pl-3.5">AI Engine Core 3.5</span>
          </div>
        ) : (
          <div className="flex justify-center">
            <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-md shadow-emerald-500/40" />
          </div>
        )}
      </div>
    </motion.div>
  );
}
