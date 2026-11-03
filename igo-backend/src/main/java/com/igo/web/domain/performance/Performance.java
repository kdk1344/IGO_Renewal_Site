package com.igo.web.domain.performance;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "PERFORMANCE")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Performance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PERF_ID")
    private Long perfId;

    @Enumerated(EnumType.STRING)
    @Column(name = "CATEGORY", nullable = false, length = 20)
    private PerformanceCategory category;

    @Column(name = "CLIENT_NAME", nullable = false, length = 100)
    private String clientName;

    @Column(name = "START_DATE", nullable = false)
    private LocalDate startDate;
 
    @Column(name = "END_DATE")
    private LocalDate endDate;

    @Column(name = "TITLE", nullable = false, length = 200)
    private String title;

    //@Lob
    @Column(name = "CONTENT", columnDefinition = "TEXT")
    private String content;

    @Column(name = "DISPLAY_YN", nullable = false, length = 1)
    private String displayYn = "Y";

    @Column(name = "REG_ID", length = 50)
    private String regId;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @Column(name = "MOD_ID", length = 50)
    private String modId;

    @Column(name = "MOD_DATE")
    private LocalDateTime modDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }
    public static Performance create(PerformanceCategory category, String clientName, LocalDate startDate, LocalDate endDate,
                                      String title, String content, String displayYn, String regId) {
        Performance p = new Performance();
        p.category = category;
        p.clientName = clientName;
        p.startDate = startDate;
        p.endDate = endDate;
        p.title = title;
        p.content = content;
        p.displayYn = displayYn == null ? "Y" : displayYn;
        p.regId = regId;
        return p;
    }
 
    public void update(PerformanceCategory category, String clientName, LocalDate startDate, LocalDate endDate,
                        String title, String content, String displayYn, String modId) {
        this.category = category;
        this.clientName = clientName;
        this.startDate = startDate;
        this.endDate = endDate;
        this.title = title;
        this.content = content;
        this.displayYn = displayYn;
        this.modId = modId;
        this.modDate = LocalDateTime.now();
    }

}
