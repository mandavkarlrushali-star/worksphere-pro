// axiosInstance.js
import axios from "axios";

/**
 * Company level axios setup
 * Common API configuration
 */

const axiosInstance = axios.create({
  baseURL: "http://localhost:5000", // JSON Server / Backend URL
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor (Token add करायला future मध्ये उपयोगी)
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // auth token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor (error handling)
axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error.response || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;
