export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  memberSince: string;
  loyaltyTier: 'bronze' | 'silver' | 'gold' | 'platinum';
  loyaltyPoints: number;
  referralCode: string;
  referralsCount: number;
  referralEarnings: number;
}

export interface OrderStats {
  totalSpent: number;
  totalOrders: number;
  averageOrderValue: number;
  mostOrderedCategory: string;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
}

export interface MonthlySpending {
  month: string;
  amount: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'delivered' | 'shipped' | 'processing' | 'cancelled' | 'upcoming';
  items: number;
}

export interface SavedItem {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export interface DeliveryPreference {
  type: 'standard' | 'express' | 'scheduled';
  address: string;
  instructions?: string;
}

export interface NotificationSettings {
  orderUpdates: boolean;
  promotions: boolean;
  recommendations: boolean;
  newsletter: boolean;
}

export interface ReferralCode {
  code: string;
  discount: number;
  description: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  progress?: number;
  maxProgress?: number;
  unlockedDate?: string;
}

export interface LoyaltyMilestone {
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  pointsRequired: number;
  benefits: string[];
  current: boolean;
}

export interface SuperCoins {
  balance: number;
  earned: number;
  spent: number;
  history: SuperCoinTransaction[];
}

export interface SuperCoinTransaction {
  id: string;
  type: 'earned' | 'spent';
  amount: number;
  description: string;
  date: string;
  source: 'purchase' | 'referral' | 'game' | 'scratch_card' | 'achievement';
}

export interface ScratchCard {
  id: string;
  title: string;
  description: string;
  cost: number; // SuperCoins required
  scratched: boolean;
  reward?: {
    type: 'coins' | 'coupon';
    value: number;
    description: string;
  };
}

export interface Game {
  id: string;
  title: string;
  description: string;
  type: 'spin_wheel' | 'memory_match' | 'quiz' | 'slot_machine';
  cost: number; // SuperCoins required
  maxPlays: number;
  playsToday: number;
  rewards: GameReward[];
}

export interface GameReward {
  type: 'coins' | 'coupon';
  value: number;
  probability: number; // 0-1
  description: string;
}

export interface Coupon {
  id: string;
  code: string;
  title: string;
  description: string;
  discount: number;
  discountType: 'percentage' | 'fixed';
  minPurchase?: number;
  expiryDate: string;
  used: boolean;
  category?: string;
}
