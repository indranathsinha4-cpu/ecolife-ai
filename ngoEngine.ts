import React, { useState, useMemo } from 'react';
import { 
  HeartHandshake, 
  Plus, 
  MapPin, 
  Phone, 
  Clock, 
  Building2, 
  CheckCircle, 
  Coins, 
  X,
  ShieldCheck,
  Navigation,
  Car,
  PackageCheck,
  CheckCircle2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { DonationRequest } from '../types';
import { generateLocationAwareNGOs } from '../services/ngoEngine';

export const FoodDonation: React.FC = () => {
  const { 
    donations, 
    addDonation, 
    reserveDonation, 
    completeDonation, 
    userProfile, 
    userLocation, 
    addShoppingHistoryRecord 
  } = useApp();

  const [activeTab, setActiveTab] = useState<'listings' | 'ngos'>('listings');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic location-aware NGOs
  const dynamicNgos = useMemo(() => {
    return generateLocationAwareNGOs(userLocation);
  }, [userLocation.city, userLocation.state, userLocation.lat, userLocation.lng]);

  const [formData, setFormData] = useState({
    title: '',
    quantity: '5 Meal Boxes',
    foodType: 'Cooked Meal' as DonationRequest['foodType'],
    location: `${userLocation.area ? userLocation.area + ', ' : ''}${userLocation.city}`,
    pickupWindow: 'Today, 6:00 PM - 8:00 PM',
    contactName: userProfile.name,
    contactPhone: '+91 98765 43210'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    addDonation(formData);
    setIsModalOpen(false);
    showToast('Donation Listing Created (+100 EcoPoints)');
  };

  const handleContactNGO = (ngoName: string, distanceKm: number) => {
    addShoppingHistoryRecord({
      productName: `Contacted ${ngoName}`,
      category: 'Food Donation NGO',
      sourceSection: `Direct Contact (${distanceKm} km away)`
    });
    showToast(`Connected with ${ngoName}! Pickup request dispatched.`);
  };

  const handlePickedUpClick = (donation: DonationRequest) => {
    completeDonation(donation.id);
    showToast(`Pickup Completed Successfully (+100 EcoPoints) for ${donation.title}`);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-6 z-50 bg-slate-900 text-white font-bold text-xs px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-slate-700 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header & Main CTA */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <HeartHandshake className="w-6 h-6 text-rose-600" />
              Food Donation Portal
            </h1>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-50 text-rose-800 border border-rose-200 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-rose-600" /> {userLocation.city}, {userLocation.state}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Donate extra edible food to verified local shelters & hunger relief volunteers in {userLocation.city}. Earn +100 EcoPoints per listing.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Create Donation Request
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-4 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('listings')}
          className={`pb-2.5 transition-colors border-b-2 ${
            activeTab === 'listings' 
              ? 'border-rose-600 text-rose-700 font-bold' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Active Food Listings in {userLocation.city} ({donations.length})
        </button>
        <button
          onClick={() => setActiveTab('ngos')}
          className={`pb-2.5 transition-colors border-b-2 ${
            activeTab === 'ngos' 
              ? 'border-rose-600 text-rose-700 font-bold' 
              : 'border-transparent text-slate-500 hover:text-slate-800'
          }`}
        >
          Nearby Verified NGOs in {userLocation.city} ({dynamicNgos.length})
        </button>
      </div>

      {/* Content area */}
      {activeTab === 'listings' ? (
        <div className="space-y-4">
          {donations.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center text-slate-400 text-xs shadow-xs">
              No active food listings currently pending pickup in {userLocation.city}. All listings have been completed and moved to History!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {donations.map(donation => {
                const isReserved = donation.status === 'Reserved';
                return (
                  <div 
                    key={donation.id}
                    className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between space-y-4 hover:border-emerald-300 transition-all"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-50 text-rose-700 border border-rose-200">
                            {donation.foodType}
                          </span>
                          <h3 className="font-bold text-base text-slate-900 mt-1">{donation.title}</h3>
                        </div>

                        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                          isReserved 
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {donation.status}
                        </span>
                      </div>

                      <div className="space-y-1 text-xs text-slate-600">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span className="font-bold text-slate-900">{donation.location}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>Pickup Window: {donation.pickupWindow}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>Contact: {donation.contactName} ({donation.contactPhone})</span>
                        </div>
                      </div>

                      {donation.recipientOrg && (
                        <div className="bg-emerald-50 border border-emerald-200 p-2.5 rounded-lg text-xs text-emerald-900 flex items-center gap-2 font-medium">
                          <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Assigned to <b>{donation.recipientOrg}</b></span>
                        </div>
                      )}
                    </div>

                    {/* Workflow Action Buttons (PART 2) */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">{donation.createdAt}</span>

                      {!isReserved ? (
                        <button
                          onClick={() => reserveDonation(donation.id, `Robin Hood Army ${userLocation.city}`)}
                          className="bg-slate-800 hover:bg-slate-900 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Assign NGO Pickup
                        </button>
                      ) : (
                        <div className="flex items-center gap-2">
                          {/* Button 1: Ready for Pickup Badge */}
                          <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200 flex items-center gap-1">
                            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" /> Ready for Pickup
                          </span>

                          {/* Button 2: Picked Up Action Trigger */}
                          <button
                            onClick={() => handlePickedUpClick(donation)}
                            className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-xs transition-colors flex items-center gap-1"
                          >
                            <PackageCheck className="w-3.5 h-3.5" /> Picked Up
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Dynamic Location-aware NGOs grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {dynamicNgos.map(ngo => (
            <div key={ngo.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3 flex flex-col justify-between hover:border-emerald-300 transition-all">
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 font-bold">
                    <Building2 className="w-5 h-5" />
                  </div>
                  {ngo.verified && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> Verified NGO
                    </span>
                  )}
                </div>

                <div>
                  <h3 className="font-bold text-sm text-slate-900">{ngo.name}</h3>
                  <p className="text-xs text-slate-500">{ngo.type} • {ngo.city}</p>
                </div>

                <div className="bg-emerald-50/50 border border-emerald-100 p-2.5 rounded-xl space-y-1 text-xs">
                  <div className="flex items-center justify-between font-bold text-emerald-900">
                    <span className="flex items-center gap-1">
                      <Navigation className="w-3.5 h-3.5 text-emerald-600" /> {ngo.distanceKm} km away
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-600 font-medium">
                      <Car className="w-3.5 h-3.5 text-slate-500" /> {ngo.travelTimeMins} min drive
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-400 block font-mono">
                    📍 Coordinates: ({ngo.lat.toFixed(4)}, {ngo.lng.toFixed(4)})
                  </span>
                </div>

                <div className="text-xs text-slate-600 space-y-1">
                  <p className="flex items-center gap-1.5 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {ngo.address}
                  </p>
                  <p className="flex items-center gap-1.5 text-[11px]">
                    <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" /> {ngo.contact} ({ngo.operatingHours})
                  </p>
                </div>
              </div>

              <button 
                onClick={() => handleContactNGO(ngo.name, ngo.distanceKm)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl transition-colors mt-2 shadow-xs"
              >
                Send Food Request Direct
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Create Donation Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">Create Food Donation Request</h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Food Description *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 5 Freshly Packed Vegetable Pulao Boxes"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Food Type</label>
                  <select
                    value={formData.foodType}
                    onChange={(e) => setFormData({ ...formData, foodType: e.target.value as any })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                  >
                    <option value="Cooked Meal">Cooked Meal</option>
                    <option value="Packaged Goods">Packaged Goods</option>
                    <option value="Fresh Produce">Fresh Produce</option>
                    <option value="Bakery">Bakery</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10 meals, 5 kg"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pickup Address / Area *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Salt Lake Sector 5, Kolkata"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pickup Time Window</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Today, 6:00 PM - 8:00 PM"
                  value={formData.pickupWindow}
                  onChange={(e) => setFormData({ ...formData, pickupWindow: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Contact Person</label>
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    required
                    value={formData.contactPhone}
                    onChange={(e) => setFormData({ ...formData, contactPhone: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-rose-500 font-medium"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                <span className="text-[11px] text-amber-700 font-bold flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5" /> +100 EcoPoints Bonus
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-semibold shadow-xs"
                  >
                    Publish Listing
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
