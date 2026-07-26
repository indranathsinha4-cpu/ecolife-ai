import type { 
  PantryItem, 
  LeftoverItem, 
  DonationRequest, 
  NGOItem, 
  EcoPointTransaction, 
  RewardItem, 
  ActivityItem, 
  UserProfile, 
  AppSettings,
  Recipe
} from '../types';

export const initialPantryItems: PantryItem[] = [
  {
    id: 'p-1',
    name: 'Amul Paneer Packet (200g)',
    category: 'Dairy',
    quantity: '1 pack',
    expiryDate: '2026-07-27',
    location: 'Fridge',
    addedDate: '2026-07-22',
    notes: 'Use for Matar Paneer dinner',
    estimatedValueINR: 95
  },
  {
    id: 'p-2',
    name: 'Fresh Tomatoes',
    category: 'Vegetables',
    quantity: '500g',
    expiryDate: '2026-07-26',
    location: 'Countertop',
    addedDate: '2026-07-20',
    notes: 'Slightly soft, cook soon!',
    estimatedValueINR: 30
  },
  {
    id: 'p-3',
    name: 'Basmati Rice (India Gate)',
    category: 'Grains',
    quantity: '2 kg',
    expiryDate: '2026-11-15',
    location: 'Pantry',
    addedDate: '2026-06-10',
    notes: 'Sealed container',
    estimatedValueINR: 240
  },
  {
    id: 'p-4',
    name: 'Fresh Dahi / Curd',
    category: 'Dairy',
    quantity: '400g',
    expiryDate: '2026-07-28',
    location: 'Fridge',
    addedDate: '2026-07-23',
    notes: 'Good for raita or kadhi',
    estimatedValueINR: 45
  },
  {
    id: 'p-5',
    name: 'Green Spinach (Palak)',
    category: 'Vegetables',
    quantity: '1 bunch',
    expiryDate: '2026-07-26',
    location: 'Fridge',
    addedDate: '2026-07-24',
    notes: 'Palak Paneer candidate',
    estimatedValueINR: 25
  },
  {
    id: 'p-6',
    name: 'Whole Wheat Bread',
    category: 'Snacks',
    quantity: '6 slices',
    expiryDate: '2026-07-27',
    location: 'Pantry',
    addedDate: '2026-07-23',
    notes: 'Make vegetable sandwich',
    estimatedValueINR: 40
  }
];

export const initialLeftovers: LeftoverItem[] = [
  {
    id: 'l-1',
    title: 'Steamed Rice (Cooked yesterday)',
    cookedDate: '2026-07-24',
    expiryHoursLeft: 18,
    servings: 2,
    ingredients: ['Basmati Rice', 'Salt', 'Cumin'],
    notes: 'Perfect for fried rice or lemon rice',
  },
  {
    id: 'l-2',
    title: 'Dal Tadka (Yellow Lentils)',
    cookedDate: '2026-07-24',
    expiryHoursLeft: 10,
    servings: 3,
    ingredients: ['Toor Dal', 'Tomatoes', 'Mustard seeds'],
    notes: 'Store in airtight glass box',
  },
  {
    id: 'l-3',
    title: 'Roti / Chapati Stack',
    cookedDate: '2026-07-25',
    expiryHoursLeft: 24,
    servings: 4,
    ingredients: ['Wheat Flour', 'Ghee'],
    notes: 'Can be converted into Roti Ladoo or Frankies',
  }
];

export const initialDonations: DonationRequest[] = [
  {
    id: 'd-1',
    title: '5 Freshly Packed Vegetable Pulao Boxes',
    quantity: '5 Meal Boxes',
    foodType: 'Cooked Meal',
    location: 'Koramangala 4th Block, Bengaluru',
    pickupWindow: 'Today, 6:00 PM - 8:00 PM',
    contactName: 'Aarav Sharma',
    contactPhone: '+91 98765 43210',
    status: 'Available',
    createdAt: '2026-07-25 14:30'
  },
  {
    id: 'd-2',
    title: 'Unopened Bakery Bread & Pastry Tray',
    quantity: '12 Pieces',
    foodType: 'Bakery',
    location: 'HSR Layout Sector 2, Bengaluru',
    pickupWindow: 'Tomorrow, 9:00 AM - 11:00 AM',
    contactName: 'Priya Verma',
    contactPhone: '+91 98123 76543',
    status: 'Reserved',
    createdAt: '2026-07-25 11:00',
    recipientOrg: 'Robin Hood Army Bengaluru'
  }
];

