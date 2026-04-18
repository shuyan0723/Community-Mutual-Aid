// 通用类型
export interface User {
  id: string;
  name: string;
  avatar: string;
  community: string;
  building: string;
  creditScore: number;
  joinDate: string;
  stats: {
    helpedCount: number;
    thankCount: number;
    soldCount: number;
    exchangeCount: number;
  };
  badges: Badge[];
}

export interface Badge {
  id: string;
  name: string;
  icon: string;
  description: string;
  earnedAt?: string;
}
