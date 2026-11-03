package com.igo.web.domain.admin;

import jakarta.persistence.*;
import lombok.AccessLevel;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "ADMIN_USER")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
public class AdminUser {

    @Id
    @Column(name = "ADMIN_ID", length = 50)
    private String adminId;

    @Column(name = "PASSWORD", nullable = false)
    private String password; // BCrypt 암호화 저장

    @Column(name = "ADMIN_NAME", nullable = false, length = 50)
    private String adminName;

    @Enumerated(EnumType.STRING)
    @Column(name = "ADMIN_ROLE", nullable = false, length = 10)
    private AdminRole adminRole = AdminRole.ADMIN;

    @Column(name = "FAIL_COUNT", nullable = false)
    private int failCount = 0;

    @Column(name = "LOCKED_YN", nullable = false, length = 1)
    private String lockedYn = "N";

    @Column(name = "LAST_LOGIN_DATE")
    private LocalDateTime lastLoginDate;

    @Column(name = "REG_DATE", nullable = false, updatable = false)
    private LocalDateTime regDate;

    @PrePersist
    void prePersist() {
        this.regDate = LocalDateTime.now();
    }

    public AdminUser(String adminId, String password, String adminName, AdminRole role) {
        this.adminId = adminId;
        this.password = password;
        this.adminName = adminName;
        this.adminRole = role;
    }

    public boolean isLocked() {
        return "Y".equals(lockedYn);
    }

    /** 로그인 실패 1회 반영. 5회 누적 시 잠금 처리. */
    public void increaseFailCount() {
        this.failCount++;
        if (this.failCount >= 5) {
            this.lockedYn = "Y";
        }
    }

    public void loginSucceeded() {
        this.failCount = 0;
        this.lastLoginDate = LocalDateTime.now();
    }
}