export const initialNGOs: NGOItem[] = [
  {
    id: 'ngo-1',
    name: 'Feeding India by Zomato',
    city: 'Bengaluru',
    type: 'Food Recovery & Redistribution',
    distanceKm: 2.4,
    contact: '+91 80034 56789',
    address: 'Indiranagar 100ft Road, Bengaluru',
    verified: true,
    activeRequests: 8
  },
  {
    id: 'ngo-2',
    name: 'Robin Hood Army (Local Chapter)',
    city: 'Bengaluru',
    type: 'Volunteer Hunger Relief',
    distanceKm: 3.1,
    contact: '+91 98888 12345',
    address: 'Koramangala Community Centre',
    verified: true,
    activeRequests: 14
  },
  {
    id: 'ngo-3',
    name: 'No Food Waste India',
    city: 'Bengaluru',
    type: 'Excess Food Helpline',
    distanceKm: 4.8,
    contact: '+91 90876 54321',
    address: 'Jayanagar 4th Block',
    verified: true,
    activeRequests: 5
  }
];

export const initialEcoTransactions: EcoPointTransaction[] = [
  {
    id: 'tx-1',
    type: 'earn',
    points: 50,
    title: 'EcoScan Recycling',
    description: 'Scanned & classified plastic container correctly',
    date: '2026-07-25 15:20'
  },
  {
    id: 'tx-2',
    type: 'earn',
    points: 100,
    title: 'Food Donation Request',
    description: 'Shared 5 meal boxes for pickup',
    date: '2026-07-25 14:30'
  },
  {
    id: 'tx-3',
    type: 'earn',
    points: 30,
    title: 'Zero Waste Recipe',
    description: 'Cooked Lemon Rice using leftover steamed rice',
    date: '2026-07-24 20:10'
  },
  {
    id: 'tx-4',
    type: 'spend',
    points: 50,
    title: 'Redeemed Blinkit Voucher',
    description: '₹25 Instant Discount Code on Blinkit',
    date: '2026-07-23 18:45'
  }
];

// UPDATED ECO REWARDS (Section 6: Blinkit, Zepto, Flipkart Minutes Vouchers)
export const initialRewards: RewardItem[] = [
  {
    id: 'r-1',
    title: '₹25 Blinkit Instant Discount',
    description: 'Get ₹25 flat discount on your next grocery delivery order on Blinkit.',
    pointsRequired: 50,
    partner: 'Blinkit Quick Commerce',
    code: 'BLINKIT25',
    category: 'Blinkit'
  },
  {
    id: 'r-2',
    title: '₹50 Zepto Superfast Voucher',
    description: 'Valid for instant 10-minute grocery delivery orders above ₹199 on Zepto.',
    pointsRequired: 100,
    partner: 'Zepto',
    code: 'ZEPTO50',
    category: 'Zepto'
  },
  {
    id: 'r-3',
    title: '₹100 Flipkart Minutes Shopping Code',
    description: 'Flat ₹100 discount code for quick essentials on Flipkart Minutes.',
    pointsRequired: 200,
    partner: 'Flipkart Minutes',
    code: 'FKMINUTES100',
    category: 'Flipkart Minutes'
  },
  {
    id: 'r-4',
    title: '₹200 Organic Grocery Super Pass',
    description: 'Sponsor organic Mandi purchases & eco home composting supplies.',
    pointsRequired: 400,
    partner: 'EcoLife Mandi Network',
    code: 'ECOORGANIC200',
    category: 'Eco Products'
  }
];

export const initialActivities: ActivityItem[] = [
  {
    id: 'act-1',
    action: 'Scanned Plastic Waste',
    detail: 'Earned +50 EcoPoints with EcoScan classification',
    timeAgo: '15 mins ago',
    iconType: 'scan'
  },
  {
    id: 'act-2',
    action: 'Created Food Donation Listing',
    detail: '5 Meal Boxes shared in Koramangala',
    timeAgo: '2 hours ago',
    iconType: 'donation'
  },
  {
    id: 'act-3',
    action: 'Added Pantry Item',
    detail: 'Amul Paneer Packet added to Fridge inventory',
    timeAgo: '3 hours ago',
    iconType: 'pantry'
  },
  {
    id: 'act-4',
    action: 'Cooked Zero-Waste Meal',
    detail: 'Used leftover Basmati Rice for Lemon Rice recipe',
    timeAgo: 'Yesterday',
    iconType: 'recipe'
  }
];

