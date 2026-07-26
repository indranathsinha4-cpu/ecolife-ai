import React, { createContext, useContext, useState, useEffect } from 'react';
import type { 
  PantryItem, 
  LeftoverItem, 
  DonationRequest, 
  NGOItem, 
  EcoPointTransaction, 
  RewardItem, 
  ActivityItem, 
  UserProfile, 
  UserLocation,
  AppSettings,
  EcoScanHistoryRecord,
  RecipeHistoryRecord,
  AICoachHistoryRecord,
  ShoppingHistoryRecord,
  LocationHistoryRecord
} from '../types';
import { 
  initialPantryItems, 
  initialLeftovers, 
  initialNGOs, 
  initialEcoTransactions, 
  initialRewards, 
  initialActivities, 
  initialUserProfile, 
  initialSettings 
} from '../data/initialData';
import { generateLocationAwareDonations } from '../services/donationEngine';

const initialUserLocation: UserLocation = {
  city: 'Bengaluru',
  state: 'Karnataka',
  country: 'India',
  area: 'Indiranagar',
  pincode: '560038',
  detectionMethod: 'Auto Detected',
  lastUpdated: new Date().toLocaleString()
};

const initialScanHistory: EcoScanHistoryRecord[] = [
  {
    id: 'sh-1',
    imageName: 'PET Beverage Water Bottle (1L)',
    category: 'Recyclable Plastic',
    recyclingInstructions: [
      'Rinse out leftover liquids inside the bottle.',
      'Crush bottle body to save bin space.',
      'Deposit in Blue Dry Waste Bin.'
    ],
    ecoPoints: 50,
    date: '2026-07-25 15:20'
  }
];

const initialRecipeHistory: RecipeHistoryRecord[] = [
  {
    id: 'rh-1',
    ingredients: ['Amul Paneer', 'Palak', 'Bread'],
    title: 'Crispy Paneer & Palak Roll',
    instructions: [
      'Crumble paneer and sauté with chopped palak.',
      'Roll inside flattened bread slice and pan-toast with ghee.'
    ],
    prepTime: '20 mins',
    difficulty: 'Easy',
    date: '2026-07-25 14:10'
  }
];

const initialCoachHistory: AICoachHistoryRecord[] = [
  {
    id: 'ch-1',
    userQuestion: 'How to store tomatoes & palak to double their shelf life?',
    aiResponse: 'Store tomatoes stem-side down at room temperature. For spinach/palak, wrap unwashed leaves in dry paper towels inside a sealed container in the fridge.',
    date: '2026-07-25 16:00'
  }
];

const initialShoppingHistory: ShoppingHistoryRecord[] = [
  {
    id: 'shop-h-1',
    productName: 'Organic Jaggery Powder (500g)',
    category: 'Healthy Alternatives',
    sourceSection: 'Blinkit Redirect',
    date: '2026-07-25 17:45'
  }
];

const initialLocationHistory: LocationHistoryRecord[] = [
  {
    id: 'loc-h-1',
    locationString: 'Bengaluru, Karnataka, India',
    method: 'Auto Detected',
    date: '2026-07-25 10:00'
  }
];

interface AppContextType {
  pantryItems: PantryItem[];
  leftovers: LeftoverItem[];
  donations: DonationRequest[];
  ngos: NGOItem[];
  ecoTransactions: EcoPointTransaction[];
  rewards: RewardItem[];
  activities: ActivityItem[];
  userProfile: UserProfile;
  userLocation: UserLocation;
  settings: AppSettings;
  
  // History Arrays
  scanHistory: EcoScanHistoryRecord[];
  recipeHistory: RecipeHistoryRecord[];
  coachHistory: AICoachHistoryRecord[];
  shoppingHistory: ShoppingHistoryRecord[];
  locationHistory: LocationHistoryRecord[];

  // Dynamic Metrics
  totalEcoPoints: number;
  totalFoodSavedKg: number;
  totalMealsDonated: number;
  totalWasteRecycledKg: number;
  totalSavedINR: number;
  
