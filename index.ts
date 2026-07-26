import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Trash2, 
  Edit2, 
  Check, 
  Refrigerator,
  X,
  ChefHat
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { PantryItem, PantryCategory, StorageLocation } from '../types';
import { useNavigate } from 'react-router-dom';

export const PantryTracker: React.FC = () => {
  const { 
    pantryItems, 
    addPantryItem, 
    updatePantryItem, 
    deletePantryItem, 
    consumePantryItem,
    settings 
  } = useApp();

  const navigate = useNavigate();

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');

  // Modal states
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PantryItem | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Vegetables' as PantryCategory,
    quantity: '1 unit',
    expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
    location: 'Fridge' as StorageLocation,
    estimatedValueINR: 50,
    notes: ''
  });

  const categories: PantryCategory[] = [
    'Vegetables', 'Fruits', 'Dairy', 'Grains', 'Spices & Condiments', 'Cooked Food', 'Snacks', 'Others'
  ];

  const locations: StorageLocation[] = ['Fridge', 'Pantry', 'Freezer', 'Countertop'];

  const handleOpenAddModal = () => {
    setFormData({
      name: '',
      category: 'Vegetables',
      quantity: '1 unit',
      expiryDate: new Date(Date.now() + 3 * 86400000).toISOString().split('T')[0],
      location: 'Fridge',
      estimatedValueINR: 50,
      notes: ''
    });
    setEditingItem(null);
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item: PantryItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      category: item.category,
      quantity: item.quantity,
      expiryDate: item.expiryDate,
      location: item.location,
      estimatedValueINR: item.estimatedValueINR,
      notes: item.notes || ''
    });
    setIsAddModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) return;

    if (editingItem) {
      updatePantryItem({
        ...editingItem,
        ...formData
      });
    } else {
      addPantryItem(formData);
    }
    setIsAddModalOpen(false);
  };

  // Filtered items
  const filteredItems = pantryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.category.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All' || item.location === selectedLocation;
    return matchesSearch && matchesCategory && matchesLocation;
  });

  const getExpiryBadge = (expiryDate: string) => {
    const today = new Date().setHours(0,0,0,0);
    const exp = new Date(expiryDate).setHours(0,0,0,0);
    const diffDays = Math.ceil((exp - today) / (1000 * 3600 * 24));

    if (diffDays < 0) {
      return <span className="text-xs font-semibold px-2.5 py-1 rounded bg-rose-100 text-rose-800 border border-rose-200">Expired ({Math.abs(diffDays)}d ago)</span>;
    } else if (diffDays <= 3) {
      return <span className="text-xs font-semibold px-2.5 py-1 rounded bg-amber-100 text-amber-800 border border-amber-200">Expiring in {diffDays} {diffDays === 1 ? 'day' : 'days'}</span>;
    } else {
      return <span className="text-xs font-medium px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">Fresh ({diffDays} days left)</span>;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Refrigerator className="w-6 h-6 text-emerald-600" />
            Pantry Tracker
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Track ingredients, prevent food spoilage, and auto-sync with Recipe Generator.
          </p>
        </div>

        <button
          onClick={handleOpenAddModal}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs px-4 py-2.5 rounded-lg shadow-xs transition-colors flex items-center gap-2 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" /> Add Food Item
        </button>
      </div>

      {/* Search & Filters */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search pantry items by name or category..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-emerald-500 font-medium"
            >
              <option value="All">All Categories ({pantryItems.length})</option>
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <select
              value={selectedLocation}
              onChange={(e) => setSelectedLocation(e.target.value)}
              className="px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-700 focus:outline-none focus:border-emerald-500 font-medium"
            >
              <option value="All">All Locations</option>
              {locations.map(loc => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Table & Cards */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Item Name</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Expiry Date & Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400">
                    No pantry items matching your filters.
                  </td>
                </tr>
              ) : (
                filteredItems.map(item => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3 font-semibold text-slate-900">
                      <div>{item.name}</div>
                      {item.notes && <span className="text-[10px] text-slate-400 font-normal">{item.notes}</span>}
                    </td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-800">{item.quantity}</td>
                    <td className="px-4 py-3">{item.location}</td>
                    <td className="px-4 py-3">{getExpiryBadge(item.expiryDate)}</td>
                    <td className="px-4 py-3 text-right space-x-1">
                      <button
                        onClick={() => navigate('/recipes', { state: { ingredient: item.name } })}
                        title="Find Recipes"
                        className="p-1.5 rounded text-slate-600 hover:text-emerald-700 hover:bg-emerald-50 transition-colors inline-flex items-center"
                      >
                        <ChefHat className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => consumePantryItem(item.id)}
                        title="Mark Consumed (+25 EcoPoints)"
                        className="p-1.5 rounded text-emerald-600 hover:bg-emerald-100 transition-colors inline-flex items-center"
                      >
                        <Check className="w-4 h-4" />
                      </button>

                      <button
                        onClick={() => handleOpenEditModal(item)}
                        title="Edit Item"
                        className="p-1.5 rounded text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition-colors inline-flex items-center"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => deletePantryItem(item.id)}
                        title="Delete Item"
                        className="p-1.5 rounded text-rose-500 hover:bg-rose-50 transition-colors inline-flex items-center"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-base text-slate-900">
                {editingItem ? 'Edit Pantry Item' : 'Add New Pantry Item'}
              </h3>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Item Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Amul Paneer, Fresh Tomatoes"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium text-slate-900"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value as PantryCategory })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  >
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Storage Location</label>
                  <select
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value as StorageLocation })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  >
                    {locations.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 500g, 2 packets"
                    value={formData.quantity}
                    onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    required
                    value={formData.expiryDate}
                    onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Estimated Price ({settings.currencySymbol})</label>
                <input
                  type="number"
                  min="0"
                  value={formData.estimatedValueINR}
                  onChange={(e) => setFormData({ ...formData, estimatedValueINR: Number(e.target.value) })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Notes (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g. Use for dinner curry"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-emerald-500 font-medium"
                />
              </div>

              <div className="pt-3 flex items-center justify-end gap-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-100 font-medium"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold shadow-xs"
                >
                  {editingItem ? 'Save Changes' : 'Add Item'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
