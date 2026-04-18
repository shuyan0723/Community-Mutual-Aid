export type MarketType = 'sale' | 'free' | 'rent';
export type ItemCondition = 'new' | 'like_new' | 'good' | 'fair';
export type MarketStatus = 'available' | 'reserved' | 'sold';

export interface MarketItem {
  id: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
  };
  title: string;
  description: string;
  images: string[];
  category: string;
  condition: ItemCondition;
  type: MarketType;
  price: number | null;
  rentPrice?: number;
  deposit?: number;
  location: {
    distance: number;
    display: string;
  };
  status: MarketStatus;
  viewCount: number;
  createdAt: string;
}