  // Actions
  addPantryItem: (item: Omit<PantryItem, 'id' | 'addedDate'>) => void;
  updatePantryItem: (item: PantryItem) => void;
  deletePantryItem: (id: string) => void;
  consumePantryItem: (id: string) => void;
  
  addLeftover: (item: Omit<LeftoverItem, 'id'>) => void;
  updateLeftover: (item: LeftoverItem) => void;
  deleteLeftover: (id: string) => void;
  
  addDonation: (donation: Omit<DonationRequest, 'id' | 'createdAt' | 'status'>) => void;
  reserveDonation: (id: string, orgName: string) => void;
  completeDonation: (id: string) => void;
  
  addEcoPoints: (points: number, title: string, description: string) => void;
  redeemReward: (rewardId: string) => boolean;

  // Location Actions
  autoDetectLocation: () => Promise<boolean>;
  setManualLocation: (data: { city: string; state: string; country: string; area?: string; pincode?: string }) => void;

  // History Actions
  addScanHistoryRecord: (record: Omit<EcoScanHistoryRecord, 'id' | 'date'>) => void;
  addRecipeHistoryRecord: (record: Omit<RecipeHistoryRecord, 'id' | 'date'>) => void;
  addCoachHistoryRecord: (record: Omit<AICoachHistoryRecord, 'id' | 'date'>) => void;
  addShoppingHistoryRecord: (record: Omit<ShoppingHistoryRecord, 'id' | 'date'>) => void;
  addLocationHistoryRecord: (record: Omit<LocationHistoryRecord, 'id' | 'date'>) => void;
  deleteHistoryRecord: (category: 'scan' | 'recipe' | 'coach' | 'shopping' | 'location', id: string) => void;
  clearHistoryCategory: (category: 'scan' | 'recipe' | 'coach' | 'shopping' | 'location' | 'all') => void;
  
