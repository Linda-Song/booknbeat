import { create } from "zustand";

export const useUserSelectStore = create((set) => ({
  mood: "",
  need: "",
  setMood: (val) => set({ mood: val }),
  setNeed: (val) => set({ need: val }),
}));
