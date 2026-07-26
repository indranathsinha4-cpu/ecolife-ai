import React, { useMemo } from 'react';
import { 
  Coins, 
  History, 
  Gift, 
  ArrowUpRight, 
  ArrowDownLeft,
  MapPin,
  Sparkles
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/UI/Card';
import { generateLocationAwareRewards } from '../services/rewardEngine';

export const EcoPoints: React.FC = () => {
  const { totalEcoPoints, ecoTransactions, redeemReward, userLocation, addShoppingHistoryRecord } = useApp();

  // Dynamic location-aware rewards catalog
  const dynamicRewards = useMemo(() => {
    return generateLocationAwareRewards(userLocation);
  }, [userLocation.city, userLocation.state]);

  const handleRedeem = (rewardId: string, rewardTitle: string, partner: string) => {
    const success = redeemReward(rewardId);
    if (success) {
      addShoppingHistoryRecord({
        productName: rewardTitle,
        category: 'Eco Points Voucher',
        sourceSection: `Redeemed Voucher (${partner})`
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-white/20 text-emerald-100 border border-white/20">
              Location-Aware Rewards Hub
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-900/40 text-emerald-200 border border-emerald-400/30 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-300" /> {userLocation.city}, {userLocation.state}
            </span>
          </div>
          <h1 className="text-2xl font-bold">EcoPoints Wallet</h1>
          <p className="text-emerald-100 text-xs">
            Earn points by scanning waste, consuming expiring food, and donating meals. Redeem for real vouchers in {userLocation.city}!
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xs border border-white/20 rounded-xl p-4 text-right self-stretch md:self-auto flex md:flex-col justify-between items-center md:items-end">
          <span className="text-xs text-emerald-100 font-medium">Available Balance</span>
          <div className="text-3xl font-extrabold flex items-center gap-1.5">
            <Coins className="w-6 h-6 text-amber-300" />
            <span>{totalEcoPoints}</span>
            <span className="text-xs text-emerald-200 font-normal">pts</span>
          </div>
        </div>
      </div>

      {/* Rewards Catalog */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Gift className="w-5 h-5 text-emerald-600" />
            Location Rewards in {userLocation.city}
          </h2>
          <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" /> Dynamic City Offers
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {dynamicRewards.map(reward => {
            const canAfford = totalEcoPoints >= reward.pointsRequired;
            return (
              <div 
                key={reward.id}
                className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-col justify-between space-y-3 hover:border-emerald-300 transition-all"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {reward.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                      <Coins className="w-3.5 h-3.5" /> {reward.pointsRequired} pts
                    </span>
                  </div>

                  <h3 className="font-bold text-sm text-slate-900">{reward.title}</h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{reward.description}</p>
                  
                  <div className="flex items-center gap-1 text-[11px] text-slate-600 font-medium pt-1">
                    <MapPin className="w-3 h-3 text-emerald-600" />
                    <span>Partner: {reward.partner}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100">
                  {reward.redeemed ? (
                    <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-lg text-center space-y-0.5">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase">Coupon Unlocked</span>
                      <p className="text-xs font-mono font-bold text-emerald-900">{reward.code}</p>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleRedeem(reward.id, reward.title, reward.partner)}
                      disabled={!canAfford}
                      className={`w-full text-xs font-bold py-2 rounded-lg transition-colors shadow-xs ${
                        canAfford
                          ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      {canAfford ? 'Redeem Voucher' : `Need ${reward.pointsRequired - totalEcoPoints} more pts`}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Transaction History Ledger */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <History className="w-5 h-5 text-slate-700" />
          Points Ledger & History
        </h2>

        <Card className="divide-y divide-slate-100 p-0 overflow-hidden">
          {ecoTransactions.length === 0 ? (
            <div className="p-6 text-center text-slate-400 text-xs">No transactions recorded yet.</div>
          ) : (
            ecoTransactions.map(tx => (
              <div key={tx.id} className="p-4 flex items-center justify-between text-xs hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${
                    tx.type === 'earn' 
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                      : 'bg-amber-50 text-amber-600 border border-amber-200'
                  }`}>
                    {tx.type === 'earn' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownLeft className="w-4 h-4" />}
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900">{tx.title}</h4>
                    <p className="text-slate-500 text-[11px]">{tx.description}</p>
                    <span className="text-[10px] text-slate-400">{tx.date}</span>
                  </div>
                </div>

                <span className={`font-bold text-sm ${tx.type === 'earn' ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {tx.type === 'earn' ? '+' : '-'}{tx.points} pts
                </span>
              </div>
            ))
          )}
        </Card>
      </div>
    </div>
  );
};
