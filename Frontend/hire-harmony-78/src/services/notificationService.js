import axiosClient from "../api/axiosClient";
import { API_CONFIG } from "../api/config";
import { notifications as initialNotifications } from "../lib/mock-data";

let mockNotifications = [...initialNotifications];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const notificationService = {
  async getNotifications() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(300);
      return [...mockNotifications];
    }
    return await axiosClient.get("/notifications");
  },

  async markAsRead(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(200);
      mockNotifications = mockNotifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      );
      return { success: true };
    }
    return await axiosClient.put(`/notifications/${id}/read`);
  },

  async clearNotifications() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(200);
      mockNotifications = [];
      return { success: true };
    }
    return await axiosClient.delete("/notifications");
  },
};
