import React, { useState } from 'react';
import { 
  Heart, 
  Sparkles, 
  X, 
  User, 
  Check
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import type { UserProfile } from '../../types';

interface SignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SignupModal: React.FC<SignupModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, updateUserProfile } = useApp();

  const [formData, setFormData] = useState<UserProfile>({ ...userProfile });
  const [otherHealth, setOtherHealth] = useState(userProfile.customHealthCondition || '');

  if (!isOpen) return null;

  const healthOptions = [
    'Diabetes',
    'Thyroid',
    'Hypertension',
    'PCOS',
    'Cholesterol',
    'Weight Gain Goal',
    'Weight Loss Goal'
  ];

  const handleHealthToggle = (condition: string) => {
    const current = formData.healthConditions || [];
    if (current.includes(condition)) {
      setFormData({ ...formData, healthConditions: current.filter(c => c !== condition) });
    } else {
      setFormData({ ...formData, healthConditions: [...current, condition] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      ...formData,
      customHealthCondition: otherHealth,
      isProfileConfigured: true
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-xl w-full p-6 shadow-2xl space-y-4 my-8">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2 font-bold text-base text-slate-900">
            <div className="p-1.5 rounded-lg bg-emerald-100 text-emerald-700">
              <Heart className="w-5 h-5" />
            </div>
            <span>Health & Nutrition Personalization</span>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {/* Personal Bio Data */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-600" /> Basic Metrics
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Age</label>
                <input
                  type="number"
                  required
                  min="12"
                  max="100"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Gender</label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Activity Level</label>
                <select
                  value={formData.activityLevel}
                  onChange={(e) => setFormData({ ...formData, activityLevel: e.target.value as any })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                >
                  <option value="Sedentary">Sedentary</option>
                  <option value="Light">Light</option>
                  <option value="Moderate">Moderate</option>
                  <option value="Active">Active</option>
                  <option value="Very Active">Very Active</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Height (cm)</label>
                <input
                  type="number"
                  required
                  min="100"
                  max="250"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Weight (kg)</label>
                <input
                  type="number"
                  required
                  min="30"
                  max="200"
                  value={formData.weightKg}
                  onChange={(e) => setFormData({ ...formData, weightKg: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Dietary Preference */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="block font-bold text-slate-800 text-xs uppercase tracking-wider">Dietary Preference</label>
            <div className="grid grid-cols-4 gap-2">
              {(['Vegetarian', 'Vegan', 'Non-Vegetarian', 'Eggetarian'] as const).map(pref => (
                <button
                  type="button"
                  key={pref}
                  onClick={() => setFormData({ ...formData, dietaryPreference: pref })}
                  className={`py-2 px-2 rounded-lg border text-center font-medium transition-colors ${
                    formData.dietaryPreference === pref
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>

          {/* Health Conditions */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="block font-bold text-slate-800 text-xs uppercase tracking-wider">Health Conditions & Goals</label>
            <div className="flex flex-wrap gap-2">
              {healthOptions.map(cond => {
                const isSelected = (formData.healthConditions || []).includes(cond);
                return (
                  <button
                    type="button"
                    key={cond}
                    onClick={() => handleHealthToggle(cond)}
                    className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border-slate-200'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                    <span>{cond}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-1">
              <input
                type="text"
                placeholder="Other custom condition / goal..."
                value={otherHealth}
                onChange={(e) => setOtherHealth(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium focus:outline-none focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Food Preferences & Allergies */}
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Favorite Foods</label>
                <input
                  type="text"
                  placeholder="e.g. Paneer, Palak, Oats"
                  value={formData.favoriteFoods}
                  onChange={(e) => setFormData({ ...formData, favoriteFoods: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Foods to Avoid</label>
                <input
                  type="text"
                  placeholder="e.g. Deep fried, sugar"
                  value={formData.foodsToAvoid}
                  onChange={(e) => setFormData({ ...formData, foodsToAvoid: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Allergies</label>
                <input
                  type="text"
                  placeholder="e.g. Peanuts, Lactose"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-medium focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold shadow-xs flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4" /> Save & Synthesize Diet Plan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
