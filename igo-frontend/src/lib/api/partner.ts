import { apiDelete, apiForm, apiGet, apiPost, apiPut, PageResponse } from "./client";

export type PartnerCategory = "CLIENT" | "PARTNER";

// 관리자/공개 화면이 같은 타입을 공유하니 한 번만 정의
export interface Partner {
  partnerId: number;
  partnerName: string;
  category: PartnerCategory;
  importantYn: string;
  logoPath: string;
  files?: { fileId: number; originalName: string; fileSize: number }[];
}

export interface PartnerSaveRequest {
  partnerName: string;
  category: PartnerCategory;
  importantYn?: "Y" | "N";
  logoPath?: string;
}

// 첨부파일 저장용 변경
function toFormData(body: PartnerSaveRequest, files: File[] = [], deleteFileIds: number[] = []) {
  const fd = new FormData();
  fd.append("history", new Blob([JSON.stringify(body)], { type: "application/json" }));
  files.forEach((f) => fd.append("files", f));
  deleteFileIds.forEach((id) => fd.append("deleteFileIds", String(id)));
  return fd;
}

export const adminPartnerApi = {
  list: (params?: { category?: PartnerCategory; keyword?: string; page?: number; size?: number}) => 
    apiGet<PageResponse<Partner>>("/api/admin/partners", params),
  create: (body: PartnerSaveRequest, files: File[] = []) => {
    const formData = toFormData(body, files);
    return apiForm<Partner>("/api/admin/partners", "POST", formData);
  },
  update: (id: number, body: PartnerSaveRequest, files: File[] = [], deleteFileIds: number[] = []) => {
    const formData = toFormData(body, files, deleteFileIds);
    return apiForm<Partner>(`/api/admin/partners/${id}`, "PUT", formData);
  },
  deleteMany: (ids: number[]) => apiDelete<void>("/api/admin/partners", {ids}),
};

export const publicPartnerApi = {
  list: (params?: { category?: PartnerCategory}) => 
    apiGet<Partner[]>("/api/partners", params, "no-store"),
};