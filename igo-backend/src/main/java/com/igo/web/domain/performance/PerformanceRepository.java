package com.igo.web.domain.performance;

import java.time.LocalDate;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface PerformanceRepository extends JpaRepository<Performance, Long> {

  @Query("select p from Performance p where p.displayYn = 'Y' " +
        "and (:category is null or p.category = :category) " +
        "and (cast(:yearFrom as date) is null or p.startDate >= :yearFrom) " +
        "and (cast(:yearTo as date) is null or p.endDate <= :yearTo) " +
        "and (cast(:keyword as string) is null or lower(p.title) like lower(concat('%', cast(:keyword as string), '%')) or lower(p.clientName) like lower(concat('%', cast(:keyword as string), '%'))) " +
        "order by p.perfId desc")
  Page<Performance> searchForPublic(@Param("category") PerformanceCategory category,
                                  @Param("yearFrom") LocalDate yearFrom,
                                  @Param("yearTo") LocalDate yearTo,
                                  @Param("keyword") String keyword,
                                  Pageable pageable);
  
  @Query("select p from Performance p where " +
        "(:category is null or p.category = :category) " +
        "and (cast(:keyword as string) is null or lower(p.title) like lower(concat('%', cast(:keyword as string), '%')) or lower(p.clientName) like lower(concat('%', cast(:keyword as string), '%'))) " +
        "order by p.perfId desc")
  Page<Performance> searchForAdmin(@Param("category") PerformanceCategory category,
                                  @Param("keyword") String keyword,
                                  Pageable pageable);

  // 홈 화면 통계 카드용 - 카테고리별 노출 실적 건수 (데이터 없으면 0건, 별도 처리 불필요)
  long countByCategoryAndDisplayYn(PerformanceCategory category, String displayYn);
}
