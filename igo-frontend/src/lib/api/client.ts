// 백엔드(Spring Boot)의 공통 응답 포맷 { success, data, message }에 맞춘 fetch 래퍼.
// NEXT_PUBLIC_API_BASE_URL 환경변수로 백엔드 주소를 설정한다 (.env.local 참고).

//const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";
const SERVER_BACKEND = process.env.BACKEND_URL || "http://localhost:8080";

function getBase() {
  return typeof window === "undefined" ? SERVER_BACKEND : window.location.origin;
}

export interface ApiEnvelope<T> {
  success: boolean;
  data: T;
  message?: string;
}

// Spring Data의 Page<T> 직렬화 형태
export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number; // 현재 페이지 (0-base)
  size: number;
  first: boolean;
  last: boolean;
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  // 관리자 API처럼 세션 쿠키가 필요한 요청인지 여부 (기본 true로 동작해도 무방하지만 명시적으로 표기)
  cache?: RequestCache;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  //const url = new URL(path.startsWith("http") ? path : `${API_BASE}${path}`);
  const url = new URL(path.startsWith("http") ? path : `${getBase()}${path}`);
  if (query) {
    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        url.searchParams.set(key, String(value));
      }
    });
  }
  return url.toString();
}

// JSON 전송 용도
export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = buildUrl(path, options.query);
  const res = await fetch(url, {
    method: options.method || "GET",
    headers: options.body ? { "Content-Type": "application/json" } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
    credentials: "include", // 관리자 세션 쿠키 전달 (공개 API에는 영향 없음)
    cache: options.cache ?? "no-store", // 관리 콘텐츠 특성상 기본적으로 캐시하지 않음
  });
  let envelope: ApiEnvelope<T> | null = null;

  try {
    envelope = await res.json();
  } catch {
    // 204 No Content 등 바디가 없는 응답
  }
  
  if (!res.ok || (envelope && envelope.success === false)) {
    throw new ApiError(envelope?.message || `요청 처리 중 오류가 발생했습니다. (${res.status})`, res.status);
  }
  return (envelope?.data ?? (undefined as unknown)) as T;
}

// Form 전송용도
export async function apiForm<T>(path: string, method: "POST" | "PUT", form: FormData): Promise<T> {
  const res = await fetch(buildUrl(path), { method, body: form, credentials: "include" });
  const envelope: ApiEnvelope<T> = await res.json();
  if (!res.ok || envelope.success === false) {
    throw new ApiError(envelope.message || `요청 처리 중 오류가 발생했습니다. (${res.status})`, res.status);
  }
  return envelope.data;
}

export const apiGet = <T>(path: string, query?: RequestOptions["query"], cache?: RequestCache) =>
  apiRequest<T>(path, { method: "GET", query, cache });

export const apiPost = <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: "POST", body });

export const apiPut = <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: "PUT", body });

export const apiDelete = <T>(path: string, body?: unknown) => apiRequest<T>(path, { method: "DELETE", body });
