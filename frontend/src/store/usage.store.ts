import { create } from "zustand";
import { UsageState } from "../types/usage.types";
import UsageService from "../services/usage.service";

interface UsageStore extends UsageState {
  fetchSummary: () => Promise<void>;
  fetchRecords: (period: "daily" | "weekly" | "monthly") => Promise<void>;
  clearError: () => void;
}

const useUsageStore = create<UsageStore>((set) => ({
  summary: null,
  records: [],
  isLoading: false,
  error: null,

  fetchSummary: async () => {
    set({ isLoading: true, error: null });
    try {
      const summary = await UsageService.getSummary();
      set({ summary, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Failed to fetch usage summary.",
        isLoading: false,
      });
    }
  },

  fetchRecords: async (period) => {
    set({ isLoading: true, error: null });
    try {
      const fetchers = {
        daily: UsageService.getDaily,
        weekly: UsageService.getWeekly,
        monthly: UsageService.getMonthly,
      };
      const records = await fetchers[period]();
      set({ records, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Failed to fetch usage records.",
        isLoading: false,
      });
    }
  },

  clearError: () => set({ error: null }),
}));

export default useUsageStore;