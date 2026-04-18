import { useState } from 'react';
import { mockHelpRequests } from '@/constants/data';
import { HelpRequest } from '@/types/help';

export function useHelp() {
  const [requests, setRequests] = useState<HelpRequest[]>(mockHelpRequests);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredRequests = selectedCategory
    ? requests.filter(r => r.category === selectedCategory)
    : requests;

  const addRequest = (request: HelpRequest) => {
    setRequests([request, ...requests]);
  };

  const updateRequest = (id: string, updates: Partial<HelpRequest>) => {
    setRequests(requests.map(r => (r.id === id ? { ...r, ...updates } : r)));
  };

  return {
    requests: filteredRequests,
    allRequests: requests,
    loading,
    selectedCategory,
    setSelectedCategory,
    addRequest,
    updateRequest,
  };
}
