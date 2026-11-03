package com.igo.web.domain.faq;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "FAQ")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Faq {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "FAQ_ID")
    private Long faqId;

    @Column(name = "CATEGORY", length = 50)
    private String category;

    @Column(name = "QUESTION", nullable = false, length = 300)
    private String question;

    //@Lob
    @Column(name = "ANSWER", nullable = false, columnDefinition = "TEXT")
    private String answer;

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

    public static Faq create(String category, String question, String answer, String displayYn, String regId) {
        Faq f = new Faq();
        f.category = category;
        f.question = question;
        f.answer = answer;
        f.displayYn = displayYn == null ? "Y" : displayYn;
        f.regId = regId;
        return f;
    }

    public void update(String category, String question, String answer, String displayYn, String modId) {
        this.category = category;
        this.question = question;
        this.answer = answer;
        this.displayYn = displayYn;
        this.modId = modId;
        this.modDate = LocalDateTime.now();
    }
}
