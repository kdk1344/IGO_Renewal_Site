package com.igo.web.config;

import com.igo.web.domain.admin.AdminRole;
import com.igo.web.domain.admin.AdminUser;
import com.igo.web.domain.admin.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/**
 * 로컬 개발 편의를 위한 기본 관리자 계정 시드.
 * local 프로필(H2 인메모리)에서만 동작하며, 서버가 재시작될 때마다 계정이 없으면 다시 생성한다.
 * 계정: admin / admin1234!  (운영 배포 시 절대 사용 금지 — prod 프로필에서는 아예 실행되지 않음)
 */
@Slf4j
@Component
@Profile("local")
@RequiredArgsConstructor
public class DevDataSeeder implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        if (adminUserRepository.existsById("admin")) {
            return;
        }
        AdminUser admin = new AdminUser("admin", passwordEncoder.encode("admin1234!"), "최고관리자",  AdminRole.SUPER);
        adminUserRepository.save(admin);
        log.info("[DEV SEED] 기본 관리자 계정 생성 완료 - adminId=admin, password=admin1234!");
    }
}
