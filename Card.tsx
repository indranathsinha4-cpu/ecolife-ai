import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Refrigerator, 
  ShoppingBag,
  ChefHat, 
  UtensilsCrossed, 
  HeartHandshake, 
  ScanLine, 
  BarChart3, 
  Coins, 
  Bot, 
  History as HistoryIcon,
  User, 
  Settings, 
  Leaf,
  X
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ mobileOpen, setMobileOpen }) => {
  const { pantryItems, leftovers, totalEcoPoints } = useApp();

  // Count expiring soon items (within 3 days)
  const expiringCount = pantryItems.filter(item => {
    const exp = new Date(item.expiryDate).getTime();
    const today = new Date().getTime();
    const diffDays = Math.ceil((exp - today) / (1000 * 3600 * 24));
    return diffDays <= 3 && diffDays >= 0;
  }).length;

  const leftoversCount = leftovers.length;

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard },
    { label: 'Pantry Tracker', path: '/pantry', icon: Refrigerator, badge: expiringCount > 0 ? expiringCount : undefined, badgeColor: 'bg-amber-100 text-amber-800' },
    { label: 'Shopping', path: '/shopping', icon: ShoppingBag },
    { label: 'Recipe Generator', path: '/recipes', icon: ChefHat },
    { label: 'Leftover Manager', path: '/leftovers', icon: UtensilsCrossed, badge: leftoversCount > 0 ? leftoversCount : undefined, badgeColor: 'bg-emerald-100 text-emerald-800' },
    { label: 'Food Donation', path: '/donations', icon: HeartHandshake },
    { label: 'EcoScan', path: '/ecoscan', icon: ScanLine },
    { label: 'Eco Dashboard', path: '/eco-dashboard', icon: BarChart3 },
    { label: 'EcoPoints', path: '/ecopoints', icon: Coins },
    { label: 'AI Coach', path: '/ai-coach', icon: Bot },
    { label: 'History', path: '/history', icon: HistoryIcon },
    { label: 'Profile', path: '/profile', icon: User },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen && setMobileOpen(false)}
        />
      )}

      <aside 
        className={`fixed top-0 left-0 bottom-0 z-50 w-64 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200 ease-in-out md:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-5 border-b border-slate-100 flex items-center justify-between">
          <NavLink 
            to="/" 
            className="flex items-center gap-2.5 font-bold text-lg text-slate-800 tracking-tight"
            onClick={() => setMobileOpen && setMobileOpen(false)}
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shadow-xs">
              <Leaf className="w-5 h-5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="flex items-center gap-1.5 font-bold">
                EcoLife <span className="text-emerald-600 text-xs px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200">AI</span>
              </span>
              <span className="text-[10px] font-normal text-slate-400 mt-0.5">From Pantry to Planet</span>
            </div>
          </NavLink>

          <button 
            onClick={() => setMobileOpen && setMobileOpen(false)}
            className="md:hidden text-slate-400 hover:text-slate-600 p-1 rounded-md"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                onClick={() => setMobileOpen && setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-semibold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-slate-500 group-hover:text-slate-700 shrink-0" />
                  <span>{item.label}</span>
                </div>
                {item.badge !== undefined && (
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${item.badgeColor || 'bg-slate-100 text-slate-700'}`}>
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer Info Area */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          <div className="bg-white p-3 rounded-lg border border-slate-200 text-xs space-y-2">
            <div className="flex items-center justify-between font-medium text-slate-700">
              <span className="flex items-center gap-1 text-emerald-700">
                <Coins className="w-3.5 h-3.5" /> EcoPoints
              </span>
              <span className="font-bold text-slate-900">{totalEcoPoints} pts</span>
            </div>
            <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-300" 
                style={{ width: `${Math.min(100, (totalEcoPoints / 1000) * 100)}%` }}
              />
            </div>
            <div className="text-[11px] text-slate-500 flex justify-between">
              <span>Level: Green Pioneer</span>
              <span>1000 pts goal</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
