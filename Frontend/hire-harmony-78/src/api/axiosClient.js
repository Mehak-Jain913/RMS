import axios from "axios";
import { API_CONFIG } from "./config";

const axiosClient = axios.create({
  baseURL: API_CONFIG.BASE_URL,
  timeout: API_CONFIG.TIMEOUT,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to attach JWT token
axiosClient.interceptors.request.use(
  (config) => {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to format errors and handle token expiration (401)
axiosClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    const customError = {
      message: error.response?.data?.message || error.message || "An unexpected error occurred",
      status: error.response?.status,
      data: error.response?.data,
    };

    if (customError.status === 401 && typeof window !== "undefined") {
      // Clear authentication state if token has expired or is invalid
      localStorage.removeItem("token");
      localStorage.removeItem("user");
    }

    console.error("API Error Response:", customError);
    return Promise.reject(customError);
  }
);

export default axiosClient;
