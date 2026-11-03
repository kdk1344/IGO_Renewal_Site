package com.igo.web.domain.history;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "HISTORY")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class History {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "HISTORY_ID")
    private Long historyId;

    @Column(name = "HIST_YEAR", nullable = false, length = 4)
    private String histYear;

    @Column(name = "HIST_MONTH", length = 2)
    private String histMonth;

    @Column(name = "CONTENT", nullable = false, length = 500)
    private String content;

    public History(String histYear, String histMonth, String content) {
        this.histYear = histYear;
        this.histMonth = histMonth;
        this.content = content;
    }

    public void update(String histYear, String histMonth, String content) {
        this.histYear = histYear;
        this.histMonth = histMonth;
        this.content = content;
    }
}
