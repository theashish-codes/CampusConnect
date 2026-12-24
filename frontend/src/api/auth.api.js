import api from "./axios";

export const loginUser = (email, password) =>
  api.post("/auth/login", { email, password });

export const registerUser = (userData) =>
  api.post("/auth/register", userData);

export const getMyProfile = () => api.get("/users/me");