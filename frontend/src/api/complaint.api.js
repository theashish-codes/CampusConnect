import api from "./axios";

export const raiseComplaint = (data) => api.post("/complaints", data);
export const getMyComplaints = () => api.get("/complaints/my");
export const getAllComplaints = () => api.get("/complaints");
export const resolveComplaint = (id, reply) => api.patch(`/complaints/${id}/resolve`, { reply });
export const setPriority = (id, priority) => api.patch(`/complaints/${id}/priority`, { priority });