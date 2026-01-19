import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5057/api"
});

export const getStudents = () => api.get("/students");
export const getAboveAverage = () => api.get("/students/above-average");
export const getLowAttendance = () => api.get("/students/low-attendance");
export const getClassAverage = () => api.get("/students/class-average");
export const createStudent = (data: any) => api.post("/students", data);