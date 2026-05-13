import { create } from 'zustand';
import { getClosestDate } from '../data/menuData';

const today = new Date().toISOString().split('T')[0];

export const useAppStore = create((set) => ({
  // Navigation
  activeFeature: 1,
  setActiveFeature: (f) => set({ activeFeature: f }),

  // Shared date state
  selectedDate: getClosestDate(today),
  setSelectedDate: (d) => set({ selectedDate: d }),

  // Feedback/mood (session only) 
  moodFeedback: {},
  setMoodFeedback: (date, mood) =>
    set((s) => ({ moodFeedback: { ...s.moodFeedback, [date]: mood } })),
}));
