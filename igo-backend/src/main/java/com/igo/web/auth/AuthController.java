package com.igo.web.auth;

import com.igo.web.common.ApiResponse;
import com.igo.web.domain.admin.AdminRole;
import com.igo.web.domain.admin.AdminUser;
import com.igo.web.domain.admin.AdminUserRepository;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/auth")
@RequiredArgsConstructor
public class AuthController {

    private final AuthService authService;

    private final AdminUserRepository adminUserRepository;

    @PostMapping("/login")
    public ApiResponse<LoginResponse> login(@Valid @RequestBody LoginRequest request, HttpServletRequest httpRequest) {
        AdminUser admin = authService.login(request.adminId(), request.password());

        HttpSession session = httpRequest.getSession(true);
        session.setAttribute(SessionKeys.ADMIN_ID, admin.getAdminId());
        session.setAttribute(SessionKeys.ADMIN_NAME, admin.getAdminName());

        return ApiResponse.ok(new LoginResponse(admin.getAdminId(), admin.getAdminName(), admin.getAdminRole()));
    }

    @PostMapping("/logout")
    public ApiResponse<Void> logout(HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session != null) {
            session.invalidate();
        }
        return ApiResponse.ok();
    }

    @GetMapping("/me")
    public ApiResponse<LoginResponse> me(HttpServletRequest httpRequest) {
        HttpSession session = httpRequest.getSession(false);
        if (session == null || session.getAttribute(SessionKeys.ADMIN_ID) == null) {
            return ApiResponse.fail("로그인 상태가 아닙니다.");
        }
        String adminId = (String) session.getAttribute(SessionKeys.ADMIN_ID);
        String adminName = (String) session.getAttribute(SessionKeys.ADMIN_NAME);
        AdminUser admin = adminUserRepository.findById((String) adminId).orElse(null);
        AdminRole role = admin.getAdminRole();
        return ApiResponse.ok(new LoginResponse(adminId, adminName,role));
    }
}
