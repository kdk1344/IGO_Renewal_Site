package com.igo.web.domain.home;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.igo.web.domain.board.Board;
import com.igo.web.domain.board.BoardRepository;
import com.igo.web.domain.performance.PerformanceCategory;
import com.igo.web.domain.performance.PerformanceRepository;
import com.igo.web.domain.recruit.RecruitRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class HomeService {

    private static final int LATEST_NEWS_COUNT = 3;

    private final PerformanceRepository performanceRepository;
    private final BoardRepository boardRepository;
    private final RecruitRepository recruitRepository;

    public HomeDto.Summary getSummary() {
        return new HomeDto.Summary(getPerformanceStats(), getLatestNews(), getRecruitOpenCount());
    }

    // 실적 홈 화면 표시 용도
    public HomeDto.PerformanceStats getPerformanceStats() {
        // 데이터가 하나도 없으면 count 결과는 그냥 0으로 나온다 (별도 예외처리 불필요)
        long si = performanceRepository.countByCategoryAndDisplayYn(PerformanceCategory.SI, "Y");
        long sm = performanceRepository.countByCategoryAndDisplayYn(PerformanceCategory.SM, "Y");
        long solution = performanceRepository.countByCategoryAndDisplayYn(PerformanceCategory.SOLUTION, "Y");
        return new HomeDto.PerformanceStats(si, sm, solution);
    }

    // 최신 소식
    public List<HomeDto.NewsItem> getLatestNews() {
        List<Board> boards = boardRepository.findLatestNews(PageRequest.of(0, LATEST_NEWS_COUNT));
        return boards.stream()
                .map(b -> new HomeDto.NewsItem(b.getBoardCode().name(), b.getBoardId(), b.getTitle(), b.getRegDate()))
                .toList();
    }
    
    public long getRecruitOpenCount() {
        return recruitRepository.countOpen(LocalDate.now());
    }
}
