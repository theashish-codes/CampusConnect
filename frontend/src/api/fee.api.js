import api from "./axios";

export const getMyFees = () => api.get("/fees/my");
export const payByUpi = (data) => api.post("/fees/upi", data);
export const payByCash = (data) => api.post("/fees/cash", data);
export const setCourseFee = (data) => api.put("/fees/structure", data);
export const getPendingPayments = () => api.get("/fees/pending");
export const reviewPayment = (id, status) => api.patch(`/fees/${id}`, { status });
export const getStudents = () => api.get("/users/students");