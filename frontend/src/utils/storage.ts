import AsyncStorage from "@react-native-async-storage/async-storage";

const KEYS = {
  HAS_ONBOARDED: "wattwise:has_onboarded",
  METER_NUMBER: "wattwise:meter_number",
  SELECTED_DISCO: "wattwise:selected_disco",
} as const;

export const storage = {
  /**
   * Returns true if the user has already completed onboarding.
   */
  async hasOnboarded(): Promise<boolean> {
    try {
      const value = await AsyncStorage.getItem(KEYS.HAS_ONBOARDED);
      return value === "true";
    } catch {
      return false;
    }
  },

  /**
   * Marks onboarding as complete. Call this on the last onboarding slide.
   */
  async markOnboarded(): Promise<void> {
    await AsyncStorage.setItem(KEYS.HAS_ONBOARDED, "true");
  },

  /**
   * Saves meter details after the user connects their meter.
   */
  async saveMeterDetails(meterNumber: string, disco: string): Promise<void> {
    await AsyncStorage.multiSet([
      [KEYS.METER_NUMBER, meterNumber],
      [KEYS.SELECTED_DISCO, disco],
    ]);
  },

  /**
   * Retrieves saved meter details.
   */
  async getMeterDetails(): Promise<{ meterNumber: string; disco: string } | null> {
    try {
      const results = await AsyncStorage.multiGet([
        KEYS.METER_NUMBER,
        KEYS.SELECTED_DISCO,
      ]);
      const meterNumber = results[0][1];
      const disco = results[1][1];
      if (!meterNumber || !disco) return null;
      return { meterNumber, disco };
    } catch {
      return null;
    }
  },

  /**
   * Clears all app storage (useful for logout / reset).
   */
  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};