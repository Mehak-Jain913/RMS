import axiosClient from "../api/axiosClient";
import { API_CONFIG } from "../api/config";
import { jobs as initialJobs } from "../lib/mock-data";

let mockJobs = [...initialJobs];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const jobService = {
  async getJobs() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(500);
      return [...mockJobs];
    }
    return await axiosClient.get("/jobs");
  },

  async getJobById(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      const job = mockJobs.find((j) => j.id === id);
      if (!job) throw new Error("Job not found");
      return { ...job };
    }
    return await axiosClient.get(`/jobs/${id}`);
  },

  async createJob(job) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(600);
      const newJob = {
        id: `j-${mockJobs.length + 1}`,
        applicants: 0,
        posted: "Just now",
        status: "open",
        ...job,
      };
      mockJobs.unshift(newJob);
      return newJob;
    }
    return await axiosClient.post("/jobs", job);
  },

  async updateJob(id, updatedJob) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(500);
      const index = mockJobs.findIndex((j) => j.id === id);
      if (index === -1) throw new Error("Job not found");
      mockJobs[index] = { ...mockJobs[index], ...updatedJob };
      return { ...mockJobs[index] };
    }
    return await axiosClient.put(`/jobs/${id}`, updatedJob);
  },

  async deleteJob(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      mockJobs = mockJobs.filter((j) => j.id !== id);
      return { success: true };
    }
    return await axiosClient.delete(`/jobs/${id}`);
  },
};
