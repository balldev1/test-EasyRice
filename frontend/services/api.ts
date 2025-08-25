import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3333/api",
});

export const getStandards = () => API.get("/standard");
export const createInspection = (data: any) => API.post("/history", data);
export const getHistories = (params?: {
  id?: string;
  fromDate?: string;
  toDate?: string;
}) => API.get("/history", { params });
export const getHistoryById = (id: string) => API.get(`/history/${id}`);
export const updateHistory = (id: string, data: any) =>
  API.put(`/history/${id}`, data);

export const deleteHistory = (ids: string | string[]) => {
  if (Array.isArray(ids)) {
    return API.delete("/history", { data: { ids } });
  } else {
    return API.delete(`/history/${ids}`);
  }
};
