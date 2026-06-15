import api from "../../api";
import type { DetailFoundReportResponse, MyFoundReportsResponse } from "@/types/barangTemuan";

export const barangTemuanService = {
  getMyFoundReports: async () => {
    const response = await api.get<MyFoundReportsResponse>("/items-found/found/me");
    return response.data;
  },

  createFoundReport: async (formData: FormData) => {
    const response = await api.post<DetailFoundReportResponse>("/items-found/found", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  },
};