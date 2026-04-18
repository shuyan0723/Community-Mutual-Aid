export const formatDistance = (meters: number): string => {
  if (meters < 1000) {
    return `${meters}m`;
  }
  return `${(meters / 1000).toFixed(1)}km`;
};

export const formatPrice = (price: number | null, type?: 'sale' | 'free' | 'rent'): string => {
  if (price === null) return '免费';
  if (type === 'rent') return `¥${price}/天`;
  return `¥${price}`;
};

export const formatTime = (dateString: string): string => {
  // 简单实现，实际需要更复杂的时间处理
  return dateString;
};

export const getCategoryIcon = (categoryId: string): string => {
  const icons: Record<string, string> = {
    pet_care: '🐕',
    package: '📦',
    tool_borrow: '🔧',
    carpool: '🚗',
    childcare: '👶',
    shopping: '💊',
    moving: '📦',
    other: '📋',
  };
  return icons[categoryId] || '📋';
};

export const getCategoryName = (categoryId: string): string => {
  const names: Record<string, string> = {
    pet_care: '宠物代喂',
    package: '代收快递',
    tool_borrow: '借工具',
    carpool: '拼车',
    childcare: '看护孩子',
    shopping: '帮买药',
    moving: '搬家',
    other: '其他',
  };
  return names[categoryId] || '其他';
};
