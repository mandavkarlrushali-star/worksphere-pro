import axiosInstance from "../api/axiosInstance";

export const getEmployees = () => axiosInstance.get("/employees");
export const getEmployeeById = (id) => axiosInstance.get(`/employees/${id}`);
export const addEmployee = (data) => axiosInstance.post("/employees", data);
export const updateEmployee = (id, data) => axiosInstance.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => axiosInstance.delete(`/employees/${id}`);
