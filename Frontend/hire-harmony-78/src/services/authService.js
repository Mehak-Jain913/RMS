import axiosClient from "../api/axiosClient";
import { API_CONFIG } from "../api/config";

// Simulated delay helper
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const authService = {
  async login(email, password) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(800);
      const mockUser = { id: "u-1", name: "Avery Carter", email: email || "demo@talently.com", role: "Hiring Manager" };
      localStorage.setItem("token", "mock-jwt-token-12345");
      localStorage.setItem("user", JSON.stringify(mockUser));
      return { user: mockUser, token: "mock-jwt-token-12345" };
    }

    const data = await axiosClient.post("/auth/login", { email, password });
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  async register(name, email, password) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(800);
      const mockUser = { id: `u-${Date.now()}`, name, email, role: "Hiring Manager" };
      localStorage.setItem("token", "mock-jwt-token-12345");
      localStorage.setItem("user", JSON.stringify(mockUser));
      return { user: mockUser, token: "mock-jwt-token-12345" };
    }

    const data = await axiosClient.post("/auth/register", { name, email, password });
    if (data.token) {
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
    }
    return data;
  },

  async logout() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(300);
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      return { success: true };
    }

    try {
      await axiosClient.post("/auth/logout");
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }
    return { success: true };
  },

  async getUserProfile() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(300);
      const userStr = localStorage.getItem("user");
      return userStr ? JSON.parse(userStr) : null;
    }

    return await axiosClient.get("/auth/me");
  },
};
