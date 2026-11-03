package com.igo.web.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.igo.web.domain.admin.AdminRole;
import com.igo.web.domain.admin.AdminUser;
import com.igo.web.domain.admin.AdminUserRepository;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@Slf4j 
@Component 
@Profile ("prod")
@RequiredArgsConstructor 
public class InitialAdminSeeder implements CommandLineRunner {
    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${INITIAL_ADMIN_ID:}") private String id;
    @Value("${INITIAL_ADMIN_PASSWORD:}") private String password;

    @Override
    public void run(String... args) {
        if (adminUserRepository.existsByAdminRole(AdminRole.SUPER)) return;          // 이미 있으면 아무것도 안 함
        if (id.isBlank() || password.isBlank()) {
            log.warn("메인 관리자가 없고 INITIAL_ADMIN_ID/PASSWORD가 설정되지 않았습니다.");
            return;
        }
        adminUserRepository.save(new AdminUser(id, passwordEncoder.encode(password), "메인관리자",  AdminRole.SUPER));
        log.info("초기 메인 관리자 생성: {}", id);
    }
}
