import { apiForm, apiGet, apiPost, apiPut, PageResponse } from "./client";

// ---------------- 문의하기 (Inquiry) ----------------

export interface InquiryCreateRequest {
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  inquiryType: string;
  content: string;
  agree: boolean; // 개인정보 수집 동의
}

export interface Inquiry {
  inquiryId: number;
  name: string;
  companyName?: string;
  email: string;
  phone: string;
  inquiryType: string;
  content: string;
  regDate: string;
}

// export const publicInquiryApi = {
//   // 로그인 불필요 - 문의하기 폼 제출
//   create: (body: InquiryCreateRequest) => apiPost<Inquiry>("/api/inquiries", body),
// };

export const publicInquiryApi = {
  create: (body: InquiryCreateRequest, files: File[] = []) => {
    const fd = new FormData();
    fd.append("inquiry", new Blob([JSON.stringify(body)], { type: "application/json" }));
    files.forEach((f) => fd.append("files", f));
    return apiForm<Inquiry>("/api/inquiries", "POST", fd);
  },
};
