import axiosClient from "../api/axiosClient";
import { API_CONFIG } from "../api/config";
import { interviews as initialInterviews } from "../lib/mock-data";

let mockInterviews = [...initialInterviews];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const interviewService = {
  async getInterviews() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(500);
      return [...mockInterviews];
    }
    return await axiosClient.get("/interviews");
  },

  async scheduleInterview(interview) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(600);
      const newInterview = {
        id: `i-${mockInterviews.length + 1}`,
        status: "scheduled",
        ...interview,
      };
      mockInterviews.unshift(newInterview);
      return newInterview;
    }
    return await axiosClient.post("/interviews", interview);
  },

  async updateInterview(id, updatedInterview) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(500);
      const index = mockInterviews.findIndex((i) => i.id === id);
      if (index === -1) throw new Error("Interview not found");
      mockInterviews[index] = { ...mockInterviews[index], ...updatedInterview };
      return { ...mockInterviews[index] };
    }
    return await axiosClient.put(`/interviews/${id}`, updatedInterview);
  },

  async cancelInterview(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      const index = mockInterviews.findIndex((i) => i.id === id);
      if (index === -1) throw new Error("Interview not found");
      mockInterviews[index] = { ...mockInterviews[index], status: "cancelled" };
      return { ...mockInterviews[index] };
    }
    return await axiosClient.put(`/interviews/${id}/cancel`);
  },
};
