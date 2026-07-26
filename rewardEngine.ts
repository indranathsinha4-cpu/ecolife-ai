import React, { useState } from 'react';
import { 
  History as HistoryIcon, 
  Search, 
  Trash2, 
  ScanLine, 
  ChefHat, 
  Bot, 
  Coins, 
  AlertTriangle,
  ShoppingBag,
  MapPin,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Card } from '../components/UI/Card';

export const HistoryPage: React.FC = () => {
  const { 
    scanHistory, 
    recipeHistory, 
    coachHistory, 
    shoppingHistory,
    locationHistory,
    deleteHistoryRecord, 
    clearHistoryCategory 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'scan' | 'recipe' | 'coach' | 'shopping' | 'location' | 'donations'>('donations');
  const [searchQuery, setSearchQuery] = useState('');
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const completedDonationHistory = shoppingHistory.filter(item => item.category === 'Completed Food Donation');

  // Filter & Search
  const filteredScan = scanHistory.filter(item => 
    item.imageName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecipes = recipeHistory.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.ingredients.some(ing => ing.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredCoach = coachHistory.filter(item => 
    item.userQuestion.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.aiResponse.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredShopping = shoppingHistory.filter(item =>
    item.category !== 'Completed Food Donation' && (
      item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sourceSection.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const filteredLocation = locationHistory.filter(item =>
    item.locationString.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.method.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDonations = completedDonationHistory.filter(item =>
    item.productName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.sourceSection.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Main Actions */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <HistoryIcon className="w-6 h-6 text-emerald-600" />
            Activity & AI History
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            View, search, and manage persistent logs for completed food donations, EcoScan vision, generated recipes, AI Coach, and location updates.
          </p>
        </div>

        <button
          onClick={() => setShowClearConfirm(true)}
          className="bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-semibold text-xs px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Trash2 className="w-4 h-4 text-rose-600" /> Clear All History
        </button>
      </div>

      {/* Tabs & Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex border-b sm:border-b-0 border-slate-200 gap-2 text-xs font-semibold overflow-x-auto">
            <button
              onClick={() => setActiveTab('donations')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'donations'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <HeartHandshake className="w-3.5 h-3.5" /> Completed Donations ({completedDonationHistory.length})
            </button>

            <button
              onClick={() => setActiveTab('scan')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'scan'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ScanLine className="w-3.5 h-3.5" /> EcoScan ({scanHistory.length})
            </button>

            <button
              onClick={() => setActiveTab('recipe')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'recipe'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ChefHat className="w-3.5 h-3.5" /> Recipes ({recipeHistory.length})
            </button>

            <button
              onClick={() => setActiveTab('coach')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'coach'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <Bot className="w-3.5 h-3.5" /> AI Coach ({coachHistory.length})
            </button>

            <button
              onClick={() => setActiveTab('shopping')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'shopping'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Shopping ({filteredShopping.length})
            </button>

            <button
              onClick={() => setActiveTab('location')}
              className={`pb-2 sm:pb-0 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 shrink-0 ${
                activeTab === 'location'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <MapPin className="w-3.5 h-3.5" /> Location ({locationHistory.length})
            </button>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search history logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:border-emerald-500 font-medium"
            />
          </div>
        </div>
      </div>

      {/* PART 3: Completed Food Donations Tab */}
      {activeTab === 'donations' && (
        <div className="space-y-3">
          {filteredDonations.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No completed food donations recorded yet. Click "Picked Up" on active food listings to complete pickups!
            </Card>
          ) : (
            filteredDonations.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2 hover:border-emerald-300 transition-all">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <HeartHandshake className="w-4 h-4 text-rose-600" />
                    <span className="font-bold text-sm text-slate-900">{item.productName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Status: Completed
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                      <Coins className="w-3 h-3 text-emerald-600" /> +100 EcoPoints
                    </span>
                    <button 
                      onClick={() => deleteHistoryRecord('shopping', item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-100 font-medium">
                  {item.sourceSection}
                </p>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Pickup Completed on {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'scan' && (
        <div className="space-y-3">
          {filteredScan.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No EcoScan records found matching your search.
            </Card>
          ) : (
            filteredScan.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{item.imageName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.category}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 flex items-center gap-1">
                      <Coins className="w-3 h-3 text-emerald-600" /> +{item.ecoPoints} pts
                    </span>
                    <button 
                      onClick={() => deleteHistoryRecord('scan', item.id)}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <span className="font-semibold text-slate-700">Disposal & Recycling Guide:</span>
                  <ul className="list-disc list-inside space-y-0.5 text-[11px] text-slate-600">
                    {item.recyclingInstructions.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Scanned on {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'recipe' && (
        <div className="space-y-3">
          {filteredRecipes.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No Recipe history records found.
            </Card>
          ) : (
            filteredRecipes.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{item.title}</h3>
                    <p className="text-[11px] text-slate-500">
                      Prep: {item.prepTime} • Difficulty: {item.difficulty}
                    </p>
                  </div>

                  <button 
                    onClick={() => deleteHistoryRecord('recipe', item.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="text-xs space-y-1">
                  <span className="font-semibold text-slate-700">Ingredients Used:</span>
                  <div className="flex flex-wrap gap-1">
                    {item.ingredients.map((ing, i) => (
                      <span key={i} className="bg-slate-100 text-slate-800 text-[11px] px-2 py-0.5 rounded">
                        ✓ {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Generated on {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'coach' && (
        <div className="space-y-3">
          {filteredCoach.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No AI Coach history conversations found.
            </Card>
          ) : (
            filteredCoach.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">User Prompt</span>
                    <p className="font-semibold text-xs text-slate-900 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      "{item.userQuestion}"
                    </p>
                  </div>

                  <button 
                    onClick={() => deleteHistoryRecord('coach', item.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-1 text-xs">
                  <span className="font-semibold text-emerald-800 flex items-center gap-1">
                    <Bot className="w-3.5 h-3.5 text-emerald-600" /> AI Coach Response:
                  </span>
                  <p className="text-slate-700 text-[11px] whitespace-pre-line leading-relaxed bg-emerald-50/50 p-3 rounded-lg border border-emerald-100">
                    {item.aiResponse}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Asked on {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'shopping' && (
        <div className="space-y-3">
          {filteredShopping.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No Shopping history records found.
            </Card>
          ) : (
            filteredShopping.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <ShoppingBag className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-sm text-slate-900">{item.productName}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                      {item.category}
                    </span>
                  </div>

                  <button 
                    onClick={() => deleteHistoryRecord('shopping', item.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-xs text-slate-600">
                  Redirected via: <span className="font-bold text-slate-800">{item.sourceSection}</span>
                </p>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Clicked on {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'location' && (
        <div className="space-y-3">
          {filteredLocation.length === 0 ? (
            <Card className="text-center py-10 text-slate-400 text-xs">
              No Location history records found.
            </Card>
          ) : (
            filteredLocation.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-600" />
                    <span className="font-bold text-sm text-slate-900">Location updated: {item.locationString}</span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-800 border border-emerald-200">
                      {item.method}
                    </span>
                  </div>

                  <button 
                    onClick={() => deleteHistoryRecord('location', item.id)}
                    className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] text-slate-400">
                  <span>Timestamp: {item.date}</span>
                  <span className="text-emerald-700 font-medium">Logged in LocalStorage</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* Clear Confirm Modal */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-sm w-full p-5 shadow-xl space-y-4 text-xs">
            <div className="flex items-center gap-2 font-bold text-base text-rose-700">
              <AlertTriangle className="w-5 h-5 text-rose-600" /> Confirm Clear History
            </div>
            <p className="text-slate-600">
              Are you sure you want to clear all history records for EcoScan, Recipes, AI Coach, Shopping, Location, and Completed Donations? This cannot be undone.
            </p>

            <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  clearHistoryCategory('all');
                  setShowClearConfirm(false);
                }}
                className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-xs"
              >
                Yes, Clear All
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
