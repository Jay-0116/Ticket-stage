import api from "./api";

/* ================================
   🔐 AUTH APIs
================================ */

// ✅ Login
export const loginUser = async (data) => {
  return api.post("/auth/login", data);
};

// ✅ Signup
export const signupUser = async (data) => {
  return api.post("/auth/signup", data);
};

// ✅ Forgot Password
export const forgotPassword = async (data) => {
  return api.post("/auth/forgot-password", data);
};

// ✅ Reset Password
export const resetPassword = async (token, data) => {
  return api.post(`/auth/reset-password/${token}`, data);
};

// ✅ Logout (frontend helper)
export const logoutUser = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  window.location.href = "/";
};