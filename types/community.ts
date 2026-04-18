export type PostType = 'announcement' | 'lost_found' | 'event' | 'thank' | 'general';

export interface CommunityPost {
  id: string;
  userId: string;
  user: {
    name: string;
    avatar: string;
    role?: 'admin' | 'resident';
  };
  type: PostType;
  title: string;
  content: string;
  images?: string[];
  eventInfo?: {
    date: string;
    time: string;
    location: string;
    maxParticipants?: number;
    currentParticipants: number;
  };
  likeCount: number;
  commentCount: number;
  createdAt: string;
}
