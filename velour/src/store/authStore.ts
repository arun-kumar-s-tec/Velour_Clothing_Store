import { create } from "zustand";

type User = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  address?: string | null;
  role?: string; // ✅ ADD THIS
};

type AuthState = {
  user: User | null;
  token: string | null;
  hydrated: boolean;

  setAuth: (user: User, token: string) => void;
  logout: () => void;
  hydrate: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  hydrated: false,

  // 🔐 LOGIN / REGISTER
  setAuth: (user, token) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(user));

    set({ user, token });
  },

  // 🚪 LOGOUT
  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    set({ user: null, token: null });
  },

  // 🔁 HYDRATION (RESTORE SESSION)
  hydrate: () => {
    try {
      const token = localStorage.getItem("token");
      const user = localStorage.getItem("user");

      if (token && user) {
        set({
          token,
          user: JSON.parse(user),
        });
      }
    } catch (e) {
      console.error("Auth hydration failed", e);
    } finally {
      set({ hydrated: true });
    }
  },
}));