import { apiDelete, apiGet, apiPost, apiPut, PageResponse } from "./client";

export interface Faq {
  faqId: number;
  category?: string;
  question: string;
  answer: string;
  displayYn: "Y" | "N";
  regDate: string;
}

export interface FaqSaveRequest {
  category?: string;
  question: string;
  answer: string;
  displayYn?: "Y" | "N";
}

export const adminFaqApi = {
  list: (params?: { category?: string; keyword?: string; page?: number; size?: number}) => 
    apiGet<PageResponse<Faq>>("/api/admin/faqs", params),
  detail : (id: number) => apiGet<Faq>(`/api/admin/faqs/${id}`),
  create : (body: FaqSaveRequest) => apiPost<Faq>("/api/admin/faqs", body),
  update: (id: number, body: FaqSaveRequest) => apiPut<Faq>(`/api/admin/faqs/${id}`, body),
  deleteMany: (ids: number[]) => apiDelete<void>("/api/admin/faqs", {ids}),
};

export const publicFaqApi = {
  list: (params?: { category?: string; keyword?: string; page?: number; size?: number }) =>
    apiGet<PageResponse<Faq>>("/api/faqs", params, "no-store"),
};