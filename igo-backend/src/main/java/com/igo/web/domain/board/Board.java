package com.igo.web.domain.board;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "BOARD")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Board {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "BOARD_ID")
    private Long boardId;

    @Enumerated(EnumType.STRING)
    @Column(name = "BOARD_CODE", nullable = false, length = 20)
    private BoardCode boardCode;

    @Column(name = "TITLE", nullable = false, length = 200)
    private String title;

    //@Lob
    @Column(name = "CONTENT", columnDefinition = "TEXT")
    private String content;

    @Column(name = "CATEGORY", length = 50)
    private String category; // 자료실(DATA) 전용

    @Column(name = "PUBLISHER", length = 100)
    private String publisher; // 보도자료(PRESS) 전용 - 언론사명

    @Column(name = "SOURCE_URL", length = 500)
    private String sourceUrl; // 보도자료(PRESS) 전용 - 원문 링크

    @Column(name = "PRESS_DATE")
    private LocalDate pressDate; // 보도자료(PRESS) 전용

    @Column(name = "DISPLAY_YN", nullable = false, length = 1)
    private String displayYn = "Y";

    @Column(name = "VIEW_COUNT", nullable = false)
    private long viewCount = 0;

    @Column(name = "IMPORTANT_YN", nullable = false, length = 1)
    private String importantYn = "N";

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

    public static Board create(BoardCode boardCode, String title, String content, String category,
                                String publisher, String sourceUrl, LocalDate pressDate,
                                String displayYn, String importantYn, String regId) {
        Board board = new Board();
        board.boardCode = boardCode;
        board.title = title;
        board.content = content;
        board.category = category;
        board.publisher = publisher;
        board.sourceUrl = sourceUrl;
        board.pressDate = pressDate;
        board.displayYn = displayYn == null ? "Y" : displayYn;
        board.importantYn = importantYn == null ? "N" : importantYn;
        board.regId = regId;
        return board;
    }

    public void update(BoardCode boardCode, String title, String content, String category, String publisher, String sourceUrl,
                        LocalDate pressDate, String displayYn, String importantYn, String modId) {
        this.boardCode = boardCode;
        this.title = title;
        this.content = content;
        this.category = category;
        this.publisher = publisher;
        this.sourceUrl = sourceUrl;
        this.pressDate = pressDate;
        this.displayYn = displayYn;
        this.importantYn = importantYn;
        this.modId = modId;
        this.modDate = LocalDateTime.now();
    }

    public void increaseViewCount() {
        this.viewCount++;
    }
}
