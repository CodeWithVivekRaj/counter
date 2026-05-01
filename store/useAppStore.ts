import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { Item } from '../types';

type AppState = {
  pressCount: number;
  items: Item[];
  loading: boolean;
  error: string | null;
  isDark: boolean;
  incrementPressCount: () => void;
  setItems: (items: Item[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  toggleTheme: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      pressCount: 0,
      items: [],
      loading: false,
      error: null,
      isDark: true,
      incrementPressCount: () => set((s) => ({ pressCount: s.pressCount + 1 })),
      setItems: (items) => set({ items }),
      setLoading: (loading) => set({ loading }),
      setError: (error) => set({ error }),
      toggleTheme: () => set((s) => ({ isDark: !s.isDark })),
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (s) => ({ pressCount: s.pressCount, items: s.items, isDark: s.isDark }),
    }
  )
);
