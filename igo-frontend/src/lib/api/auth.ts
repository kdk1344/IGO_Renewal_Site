import { apiGet, apiPost } from "./client";

export type adminRole = "SUPER" | "ADMIN";

export interface LoginResponse {
  adminId: string;
  adminName: string;
  role : adminRole;
}

export interface AdminAccountCreateRequest {
  adminId: string;
  adminName: string;
  email?: string;
  password: string;
}
 
export interface AdminAccountResponse {
  adminId: string;
  adminName: string;
  email?: string;
  role: adminRole;
  regDate: string;
}

export const authApi = {
  login: (adminId: string, password: string) =>
    apiPost<LoginResponse>("/api/admin/auth/login", { adminId, password }),

  logout: () => apiPost<void>("/api/admin/auth/logout"),

  me: () => apiGet<LoginResponse>("/api/admin/auth/me"),
};

// 메인 관리자(SUPER)만 호출할 수 있다. 서버가 매 요청마다 DB의 권한을 확인한다.
export const accountApi = {
  create: (body: AdminAccountCreateRequest) => apiPost<AdminAccountResponse>("/api/admin/accounts", body),
};
