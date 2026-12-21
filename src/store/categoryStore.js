import { create } from "zustand";

export const useCategory = create((set) => ({
  category: "",
  updateCategory: (category) => {
    if (category === "all") {
      set({ category: "" });
      return;
    }

    set({ category });
  },
}));
