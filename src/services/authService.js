// authService.js
import axiosInstance from "../api/axiosInstance";

/**
 * Authentication APIs
 */

export const loginUser = (data) => {
  return axiosInstance.post("/login", data);
};

export const registerUser = (data) => {
  return axiosInstance.post("/register", data);
};

export const logoutUser = () => {
  localStorage.removeItem("token");
};
