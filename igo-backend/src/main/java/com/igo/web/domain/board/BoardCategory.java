package com.igo.web.domain.board;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "BOARD_CATEGORY")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class BoardCategory {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "CATEGORY_ID")
    private Long categoryId;

    @Column(name = "CATEGORY_NAME", nullable = false, length = 50)
    private String categoryName;

    @Enumerated(EnumType.STRING)
    @Column(name = "BOARD_CODE", nullable = false, length = 20)
    private BoardCode boardCode;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }

    public BoardCategory(String categoryName, BoardCode boardCode) {
        this.categoryName = categoryName;
        this.boardCode = boardCode;
    }

    public void rename(String categoryName) {
        this.categoryName = categoryName;
    }
}
