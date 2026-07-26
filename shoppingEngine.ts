import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UtensilsCrossed, 
  Plus, 
  Clock, 
  ChefHat, 
  HeartHandshake, 
  Trash2, 
  Edit2, 
  X, 
  AlertTriangle,
  Users
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { LeftoverItem } from '../types';

export const LeftoverManager: React.FC = () => {
  const { leftovers, addLeftover, updateLeftover, deleteLeftover } = useApp();
  const navigate = useNavigate();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<LeftoverItem | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    cookedDate: new Date().toISOString().split('T')[0],
    expiryHoursLeft: 24,
    servings: 2,
    ingredients: '',
    notes: ''
  });

  const handleOpenAdd = () => {
    setFormData({
      title: '',
      cookedDate: new Date().toISOString().split('T')[0],
      expiryHoursLeft: 24,
      servings: 2,
      ingredients: '',
      notes: ''
    });
    setEditingItem(null);
    setIsModalOpen(true);
  };

  const handleOpenEdit = (item: LeftoverItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      cookedDate: item.cookedDate,
      expiryHoursLeft: item.expiryHoursLeft,
      servings: item.servings,
      ingredients: item.ingredients.join(', '),
      notes: item.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    const parsedIngredients = formData.ingredients.split(',').map(s => s.trim()).filter(Boolean);

    if (editingItem) {
      updateLeftover({
        ...editingItem,
        title: formData.title,
        cookedDate: formData.cookedDate,
        expiryHoursLeft: Number(formData.expiryHoursLeft),
        servings: Number(formData.servings),
        ingredients: parsedIngredients,
        notes: formData.notes
      });
    } else {
      addLeftover({
        title: formData.title,
        cookedDate: formData.cookedDate,
        expiryHoursLeft: Number(formData.expiryHoursLeft),
        servings: Number(formData.servings),
        ingredients: parsedIngredients,
        notes: formData.notes
      });
    }
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <UtensilsCrossed className="w-6 h-6 text-emerald-600" />
            Leftover Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track cooked meals, get timely expiry reminders, and transform leftovers into fresh recipes.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Track New Leftover
        </button>
      </div>

      {/* Expiry Warning Banner if any < 12 hrs */}
      {leftovers.some(l => l.expiryHoursLeft <= 12) && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-center justify-between gap-3 text-amber-900 text-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
            <div>
              <span className="font-bold">Urgent Leftover Reminder:</span> You have cooked food expiring within 12 hours. Eat or donate soon!
            </div>
          </div>
        </div>
      )}

      {/* Grid of Leftovers */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {leftovers.map(item => {
          const isUrgent = item.expiryHoursLeft <= 12;
          return (
            <div 
              key={item.id}
              className={`bg-white rounded-2xl border ${isUrgent ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-200'} p-5 shadow-xs flex flex-col justify-between space-y-4`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-base text-slate-900">{item.title}</h3>
                    <span className="text-[11px] text-slate-400">Cooked: {item.cookedDate}</span>
                  </div>

                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full border ${
                    isUrgent 
                      ? 'bg-amber-100 text-amber-900 border-amber-300' 
                      : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                  }`}>
                    <Clock className="w-3 h-3 inline mr-1" />
                    {item.expiryHoursLeft}h left
                  </span>
                </div>

                <div className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                  <Users className="w-4 h-4 text-slate-400" />
                  <span>{item.servings} Servings available</span>
                </div>

                {item.ingredients.length > 0 && (
                  <div className="text-xs space-y-1">
                    <span className="font-semibold text-slate-700">Contains:</span>
                    <div className="flex flex-wrap gap-1">
                      {item.ingredients.map((ing, i) => (
                        <span key={i} className="bg-slate-100 text-slate-700 text-[11px] px-2 py-0.5 rounded">
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {item.notes && (
                  <p className="text-[11px] text-slate-500 italic bg-slate-50 p-2 rounded">
                    "{item.notes}"
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => navigate('/recipes', { state: { ingredient: item.title } })}
                    className="bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <ChefHat className="w-3.5 h-3.5" /> Recipe AI
                  </button>

                  <button
                    onClick={() => navigate('/donations')}
                    className="bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 text-xs font-semibold py-2 rounded-lg transition-colors flex items-center justify-center gap-1"
                  >
                    <HeartHandshake className="w-3.5 h-3.5" /> Donate
                  </button>
                </div>

                <div className="flex items-center justify-end gap-1 pt-1">
                  <button
                    onClick={() => handleOpenEdit(item)}
                    className="text-xs text-slate-500 hover:text-slate-800 p-1.5 rounded hover:bg-slate-100 flex items-center gap-1"
                  >
                    <Edit2 className="w-3.5 h-3.5" /> Edit
                  </button>
                  <button
                    onClick={() => deleteLeftover(item.id)}
                    className="text-xs text-rose-500 hover:text-rose-700 p-1.5 rounded hover:bg-rose-50 flex items-center gap-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add / Edit Leftover Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {editingItem ? 'Edit Leftover' : 'Track Cooked Leftover'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Meal Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Steamed Basmati Rice, Dal Tadka"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Servings</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={formData.servings}
                    onChange={(e) => setFormData({ ...formData, servings: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Hours Before Expiry</label>
                  <input
                    type="number"
                    min="1"
                    max="72"
                    required
                    value={formData.expiryHoursLeft}
                    onChange={(e) => setFormData({ ...formData, expiryHoursLeft: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Key Ingredients (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. Rice, Salt, Turmeric"
                  value={formData.ingredients}
                  onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Store in airtight container in fridge"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                >
                  {editingItem ? 'Update' : 'Save Leftover'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
