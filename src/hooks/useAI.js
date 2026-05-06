import { useState, useCallback } from 'react';
import {
  generateObjective,
  suggestSkills,
  improveDescription,
  getResumeTips,
} from '../utils/aiEngine';

export function useAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [lastAction, setLastAction] = useState(null);

  const fakeDelay = (ms = 1200) => new Promise(res => setTimeout(res, ms));

  const aiGenerateObjective = useCallback(async (role, skills, name) => {
    setIsLoading(true);
    setLastAction('objective');
    await fakeDelay(1000 + Math.random() * 500);
    const result = generateObjective(role, skills, name);
    setIsLoading(false);
    setLastAction(null);
    return result;
  }, []);

  const aiSuggestSkills = useCallback(async (role) => {
    setIsLoading(true);
    setLastAction('skills');
    await fakeDelay(800);
    const result = suggestSkills(role);
    setIsLoading(false);
    setLastAction(null);
    return result;
  }, []);

  const aiImproveDescription = useCallback(async (text) => {
    setIsLoading(true);
    setLastAction('description');
    await fakeDelay(1000 + Math.random() * 700);
    const result = improveDescription(text);
    setIsLoading(false);
    setLastAction(null);
    return result;
  }, []);

  return {
    isLoading,
    lastAction,
    aiGenerateObjective,
    aiSuggestSkills,
    aiImproveDescription,
    getResumeTips,
  };
}
