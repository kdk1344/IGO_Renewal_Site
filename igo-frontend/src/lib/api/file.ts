import { apiForm } from "./client";

export interface FileMeta {
  fileId: number;
  originalName: string;
  fileSize: number;
  fileExt: string;
  downloadCount: number;
}

//const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

// export const fileApi = {
//   downloadUrl: (fileId: number) => `${API_BASE}/api/files/${fileId}/download`,
// };

export const fileApi = {
  downloadUrl: (fileId: number) => `/api/files/${fileId}/download`,
};

// export async function uploadEditorImage(file: File): Promise<string> {
//   const fd = new FormData();
//   fd.append("file", file);                       // 서버의 @RequestPart("file")과 이름이 같아야 함
//   const res = await fetch(`${API_BASE}/api/admin/files/editor-image`, {
//     method: "POST",
//     body: fd,                                    // Content-Type은 직접 지정하지 않음 (브라우저가 boundary를 붙임)
//     credentials: "include",                      // 관리자 로그인 세션 쿠키 전송
//   });
//   const json = await res.json().catch(() => null);
//   if (!res.ok || json?.success === false) throw new Error(json?.message ?? `이미지 업로드에 실패했습니다. (${res.status})`);
//   return json.data.url;                          // 서버가 { data: { url: "/api/files/12/view" } }로 돌려준다고 가정
// }

export async function uploadEditorImage(file: File): Promise<string> {
  const fd = new FormData();
  fd.append("file", file); // 서버의 @RequestPart("file")과 이름이 같아야 함
  const data = await apiForm<{ url: string }>("/api/admin/files/editor-image", "POST", fd);
  return data.url; // 예: "/api/files/12/view"
}