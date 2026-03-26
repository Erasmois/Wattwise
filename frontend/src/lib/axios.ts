import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";

const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL ?? "https://api.wattwise.com/v1",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// ── Request: attach token automatically ──────────────────────────────────────
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem("@wattwise:token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response: handle global errors ───────────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;

    if (status === 401) {
      await AsyncStorage.multiRemove(["@wattwise:token", "@wattwise:meter", "@wattwise:disco"]);
    }

    if (status >= 500) {
      console.error("[WattWise API] Server error:", error?.response?.data);
    }

    return Promise.reject(error);
  }
);

export default api;