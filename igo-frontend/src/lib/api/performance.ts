import { apiDelete, apiGet, apiPost, apiPut, PageResponse } from "./client";

export type PerformanceCategory = "SI" | "SM" | "SOLUTION";

export interface Performance {
  perfId: number;
  category: PerformanceCategory;
  clientName: string;
  startDate: string; 
  endDate?: string | null;
  title: string;
  content: string;
  displayYn: "Y" | "N";
  regDate: string;
}

export interface PerformanceSaveRequest {
  category: PerformanceCategory;
  clientName: string;
  startDate: string; 
  endDate?: string | null;
  title: string;
  content: string;
  displayYn?: "Y" | "N";
}

export const adminPerformanceApi = {
  list: (params?: { category?: PerformanceCategory; keyword?: string; page?: number; size?: number }) =>
    apiGet<PageResponse<Performance>>("/api/admin/performances", params),
  detail : (id: number) => apiGet<Performance>(`/api/admin/performances/${id}`),
  create : (body: PerformanceSaveRequest) => apiPost<Performance>("/api/admin/performances", body),
  update: (id: number, body: PerformanceSaveRequest) => apiPut<Performance>(`/api/admin/performances/${id}`, body),
  deleteMany: (ids: number[]) => apiDelete<void>("/api/admin/performances", {ids}),
};

export const publicPerformanceApi = {
  list: (params?: { category?: PerformanceCategory; period?: string; keyword?: string;  page?: number; size?: number }) =>
    apiGet<PageResponse<Performance>>("/api/performances", params, "no-store"),
};

export function formatPeriod(start: string, end?: string | null, full = false): string {
  const f = (d: string) => (full ? d.slice(0, 10) : d.slice(0, 7)).replace(/-/g, ".");
  return `${f(start)} ~ ${end ? f(end) : "진행중"}`;
}