  updateUserProfile: (profile: Partial<UserProfile>) => void;
  updateSettings: (newSettings: Partial<AppSettings>) => void;
  resetAllData: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userLocation, setUserLocation] = useState<UserLocation>(() => {
    const saved = localStorage.getItem('ecolife_user_location');
    return saved ? JSON.parse(saved) : initialUserLocation;
  });

  const [pantryItems, setPantryItems] = useState<PantryItem[]>(() => {
    const saved = localStorage.getItem('ecolife_pantry');
    return saved ? JSON.parse(saved) : initialPantryItems;
  });

  const [leftovers, setLeftovers] = useState<LeftoverItem[]>(() => {
    const saved = localStorage.getItem('ecolife_leftovers');
    return saved ? JSON.parse(saved) : initialLeftovers;
  });

  // Dynamic Location-Aware Active Donations State
  const [donations, setDonations] = useState<DonationRequest[]>(() => {
    const saved = localStorage.getItem('ecolife_donations');
    if (saved) {
      const parsed: DonationRequest[] = JSON.parse(saved);
      if (parsed && parsed.length > 0) return parsed;
    }
    return generateLocationAwareDonations(userLocation);
  });

  // Auto-sync active donations whenever user location changes
  useEffect(() => {
    setDonations(generateLocationAwareDonations(userLocation));
  }, [userLocation.city, userLocation.state]);

  const [ngos] = useState<NGOItem[]>(initialNGOs);

  const [ecoTransactions, setEcoTransactions] = useState<EcoPointTransaction[]>(() => {
    const saved = localStorage.getItem('ecolife_transactions');
    return saved ? JSON.parse(saved) : initialEcoTransactions;
  });

  const [rewards, setRewards] = useState<RewardItem[]>(() => {
    const saved = localStorage.getItem('ecolife_rewards');
    return saved ? JSON.parse(saved) : initialRewards;
  });

  const [activities, setActivities] = useState<ActivityItem[]>(() => {
    const saved = localStorage.getItem('ecolife_activities');
    return saved ? JSON.parse(saved) : initialActivities;
  });

  const [userProfile, setUserProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('ecolife_profile');
    return saved ? JSON.parse(saved) : initialUserProfile;
  });

  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = localStorage.getItem('ecolife_settings');
    return saved ? JSON.parse(saved) : initialSettings;
  });

  // History states
  const [scanHistory, setScanHistory] = useState<EcoScanHistoryRecord[]>(() => {
    const saved = localStorage.getItem('ecolife_history_scan');
    return saved ? JSON.parse(saved) : initialScanHistory;
  });

  const [recipeHistory, setRecipeHistory] = useState<RecipeHistoryRecord[]>(() => {
    const saved = localStorage.getItem('ecolife_history_recipe');
    return saved ? JSON.parse(saved) : initialRecipeHistory;
  });

  const [coachHistory, setCoachHistory] = useState<AICoachHistoryRecord[]>(() => {
    const saved = localStorage.getItem('ecolife_history_coach');
    return saved ? JSON.parse(saved) : initialCoachHistory;
  });

  const [shoppingHistory, setShoppingHistory] = useState<ShoppingHistoryRecord[]>(() => {
    const saved = localStorage.getItem('ecolife_history_shopping');
    return saved ? JSON.parse(saved) : initialShoppingHistory;
  });

  const [locationHistory, setLocationHistory] = useState<LocationHistoryRecord[]>(() => {
    const saved = localStorage.getItem('ecolife_history_location');
    return saved ? JSON.parse(saved) : initialLocationHistory;
  });

  // Sync to local storage
  useEffect(() => { localStorage.setItem('ecolife_pantry', JSON.stringify(pantryItems)); }, [pantryItems]);
  useEffect(() => { localStorage.setItem('ecolife_leftovers', JSON.stringify(leftovers)); }, [leftovers]);
  useEffect(() => { localStorage.setItem('ecolife_donations', JSON.stringify(donations)); }, [donations]);
  useEffect(() => { localStorage.setItem('ecolife_transactions', JSON.stringify(ecoTransactions)); }, [ecoTransactions]);
  useEffect(() => { localStorage.setItem('ecolife_rewards', JSON.stringify(rewards)); }, [rewards]);
  useEffect(() => { localStorage.setItem('ecolife_activities', JSON.stringify(activities)); }, [activities]);
  useEffect(() => { localStorage.setItem('ecolife_profile', JSON.stringify(userProfile)); }, [userProfile]);
  useEffect(() => { localStorage.setItem('ecolife_user_location', JSON.stringify(userLocation)); }, [userLocation]);
  useEffect(() => { localStorage.setItem('ecolife_settings', JSON.stringify(settings)); }, [settings]);
  
  useEffect(() => { localStorage.setItem('ecolife_history_scan', JSON.stringify(scanHistory)); }, [scanHistory]);
  useEffect(() => { localStorage.setItem('ecolife_history_recipe', JSON.stringify(recipeHistory)); }, [recipeHistory]);
  useEffect(() => { localStorage.setItem('ecolife_history_coach', JSON.stringify(coachHistory)); }, [coachHistory]);
  useEffect(() => { localStorage.setItem('ecolife_history_shopping', JSON.stringify(shoppingHistory)); }, [shoppingHistory]);
  useEffect(() => { localStorage.setItem('ecolife_history_location', JSON.stringify(locationHistory)); }, [locationHistory]);

  // Metrics
  const totalEcoPoints = ecoTransactions.reduce((acc, curr) => {
    return curr.type === 'earn' ? acc + curr.points : acc - curr.points;
  }, 0);

  const completedDonationCount = shoppingHistory.filter(h => h.category === 'Completed Food Donation').length;
  const totalFoodSavedKg = 18.5 + (initialPantryItems.length - pantryItems.length) * 0.4 + completedDonationCount * 2.5;
  const totalMealsDonated = completedDonationCount * 8 + 12;

  const totalWasteRecycledKg = ecoTransactions
    .filter(t => t.title.includes('EcoScan') || t.title.includes('Recycling'))
    .length * 1.8 + 8.4;

  const totalSavedINR = pantryItems.reduce((acc, item) => acc + item.estimatedValueINR, 350) + 1200;

  const logActivity = (action: string, detail: string, iconType: ActivityItem['iconType']) => {
    const newAct: ActivityItem = {
      id: 'act-' + Date.now(),
      action,
      detail,
      timeAgo: 'Just now',
      iconType
    };
    setActivities(prev => [newAct, ...prev.slice(0, 19)]);
  };

  const addPantryItem = (itemData: Omit<PantryItem, 'id' | 'addedDate'>) => {
    const newItem: PantryItem = {
      ...itemData,
      id: 'p-' + Date.now(),
      addedDate: new Date().toISOString().split('T')[0]
    };
    setPantryItems(prev => [newItem, ...prev]);
    logActivity('Added Pantry Item', `${newItem.name} added to ${newItem.location}`, 'pantry');
  };

  const updatePantryItem = (updatedItem: PantryItem) => {
    setPantryItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
    logActivity('Updated Pantry Item', `Modified details for ${updatedItem.name}`, 'pantry');
  };

  const deletePantryItem = (id: string) => {
    const item = pantryItems.find(p => p.id === id);
    setPantryItems(prev => prev.filter(p => p.id !== id));
    if (item) {
      logActivity('Removed Pantry Item', `Deleted ${item.name} from inventory`, 'pantry');
    }
  };

  const consumePantryItem = (id: string) => {
    const item = pantryItems.find(p => p.id === id);
    if (item) {
      setPantryItems(prev => prev.filter(p => p.id !== id));
      addEcoPoints(25, 'Consumed Pantry Item', `Used ${item.name} before expiration`);
      logActivity('Consumed Food Item', `Used ${item.name} (+25 EcoPoints)`, 'pantry');
    }
  };

  const addLeftover = (itemData: Omit<LeftoverItem, 'id'>) => {
    const newLeftover: LeftoverItem = {
      ...itemData,
      id: 'l-' + Date.now()
    };
    setLeftovers(prev => [newLeftover, ...prev]);
    logActivity('Added Leftover', `${newLeftover.title} tracked (${newLeftover.servings} servings)`, 'leftover');
  };

  const updateLeftover = (updated: LeftoverItem) => {
    setLeftovers(prev => prev.map(l => l.id === updated.id ? updated : l));
  };

  const deleteLeftover = (id: string) => {
    const l = leftovers.find(x => x.id === id);
    setLeftovers(prev => prev.filter(x => x.id !== id));
    if (l) {
      logActivity('Cleared Leftover', `Removed ${l.title}`, 'leftover');
    }
  };

  const addDonation = (donationData: Omit<DonationRequest, 'id' | 'createdAt' | 'status'>) => {
    const newDonation: DonationRequest = {
      ...donationData,
      id: 'd-' + Date.now(),
      status: 'Available',
      createdAt: new Date().toLocaleString()
    };
    setDonations(prev => [newDonation, ...prev]);
    addEcoPoints(100, 'Food Donation Created', `Posted ${newDonation.title} for NGO pickup`);
    logActivity('New Food Donation', `Listed ${newDonation.title} (+100 EcoPoints)`, 'donation');
  };

  const reserveDonation = (id: string, orgName: string) => {
    setDonations(prev => prev.map(d => d.id === id ? { ...d, status: 'Reserved', recipientOrg: orgName } : d));
    logActivity('Donation Reserved', `Claimed by ${orgName}`, 'donation');
  };

  const completeDonation = (id: string) => {
    const donation = donations.find(d => d.id === id);
    if (donation) {
      setDonations(prev => prev.filter(d => d.id !== id));
      addEcoPoints(100, 'Food Pickup Completed', `Successfully completed food pickup for ${donation.title}`);
      
      addShoppingHistoryRecord({
        productName: donation.title,
        category: 'Completed Food Donation',
        sourceSection: `Picked Up at ${donation.location} (NGO: ${donation.recipientOrg || 'Verified Shelter'})`
      });

      logActivity('Food Pickup Completed', `Donation ${donation.title} picked up (+100 EcoPoints)`, 'donation');
    }
  };

  const addEcoPoints = (points: number, title: string, description: string) => {
    const tx: EcoPointTransaction = {
      id: 'tx-' + Date.now(),
      type: 'earn',
      points,
      title,
      description,
      date: new Date().toLocaleString()
    };
    setEcoTransactions(prev => [tx, ...prev]);
  };

  const redeemReward = (rewardId: string): boolean => {
    const reward = rewards.find(r => r.id === rewardId);
    if (!reward || reward.redeemed) return false;
    if (totalEcoPoints < reward.pointsRequired) return false;

    const tx: EcoPointTransaction = {
      id: 'tx-' + Date.now(),
      type: 'spend',
      points: reward.pointsRequired,
      title: 'Redeemed Reward',
      description: reward.title,
      date: new Date().toLocaleString()
    };
    setEcoTransactions(prev => [tx, ...prev]);
    setRewards(prev => prev.map(r => r.id === rewardId ? { ...r, redeemed: true } : r));
    logActivity('Reward Redeemed', `Unlocked ${reward.title}`, 'points');
    return true;
  };

  // Location Actions
  const autoDetectLocation = (): Promise<boolean> => {
    return new Promise((resolve) => {
      if (!navigator.geolocation) {
        resolve(false);
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newLoc: UserLocation = {
            city: 'Bengaluru',
            state: 'Karnataka',
            country: 'India',
            area: 'Indiranagar (GPS)',
            pincode: '560038',
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            detectionMethod: 'Auto Detected',
            lastUpdated: new Date().toLocaleString()
          };
          setUserLocation(newLoc);
          setUserProfile(prev => ({ ...prev, city: 'Bengaluru, Karnataka' }));
          addLocationHistoryRecord({
            locationString: 'Bengaluru, Karnataka, India (GPS)',
            method: 'Auto Detected'
          });
          logActivity('Location Updated', 'Auto-detected via GPS: Bengaluru, Karnataka', 'location');
          resolve(true);
        },
        (err) => {
          console.warn('[Location Warning] Geolocation permission denied or failed:', err);
          resolve(false);
        },
        { timeout: 8000 }
      );
    });
  };

  const setManualLocation = (data: { city: string; state: string; country: string; area?: string; pincode?: string }) => {
    const newLoc: UserLocation = {
      city: data.city,
      state: data.state,
      country: data.country,
      area: data.area || '',
      pincode: data.pincode || '',
      detectionMethod: 'Manual Location',
      lastUpdated: new Date().toLocaleString()
    };
    setUserLocation(newLoc);
    setUserProfile(prev => ({ ...prev, city: `${data.city}, ${data.state}` }));
    addLocationHistoryRecord({
      locationString: `${data.city}, ${data.state}, ${data.country}`,
      method: 'Manual Location'
    });
    logActivity('Location Changed', `Set manual location: ${data.city}, ${data.state}`, 'location');
  };

  // History Actions
  const addScanHistoryRecord = (rec: Omit<EcoScanHistoryRecord, 'id' | 'date'>) => {
    const newRec: EcoScanHistoryRecord = {
      ...rec,
      id: 'sh-' + Date.now(),
      date: new Date().toLocaleString()
    };
    setScanHistory(prev => [newRec, ...prev]);
  };

  const addRecipeHistoryRecord = (rec: Omit<RecipeHistoryRecord, 'id' | 'date'>) => {
    const newRec: RecipeHistoryRecord = {
      ...rec,
      id: 'rh-' + Date.now(),
      date: new Date().toLocaleString()
    };
    setRecipeHistory(prev => [newRec, ...prev]);
  };

  const addCoachHistoryRecord = (rec: Omit<AICoachHistoryRecord, 'id' | 'date'>) => {
    const newRec: AICoachHistoryRecord = {
      ...rec,
      id: 'ch-' + Date.now(),
      date: new Date().toLocaleString()
    };
    setCoachHistory(prev => [newRec, ...prev]);
  };

  const addShoppingHistoryRecord = (rec: Omit<ShoppingHistoryRecord, 'id' | 'date'>) => {
    const newRec: ShoppingHistoryRecord = {
      ...rec,
      id: 'shop-h-' + Date.now(),
      date: new Date().toLocaleString()
    };
    setShoppingHistory(prev => [newRec, ...prev]);
  };

  const addLocationHistoryRecord = (rec: Omit<LocationHistoryRecord, 'id' | 'date'>) => {
    const newRec: LocationHistoryRecord = {
      ...rec,
      id: 'loc-h-' + Date.now(),
      date: new Date().toLocaleString()
    };
    setLocationHistory(prev => [newRec, ...prev]);
  };

  const deleteHistoryRecord = (category: 'scan' | 'recipe' | 'coach' | 'shopping' | 'location', id: string) => {
    if (category === 'scan') {
      setScanHistory(prev => prev.filter(item => item.id !== id));
    } else if (category === 'recipe') {
      setRecipeHistory(prev => prev.filter(item => item.id !== id));
    } else if (category === 'coach') {
      setCoachHistory(prev => prev.filter(item => item.id !== id));
    } else if (category === 'shopping') {
      setShoppingHistory(prev => prev.filter(item => item.id !== id));
    } else if (category === 'location') {
      setLocationHistory(prev => prev.filter(item => item.id !== id));
    }
  };

  const clearHistoryCategory = (category: 'scan' | 'recipe' | 'coach' | 'shopping' | 'location' | 'all') => {
    if (category === 'scan' || category === 'all') setScanHistory([]);
    if (category === 'recipe' || category === 'all') setRecipeHistory([]);
    if (category === 'coach' || category === 'all') setCoachHistory([]);
    if (category === 'shopping' || category === 'all') setShoppingHistory([]);
    if (category === 'location' || category === 'all') setLocationHistory([]);
  };

  const updateUserProfile = (profile: Partial<UserProfile>) => {
    setUserProfile(prev => ({ ...prev, ...profile }));
    logActivity('Profile Updated', 'Saved health & profile details', 'pantry');
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => {
      const updated = { ...prev, ...newSettings };
      if (newSettings.currency) {
        updated.currencySymbol = newSettings.currency === 'INR' ? '₹' : '$';
      }
      return updated;
    });
    logActivity('Settings Changed', 'Updated application preferences', 'pantry');
  };

  const resetAllData = () => {
    setPantryItems(initialPantryItems);
    setLeftovers(initialLeftovers);
    setDonations(generateLocationAwareDonations(initialUserLocation));
    setEcoTransactions(initialEcoTransactions);
    setRewards(initialRewards);
    setActivities(initialActivities);
    setUserProfile(initialUserProfile);
    setUserLocation(initialUserLocation);
    setSettings(initialSettings);
    setScanHistory(initialScanHistory);
    setRecipeHistory(initialRecipeHistory);
    setCoachHistory(initialCoachHistory);
    setShoppingHistory(initialShoppingHistory);
    setLocationHistory(initialLocationHistory);
    localStorage.clear();
  };

  return (
    <AppContext.Provider value={{
      pantryItems,
      leftovers,
      donations,
      ngos,
      ecoTransactions,
      rewards,
      activities,
      userProfile,
      userLocation,
      settings,
      scanHistory,
      recipeHistory,
      coachHistory,
      shoppingHistory,
      locationHistory,
      totalEcoPoints,
      totalFoodSavedKg,
      totalMealsDonated,
      totalWasteRecycledKg,
      totalSavedINR,
      addPantryItem,
      updatePantryItem,
      deletePantryItem,
      consumePantryItem,
      addLeftover,
      updateLeftover,
      deleteLeftover,
      addDonation,
      reserveDonation,
      completeDonation,
      addEcoPoints,
      redeemReward,
      autoDetectLocation,
      setManualLocation,
      addScanHistoryRecord,
      addRecipeHistoryRecord,
      addCoachHistoryRecord,
      addShoppingHistoryRecord,
      addLocationHistoryRecord,
      deleteHistoryRecord,
      clearHistoryCategory,
      updateUserProfile,
      updateSettings,
      resetAllData
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
