import api from "./axios";

export const getMyAttendance = () => api.get("/attendance/summary/me");

export const markAttendance = (record) => api.post("/attendance/mark", record);
export const getStudents = () => api.get("/users/students");
export const getSubjects = () => api.get("/subjects");