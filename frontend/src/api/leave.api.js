import api from "./axios";

export const applyLeave = (leaveData) => api.post("/leaves", leaveData);

export const getMyLeaves = () => api.get("/leaves/my");

export const getPendingLeaves = () => api.get("/leaves/pending");

export const reviewLeave = (id, status) => api.patch(`/leaves/${id}`, { status });