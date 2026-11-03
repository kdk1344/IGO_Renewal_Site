import { apiDelete, apiGet, apiPost, apiPut, PageResponse } from "./client";

export type RecruitStatus = "OPEN" | "CLOSING_SOON" | "CLOSED";

export interface Recruit {
  recruitId: number;
  title: string;
  department: string;
  careerType?: string;
  endDate?: string;
  status: RecruitStatus; // 백엔드에서 조회 시점마다 계산되어 내려옴 (프론트에서 별도 계산 불필요)
  content?: string;
  applyUrl?: string;
  regDate: string;
}

export interface RecruitSaveRequest {
  title: string;
  department: string;
  careerType?: string;
  endDate?: string;
  content?: string;
  applyUrl?: string;
  displayYn?: "Y" | "N";
}

export const adminRecruitApi = {
  create: (body: RecruitSaveRequest) => apiPost<Recruit>("/api/admin/recruits", body),
  update: (id: number, body: RecruitSaveRequest) => apiPut<Recruit>(`/api/admin/recruits/${id}`, body),
  deleteMany: (ids: number[]) => apiDelete<void>("/api/admin/recruits", {ids}),
  
};

export const publicRecruitApi = {
  list: (params?: { condition?: string; keyword?: string; page?: number; size?: number  }) =>
    apiGet<PageResponse<Recruit>>("/api/recruits", params, "no-store"),
  detail: (id: number) => apiGet<Recruit>(`/api/recruits/${id}`, undefined, "no-store"),
};
