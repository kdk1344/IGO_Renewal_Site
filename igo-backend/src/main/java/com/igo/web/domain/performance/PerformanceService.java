package com.igo.web.domain.performance;

import com.igo.web.common.BusinessException;

import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor 
public class PerformanceService {

  private final PerformanceRepository performanceRepository;

    public Page<Performance> searchForAdmin(PerformanceCategory category, String keyword, Pageable pageable) {
        return performanceRepository.searchForAdmin(category, blankToNull(keyword), pageable);
    }

    public Page<Performance> searchForPublic(PerformanceCategory category, String yearFromStr, String yearToStr, String keyword, Pageable pageable) {
        LocalDate yearFrom = null;
        LocalDate yearTo = null;

        if (StringUtils.hasText(yearFromStr)) {
            int startYear = Integer.parseInt(yearFromStr.trim());
            yearFrom = LocalDate.of(startYear, 1, 1); 
        }

        if (StringUtils.hasText(yearToStr)) {
            int endYear = Integer.parseInt(yearToStr.trim());
            yearTo = LocalDate.of(endYear, 12, 31);  
        }

        return performanceRepository.searchForPublic(category, yearFrom, yearTo, blankToNull(keyword), pageable);
    }

    public Performance get(Long id) {
        return performanceRepository.findById(id)
                .orElseThrow(() -> BusinessException.notFound("사업실적을 찾을 수 없습니다."));
    }

    @Transactional 
    public Performance create(PerformanceDto.SaveRequest req, String adminId){
        validatePeriod(req);
        return performanceRepository.save(Performance.create(
                req.category(), req.clientName(), req.startDate(), req.endDate(),
                req.title(), req.content(), req.displayYn(), adminId));
    }

    @Transactional 
    public Performance update(Long id, PerformanceDto.SaveRequest req, String adminId){
        validatePeriod(req);
        Performance p = get(id);
        p.update(req.category(), req.clientName(), req.startDate(), req.endDate(),
                req.title(), req.content(), req.displayYn(), adminId);
        return p;
    }

    @Transactional 
    public void deleteAll(List<Long> ids) {
        performanceRepository.deleteAllByIdInBatch(ids);
    }

    private void validatePeriod(PerformanceDto.SaveRequest req) {
        if (req.endDate() != null && req.endDate().isBefore(req.startDate())) {
            throw new BusinessException("종료일은 시작일보다 빠를 수 없습니다.");
        }
    }

    private String blankToNull(String v) {
        return (v == null || v.isBlank()) ? null : v;
    }
}
