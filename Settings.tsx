import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Leaf, 
  Plus, 
  ScanLine, 
  ChefHat, 
  Coins, 
  Sparkles, 
  Heart, 
  Recycle, 
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Clock,
  MapPin,
  Compass
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/UI/StatCard';
import { Card } from '../components/UI/Card';

export const Dashboard: React.FC = () => {
  const { 
    totalEcoPoints, 
    totalFoodSavedKg, 
    totalMealsDonated, 
    totalWasteRecycledKg, 
    totalSavedINR,
    pantryItems, 
    activities, 
    consumePantryItem,
    userLocation,
    settings 
  } = useApp();

  const navigate = useNavigate();

  // Expiring items filter (expiry <= 3 days)
  const expiringItems = pantryItems.filter(item => {
    const exp = new Date(item.expiryDate).getTime();
    const today = new Date().getTime();
    const diffDays = Math.ceil((exp - today) / (1000 * 3600 * 24));
    return diffDays <= 3;
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner (Hero text cleaned up as requested) */}
      <div className="bg-gradient-to-r from-emerald-700 via-emerald-800 to-slate-900 rounded-2xl p-6 md:p-8 text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/30 text-xs font-semibold">
            <Leaf className="w-3.5 h-3.5 text-emerald-300" />
            From Pantry to Planet
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight">
            Welcome to EcoLife AI 🌿
          </h1>
          <p className="text-emerald-100 text-sm leading-relaxed">
            Your smart student platform to eliminate food waste, earn EcoPoints, donate excess meals to local communities, and classify recyclable waste effortlessly.
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <button
              onClick={() => navigate('/pantry')}
              className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" /> Manage Pantry Inventory
            </button>
            <button
              onClick={() => navigate('/ecoscan')}
              className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-4 py-2.5 rounded-lg border border-white/20 transition-colors flex items-center gap-2"
            >
              <ScanLine className="w-4 h-4 text-emerald-300" /> EcoScan AI
            </button>
          </div>
        </div>
      </div>

      {/* Metrics Stat Grid & Location Card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {/* SECTION 8: Dashboard Location Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-2 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">My Location</span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
              {userLocation.detectionMethod}
            </span>
          </div>

          <div className="space-y-0.5">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
              {userLocation.city}, {userLocation.state}
            </h3>
            <p className="text-[11px] text-slate-500">{userLocation.country} • {userLocation.pincode || userLocation.area || 'Active Region'}</p>
          </div>

          <button
            onClick={() => navigate('/settings')}
            className="text-[11px] font-semibold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 pt-1 underline"
          >
            <Compass className="w-3.5 h-3.5" /> Change Location →
          </button>
        </div>

        <StatCard
          title="EcoPoints Wallet"
          value={`${totalEcoPoints} pts`}
          icon={Coins}
          trend="Level: Green Pioneer"
          subtitle="Total points earned"
        />

        <StatCard
          title="Food Waste Saved"
          value={`${totalFoodSavedKg.toFixed(1)} kg`}
          icon={Sparkles}
          trend={`Saved ${settings.currencySymbol}${totalSavedINR}`}
          subtitle="Diverted from landfill"
        />

        <StatCard
          title="Meals Donated"
          value={`${totalMealsDonated}`}
          icon={Heart}
          trend="Active NGO Network"
          subtitle="Shared with local centers"
        />

        <StatCard
          title="Waste Recycled"
          value={`${totalWasteRecycledKg.toFixed(1)} kg`}
          icon={Recycle}
          trend="Dry & Organic"
          subtitle="CO2 Offset verified"
        />
      </div>

      {/* Urgent Expiry Action Section */}
      {expiringItems.length > 0 && (
        <Card className="bg-amber-50/50 border-amber-200 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Urgent: {expiringItems.length} Pantry Items Expiring Soon!</span>
            </div>
            <button 
              onClick={() => navigate('/recipes')}
              className="text-xs text-amber-800 hover:text-amber-950 font-bold underline flex items-center gap-1"
            >
              <ChefHat className="w-3.5 h-3.5" /> Get AI Zero-Waste Recipes
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {expiringItems.map(item => (
              <div 
                key={item.id}
                className="bg-white p-3 rounded-xl border border-amber-200/80 shadow-xs space-y-2 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <span className="font-bold text-xs text-slate-900">{item.name}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">
                      {item.expiryDate}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">Location: {item.location} • Qty: {item.quantity}</p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <button
                    onClick={() => consumePantryItem(item.id)}
                    className="text-emerald-700 hover:text-emerald-900 font-bold text-[11px]"
                  >
                    ✓ Consume Now (+25 pts)
                  </button>
                  <button
                    onClick={() => navigate('/recipes', { state: { ingredient: item.name } })}
                    className="text-slate-600 hover:text-slate-900 text-[11px] font-medium"
                  >
                    Recipe →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Main Grid: Activity Log & Quick Action Shortcuts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Activity Stream */}
        <Card className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-600" />
              Real-Time Action Log
            </h3>
            <span className="text-xs text-slate-400 font-medium">Synced with LocalStorage</span>
          </div>

          <div className="space-y-3">
            {activities.slice(0, 6).map((act) => (
              <div 
                key={act.id}
                className="flex items-start justify-between p-3 rounded-xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors text-xs"
              >
                <div className="space-y-0.5">
                  <span className="font-bold text-slate-900">{act.action}</span>
                  <p className="text-slate-600 text-[11px]">{act.detail}</p>
                </div>

                <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{act.timeAgo}</span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Hub Shortcuts */}
        <Card className="space-y-4">
          <h3 className="font-bold text-sm text-slate-900 pb-2 border-b border-slate-100">
            Quick Actions
          </h3>

          <div className="space-y-2 text-xs">
            <button
              onClick={() => navigate('/recipes')}
              className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border border-emerald-200 p-3 rounded-xl font-semibold flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <ChefHat className="w-4 h-4 text-emerald-600" /> AI Recipe Generator
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/ecoscan')}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 p-3 rounded-xl font-semibold flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <ScanLine className="w-4 h-4 text-slate-600" /> Scan Waste Packaging
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => navigate('/donations')}
              className="w-full bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200 p-3 rounded-xl font-semibold flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-slate-600" /> Share Excess Meal Box
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
