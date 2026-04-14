export type Category = 'Electronics' | 'Fashion' | 'Food' | 'Travel' | 'Home' | 'Health';

export interface Deal {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  category: Category;
  expiryDate: string; // ISO string
  isHot?: boolean;
  clicks: number;
  claims: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  wishlist: string[]; // Deal IDs
  couponHistory: string[]; // Deal IDs
}

export interface MerchantStats {
  totalClicks: number;
  totalClaims: number;
  activeDeals: number;
}