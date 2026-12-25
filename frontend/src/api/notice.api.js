import api from "./axios";

export const createNotice = (noticeData) => api.post("/notices", noticeData);