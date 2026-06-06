import axiosClient from "../api/axiosClient";
import { API_CONFIG } from "../api/config";
import { candidates as initialCandidates } from "../lib/mock-data";

// Session memory cache for mock mode
let mockCandidates = [...initialCandidates];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const candidateService = {
  async getCandidates() {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(500);
      return [...mockCandidates];
    }
    return await axiosClient.get("/candidates");
  },

  async getCandidateById(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      const candidate = mockCandidates.find((c) => c.id === id);
      if (!candidate) throw new Error("Candidate not found");
      return { ...candidate };
    }
    return await axiosClient.get(`/candidates/${id}`);
  },

  async updateCandidateStatus(id, status) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      const index = mockCandidates.findIndex((c) => c.id === id);
      if (index === -1) throw new Error("Candidate not found");
      mockCandidates[index] = { ...mockCandidates[index], status };
      return { ...mockCandidates[index] };
    }
    return await axiosClient.put(`/candidates/${id}/status`, { status });
  },

  async addCandidate(candidate) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(600);
      const newCandidate = {
        id: `c-${1000 + mockCandidates.length}`,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(candidate.name)}&backgroundType=gradientLinear`,
        appliedAt: new Date().toISOString(),
        matchScore: Math.floor(Math.random() * 40) + 60,
        ...candidate,
      };
      mockCandidates.unshift(newCandidate);
      return newCandidate;
    }
    return await axiosClient.post("/candidates", candidate);
  },

  async deleteCandidate(id) {
    if (API_CONFIG.SIMULATE_MOCK_API) {
      await delay(400);
      mockCandidates = mockCandidates.filter((c) => c.id !== id);
      return { success: true };
    }
    return await axiosClient.delete(`/candidates/${id}`);
  },
};
