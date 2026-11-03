package com.igo.web.auth;

import com.igo.web.common.BusinessException;
import com.igo.web.domain.admin.AdminUser;
import com.igo.web.domain.admin.AdminUserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public AdminUser login(String adminId, String rawPassword) {
        AdminUser admin = adminUserRepository.findById(adminId)
                .orElseThrow(() -> new BusinessException(HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 일치하지 않습니다."));

        if (admin.isLocked()) {
            throw new BusinessException(HttpStatus.LOCKED, "5회 이상 로그인에 실패하여 계정이 잠겼습니다. 관리자에게 문의하세요.");
        }

        if (!passwordEncoder.matches(rawPassword, admin.getPassword())) {
            admin.increaseFailCount();
            throw new BusinessException(HttpStatus.UNAUTHORIZED, "아이디 또는 비밀번호가 일치하지 않습니다.");
        }

        admin.loginSucceeded();
        return admin;
    }
}
