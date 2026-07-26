import React from 'react';
import { 
  BarChart3, 
  Leaf, 
  HeartHandshake, 
  Recycle, 
  Droplets, 
  Coins, 
  Award,
  Globe2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { StatCard } from '../components/UI/StatCard';
import { Card } from '../components/UI/Card';

export const EcoDashboard: React.FC = () => {
  const { 
    totalFoodSavedKg, 
    totalMealsDonated, 
    totalWasteRecycledKg, 
    totalSavedINR,
    settings 
  } = useApp();

  // Environmental metric estimates
  const co2OffsetKg = (totalFoodSavedKg * 2.5 + totalWasteRecycledKg * 1.4).toFixed(1);
  const waterSavedLiters = Math.round(totalFoodSavedKg * 180 + totalMealsDonated * 120);
  const landfillSavedKg = (totalFoodSavedKg + totalWasteRecycledKg).toFixed(1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-emerald-600" />
          Eco Impact Dashboard
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Detailed metrics tracking your cumulative carbon reduction, water conservation, and community food sharing.
        </p>
      </div>

      {/* Top 4 Impact Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Carbon Footprint Offset"
          value={`${co2OffsetKg} kg`}
          subtitle="CO2 Equivalent Saved"
          icon={Globe2}
          trend="Equiv. 4 Trees Planted"
          iconBg="bg-emerald-50"
          iconColor="text-emerald-600"
        />

        <StatCard
          title="Water Conserved"
          value={`${waterSavedLiters} Liters`}
          subtitle="Virtual Water Footprint"
          icon={Droplets}
          trend="Saved via Food Recovery"
          iconBg="bg-blue-50"
          iconColor="text-blue-600"
        />

        <StatCard
          title="Landfill Waste Diverted"
          value={`${landfillSavedKg} kg`}
          subtitle="Organic & Plastic Waste"
          icon={Recycle}
          trend="Zero-Waste Goal"
          iconBg="bg-amber-50"
          iconColor="text-amber-600"
        />

        <StatCard
          title="Monetary Value Saved"
          value={`${settings.currencySymbol}${totalSavedINR}`}
          subtitle="Pantry & Cooking Savings"
          icon={Coins}
          trend="Student Budget Win"
          iconBg="bg-purple-50"
          iconColor="text-purple-600"
        />
      </div>

      {/* Breakdown Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Module Performance Breakdown */}
        <Card className="space-y-4">
          <h3 className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-600" />
            Sustainability Contribution Breakdown
          </h3>

          <div className="space-y-4 text-xs">
            <div className="space-y-1.5">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-700 flex items-center gap-1.5">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Pantry Food Preservation
                </span>
                <span className="text-slate-900">{totalFoodSavedKg.toFixed(1)} kg</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '75%' }} />
              </div>
              <span className="text-[10px] text-slate-400">Prevented decay of dairy, paneer, and fresh vegetables</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-700 flex items-center gap-1.5">
                  <HeartHandshake className="w-3.5 h-3.5 text-rose-600" /> Community Food Donation
                </span>
                <span className="text-slate-900">{totalMealsDonated} meals</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-rose-500 h-full rounded-full" style={{ width: '60%' }} />
              </div>
              <span className="text-[10px] text-slate-400">Redistributed to Robin Hood Army & Feeding India</span>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-semibold">
                <span className="text-slate-700 flex items-center gap-1.5">
                  <Recycle className="w-3.5 h-3.5 text-blue-600" /> EcoScan Recycling Action
                </span>
                <span className="text-slate-900">{totalWasteRecycledKg.toFixed(1)} kg</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: '85%' }} />
              </div>
              <span className="text-[10px] text-slate-400">PET plastic bottles & cardboard packaging recycled</span>
            </div>
          </div>
        </Card>

        {/* Environmental Milestones */}
        <Card className="space-y-4">
          <h3 className="font-bold text-sm text-slate-900">
            Green Milestone Badges
          </h3>

          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800">Unlocked</span>
              <h4 className="font-bold text-slate-900">Zero Waste Pioneer</h4>
              <p className="text-[11px] text-slate-600">Saved over 15kg food from landfill.</p>
            </div>

            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-800">Unlocked</span>
              <h4 className="font-bold text-slate-900">Water Guardian</h4>
              <p className="text-[11px] text-slate-600">Saved over 1000L virtual water.</p>
            </div>

            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-rose-800">Unlocked</span>
              <h4 className="font-bold text-slate-900">Community Hero</h4>
              <p className="text-[11px] text-slate-600">Donated 10+ meals to shelters.</p>
            </div>

            <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 opacity-60 space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Locked</span>
              <h4 className="font-bold text-slate-900">100 Scans Champion</h4>
              <p className="text-[11px] text-slate-500">Complete 100 EcoScan classifications.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
