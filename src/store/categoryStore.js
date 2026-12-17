import { create } from "zustand";

export const useCategory = create((set) => ({
  tab: "home",
  updateTab: (category) => set({ category }),
}));