export const initialUserProfile: UserProfile = {
  name: 'Aarav Sharma',
  role: 'Student Developer & Sustainability Lead',
  college: 'RV College of Engineering, Bengaluru',
  teamName: 'EcoCoders (Hackathon Team)',
  email: 'aarav.sharma2026@rvce.edu.in',
  city: 'Bengaluru, Karnataka',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  joinedDate: 'July 2026',
  bio: 'Computer Science final year student passionate about AI for social impact, reducing urban food waste, and green tech innovations.',
  
  // Health & Onboarding Defaults
  age: 21,
  gender: 'Male',
  heightCm: 175,
  weightKg: 68,
  activityLevel: 'Moderate',
  dietaryPreference: 'Vegetarian',
  healthConditions: ['Weight Gain Goal'],
  customHealthCondition: '',
  favoriteFoods: 'Paneer, Basmati Rice, Palak, Curd',
  foodsToAvoid: 'Processed Junk Food, Deep Fried Chips',
  allergies: 'None',
  isProfileConfigured: true
};

export const initialSettings: AppSettings = {
  currency: 'INR',
  currencySymbol: '₹',
  theme: 'light',
  emailAlerts: true,
  expiryRemindersDays: 2,
  ecoTipsDaily: true,
  communityVisible: true
};

export const initialSampleRecipes: Recipe[] = [
  {
    id: 'rec-1',
    title: 'Crispy Paneer & Palak Roll',
    prepTime: '20 mins',
    difficulty: 'Easy',
    matchedIngredients: ['Amul Paneer Packet (200g)', 'Green Spinach (Palak)', 'Whole Wheat Bread'],
    missingIngredients: ['Garam Masala', 'Lemon juice'],
    instructions: [
      'Crumble the Amul Paneer and finely chop the washed spinach.',
      'Sauté spinach in a skillet with a dash of ghee for 3 minutes until wilted.',
      'Mix paneer, spinach, salt, and spices together in a bowl.',
      'Flatten bread slices with a rolling pin, place filling in center, and roll tightly.',
      'Pan-toast on medium heat until golden brown and crispy.'
    ],
    ecoPointsBonus: 40,
    estimatedSavingINR: 120,
    source: 'Pantry Suggested'
  },
  {
    id: 'rec-2',
    title: 'South Indian Lemon Tadka Rice',
    prepTime: '15 mins',
    difficulty: 'Easy',
    matchedIngredients: ['Steamed Rice (Cooked yesterday)', 'Fresh Tomatoes'],
    missingIngredients: ['Mustard seeds', 'Curry leaves', 'Lemon', 'Peanuts'],
    instructions: [
      'Heat oil in a pan, pop mustard seeds, add peanuts, green chillies, and curry leaves.',
      'Add chopped tomatoes and turmeric powder; cook until soft.',
      'Gently mix in leftover chilled steamed rice until thoroughly warmed.',
      'Turn off heat, squeeze fresh lemon juice, and garnish with fresh coriander.'
    ],
    ecoPointsBonus: 35,
    estimatedSavingINR: 90,
    source: 'Pantry Suggested'
  },
  {
    id: 'rec-3',
    title: 'Creamy Dahi Cucumber Raita',
    prepTime: '10 mins',
    difficulty: 'Easy',
    matchedIngredients: ['Fresh Dahi / Curd'],
    missingIngredients: ['Cucumber', 'Roasted Cumin powder', 'Black salt'],
    instructions: [
      'Whisk the fresh curd in a bowl until smooth.',
      'Grate cucumber and squeeze out excess moisture.',
      'Fold cucumber into the curd along with salt and roasted cumin powder.',
      'Serve chilled alongside rice or stuffed parathas.'
    ],
    ecoPointsBonus: 25,
    estimatedSavingINR: 50,
    source: 'Pantry Suggested'
  }
];
