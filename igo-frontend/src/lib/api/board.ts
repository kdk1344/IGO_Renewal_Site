import { apiDelete, apiForm, apiGet, apiPost, apiPut, PageResponse } from "./client";

export type BoardCode = "NOTICE" | "PRESS" | "DATA";

export interface BoardListItem {
  boardId: number;
  title: string;
  category?: string;
  publisher?: string;
  displayYn: "Y" | "N";
  viewCount: number;
  importantYn: "Y" | "N";
  hasAttachment: boolean;
  attachFileName?: string;
  downloadCount: number;
  regDate: string;
}

export interface BoardDetail extends BoardListItem {
  boardCode: BoardCode;
  content: string;
  sourceUrl?: string;
  pressDate?: string;
  modDate?: string;
  regId: string;
  attachFiles: { fileId: number; originalName: string; fileSize: number, downloadCount: number, }[];
}

export interface BoardSaveRequest {
  title: string;
  content: string;
  category?: string;
  publisher?: string;
  sourceUrl?: string;
  pressDate?: string;
  displayYn?: "Y" | "N";
  startDate?: string;
  endDate?: string;
  importantYn?: "Y" | "N";
}

export interface BoardCategory {
  categoryId: number;
  categoryName: string;
  boardCode: BoardCode;
}

// 첨부파일 저장용 변경
function toFormData(body: BoardSaveRequest, files: File[] = [], deleteFileIds: number[] = []) {
  const fd = new FormData();
  // JSON 파트는 반드시 application/json 타입의 Blob으로 넣어야 서버가 BoardSaveRequest로 읽습니다
  fd.append("board", new Blob([JSON.stringify(body)], { type: "application/json" }));
  files.forEach((f) => fd.append("files", f));
  deleteFileIds.forEach((id) => fd.append("deleteFileIds", String(id)));
  return fd;
}

// --- 관리자 API ---
export const adminBoardApi = {
  list: (boardCode: BoardCode, params?: { keyword?: string; condition?: "ALL" | "TITLE" | "CONTENT"; page?: number; size?: number }) =>
    apiGet<PageResponse<BoardListItem>>(`/api/admin/boards/${boardCode}`, params),

  detail: (boardCode: BoardCode, boardId: number) => apiGet<BoardDetail>(`/api/admin/boards/${boardCode}/${boardId}`),

  create : (boardCode: BoardCode, body: BoardSaveRequest, files: File[] = []) => {
    const formData = toFormData(body, files);
    return apiForm<BoardDetail>(`/api/admin/boards/${boardCode}`, "POST", formData);
  },

  update : (boardCode: BoardCode, boardId: number, body: BoardSaveRequest, files: File[] = [], deleteFileIds: number[] = []) => {
    const formData = toFormData(body, files, deleteFileIds);
    return apiForm<BoardDetail>(`/api/admin/boards/${boardCode}/${boardId}`, "PUT", formData);
  },

  deleteMany: (boardCode: BoardCode, ids: number[]) =>
    apiDelete<void>(`/api/admin/boards/${boardCode}`, { ids }),

  categories: (boardCode: BoardCode) =>
    apiGet<BoardCategory[]>("/api/admin/boards/categories", { boardCode }),

  createCategory: (boardCode: BoardCode, categoryName: string) =>
    apiPost<BoardCategory>("/api/admin/boards/categories", { boardCode, categoryName }),

  updateCategory: (categoryId: number, categoryName: string) =>
    apiPut<BoardCategory>(`/api/admin/boards/categories/${categoryId}`, { categoryName }),

  deleteCategory: (categoryId: number) => apiDelete<void>(`/api/admin/boards/categories/${categoryId}`),

};

// 공개 API
export const publicBoardApi = {
  // 목록 조회
  list: (boardCode: BoardCode, params?: { keyword?: string; condition?: "ALL" | "TITLE" | "CONTENT"; page?: number; size?: number }) =>
    apiGet<PageResponse<BoardListItem>>(`/api/boards/${boardCode}`, params, "no-store"),

  // 상세
  detail: (boardCode: BoardCode, boardId: number) =>
    apiGet<BoardDetail>(`/api/boards/${boardCode}/${boardId}`,undefined, "no-store")
};