
import { create } from "zustand";
import { persist } from "zustand/middleware";

const useUserStorage = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      removeUser: () => set({ user: null }),
      reset: async () => {
        set({ user: null });
        localStorage.removeItem("user-storage");
        window.location.href = "/signin";
      },
    }),
    {
      name: "user-storage",
      partialize: (s) => ({ user: s.user }),
    }
  )
);

export { useUserStorage };


