package com.igo.web.domain.admin;

import com.igo.web.common.BusinessException;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AdminAccountService {

    private final AdminUserRepository adminUserRepository;
    private final PasswordEncoder passwordEncoder;

    @Transactional
    public AdminUser createSubAdmin(AdminAccountDto.CreateRequest req) {
        if (adminUserRepository.existsById(req.adminId())) {
            throw new BusinessException("이미 사용 중인 아이디입니다.");
        }
        return adminUserRepository.save(new AdminUser(
                req.adminId(), passwordEncoder.encode(req.password()), req.adminName(), AdminRole.ADMIN));
    }
}