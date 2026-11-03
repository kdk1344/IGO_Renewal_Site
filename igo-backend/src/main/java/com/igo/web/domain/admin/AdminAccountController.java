package com.igo.web.domain.admin;

import com.igo.web.common.ApiResponse;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/** 메인 관리자(SUPER)만 접근 가능. 권한 검사는 AdminSessionInterceptor에서 DB 기준으로 수행한다. */
@RestController
@RequestMapping("/api/admin/accounts")
@RequiredArgsConstructor
public class AdminAccountController {

    private final AdminAccountService adminAccountService;

    @PostMapping
    public ApiResponse<AdminAccountDto.Response> create(@Valid @RequestBody AdminAccountDto.CreateRequest request) {
        return ApiResponse.ok(AdminAccountDto.Response.from(adminAccountService.createSubAdmin(request)));
    }
}