package com.igo.web.domain.partner;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "PARTNER")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class Partner {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "PARTNER_ID")
    private Long partnerId;

    @Column(name = "PARTNER_NAME", nullable = false, length = 100)
    private String partnerName;

    @Enumerated(EnumType.STRING)
    @Column(name = "CATEGORY", nullable = false, length = 20)
    private PartnerCategory category;

    @Column(name = "IMPORTANT_YN", nullable = false, length = 1)
    private String importantYn = "N";

    @Column(name = "LOGO_PATH")
    private String logoPath;

    public Partner(String partnerName, PartnerCategory category, String importantYn, String logoPath) {
        this.partnerName = partnerName;
        this.category = category;
        this.importantYn = importantYn == null ? "N" : importantYn;
        this.logoPath = logoPath;
    }

    public void update(String partnerName, PartnerCategory category, String importantYn, String logoPath) {
        this.partnerName = partnerName;
        this.category = category;
        this.importantYn = importantYn;
        if (logoPath != null) {
            this.logoPath = logoPath;
        }
    }
}
