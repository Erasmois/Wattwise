import { create } from "zustand";
import { ApplianceState, CreateAppliancePayload } from "../types/appliance.types";
import ApplianceService from "../services/appliance.service";

interface ApplianceStore extends ApplianceState {
  fetchAll: () => Promise<void>;
  addAppliance: (payload: CreateAppliancePayload) => Promise<void>;
  removeAppliance: (id: string) => Promise<void>;
  clearError: () => void;
}

const useApplianceStore = create<ApplianceStore>((set, get) => ({
  appliances: [],
  isLoading: false,
  error: null,

  fetchAll: async () => {
    set({ isLoading: true, error: null });
    try {
      const appliances = await ApplianceService.getAll();
      set({ appliances, isLoading: false });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Failed to fetch appliances.",
        isLoading: false,
      });
    }
  },

  addAppliance: async (payload) => {
    set({ isLoading: true, error: null });
    try {
      const newAppliance = await ApplianceService.create(payload);
      set({
        appliances: [...get().appliances, newAppliance],
        isLoading: false,
      });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Failed to add appliance.",
        isLoading: false,
      });
    }
  },

  removeAppliance: async (id) => {
    set({ isLoading: true, error: null });
    try {
      await ApplianceService.remove(id);
      set({
        appliances: get().appliances.filter((a) => a.id !== id),
        isLoading: false,
      });
    } catch (err: any) {
      set({
        error: err?.response?.data?.message ?? "Failed to remove appliance.",
        isLoading: false,
      });
    }
  },

  clearError: () => set({ error: null }),
}));

export default useApplianceStore;