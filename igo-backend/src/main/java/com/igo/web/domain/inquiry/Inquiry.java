package com.igo.web.domain.inquiry;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "INQUIRY")
@Getter 
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Inquiry {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "INQUIRY_ID")
    private Long inquiryId;

    @Column(name = "NAME", nullable = false, length = 50)
    private String name;

    @Column(name = "COMPANY_NAME", length = 100)
    private String companyName;

    @Column(name = "EMAIL", nullable = false, length = 100)
    private String email;

    @Column(name = "PHONE", nullable = false, length = 20)
    private String phone;

    @Column(name = "INQUIRY_TYPE", nullable = false, length = 20)
    private String inquiryType;

    //@Lob
    @Column(name = "CONTENT", nullable = false, columnDefinition = "TEXT")
    private String content;

    @Column(name = "AGREE_YN", nullable = false, length = 1)
    private String agreeYn;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }

    public Inquiry(String name, String companyName, String email, String phone,
                    String inquiryType, String content, String agreeYn) {
        this.name = name;
        this.companyName = companyName;
        this.email = email;
        this.phone = phone;
        this.inquiryType = inquiryType;
        this.content = content;
        this.agreeYn = agreeYn;
    }

}
