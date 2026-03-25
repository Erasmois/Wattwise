import { create } from "zustand";
import { AuthState, User } from "../types/auth.types";
import AuthService, { LoginPayload } from "../services/auth.service";

interface AuthStore extends AuthState {
  login: (payload: LoginPayload) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: User) => void;
  clearError: () => void;
}

const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,

  login: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const data = await AuthService.login(payload);
      set({
        user: { meterNumber: data.meterNumber, disco: data.disco, token: data.token },
        isAuthenticated: true,
        isLoading: false,
      });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Login failed. Please try again.",
        isLoading: false,
      });
    }
  },

  logout: async () => {
    await AuthService.logout();
    set({ user: null, isAuthenticated: false, error: null });
  },

  setUser: (user) => set({ user, isAuthenticated: true }),

  clearError: () => set({ error: null }),
}));

export default useAuthStore;