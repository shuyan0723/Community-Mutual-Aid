export type HelpCategory =
  | 'pet_care'
  | 'package'
  | 'tool_borrow'
  | 'carpool'
  | 'childcare'
  | 'shopping'
  | 'moving'
  | 'other';

export type HelpStatus = 'pending' | 'responded' | 'in_progress' | 'completed';
export type HelpUrgency = 'normal' | 'urgent';

export interface HelpRequest {
  id: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
    creditScore: number;
  };
  category: HelpCategory;
  title: string;
  description: string;
  price: number | null;
  urgency: HelpUrgency;
  status: HelpStatus;
  location: {
    distance: number;
    display: string;
  };
  createdAt: string;
  deadline?: string;
  images?: string[];
  responseCount: number;
}

export interface HelpResponse {
  id: string;
  helpId: string;
  userId: string;
  message: string;
  createdAt: string;
}
