package com.igo.web.domain.home;

import java.time.LocalDateTime;
import java.util.List;

public class HomeDto {

    // Home.tsx의 STATS_DATA(SI/SM/솔루션 실적 건수) 대응
    public record PerformanceStats(long siCount, long smCount, long solutionCount) {
    }

    // Home.tsx의 NEWS_LIST(뉴스룸 최신글) 대응
    public record NewsItem(String boardCode, Long boardId, String title, LocalDateTime regDate) {
    }

    // Home.tsx 전체를 한 번에 채우기 위한 통합 응답
    public record Summary(
            PerformanceStats performanceStats,
            List<NewsItem> latestNews,
            long recruitOpenCount
    ) {
    }
}
