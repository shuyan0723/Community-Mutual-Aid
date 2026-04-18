import { useState } from 'react';
import { mockMarketItems } from '@/constants/data';
import { MarketItem } from '@/types/market';

export function useMarket() {
  const [items, setItems] = useState<MarketItem[]>(mockMarketItems);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [filterType, setFilterType] = useState<'all' | 'sale' | 'free' | 'rent'>('all');

  const filteredItems = items.filter(item => {
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    const typeMatch = filterType === 'all' || item.type === filterType;
    return categoryMatch && typeMatch;
  });

  const addItem = (item: MarketItem) => {
    setItems([item, ...items]);
  };

  const updateItem = (id: string, updates: Partial<MarketItem>) => {
    setItems(items.map(i => (i.id === id ? { ...i, ...updates } : i)));
  };

  return {
    items: filteredItems,
    allItems: items,
    loading,
    selectedCategory,
    setSelectedCategory,
    filterType,
    setFilterType,
    addItem,
    updateItem,
  };
}
