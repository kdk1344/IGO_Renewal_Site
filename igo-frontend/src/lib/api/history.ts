import { apiDelete, apiGet, apiPost, apiPut, PageResponse } from "./client";

// 관리자/공개 화면이 같은 타입을 공유하니 한 번만 정의
export interface History {
  historyId: number;
  histYear: string;
  histMonth?: string;
  content: string;
}

export interface HistorySaveRequest {
  histYear: string;
  histMonth?: string;
  content: string;
}

export const adminHistoryApi = {
  list: (params?: { keyword?: string; page?: number; size?: number}) => 
    apiGet<PageResponse<History>>("/api/admin/histories", params),
  create : (body: HistorySaveRequest) => apiPost<History>("/api/admin/histories", body),
  update: (id: number, body: HistorySaveRequest) => apiPut<History>(`/api/admin/histories/${id}`, body),
  deleteMany: (ids: number[]) => apiDelete<void>("/api/admin/histories", {ids}),
};

export const publicHistoryApi = {
  list: () => apiGet<History[]>("/api/histories", undefined, "no-store"),
};