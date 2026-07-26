import React, { useState } from 'react';
import { Menu, Bell, Coins, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

interface HeaderProps {
  onMobileMenuToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMobileMenuToggle }) => {
  const { totalEcoPoints, userProfile, activities, settings } = useApp();
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 px-4 md:px-6 flex items-center justify-between">
      {/* Left side: Mobile Toggle & Quick Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMobileMenuToggle}
          className="md:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
          aria-label="Toggle Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1.5 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Eco System Live</span>
          <span className="text-slate-300">•</span>
          <span>Currency: {settings.currencySymbol} ({settings.currency})</span>
        </div>
      </div>

      {/* Right side controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Quick Action Button */}
        <button
          onClick={() => navigate('/pantry')}
          className="hidden sm:flex items-center gap-1.5 bg-emerald-600 text-white hover:bg-emerald-700 px-3 py-1.5 rounded-lg text-xs font-semibold shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Food</span>
        </button>

        {/* EcoPoints Pill */}
        <button
          onClick={() => navigate('/ecopoints')}
          className="flex items-center gap-1.5 bg-emerald-50 border border-emerald-200 text-emerald-800 px-3 py-1.5 rounded-lg text-xs font-semibold hover:bg-emerald-100 transition-colors"
        >
          <Coins className="w-4 h-4 text-emerald-600" />
          <span>{totalEcoPoints} pts</span>
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 relative"
            aria-label="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full"></span>
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-50 p-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 mb-2">
                <span className="font-semibold text-sm text-slate-800">Recent Activity</span>
                <span className="text-xs text-slate-400">Live Updates</span>
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {activities.slice(0, 5).map((act) => (
                  <div key={act.id} className="text-xs p-2 rounded-lg bg-slate-50 border border-slate-100 space-y-0.5">
                    <div className="font-medium text-slate-800 flex justify-between">
                      <span>{act.action}</span>
                      <span className="text-[10px] text-slate-400">{act.timeAgo}</span>
                    </div>
                    <p className="text-slate-500 text-[11px]">{act.detail}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={() => {
                  setShowNotifications(false);
                  navigate('/eco-dashboard');
                }}
                className="w-full mt-2 text-center text-xs text-emerald-700 hover:underline pt-2 border-t border-slate-100 font-medium block"
              >
                View Sustainability Impact
              </button>
            </div>
          )}
        </div>

        {/* User Pill (Team label cleanly removed) */}
        <div 
          onClick={() => navigate('/profile')}
          className="flex items-center gap-2 pl-2 cursor-pointer border-l border-slate-200"
        >
          <img 
            src={userProfile.avatarUrl} 
            alt={userProfile.name}
            className="w-8 h-8 rounded-full object-cover border border-slate-200"
          />
          <div className="hidden lg:flex flex-col text-left justify-center">
            <span className="text-xs font-semibold text-slate-800 leading-tight">{userProfile.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
