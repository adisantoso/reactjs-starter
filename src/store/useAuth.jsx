import { create } from "zustand";

export const useAuth = create((set) => ({
  user: JSON.parse(localStorage.getItem("user")) || null,

  login: (data) => {
    localStorage.setItem("user", JSON.stringify(data));
    set({ user: data });
  },

  logout: () => {
    localStorage.removeItem("user");
    set({ user: null });
  },
}));
