import { useState, useEffect, useCallback } from 'react';
import { defaultResumeData } from '../data/resumeSchema';

const STORAGE_KEY = 'ai_resume_builder_data';

export function useResumeData() {
  const [data, setData] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults to handle schema updates
        return { ...defaultResumeData, ...parsed };
      }
    } catch (e) {
      console.warn('Failed to load resume data from localStorage:', e);
    }
    return defaultResumeData;
  });

  // Auto-save to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save resume data:', e);
    }
  }, [data]);

  const updateSection = useCallback((section, value) => {
    setData(prev => ({ ...prev, [section]: value }));
  }, []);

  const updatePersonal = useCallback((field, value) => {
    setData(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  }, []);

  const updateObjective = useCallback((text) => {
    setData(prev => ({ ...prev, objective: { text } }));
  }, []);

  const addItem = useCallback((section, item) => {
    setData(prev => ({ ...prev, [section]: [...prev[section], item] }));
  }, []);

  const removeItem = useCallback((section, id) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].filter(item => item.id !== id),
    }));
  }, []);

  const updateItem = useCallback((section, id, updater) => {
    setData(prev => ({
      ...prev,
      [section]: prev[section].map(item =>
        item.id === id ? (typeof updater === 'function' ? updater(item) : { ...item, ...updater }) : item
      ),
    }));
  }, []);

  const reorderItems = useCallback((section, newOrder) => {
    setData(prev => ({ ...prev, [section]: newOrder }));
  }, []);

  const resetResume = useCallback(() => {
    setData(defaultResumeData);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const setSkills = useCallback((skills) => {
    setData(prev => ({ ...prev, skills }));
  }, []);

  return {
    data,
    updateSection,
    updatePersonal,
    updateObjective,
    addItem,
    removeItem,
    updateItem,
    reorderItems,
    resetResume,
    setSkills,
  };
}
