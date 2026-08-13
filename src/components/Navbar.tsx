import React from 'react';
import { 
  Calendar, 
  Users, 
  Car, 
  BarChart3, 
  Bot, 
  PlusCircle, 
  Radio, 
  Building2, 
  Sparkles,
  Search,
  CheckCircle2
} from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  openNewTaskModal: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeTasksCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  openNewTaskModal,
  searchQuery,
  setSearchQuery,
  activeTasksCount,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'ዋና ዳሽቦርድ', icon: LayoutDashboardIcon },
    { id: 'tasks', label: 'የስራ ስምሪቶች', icon: Calendar, badge: activeTasksCount },
    { id: 'ai-parser', label: 'የቴሌግራም ቦትና አውቶማቲክ ስምሪት', icon: Bot, highlight: true },
    { id: 'staff', label: 'ባለሙያዎችና ሰራተኞች', icon: Users },
    { id: 'vehicles', label: 'ተሽከርካሪዎችና ሹፌሮች', icon: Car },
    { id: 'analytics', label: 'ስታቲስቲክስና ሪፖርት', icon: BarChart3 },
  ];

  return (
    <header className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-40 shadow-md">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-blue-100 text-xs py-1.5 px-4 flex flex-wrap justify-between items-center border-b border-blue-800/40">
        <div className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-blue-400 animate-pulse"></span>
          <span>የድሬዳዋ አስተዳደር መንግሥት ኮሙኒኬሽን ጉዳዮች ቢሮ - የሰው ሃብትና ስራ ስምሪት ሲስተም</span>
        </div>
        <div className="flex items-center gap-4 text-slate-300">
          <span className="hidden md:inline">የቀን አቆጣጠር፦ ነሐሴ 2018 ዓ.ም (አዲስ በጀት ዓመት)</span>
          <span className="bg-blue-700/60 text-blue-200 px-2 py-0.5 rounded text-[11px] font-semibold border border-blue-600/50">
            ቀጥታ መስመር ላይ
          </span>
        </div>
      </div>

      {/* Main Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Logo & Office Title */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-500 via-blue-600 to-indigo-700 p-0.5 shadow-lg shrink-0 flex items-center justify-center text-white">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Building2 className="w-6 h-6 text-blue-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-lg font-bold text-white tracking-wide">
                  ድሬዳዋ ኮሙኒኬሽን
                </h1>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  DGC HR Dispatch
                </span>
              </div>
              <p className="text-xs text-slate-400">
                የስራ ስምሪት፣ የሰራተኞችና የተሽከርካሪ ምደባ ዲጂታል ዳሽቦርድ
              </p>
            </div>
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-3 flex-1 max-w-md justify-end">
            <div className="relative w-full">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="ስምሪት፣ ቦታ፣ ጋዜጠኛ ወይም ሹፌር ፈልግ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-800/90 text-sm text-white pl-9 pr-4 py-2 rounded-lg border border-slate-700 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-500"
              />
            </div>

            <button
              onClick={openNewTaskModal}
              className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-all shadow-lg hover:shadow-blue-600/30 flex items-center gap-2 shrink-0 border border-blue-500/40"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden sm:inline">አዲስ ስምሪት</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <nav className="flex items-center gap-1 mt-4 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-950'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                } ${item.highlight ? 'border border-amber-500/40 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20' : ''}`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : item.highlight ? 'text-amber-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-slate-900 text-blue-300' : 'bg-slate-800 text-slate-300 border border-slate-700'
                  }`}>
                    {item.badge}
                  </span>
                )}
                {item.highlight && (
                  <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};

// Helper component for dashboard icon
function LayoutDashboardIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="7" height="9" x="3" y="3" rx="1" />
      <rect width="7" height="5" x="14" y="3" rx="1" />
      <rect width="7" height="9" x="14" y="12" rx="1" />
      <rect width="7" height="5" x="3" y="16" rx="1" />
    </svg>
  );
}
