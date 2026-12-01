import { create } from "zustand";

export const useTab = create((set) => ({
  tab: "home",
  updateTab: (tab) => set({ tab }),
}));
