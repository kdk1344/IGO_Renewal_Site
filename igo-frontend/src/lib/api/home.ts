import { apiGet } from "./client";

// Home.tsx의 STATS_DATA(SI/SM/솔루션 실적 건수)
export interface PerformanceStats {
  siCount: number;
  smCount: number;
  solutionCount: number;
}

// Home.tsx의 NEWS_LIST(뉴스룸 최신글)
export interface NewsItem {
  boardCode: string;
  boardId: number;
  title: string;
  regDate: string; // LocalDateTime은 JSON 변환 시 ISO 문자열("2026-10-22T10:30:00")로 전달됩니다.
}

// Home.tsx 전체 통합 응답 (HomeDto.Summary)
export interface Summary {
  performanceStats: PerformanceStats;
  latestNews: NewsItem[];
  recruitOpenCount: number;
}

export const publicHomeApi = {
  summary: () => apiGet<Summary>("/api/home/summary", undefined, "no-store"),
};