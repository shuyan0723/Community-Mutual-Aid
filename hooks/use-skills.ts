import { useState } from 'react';
import { mockSkills } from '@/constants/data';
import { Skill } from '@/types/skills';

export function useSkills() {
  const [skills, setSkills] = useState<Skill[]>(mockSkills);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showOnlyFree, setShowOnlyFree] = useState(false);

  const filteredSkills = skills.filter(skill => {
    const categoryMatch = selectedCategory === 'all' || skill.category === selectedCategory;
    const freeMatch = !showOnlyFree || skill.price === null;
    return categoryMatch && freeMatch;
  });

  const addSkill = (skill: Skill) => {
    setSkills([skill, ...skills]);
  };

  const updateSkill = (id: string, updates: Partial<Skill>) => {
    setSkills(skills.map(s => (s.id === id ? { ...s, ...updates } : s)));
  };

  return {
    skills: filteredSkills,
    allSkills: skills,
    loading,
    selectedCategory,
    setSelectedCategory,
    showOnlyFree,
    setShowOnlyFree,
    addSkill,
    updateSkill,
  };
}
