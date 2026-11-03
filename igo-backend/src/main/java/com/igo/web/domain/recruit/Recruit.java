package com.igo.web.domain.recruit;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "RECRUIT")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Recruit {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "RECRUIT_ID")
    private Long recruitId;

    @Column(name = "TITLE", nullable = false, length = 200)
    private String title;

    @Column(name = "DEPARTMENT", nullable = false, length = 100)
    private String department;

    @Column(name = "CAREER_TYPE", length = 100)
    private String careerType;

    @Column(name = "END_DATE")
    private LocalDate endDate;

    //@Lob
    @Column(name = "CONTENT", columnDefinition = "TEXT")
    private String content;

    @Column(name = "APPLY_URL", length = 500)
    private String applyUrl;

    @Column(name = "REG_ID", length = 50)
    private String regId;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }

        public static Recruit create(String title, String department, String careerType, LocalDate endDate,
                                  String content, String applyUrl, String regId) {
        Recruit r = new Recruit();
        r.title = title;
        r.department = department;
        r.careerType = careerType;
        r.endDate = endDate;
        r.content = content;
        r.applyUrl = applyUrl;
        r.regId = regId;
        return r;
    }

    public void update(String title, String department, String careerType, LocalDate endDate,
                        String content, String applyUrl) {
        this.title = title;
        this.department = department;
        this.careerType = careerType;
        this.endDate = endDate;
        this.content = content;
        this.applyUrl = applyUrl;
    }

    /**
     * STATUS(모집중/마감임박/마감)는 DB에 저장하지 않고 조회 시점에 END_DATE 기준으로 매번 계산한다.
     * (배치 불필요 — 검토 시 결정된 방식)
     */
    public RecruitStatus computeStatus() {
        if (endDate == null) return RecruitStatus.OPEN;
        LocalDate today = LocalDate.now();
        if (today.isAfter(endDate)) return RecruitStatus.CLOSED;
        if (!today.isBefore(endDate.minusDays(3))) return RecruitStatus.CLOSING_SOON;
        return RecruitStatus.OPEN;
    }
}
