export const API_CONFIG = {
  // If true, the services will return simulated delayed response with local mock data.
  // Set to false to hit the actual Spring Boot microservices backend via axios.
  SIMULATE_MOCK_API: import.meta.env.VITE_SIMULATE_MOCK_API !== "false",

  // Base URL of the Spring Boot gateway/microservice (e.g. http://localhost:8080/api)
  BASE_URL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api",

  // Request timeout in milliseconds
  TIMEOUT: 10000,
};
