export type SkillCategory =
  | 'music'
  | 'computer'
  | 'sports'
  | 'art'
  | 'cooking'
  | 'craft'
  | 'tutoring'
  | 'repair'
  | 'gardening';

export type PriceUnit = 'hour' | 'time';

export interface Skill {
  id: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
    creditScore: number;
  };
  name: string;
  description: string;
  category: SkillCategory;
  price: number | null;
  priceUnit: PriceUnit;
  isVerified: boolean;
  rating: number;
  reviewCount: number;
  experience: string;
  images?: string[];
  available: boolean;
  location: {
    distance: number;
    display: string;
  };
}

export interface SkillExchange {
  id: string;
  userId: string;
  mySkill: string;
  wantSkill: string;
  description: string;
  createdAt: string;
}
