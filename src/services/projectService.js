import axiosInstance from "../api/axiosInstance";

export const getProjects = () => axiosInstance.get("/projects");
export const addProject = (data) => axiosInstance.post("/projects", data);
export const deleteProject = (id) => axiosInstance.delete(`/projects/${id}`);
