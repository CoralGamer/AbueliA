import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { DEFAULT_AGE_PROFILE_ID, getAgeProfileById } from '../data/ageCatalog';
import { AgeProfile, AgeProfileId } from '../types/abuelia';

type FontBoost = 0 | 0.15 | 0.3;

interface PersistedState {
  ageProfileId: AgeProfileId;
  highContrast: boolean;
  fontBoost: FontBoost;
  completedStepIds: string[];
  companionModeOpen: boolean;
}

interface LearningContextValue {
  ageProfile: AgeProfile;
  ageProfileId: AgeProfileId;
  highContrast: boolean;
  fontBoost: FontBoost;
  effectiveFontScale: number;
  completedStepIds: string[];
  companionModeOpen: boolean;
  setAgeProfileId: (id: AgeProfileId) => void;
  toggleHighContrast: () => void;
  cycleFontBoost: () => void;
  markStepCompleted: (stepId: string) => void;
  toggleCompanionMode: () => void;
}

const STORAGE_KEY = 'abuelia_colombia_pwa_v1';

const DEFAULT_STATE: PersistedState = {
  ageProfileId: DEFAULT_AGE_PROFILE_ID,
  highContrast: false,
  fontBoost: 0,
  completedStepIds: [],
  companionModeOpen: false,
};

function loadInitialState(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ageProfileId: parsed.ageProfileId ?? DEFAULT_STATE.ageProfileId,
      highContrast: Boolean(parsed.highContrast),
      fontBoost: parsed.fontBoost === 0.15 || parsed.fontBoost === 0.3 ? parsed.fontBoost : 0,
      completedStepIds: Array.isArray(parsed.completedStepIds) ? parsed.completedStepIds : [],
      companionModeOpen: Boolean(parsed.companionModeOpen),
    };
  } catch {
    return DEFAULT_STATE;
  }
}

const LearningContext = createContext<LearningContextValue | null>(null);

export const LearningProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedState>(loadInitialState);

  const ageProfile = useMemo(
    () => getAgeProfileById(state.ageProfileId),
    [state.ageProfileId]
  );

  const effectiveFontScale = Number((ageProfile.ui.fontScale + state.fontBoost).toFixed(2));

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignora cuotas de almacenamiento en modo privado
    }
  }, [state]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--font-scale', String(effectiveFontScale));
    root.style.setProperty('--tap-min', `${ageProfile.ui.minTapPx}px`);
    root.setAttribute('data-contrast', state.highContrast ? 'high' : 'normal');
  }, [effectiveFontScale, ageProfile.ui.minTapPx, state.highContrast]);

  const setAgeProfileId = (id: AgeProfileId) => {
    const nextProfile = getAgeProfileById(id);
    setState((prev) => ({
      ...prev,
      ageProfileId: id,
      highContrast: nextProfile.ui.highContrastDefault ? true : prev.highContrast,
    }));
  };

  const toggleHighContrast = () => {
    setState((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const cycleFontBoost = () => {
    setState((prev) => {
      const nextBoost: FontBoost =
        prev.fontBoost === 0 ? 0.15 : prev.fontBoost === 0.15 ? 0.3 : 0;
      return { ...prev, fontBoost: nextBoost };
    });
  };

  const markStepCompleted = (stepId: string) => {
    setState((prev) => {
      if (prev.completedStepIds.includes(stepId)) return prev;
      return { ...prev, completedStepIds: [...prev.completedStepIds, stepId] };
    });
  };

  const toggleCompanionMode = () => {
    setState((prev) => ({ ...prev, companionModeOpen: !prev.companionModeOpen }));
  };

  const value: LearningContextValue = {
    ageProfile,
    ageProfileId: state.ageProfileId,
    highContrast: state.highContrast,
    fontBoost: state.fontBoost,
    effectiveFontScale,
    completedStepIds: state.completedStepIds,
    companionModeOpen: state.companionModeOpen,
    setAgeProfileId,
    toggleHighContrast,
    cycleFontBoost,
    markStepCompleted,
    toggleCompanionMode,
  };

  return <LearningContext.Provider value={value}>{children}</LearningContext.Provider>;
};

export function useLearning(): LearningContextValue {
  const ctx = useContext(LearningContext);
  if (!ctx) {
    throw new Error('useLearning debe usarse dentro de LearningProvider');
  }
  return ctx;
}
