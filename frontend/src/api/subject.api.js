import api from "./axios";

export const getFacultyList = () => api.get("/users/faculty");

export const createSubject = (subjectData) => api.post("/subjects", subjectData);