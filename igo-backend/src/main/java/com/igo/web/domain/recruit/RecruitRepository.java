package com.igo.web.domain.recruit;

import java.time.LocalDate;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface RecruitRepository extends JpaRepository<Recruit, Long> {

    @Query("SELECT r FROM Recruit r " +
        "WHERE (" +
        "   :condition = 'ALL' OR " +
        "   (:condition = 'OPEN' AND (r.endDate IS NULL OR r.endDate > :threeDaysLater)) OR " +
        "   (:condition = 'CLOSING_SOON' AND r.endDate >= :today AND r.endDate <= :threeDaysLater) OR " +
        "   (:condition = 'CLOSED' AND r.endDate < :today)" +
        ") " +
        "AND (" +
        //"   :keyword IS NULL OR " +
        "   cast(:keyword as string) IS NULL OR " +
        "   LOWER(r.title) LIKE lower(concat('%', cast(:keyword as string), '%')) OR " +
        "   LOWER(r.department) LIKE lower(concat('%', cast(:keyword as string), '%')) OR " +
        "   LOWER(r.careerType) LIKE lower(concat('%', cast(:keyword as string), '%'))" +
        ") " +
        "ORDER BY r.recruitId DESC")
    Page<Recruit> searchForPublic(
        @Param("keyword") String keyword,
        @Param("condition") String condition,
        @Param("today") LocalDate today,
        @Param("threeDaysLater") LocalDate threeDaysLater,
        Pageable pageable
    );

    // 홈 화면 "인재 채용 중 N건" 카드용 - 마감되지 않은 노출 공고 수 (STATUS 계산과 동일 기준: END_DATE 미경과)
    @Query("select count(r) from Recruit r where r.endDate is null or r.endDate >= :today")
    long countOpen(@Param("today") LocalDate today);
}